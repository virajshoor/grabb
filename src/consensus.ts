import type { DatabaseSync } from "node:sqlite";
import {
  type ConflictStatus,
  type PlatformId,
  type RiskLevel,
  type SourceType,
  type UserOutcome,
  type Verdict,
  sanitizeFtsQuery,
  toPlain,
} from "./db.js";

export const RISK_RANK: Record<RiskLevel, number> = {
  safe: 1,
  caution: 2,
  risky: 3,
  conflict_flagged: 4,
  do_not_touch: 5,
};

export const CORE_PROTECTED_PACKAGES = new Set([
  "android",
  "com.google.android.inputmethod.latin",
  "com.google.android.leanbacklauncher",
  "com.google.android.tvlauncher",
  "com.google.android.apps.tv.launcherx",
  "com.google.android.tungsten.setupwraith",
  "com.google.android.partnersetup",
  "com.android.tv.settings",
  "com.android.settings",
  "com.android.systemui",
  "com.google.android.webview",
  "com.android.vending",
  "com.google.android.gms",
  "com.google.android.gsf",
  "com.xiaomi.finddevice",
  "com.miui.securitycenter",
]);

// Core Android / TV middleware protection regex adapted from Gathin23/cleanyourtv/tools/recovery.py (MIT).
export const CORE_PROTECTED_RE =
  /^(android|android\.ext\.(services|shared)|com\.(google\.)?android\.sdksandbox|com\.android\.location\.fused|com\.android\.systemui|com\.android\.shell|com\.android\.phone|com\.android\.settings|com\.android\.tv\.settings|com\.(google\.)?android\.(permissioncontroller|packageinstaller|ext\.services|ext\.shared|modulemetadata)|com\.google\.android\.overlay\.modules.*|com\.android\.providers\..*|com\.cltv\.mal|com\.mediatek\.(tis|tv\.service|tv\.agent))$/;

export const CORE_ALLOWED_PROVIDERS_RE =
  /^com\.android\.providers\.(calendar|contacts|userdictionary|blockednumber)$/;

export function isCoreProtectedPackage(pkg: string): boolean {
  const clean = pkg.trim();
  if (!clean) return false;
  if (CORE_PROTECTED_PACKAGES.has(clean)) return true;
  return CORE_PROTECTED_RE.test(clean) && !CORE_ALLOWED_PROVIDERS_RE.test(clean);
}

export const SOURCE_TRUST_WEIGHT: Record<SourceType, number> = {
  github_issue: 1.3,
  measured_db: 1.2,
  github_list: 1.1,
  xda_thread: 1.0,
  reddit_wiki: 1.0,
  oem_doc: 1.0,
  reddit_thread: 0.8,
  qa_thread: 0.8,
  tech_blog: 0.6,
};

const VERDICT_POLARITY: Record<Verdict, number> = {
  safe: 1.0,
  caution: -0.5,
  breaks_feature: -1.0,
  never_touch: -1.5,
  causes_bootloop: -3.0,
};

const VERDICT_SEVERITY: Record<Verdict, number> = {
  safe: 1,
  caution: 2,
  breaks_feature: 3,
  never_touch: 4,
  causes_bootloop: 5,
};

export interface ConsensusRow {
  id: number;
  package_id: string;
  platform: PlatformId;
  device_scope: string;
  conflict_status: ConflictStatus;
  effective_risk: RiskLevel;
  distinct_source_count: number;
  safe_source_count: number;
  caution_source_count: number;
  hard_neg_source_count: number;
  bootloop_source_count: number;
  user_worked_count: number;
  user_broke_count: number;
  user_bricked_count: number;
  weighted_score: number;
  dominant_breaks_what: string;
  conflict_summary_json: string;
  resolution_reason: string;
  last_recomputed_at: string;
}

interface EvidenceJoinRow {
  package_id: string;
  device: string;
  device_scope: string;
  platform: PlatformId;
  firmware_hint: string;
  verdict: Verdict;
  breaks_what: string;
  source_url: string;
  source_type: SourceType;
  source_date: string;
  excerpt: string;
  trust_weight: number;
  syndication_group: string;
}

