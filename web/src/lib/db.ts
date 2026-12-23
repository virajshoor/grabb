import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

export type PlatformId =
  | "android_tv"
  | "google_tv"
  | "fire_tv"
  | "samsung_oneui"
  | "xiaomi_hyperos"
  | "android_generic";

export type RiskLevel =
  | "safe"
  | "caution"
  | "risky"
  | "conflict_flagged"
  | "do_not_touch";

export type ConflictStatus =
  | "settled_safe"
  | "settled_risky"
  | "settled_do_not_touch"
  | "unresolved_conflict"
  | "single_source_unverified";

export type Verdict =
  | "safe"
  | "caution"
  | "never_touch"
  | "causes_bootloop"
  | "breaks_feature";

export type SourceType =
  | "github_list"
  | "github_issue"
  | "xda_thread"
  | "reddit_thread"
  | "reddit_wiki"
  | "measured_db"
  | "tech_blog"
  | "oem_doc"
  | "qa_thread";

export type UserOutcome = "worked" | "broke_something" | "bricked";

export const RISK_RANK: Record<RiskLevel, number> = {
  safe: 1,
  caution: 2,
  risky: 3,
  conflict_flagged: 4,
  do_not_touch: 5,
};

const SOURCE_TRUST_WEIGHT: Record<SourceType, number> = {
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

export function toPlain<T>(row: unknown): T {
  return Object.assign({}, row) as T;
}

export function withTransaction<T>(db: DatabaseSync, fn: () => T): T {
  db.exec("BEGIN IMMEDIATE;");
  try {
    const res = fn();
    db.exec("COMMIT;");
    return res;
  } catch (err) {
    try {
      db.exec("ROLLBACK;");
    } catch {
      // ignore if already rolled back
    }
    throw err;
  }
}

export function resolveLiveDbPath(): string {
  const envPath = process.env.GRABB_DB_PATH?.trim();
  if (envPath) return path.resolve(envPath);
  return path.resolve(process.cwd(), "..", "data", "grabb.db");
}

export function resolveSeedDbPath(): string {
  const envPath = process.env.GRABB_SEED_DB_PATH?.trim();
  if (envPath) return path.resolve(envPath);
  const candidates = [
    path.resolve(process.cwd(), "data", "grabb.db"),
    path.resolve(process.cwd(), "..", "data", "grabb.db"),
    "/app/data/grabb.db",
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return candidates[0];
}

const CORPUS_SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS schema_migrations (
  version     INTEGER PRIMARY KEY,
  applied_at  TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  description TEXT    NOT NULL
);

CREATE TABLE IF NOT EXISTS devices (
  id                     INTEGER PRIMARY KEY AUTOINCREMENT,
  device_scope           TEXT    NOT NULL UNIQUE,
  display_name           TEXT    NOT NULL,
  brand                  TEXT    NOT NULL,
  platform               TEXT    NOT NULL CHECK (platform IN (
                           'android_tv', 'google_tv', 'fire_tv',
                           'samsung_oneui', 'xiaomi_hyperos', 'android_generic'
                         )),
  aliases_json           TEXT    NOT NULL DEFAULT '[]'
                         CHECK (json_valid(aliases_json) AND json_type(aliases_json) = 'array'),
  firmware_families_json TEXT    NOT NULL DEFAULT '[]'
                         CHECK (json_valid(firmware_families_json) AND json_type(firmware_families_json) = 'array'),
  pitfalls_json          TEXT    NOT NULL DEFAULT '[]'
                         CHECK (json_valid(pitfalls_json) AND json_type(pitfalls_json) = 'array'),
  updated_at             TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE IF NOT EXISTS sources (
  url               TEXT    PRIMARY KEY,
  domain            TEXT    NOT NULL,
  source_type       TEXT    NOT NULL CHECK (source_type IN (
                      'github_list', 'github_issue', 'xda_thread', 'reddit_thread',
                      'reddit_wiki', 'measured_db', 'tech_blog', 'oem_doc', 'qa_thread'
                    )),
  trust_weight      REAL    NOT NULL CHECK (trust_weight > 0 AND trust_weight <= 2.0),
  title             TEXT    NOT NULL DEFAULT '',
  published_date    TEXT    NOT NULL DEFAULT '',
  fetched_at        TEXT    NOT NULL DEFAULT '',
  body_sha256       TEXT    NOT NULL DEFAULT '',
  section           TEXT    NOT NULL DEFAULT '',
  syndication_group TEXT    NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS procedures (
  id                           INTEGER PRIMARY KEY AUTOINCREMENT,
  slug                         TEXT    NOT NULL UNIQUE,
  device                       TEXT    NOT NULL,
  device_scope                 TEXT    NOT NULL DEFAULT 'all',
  platform                     TEXT    NOT NULL CHECK (platform IN (
                                 'android_tv', 'google_tv', 'fire_tv',
                                 'samsung_oneui', 'xiaomi_hyperos', 'android_generic'
                               )),
  firmware_range               TEXT    NOT NULL DEFAULT 'unspecified',
  method                       TEXT    NOT NULL CHECK (method IN (
                                 'adb_disable', 'adb_uninstall_user0', 'launcher_replace',
                                 'ota_block', 'ad_telemetry_removal', 'rollback', 'recovery'
                               )),
  packages_to_disable_json     TEXT    NOT NULL DEFAULT '[]'
                               CHECK (json_valid(packages_to_disable_json) AND json_type(packages_to_disable_json) = 'array'),
  packages_never_to_touch_json TEXT    NOT NULL DEFAULT '[]'
                               CHECK (json_valid(packages_never_to_touch_json) AND json_type(packages_never_to_touch_json) = 'array'),
  risk_level                   TEXT    NOT NULL CHECK (risk_level IN (
                                 'safe', 'caution', 'risky', 'conflict_flagged', 'do_not_touch'
                               )),
  rollback_steps_json          TEXT    NOT NULL DEFAULT '[]'
                               CHECK (json_valid(rollback_steps_json) AND json_type(rollback_steps_json) = 'array'),
  known_breakages_json         TEXT    NOT NULL DEFAULT '[]'
                               CHECK (json_valid(known_breakages_json) AND json_type(known_breakages_json) = 'array'),
  source_links_json            TEXT    NOT NULL DEFAULT '[]'
                               CHECK (json_valid(source_links_json) AND json_type(source_links_json) = 'array'),
  last_verified_date           TEXT    NOT NULL DEFAULT '',
  confidence_score             REAL    NOT NULL DEFAULT 0.0 CHECK (confidence_score >= 0.0 AND confidence_score <= 1.0),
  origin                       TEXT    NOT NULL DEFAULT 'curated' CHECK (origin IN ('curated', 'user')),
  updated_at                   TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE IF NOT EXISTS package_evidence (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  package_id    TEXT    NOT NULL,
  device        TEXT    NOT NULL DEFAULT 'All',
  device_scope  TEXT    NOT NULL DEFAULT 'all',
  platform      TEXT    NOT NULL CHECK (platform IN (
                  'android_tv', 'google_tv', 'fire_tv',
                  'samsung_oneui', 'xiaomi_hyperos', 'android_generic'
                )),
  firmware_hint TEXT    NOT NULL DEFAULT 'unspecified',
  verdict       TEXT    NOT NULL CHECK (verdict IN (
                  'safe', 'caution', 'never_touch', 'causes_bootloop', 'breaks_feature'
                )),
  breaks_what   TEXT    NOT NULL DEFAULT '',
  source_url    TEXT    NOT NULL REFERENCES sources(url) ON UPDATE CASCADE,
  source_type   TEXT    NOT NULL CHECK (source_type IN (
                  'github_list', 'github_issue', 'xda_thread', 'reddit_thread',
                  'reddit_wiki', 'measured_db', 'tech_blog', 'oem_doc', 'qa_thread'
                )),
  source_date   TEXT    NOT NULL DEFAULT '',
  excerpt       TEXT    NOT NULL DEFAULT '',
  UNIQUE (package_id, platform, device_scope, source_url)
);

CREATE TABLE IF NOT EXISTS package_consensus (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  package_id            TEXT    NOT NULL,
  platform              TEXT    NOT NULL CHECK (platform IN (
                          'android_tv', 'google_tv', 'fire_tv',
                          'samsung_oneui', 'xiaomi_hyperos', 'android_generic'
                        )),
  device_scope          TEXT    NOT NULL DEFAULT 'all',
  conflict_status       TEXT    NOT NULL CHECK (conflict_status IN (
                          'settled_safe', 'settled_risky', 'settled_do_not_touch',
                          'unresolved_conflict', 'single_source_unverified'
                        )),
  effective_risk        TEXT    NOT NULL CHECK (effective_risk IN (
                          'safe', 'caution', 'risky', 'conflict_flagged', 'do_not_touch'
                        )),
  distinct_source_count INTEGER NOT NULL DEFAULT 0,
  safe_source_count     INTEGER NOT NULL DEFAULT 0,
  caution_source_count  INTEGER NOT NULL DEFAULT 0,
  hard_neg_source_count INTEGER NOT NULL DEFAULT 0,
  bootloop_source_count INTEGER NOT NULL DEFAULT 0,
  user_worked_count     INTEGER NOT NULL DEFAULT 0,
  user_broke_count      INTEGER NOT NULL DEFAULT 0,
  user_bricked_count    INTEGER NOT NULL DEFAULT 0,
  weighted_score        REAL    NOT NULL DEFAULT 0.0,
  dominant_breaks_what  TEXT    NOT NULL DEFAULT '',
  conflict_summary_json TEXT    NOT NULL DEFAULT '{}'
                        CHECK (json_valid(conflict_summary_json) AND json_type(conflict_summary_json) = 'object'),
  resolution_reason     TEXT    NOT NULL DEFAULT '',
  last_recomputed_at    TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  UNIQUE (package_id, platform, device_scope)
);

CREATE TABLE IF NOT EXISTS user_reports (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at          TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  device              TEXT    NOT NULL,
  device_scope        TEXT    NOT NULL DEFAULT 'all',
  platform            TEXT    NOT NULL CHECK (platform IN (
                        'android_tv', 'google_tv', 'fire_tv',
                        'samsung_oneui', 'xiaomi_hyperos', 'android_generic'
                      )),
  firmware            TEXT    NOT NULL DEFAULT 'unspecified',
  procedure_slug      TEXT    NULL REFERENCES procedures(slug) ON DELETE SET NULL,
  package_ids_json    TEXT    NOT NULL
                      CHECK (json_valid(package_ids_json) AND json_type(package_ids_json) = 'array'),
  outcome             TEXT    NOT NULL CHECK (outcome IN ('worked', 'broke_something', 'bricked')),
  breakage_details    TEXT    NOT NULL DEFAULT '',
  recovery_steps_used TEXT    NOT NULL DEFAULT '',
  reporter_hash       TEXT    NOT NULL DEFAULT ''
);
`;

// App/user tables cleanly separated from corpus tables (never touched by reseed)
const APP_SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS users (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  clerk_user_id TEXT    NOT NULL UNIQUE,
  email         TEXT    NOT NULL DEFAULT '',
  is_paid       INTEGER NOT NULL DEFAULT 0 CHECK (is_paid IN (0, 1)),
  paid_note     TEXT    NOT NULL DEFAULT '',
  paid_since    TEXT    NULL,
  created_at    TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at    TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE IF NOT EXISTS api_keys (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id      INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name         TEXT    NOT NULL DEFAULT 'Default key',
  key_prefix   TEXT    NOT NULL,
  key_hash     TEXT    NOT NULL UNIQUE,
  created_at   TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  last_used_at TEXT    NULL,
  revoked_at   TEXT    NULL
);

CREATE TABLE IF NOT EXISTS report_jobs (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  report_id      INTEGER NOT NULL UNIQUE REFERENCES user_reports(id) ON DELETE CASCADE,
  status         TEXT    NOT NULL DEFAULT 'pending'
                 CHECK (status IN ('pending', 'processing', 'done', 'failed')),
  attempts       INTEGER NOT NULL DEFAULT 0,
  max_attempts   INTEGER NOT NULL DEFAULT 5,
  next_run_at    TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  last_error     TEXT    NOT NULL DEFAULT '',
  result_json    TEXT    NOT NULL DEFAULT '{}',
  created_at     TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at     TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_users_clerk_id      ON users(clerk_user_id);
CREATE INDEX IF NOT EXISTS idx_users_email         ON users(email);
CREATE INDEX IF NOT EXISTS idx_api_keys_user_id    ON api_keys(user_id);
CREATE INDEX IF NOT EXISTS idx_api_keys_hash       ON api_keys(key_hash);
CREATE INDEX IF NOT EXISTS idx_report_jobs_status  ON report_jobs(status, next_run_at);

INSERT OR IGNORE INTO schema_migrations (version, description)
VALUES (2, 'Add hosted web app tables: users, api_keys, report_jobs');
`;

const globalForDb = globalThis as unknown as {
  __grabbDb?: DatabaseSync;
  __grabbDbPath?: string;
};

export function bootstrapLiveDbIfNeeded(livePath: string, seedPath: string): void {
  if (livePath === ":memory:") return;
  fs.mkdirSync(path.dirname(livePath), { recursive: true });
  if (!fs.existsSync(livePath) && seedPath && seedPath !== livePath && fs.existsSync(seedPath)) {
    const tmpPath = `${livePath}.bootstrapping.${process.pid}`;
    fs.copyFileSync(seedPath, tmpPath);
    fs.renameSync(tmpPath, livePath);
    console.error(`[grabb-web] Bootstrapped live DB from seed: ${seedPath} -> ${livePath}`);
  }
}

export function getDb(): DatabaseSync {
  const livePath = resolveLiveDbPath();
  if (globalForDb.__grabbDb && globalForDb.__grabbDbPath === livePath) {
    return globalForDb.__grabbDb;
  }

  const seedPath = resolveSeedDbPath();
  bootstrapLiveDbIfNeeded(livePath, seedPath);

  const db = new DatabaseSync(livePath, {
    timeout: 5000,
    enableForeignKeyConstraints: true,
  });
  db.exec("PRAGMA busy_timeout = 5000;");
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA synchronous = NORMAL;");
  db.exec(CORPUS_SCHEMA_SQL);
  db.exec(APP_SCHEMA_SQL);

  globalForDb.__grabbDb = db;
  globalForDb.__grabbDbPath = livePath;
  return db;
}

export function platformToCategory(platform: PlatformId): "tv" | "phone" {
  if (platform === "android_tv" || platform === "google_tv" || platform === "fire_tv") {
    return "tv";
  }
  return "phone";
}

export function slugToDeviceScope(slug: string): string {
  return slug.trim().toLowerCase().replace(/-/g, "_");
}

export function deviceScopeToSlug(scope: string): string {
  return scope.trim().toLowerCase().replace(/_/g, "-");
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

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

/**
 * Exact deterministic consensus state machine matching root src/consensus.ts.
 */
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

  const grouped = new Map<string, EvidenceJoinRow>();
  for (const row of rawEv) {
    const key = row.syndication_group ? `syn:${row.syndication_group}` : `url:${row.source_url}`;
    const prev = grouped.get(key);
    if (
      !prev ||
      row.trust_weight > prev.trust_weight ||
      (row.trust_weight === prev.trust_weight &&
        VERDICT_SEVERITY[row.verdict] > VERDICT_SEVERITY[prev.verdict])
    ) {
      grouped.set(key, row);
    }
  }
  const ev = Array.from(grouped.values());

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
  let maxFirmwareMatchedWorked = 0;
  for (const set of workedByFirmware.values()) {
    if (set.size > maxFirmwareMatchedWorked) maxFirmwareMatchedWorked = set.size;
  }
  const UW = hashedWorkedDistinct;

  const workedWeight =
    Math.min(1.0, hashedWorkedDistinct * 0.5) +
    (maxFirmwareMatchedWorked >= 2 ? (maxFirmwareMatchedWorked - 2) * 0.5 : 0);
  weightedScore = round2(weightedScore + workedWeight + UB * -1.5 + UR * -10.0);

  const N = C + H;
  const totalSources = S + N;
  const hasPos = S >= 1;
  const hasNeg = N >= 1 || UB >= 1 || UR >= 1;
  const hasCatastrophic = B >= 1 || UR >= 1;

  let conflictStatus: ConflictStatus = "single_source_unverified";
  let effectiveRisk: RiskLevel = "caution";
  let resolutionReason = "";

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
          ? `Settled by ${S} corroborating safe sources (score=${weightedScore}) over mild caution.`
          : `Settled by ${maxFirmwareMatchedWorked} independent firmware-matched worked reports (score=${weightedScore}).`;
    } else {
      conflictStatus = "unresolved_conflict";
      effectiveRisk = "risky";
      resolutionReason = `Unresolved conflict: ${S} safe source(s) vs ${N} negative source(s) and ${UB} user breakage report(s).`;
    }
  } else if (totalSources === 1 && UB === 0 && UR === 0) {
    conflictStatus = "single_source_unverified";
    effectiveRisk =
      S === 1
        ? "safe"
        : cautionOnlyCount === 1
          ? "caution"
          : breaksFeatureCount === 1
            ? "risky"
            : "do_not_touch";
    resolutionReason = `Single source (${effectiveRisk}); unverified until a 2nd independent source corroborates.`;
  } else if (S === 0 && (H >= 2 || (H >= 1 && UB >= 1))) {
    conflictStatus = "settled_do_not_touch";
    effectiveRisk = "do_not_touch";
    resolutionReason = `Corroborated never_touch (${H} source(s), ${UB} breakage report(s)).`;
  } else if (S === 0 && (C >= 2 || UB >= 2 || (C >= 1 && UB >= 1))) {
    conflictStatus = "settled_risky";
    effectiveRisk =
      cautionOnlyCount === C && breaksFeatureCount === 0 && UB === 0 ? "caution" : "risky";
    resolutionReason = `Corroborated caution/breakage (${C} source(s), ${UB} breakage report(s)).`;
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
      hasPos && hasNeg
        ? hasCatastrophic
          ? "catastrophic_bootloop_or_brick"
          : "firmware_or_feature_breakage"
        : "none",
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
       ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
     )
     ON CONFLICT(package_id, platform, device_scope) DO UPDATE SET
       conflict_status = excluded.conflict_status,
       effective_risk = excluded.effective_risk,
       distinct_source_count = excluded.distinct_source_count,
       safe_source_count = excluded.safe_source_count,
       caution_source_count = excluded.caution_source_count,
       hard_neg_source_count = excluded.hard_neg_source_count,
       bootloop_source_count = excluded.bootloop_source_count,
       user_worked_count = excluded.user_worked_count,
       user_broke_count = excluded.user_broke_count,
       user_bricked_count = excluded.user_bricked_count,
       weighted_score = excluded.weighted_score,
       dominant_breaks_what = excluded.dominant_breaks_what,
       conflict_summary_json = excluded.conflict_summary_json,
       resolution_reason = excluded.resolution_reason,
       last_recomputed_at = excluded.last_recomputed_at`,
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

  const out = db
    .prepare(
      `SELECT * FROM package_consensus WHERE package_id = ? AND platform = ? AND device_scope = ?`,
    )
    .get(packageId, platform, deviceScope);
  return out ? toPlain<ConsensusRow>(out) : null;
}

export function recomputeAffectedProcedures(
  db: DatabaseSync,
  platform: PlatformId,
  deviceScope: string,
  affectedPackages: string[],
  procedureSlug?: string | null,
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
      (procedureSlug && proc.slug === procedureSlug) || pkgIds.some((id) => affectedSet.has(id));
    if (!overlaps) continue;

    let highestRisk: RiskLevel = "safe";
    let settledSafeCount = 0;
    let unresolvedCount = 0;
    let doNotTouchCount = 0;
    let totalWorked = 0;

    for (const pkgId of pkgIds) {
      const row =
        (db
          .prepare(
            `SELECT * FROM package_consensus WHERE package_id = ? AND platform = ? AND device_scope = ?`,
          )
          .get(pkgId, proc.platform, proc.device_scope) as ConsensusRow | undefined) ||
        (db
          .prepare(
            `SELECT * FROM package_consensus WHERE package_id = ? AND platform = ? AND device_scope = 'all'`,
          )
          .get(pkgId, proc.platform) as ConsensusRow | undefined);
      if (!row) continue;
      if (RISK_RANK[row.effective_risk] > RISK_RANK[highestRisk]) {
        highestRisk = row.effective_risk;
      }
      if (row.conflict_status === "settled_safe") settledSafeCount += 1;
      if (row.conflict_status === "unresolved_conflict") unresolvedCount += 1;
      if (row.effective_risk === "do_not_touch") doNotTouchCount += 1;
      totalWorked += row.user_worked_count;
    }

    if (unresolvedCount > 0 && highestRisk !== "do_not_touch") {
      highestRisk = "conflict_flagged";
    }
    if (reportedOutcome === "bricked") {
      highestRisk = "do_not_touch";
    } else if (
      reportedOutcome === "broke_something" &&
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