interface UserReportRow {
  id: number;
  firmware: string;
  outcome: UserOutcome;
  breakage_details: string;
  reporter_hash: string;
  package_ids_json: string;
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function recomputePackageConsensus(
  db: DatabaseSync,
  packageId: string,
  platform: PlatformId,
  deviceScope: string,
): ConsensusRow | null {
  const rawEv = db
    .prepare(
      `SELECT e.package_id, e.device, e.device_scope, e.platform, e.firmware_hint,
              e.verdict, e.breaks_what, e.source_url, e.source_type, e.source_date, e.excerpt,
              s.trust_weight, s.syndication_group
       FROM package_evidence e
       JOIN sources s ON s.url = e.source_url
       WHERE e.package_id = ? AND e.platform = ? AND e.device_scope = ?`,
    )
    .all(packageId, platform, deviceScope)
    .map((r) => toPlain<EvidenceJoinRow>(r));

  // Collapse syndicated mirrors by non-empty syndication_group, preserving highest trust_weight
  // (and on tie, higher verdict severity for safety)
  const grouped = new Map<string, EvidenceJoinRow>();
  for (const row of rawEv) {
    const key = row.syndication_group ? `syn:${row.syndication_group}` : `url:${row.source_url}`;
    const prev = grouped.get(key);
    if (!prev) {
      grouped.set(key, row);
    } else if (
      row.trust_weight > prev.trust_weight ||
      (row.trust_weight === prev.trust_weight &&
        VERDICT_SEVERITY[row.verdict] > VERDICT_SEVERITY[prev.verdict])
    ) {
      grouped.set(key, row);
    }
  }
  const ev = Array.from(grouped.values());

  // Fetch matching user_reports containing this package_id
  const reportRows = db
    .prepare(
      `SELECT r.id, r.firmware, r.outcome, r.breakage_details, r.reporter_hash, r.package_ids_json
       FROM user_reports r
       WHERE r.platform = ? AND r.device_scope = ?
         AND EXISTS (
           SELECT 1 FROM json_each(r.package_ids_json) WHERE json_each.value = ?
         )
       ORDER BY r.id ASC`,
    )
    .all(platform, deviceScope, packageId)
    .map((r) => toPlain<UserReportRow>(r));

  if (ev.length === 0 && reportRows.length === 0) {
    db.prepare(
      `DELETE FROM package_consensus WHERE package_id = ? AND platform = ? AND device_scope = ?`,
    ).run(packageId, platform, deviceScope);
    return null;
  }

  let S = 0;
  let C = 0;
  let H = 0;
  let B = 0;
  let cautionOnlyCount = 0;
  let breaksFeatureCount = 0;
  let weightedScore = 0;

  const safeVotes: Array<Record<string, unknown>> = [];
  const negativeVotes: Array<Record<string, unknown>> = [];
  const breakReasons: string[] = [];

  for (const item of ev) {
    const w = item.trust_weight || SOURCE_TRUST_WEIGHT[item.source_type] || 1.0;
    weightedScore += VERDICT_POLARITY[item.verdict] * w;

    if (item.verdict === "safe") {
      S += 1;
      safeVotes.push({
        url: item.source_url,
        source_type: item.source_type,
        date: item.source_date,
        firmware: item.firmware_hint,
      });
    } else {
      if (item.verdict === "caution") {
        C += 1;
        cautionOnlyCount += 1;
      } else if (item.verdict === "breaks_feature") {
        C += 1;
        breaksFeatureCount += 1;
      } else if (item.verdict === "never_touch") {
        H += 1;
      } else if (item.verdict === "causes_bootloop") {
        H += 1;
        B += 1;
      }
      if (item.breaks_what) breakReasons.push(item.breaks_what);
      negativeVotes.push({
        url: item.source_url,
        source_type: item.source_type,
        verdict: item.verdict,
        breaks_what: item.breaks_what,
        date: item.source_date,
        firmware: item.firmware_hint,
      });
    }
  }

  // Deduplicate user reports per (reporter_hash || id, outcome)
  const seenWorkedHash = new Set<string>();
  const workedByFirmware = new Map<string, Set<string>>();
  const seenBroke = new Set<string>();
  const seenBricked = new Set<string>();
  let totalWorkedRecorded = 0;
  let hashedWorkedDistinct = 0;
  const userBreakDetails: string[] = [];

  for (const r of reportRows) {
    const dedupeActor = r.reporter_hash ? `h:${r.reporter_hash}` : `id:${r.id}`;
    if (r.outcome === "worked") {
      if (r.reporter_hash) {
        if (!seenWorkedHash.has(dedupeActor)) {
          seenWorkedHash.add(dedupeActor);
          hashedWorkedDistinct += 1;
          totalWorkedRecorded += 1;
          const fw = (r.firmware || "unspecified").toLowerCase().trim();
          if (!workedByFirmware.has(fw)) workedByFirmware.set(fw, new Set());
          workedByFirmware.get(fw)!.add(dedupeActor);
        }
      } else {
        totalWorkedRecorded += 1;
      }
    } else if (r.outcome === "broke_something") {
      if (!seenBroke.has(dedupeActor)) {
        seenBroke.add(dedupeActor);
        if (r.breakage_details) {
          userBreakDetails.push(r.breakage_details);
          breakReasons.push(`User report: ${r.breakage_details}`);
        }
      }
    } else if (r.outcome === "bricked") {
      if (!seenBricked.has(dedupeActor)) {
        seenBricked.add(dedupeActor);
        if (r.breakage_details) {
          userBreakDetails.push(`BRICKED: ${r.breakage_details}`);
          breakReasons.push(`User brick report: ${r.breakage_details}`);
        }
      }
    }
  }

  const UB = seenBroke.size;
  const UR = seenBricked.size;
  // Independent firmware-matched worked count for settlement
  let maxFirmwareMatchedWorked = 0;
  for (const set of workedByFirmware.values()) {
    if (set.size > maxFirmwareMatchedWorked) maxFirmwareMatchedWorked = set.size;
  }
  const UW = hashedWorkedDistinct;

  // Apply user report weights
  const workedWeight = Math.min(1.0, hashedWorkedDistinct * 0.5) +
    (maxFirmwareMatchedWorked >= 2 ? (maxFirmwareMatchedWorked - 2) * 0.5 : 0);
  weightedScore += workedWeight;
  weightedScore += UB * -1.5;
  weightedScore += UR * -10.0;
  weightedScore = round2(weightedScore);

  const N = C + H;
  const totalSources = S + N;
  const hasPos = S >= 1;
  const hasNeg = N >= 1 || UB >= 1 || UR >= 1;
  const hasCatastrophic = B >= 1 || UR >= 1;

  let conflictStatus: ConflictStatus = "single_source_unverified";
  let effectiveRisk: RiskLevel = "caution";
  let resolutionReason = "";

  // Exact Priority 1..11 deterministic state machine from PRODUCT_SPEC.md
  if (UR >= 1 && S === 0) {
    conflictStatus = "settled_do_not_touch";
    effectiveRisk = "do_not_touch";
    resolutionReason = `User-reported brick (${UR} report${UR > 1 ? "s" : ""}); hard stop.`;
  } else if (hasCatastrophic && hasPos) {
    conflictStatus = "unresolved_conflict";
    effectiveRisk = "do_not_touch";
    resolutionReason = `Safety lock: ${S} source(s) mark safe, but bootloop/brick reported (bootloop=${B}, bricked=${UR}). Blocked as do_not_touch.`;
  } else if (B >= 2 && S === 0) {
    conflictStatus = "settled_do_not_touch";
    effectiveRisk = "do_not_touch";
    resolutionReason = `${B} independent sources report bootloop with zero safe claims.`;
  } else if (B === 1 && S === 0 && H === 1 && C === 0) {
    conflictStatus = "single_source_unverified";
    effectiveRisk = "do_not_touch";
    resolutionReason = "Single bootloop report; precautionary do_not_touch floor applied.";
  } else if (hasPos && hasNeg) {
    // Priority 5: Non-catastrophic conflict + settlement rules
    if (H >= 2 && weightedScore <= -2.0) {
      conflictStatus = "settled_do_not_touch";
      effectiveRisk = "do_not_touch";
      resolutionReason = `Corroborated never_touch (${H} sources, score=${weightedScore}) outweighs ${S} safe claim(s).`;
    } else if (N + UB >= 2 && N + UB > S && weightedScore <= -1.0) {
      conflictStatus = "settled_risky";
      effectiveRisk = "risky";
      resolutionReason = `Negative evidence (${N} source(s), ${UB} user breakage report(s), score=${weightedScore}) outweighs ${S} safe claim(s).`;
    } else if (
      H === 0 &&
      B === 0 &&
      UR === 0 &&
      UB === 0 &&
      ((S >= 3 && weightedScore >= 2.0) ||
        (S >= 1 && maxFirmwareMatchedWorked >= 2 && weightedScore >= 1.5))
    ) {
      conflictStatus = "settled_safe";
      effectiveRisk = "caution";
      resolutionReason =
        S >= 3 && weightedScore >= 2.0
          ? `Settled by ${S} corroborating safe sources (score=${weightedScore}) over mild caution; kept at caution for transparency.`
          : `Settled by ${maxFirmwareMatchedWorked} independent firmware-matched worked user reports (score=${weightedScore}); kept at caution for transparency.`;
    } else {
      conflictStatus = "unresolved_conflict";
      effectiveRisk = "risky";
      resolutionReason = `Unresolved conflict: ${S} safe source(s) vs ${N} negative source(s) and ${UB} user breakage report(s). Flagged risky until settled.`;
    }
  } else if (totalSources === 1 && UB === 0 && UR === 0) {
    conflictStatus = "single_source_unverified";
    if (S === 1) {
      effectiveRisk = "safe";
      resolutionReason = "Single source marks safe; unverified until a 2nd independent source corroborates.";
    } else if (cautionOnlyCount === 1) {
      effectiveRisk = "caution";
      resolutionReason = "Single source marks caution; unverified.";
    } else if (breaksFeatureCount === 1) {
      effectiveRisk = "risky";
      resolutionReason = "Single source reports feature breakage; marked risky.";
    } else {
      effectiveRisk = "do_not_touch";
      resolutionReason = "Single source marks never_touch; precautionary do_not_touch.";
    }
  } else if (S === 0 && (H >= 2 || (H >= 1 && UB >= 1))) {
    conflictStatus = "settled_do_not_touch";
    effectiveRisk = "do_not_touch";
    resolutionReason = `Corroborated never_touch (${H} hard negative source(s), ${UB} user breakage report(s)).`;
  } else if (S === 0 && (C >= 2 || UB >= 2 || (C >= 1 && UB >= 1))) {
    conflictStatus = "settled_risky";
    effectiveRisk =
      cautionOnlyCount === C && breaksFeatureCount === 0 && UB === 0 ? "caution" : "risky";
    resolutionReason = `Corroborated caution/breakage (${C} source(s), ${UB} user breakage report(s)).`;
  } else if (S >= 2 && N === 0 && UB === 0 && UR === 0) {
    conflictStatus = "settled_safe";
    effectiveRisk = "safe";
    resolutionReason = `${S} independent sources agree safe with zero negative evidence.`;
  } else if (S === 0 && N === 0 && UB >= 1) {
    conflictStatus = "unresolved_conflict";
    effectiveRisk = "risky";
    resolutionReason = `Unknown package received ${UB} user breakage report(s); flagged risky.`;
  } else if (S === 0 && N === 0 && UW >= 2) {
    conflictStatus = "settled_safe";
    effectiveRisk = "safe";
    resolutionReason = `${UW} independent users reported worked with zero failures.`;
  } else {
    conflictStatus = "single_source_unverified";
    effectiveRisk = "caution";
    resolutionReason = "Insufficient corroborated evidence.";
  }

  const dominantBreaksWhat = breakReasons.find((s) => s.trim().length > 0) || "";
  const conflictSummary = {
    safe_votes: safeVotes,
    negative_votes: negativeVotes,
    user_outcomes: {
      worked: totalWorkedRecorded,
      worked_independent_hashed: UW,
      broke_something: UB,
      bricked: UR,
      details: userBreakDetails.slice(0, 10),
    },
    disagreement_axis:
      hasPos && hasNeg ? (hasCatastrophic ? "catastrophic_bootloop_or_brick" : "firmware_or_feature_breakage") : "none",
  };

  db.prepare(
    `INSERT INTO package_consensus (
       package_id, platform, device_scope, conflict_status, effective_risk,
       distinct_source_count, safe_source_count, caution_source_count,
       hard_neg_source_count, bootloop_source_count,
       user_worked_count, user_broke_count, user_bricked_count,
       weighted_score, dominant_breaks_what, conflict_summary_json,
       resolution_reason, last_recomputed_at
     ) VALUES (
       ?, ?, ?, ?, ?,
       ?, ?, ?,
       ?, ?,
       ?, ?, ?,
       ?, ?, ?,
       ?, strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
     )
     ON CONFLICT(package_id, platform, device_scope) DO UPDATE SET
       conflict_status       = excluded.conflict_status,
       effective_risk        = excluded.effective_risk,
       distinct_source_count = excluded.distinct_source_count,
       safe_source_count     = excluded.safe_source_count,
       caution_source_count  = excluded.caution_source_count,
       hard_neg_source_count = excluded.hard_neg_source_count,
       bootloop_source_count = excluded.bootloop_source_count,
       user_worked_count     = excluded.user_worked_count,
       user_broke_count      = excluded.user_broke_count,
       user_bricked_count    = excluded.user_bricked_count,
       weighted_score        = excluded.weighted_score,
       dominant_breaks_what  = excluded.dominant_breaks_what,
       conflict_summary_json = excluded.conflict_summary_json,
       resolution_reason     = excluded.resolution_reason,
       last_recomputed_at    = excluded.last_recomputed_at`,
  ).run(
    packageId,
    platform,
    deviceScope,
    conflictStatus,
    effectiveRisk,
    totalSources,
    S,
    C,
    H,
    B,
    totalWorkedRecorded,
    UB,
    UR,
    weightedScore,
    dominantBreaksWhat,
    JSON.stringify(conflictSummary),
    resolutionReason,
  );

  const row = db
    .prepare(
      `SELECT * FROM package_consensus WHERE package_id = ? AND platform = ? AND device_scope = ?`,
    )
    .get(packageId, platform, deviceScope);
  return row ? toPlain<ConsensusRow>(row) : null;
}

export function recomputeAllConsensus(db: DatabaseSync): number {
  const keys = db
    .prepare(
      `SELECT DISTINCT package_id, platform, device_scope FROM package_evidence
       UNION
       SELECT DISTINCT json_each.value AS package_id, r.platform, r.device_scope
       FROM user_reports r, json_each(r.package_ids_json)`,
    )
    .all()
    .map((r) => toPlain<{ package_id: string; platform: PlatformId; device_scope: string }>(r));

  let count = 0;
  for (const k of keys) {
    if (recomputePackageConsensus(db, k.package_id, k.platform, k.device_scope)) {
      count += 1;
    }
  }
  return count;
}

export interface AuditedPackage {
  package_id: string;
  found: boolean;
  conflict_status: ConflictStatus | "unknown";
  effective_risk: RiskLevel | "unknown";
  unverified: boolean;
  inherited_from?: string;
  distinct_source_count: number;
  safe_source_count: number;
  caution_source_count: number;
  hard_neg_source_count: number;
  bootloop_source_count: number;
  user_worked_count: number;
  user_broke_count: number;
  user_bricked_count: number;
  dominant_breaks_what: string;
  resolution_reason: string;
  conflict_summary?: Record<string, unknown>;
}

export function lookupPackageAudit(
  db: DatabaseSync,
  packageId: string,
  platform: PlatformId,
  deviceScope: string,
): AuditedPackage {
  const fetchScope = (p: PlatformId, scope: string): ConsensusRow | null => {
    const r = db
      .prepare(
        `SELECT * FROM package_consensus WHERE package_id = ? AND platform = ? AND device_scope = ?`,
      )
      .get(packageId, p, scope);
    return r ? toPlain<ConsensusRow>(r) : null;
  };

  const exact = deviceScope !== "all" ? fetchScope(platform, deviceScope) : null;
  const platWide = fetchScope(platform, "all");
  const generic = platform !== "android_generic" ? fetchScope("android_generic", "all") : null;

  const primary = exact || platWide || generic;
  if (!primary) {
    return {
      package_id: packageId,
      found: false,
      conflict_status: "unknown",
      effective_risk: "unknown",
      unverified: true,
      distinct_source_count: 0,
      safe_source_count: 0,
      caution_source_count: 0,
      hard_neg_source_count: 0,
      bootloop_source_count: 0,
      user_worked_count: 0,
      user_broke_count: 0,
      user_bricked_count: 0,
      dominant_breaks_what: "",
      resolution_reason: "Not yet in grabb database. Skip or dry-run carefully and call report_outcome after testing.",
    };
  }

  let chosen = primary;
  let inheritedFrom: string | undefined =
    exact ? undefined : platWide ? `${platform}/all` : "android_generic/all";

  // Conservative merge: exact device safe claim must NEVER hide a higher-severity platform-wide warning/conflict
  const overlays: Array<{ row: ConsensusRow | null; label: string }> = [
    { row: platWide, label: `${platform}/all` },
    { row: generic, label: "android_generic/all" },
  ];

  let effectiveRisk: RiskLevel = chosen.effective_risk;
  let conflictStatus: ConflictStatus = chosen.conflict_status;
  let dominantBreaks = chosen.dominant_breaks_what;
  let resolutionReason = chosen.resolution_reason;
  let summary = JSON.parse(chosen.conflict_summary_json || "{}") as Record<string, unknown>;

  for (const ov of overlays) {
    if (!ov.row || ov.row.id === chosen.id) continue;
    const ovHigherRisk = RISK_RANK[ov.row.effective_risk] > RISK_RANK[effectiveRisk];
    const ovConflict =
      ov.row.conflict_status === "unresolved_conflict" &&
      conflictStatus !== "unresolved_conflict" &&
      effectiveRisk !== "do_not_touch";

    if (ovHigherRisk || ovConflict) {
      effectiveRisk = ovHigherRisk ? ov.row.effective_risk : effectiveRisk;
      if (ov.row.conflict_status === "unresolved_conflict" || ovHigherRisk) {
        conflictStatus = ov.row.conflict_status;
      }
      if (!dominantBreaks && ov.row.dominant_breaks_what) {
        dominantBreaks = ov.row.dominant_breaks_what;
      }
      resolutionReason = `${resolutionReason} [Conservative overlay from ${ov.label}: ${ov.row.resolution_reason}]`;
      inheritedFrom = ov.label;
      summary = {
        ...summary,
        inherited_overlay: {
          scope: ov.label,
          effective_risk: ov.row.effective_risk,
          conflict_status: ov.row.conflict_status,
          details: JSON.parse(ov.row.conflict_summary_json || "{}"),
        },
      };
    }
  }

  return {
    package_id: packageId,
    found: true,
    conflict_status: conflictStatus,
    effective_risk: effectiveRisk,
    unverified: conflictStatus === "single_source_unverified",
    ...(inheritedFrom ? { inherited_from: inheritedFrom } : {}),
    distinct_source_count: chosen.distinct_source_count,
    safe_source_count: chosen.safe_source_count,
    caution_source_count: chosen.caution_source_count,
    hard_neg_source_count: chosen.hard_neg_source_count,
    bootloop_source_count: chosen.bootloop_source_count,
    user_worked_count: chosen.user_worked_count,
    user_broke_count: chosen.user_broke_count,
    user_bricked_count: chosen.user_bricked_count,
    dominant_breaks_what: dominantBreaks,
    resolution_reason: resolutionReason,
    conflict_summary: summary,
  };
}

export function recomputeAffectedProcedures(
  db: DatabaseSync,
  platform: PlatformId,
  deviceScope: string,
  affectedPackages: string[],
  procedureSlug?: string,
  reportedOutcome?: UserOutcome,
): string[] {
  const procRows = db
    .prepare(
      `SELECT id, slug, platform, device_scope, packages_to_disable_json, risk_level, source_links_json
       FROM procedures
       WHERE (platform = ? AND (device_scope = ? OR device_scope = 'all'))
          OR (? IS NOT NULL AND slug = ?)`,
    )
    .all(platform, deviceScope, procedureSlug ?? null, procedureSlug ?? null)
    .map((r) =>
      toPlain<{
        id: number;
        slug: string;
        platform: PlatformId;
        device_scope: string;
        packages_to_disable_json: string;
        risk_level: RiskLevel;
        source_links_json: string;
      }>(r),
    );

  const affectedSet = new Set(affectedPackages);
  const escalatedSlugs: string[] = [];

  for (const proc of procRows) {
    const pkgItems = JSON.parse(proc.packages_to_disable_json || "[]") as Array<{
      package_id?: string;
    }>;
    const pkgIds = pkgItems.map((p) => p.package_id).filter((x): x is string => Boolean(x));
    const overlaps =
      (procedureSlug && proc.slug === procedureSlug) ||
      pkgIds.some((id) => affectedSet.has(id));
    if (!overlaps) continue;

    let highestRisk: RiskLevel = "safe";
    let settledSafeCount = 0;
    let unresolvedCount = 0;
    let doNotTouchCount = 0;
    let totalWorked = 0;

    for (const pkgId of pkgIds) {
      const audit = lookupPackageAudit(db, pkgId, proc.platform, proc.device_scope);
      if (!audit.found) continue;
      const eff = audit.effective_risk as RiskLevel;
      if (RISK_RANK[eff] > RISK_RANK[highestRisk]) {
        highestRisk = eff;
      }
      if (audit.conflict_status === "settled_safe") settledSafeCount += 1;
      if (audit.conflict_status === "unresolved_conflict") unresolvedCount += 1;
      if (eff === "do_not_touch") doNotTouchCount += 1;
      totalWorked += audit.user_worked_count;
    }

    if (unresolvedCount > 0 && highestRisk !== "do_not_touch") {
      highestRisk = "conflict_flagged";
    }

    const priorProcOutcomes = db
      .prepare(
        `SELECT
           SUM(CASE WHEN outcome = 'bricked' THEN 1 ELSE 0 END) AS bricked,
           SUM(CASE WHEN outcome = 'broke_something' THEN 1 ELSE 0 END) AS broke
         FROM user_reports
         WHERE procedure_slug = ?`,
      )
      .get(proc.slug) as { bricked: number | null; broke: number | null };

    if ((priorProcOutcomes.bricked || 0) > 0 || reportedOutcome === "bricked") {
      highestRisk = "do_not_touch";
    } else if (
      ((priorProcOutcomes.broke || 0) > 0 || reportedOutcome === "broke_something") &&
      RISK_RANK[highestRisk] < RISK_RANK.conflict_flagged
    ) {
      highestRisk = "conflict_flagged";
    }

    const sources = JSON.parse(proc.source_links_json || "[]") as unknown[];
    const base = Math.min(1.0, 0.3 * sources.length);
    const settledRatio = settledSafeCount / Math.max(1, pkgIds.length);
    const conflictPenalty = 0.25 * unresolvedCount + 0.5 * doNotTouchCount;
    const userBonus = Math.min(0.15, 0.05 * totalWorked);
    const confidence = Math.max(
      0.0,
      Math.min(1.0, round2(0.45 * base + 0.45 * settledRatio + userBonus - conflictPenalty)),
    );

    if (RISK_RANK[highestRisk] > RISK_RANK[proc.risk_level]) {
      escalatedSlugs.push(proc.slug);
    }

    db.prepare(
      `UPDATE procedures
       SET risk_level = ?, confidence_score = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
       WHERE id = ?`,
    ).run(highestRisk, confidence, proc.id);
  }

  return escalatedSlugs;
}

export interface DeviceResolution {
  matched: boolean;
  confidence: "high" | "medium" | "low";
  device: string;
  device_scope: string;
  platform: PlatformId;
  brand: string;
  firmware_families: string[];
  high_level_pitfalls: string[];
}

export function resolveDevice(db: DatabaseSync, query: string): DeviceResolution {
  const q = query.trim();
  const qLower = q.toLowerCase();

  const allDevices = db
    .prepare(`SELECT * FROM devices ORDER BY id ASC`)
    .all()
    .map((r) =>
      toPlain<{
        id: number;
        device_scope: string;
        display_name: string;
        brand: string;
        platform: PlatformId;
        aliases_json: string;
        firmware_families_json: string;
        pitfalls_json: string;
      }>(r),
    );

  // 1. Exact scope, display_name, or alias match (longest alias wins)
  let bestExact: { dev: (typeof allDevices)[number]; len: number } | null = null;
  for (const dev of allDevices) {
    const candidates = [
      dev.device_scope.replace(/_/g, " "),
      dev.device_scope,
      dev.display_name,
      ...(JSON.parse(dev.aliases_json || "[]") as string[]),
    ];
    for (const c of candidates) {
      const cl = c.toLowerCase().trim();
      if (!cl) continue;
      if (qLower === cl || qLower.includes(cl)) {
        if (!bestExact || cl.length > bestExact.len) {
          bestExact = { dev, len: cl.length };
        }
      }
    }
  }
  if (bestExact) {
    const d = bestExact.dev;
    return {
      matched: true,
      confidence: "high",
      device: d.display_name,
      device_scope: d.device_scope,
      platform: d.platform,
      brand: d.brand,
      firmware_families: JSON.parse(d.firmware_families_json || "[]"),
      high_level_pitfalls: JSON.parse(d.pitfalls_json || "[]"),
    };
  }

  // Infer explicit platform hint if obvious in query
  let inferredPlatform: PlatformId | null = null;
  let inferredBrand = "generic";
  if (/fire\s*(tv|stick|os|cube)|insignia\s+fire|toshiba\s+fire/i.test(q)) {
    inferredPlatform = "fire_tv";
    inferredBrand = "amazon";
  } else if (/google\s*tv|chromecast|tcl|bravia|hisense|onn/i.test(q)) {
    inferredPlatform = "google_tv";
    inferredBrand = /tcl/i.test(q)
      ? "tcl"
      : /bravia|sony/i.test(q)
        ? "sony"
        : /hisense/i.test(q)
          ? "hisense"
          : /onn/i.test(q)
            ? "onn"
            : "google";
  } else if (/android\s*tv|shield|mi\s*box|xiaomi\s*tv/i.test(q)) {
    inferredPlatform = "android_tv";
    inferredBrand = /shield|nvidia/i.test(q) ? "nvidia" : /xiaomi|mi\s*box/i.test(q) ? "xiaomi" : "google";
  } else if (/samsung|galaxy|one\s*ui/i.test(q)) {
    inferredPlatform = "samsung_oneui";
    inferredBrand = "samsung";
  } else if (/xiaomi|redmi|poco|hyperos|miui/i.test(q)) {
    inferredPlatform = "xiaomi_hyperos";
    inferredBrand = "xiaomi";
  }

  // 2. FTS5 search on devices_fts (filtering out generic stopword-only cross-platform mismatches)
  const ftsQuery = sanitizeFtsQuery(
    q
      .replace(/\b(tv|android|phone|tablet|device|smart|4k|pro|max|plus|ultra)\b/gi, " ")
      .trim() || q,
  );
  if (ftsQuery) {
    try {
      const ftsHits = db
        .prepare(
          `SELECT d.*
           FROM devices_fts f
           JOIN devices d ON d.id = f.rowid
           WHERE devices_fts MATCH ?
           ORDER BY bm25(devices_fts)
           LIMIT 5`,
        )
        .all(ftsQuery)
        .map((r) => toPlain<(typeof allDevices)[number]>(r));

      const ftsHit = inferredPlatform
        ? ftsHits.find((d) => d.platform === inferredPlatform)
        : ftsHits[0];

      if (ftsHit) {
        return {
          matched: true,
          confidence: "medium",
          device: ftsHit.display_name,
          device_scope: ftsHit.device_scope,
          platform: ftsHit.platform,
          brand: ftsHit.brand,
          firmware_families: JSON.parse(ftsHit.firmware_families_json || "[]"),
          high_level_pitfalls: JSON.parse(ftsHit.pitfalls_json || "[]"),
        };
      }
    } catch {
      // Fall through to heuristic
    }
  }

  // 3. Heuristic platform fallback
  return {
    matched: false,
    confidence: "low",
    device: q,
    device_scope: "all",
    platform: inferredPlatform || "android_generic",
    brand: inferredBrand,
    firmware_families: [],
    high_level_pitfalls: [
      "Exact model not found in devices catalog; falling back to platform-wide consensus rules.",
    ],
  };
}
