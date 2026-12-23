import {
  type ConsensusRow,
  type PlatformId,
  type RiskLevel,
  deviceScopeToSlug,
  getDb,
  platformToCategory,
  slugToDeviceScope,
  toPlain,
} from "./db";

export interface DeviceRecord {
  id: number;
  device_scope: string;
  slug: string;
  display_name: string;
  brand: string;
  platform: PlatformId;
  category: "tv" | "phone";
  aliases: string[];
  firmware_families: string[];
  pitfalls: string[];
  updated_at: string;
}

export interface ProcedureSummary {
  id: number;
  slug: string;
  device: string;
  device_scope: string;
  device_slug: string;
  platform: PlatformId;
  category: "tv" | "phone";
  firmware_range: string;
  firmware_match_status: "exact_verified" | "closest_match" | "unverified_firmware";
  firmware_match_note: string;
  method: string;
  risk_level: RiskLevel;
  confidence_score: number;
  last_verified_date: string;
  safe_package_count: number;
  never_touch_count: number;
  known_breakage_count: number;
  source_count: number;
}

export interface PublicDeviceSummary {
  device: DeviceRecord;
  stats: {
    verified_procedures: number;
    settled_safe_packages: number;
    caution_packages: number;
    conflict_flagged_packages: number;
    do_not_touch_packages: number;
    user_reports_total: number;
    user_worked_reports: number;
    user_broke_reports: number;
    user_bricked_reports: number;
  };
  starter_safe_packages: Array<{
    package_id: string;
    source_count: number;
    user_worked_count: number;
  }>;
  conflict_highlights: Array<{
    package_id: string;
    effective_risk: RiskLevel;
    dominant_breaks_what: string;
    resolution_reason: string;
    source_urls: string[];
  }>;
  never_touch_highlights: Array<{
    package_id: string;
    dominant_breaks_what: string;
    bootloop_source_count: number;
    user_bricked_count: number;
    source_urls: string[];
  }>;
  procedures: ProcedureSummary[];
  related_devices: Array<{
    slug: string;
    display_name: string;
    brand: string;
    platform: PlatformId;
    category: "tv" | "phone";
  }>;
}

export function evaluateFirmwareMatch(
  requestedFirmware: string,
  procedureFirmwareRange: string,
): {
  status: "exact_verified" | "closest_match" | "unverified_firmware";
  note: string;
} {
  const req = requestedFirmware.trim();
  const range = (procedureFirmwareRange || "unspecified").trim();
  if (!req) {
    if (!range || range.toLowerCase() === "unspecified") {
      return {
        status: "unverified_firmware",
        note: "Firmware range not pinned on this record; verify your installed OS version before disabling packages.",
      };
    }
    return {
      status: "exact_verified",
      note: `Verified for ${range}. Pass a specific firmware query parameter to check your exact version.`,
    };
  }

  if (!range || range.toLowerCase() === "unspecified") {
    return {
      status: "closest_match",
      note: `Closest match only: NOT verified specifically on "${req}" (procedure firmware range is unspecified).`,
    };
  }

  const reqNorm = req.toLowerCase().replace(/\s+/g, " ");
  const rangeNorm = range.toLowerCase().replace(/\s+/g, " ");

  if (rangeNorm.includes(reqNorm) || reqNorm.includes(rangeNorm)) {
    return {
      status: "exact_verified",
      note: `Verified on firmware matching "${range}".`,
    };
  }

  // Check major version range like "Android TV 12-14" or "One UI 6-7"
  const reqNumMatch = reqNorm.match(/(\d+)(?:\.\d+)?/);
  const rangeSpanMatch = rangeNorm.match(/(\d+)\s*[-–to]+\s*(\d+)/);
  if (reqNumMatch && rangeSpanMatch) {
    const reqMajor = Number(reqNumMatch[1]);
    const low = Number(rangeSpanMatch[1]);
    const high = Number(rangeSpanMatch[2]);
    if (reqMajor >= low && reqMajor <= high) {
      return {
        status: "exact_verified",
        note: `Major version ${reqMajor} falls within verified range "${range}".`,
      };
    }
  }

  return {
    status: "closest_match",
    note: `Closest match only — NOT verified on "${req}". Verified firmware range is "${range}". Test with dry-run and rollback ready.`,
  };
}

function hydrateDeviceRow(row: Record<string, unknown>): DeviceRecord {
  const platform = String(row.platform) as PlatformId;
  const scope = String(row.device_scope);
  return {
    id: Number(row.id),
    device_scope: scope,
    slug: deviceScopeToSlug(scope),
    display_name: String(row.display_name),
    brand: String(row.brand),
    platform,
    category: platformToCategory(platform),
    aliases: JSON.parse(String(row.aliases_json || "[]")) as string[],
    firmware_families: JSON.parse(String(row.firmware_families_json || "[]")) as string[],
    pitfalls: JSON.parse(String(row.pitfalls_json || "[]")) as string[],
    updated_at: String(row.updated_at || ""),
  };
}

export function listAllDevices(): DeviceRecord[] {
  const db = getDb();
  const rows = db
    .prepare(`SELECT * FROM devices WHERE device_scope != 'android_generic' ORDER BY brand ASC, display_name ASC`)
    .all()
    .map((r) => toPlain<Record<string, unknown>>(r));
  return rows.map(hydrateDeviceRow);
}

export function getGlobalCorpusStats() {
  const db = getDb();
  const count = (sql: string) => (db.prepare(sql).get() as { c: number }).c;
  return {
    devices: count(`SELECT COUNT(*) AS c FROM devices`),
    sources: count(`SELECT COUNT(*) AS c FROM sources`),
    procedures: count(`SELECT COUNT(*) AS c FROM procedures`),
    consensus_packages: count(`SELECT COUNT(*) AS c FROM package_consensus`),
    unresolved_conflicts: count(
      `SELECT COUNT(*) AS c FROM package_consensus WHERE conflict_status = 'unresolved_conflict'`,
    ),
    do_not_touch: count(
      `SELECT COUNT(*) AS c FROM package_consensus WHERE effective_risk = 'do_not_touch'`,
    ),
    user_reports: count(`SELECT COUNT(*) AS c FROM user_reports`),
  };
}

export function getDeviceBySlug(slug: string): DeviceRecord | null {
  const db = getDb();
  const scope = slugToDeviceScope(slug);
  const exact = db.prepare(`SELECT * FROM devices WHERE device_scope = ?`).get(scope);
  if (exact) return hydrateDeviceRow(toPlain<Record<string, unknown>>(exact));

  // Try matching slug against aliases (e.g. /devices/tcl-c845 -> tcl_google_tv)
  const norm = slug.toLowerCase().replace(/[-_]+/g, " ").trim();
  const all = listAllDevices();
  for (const d of all) {
    if (d.display_name.toLowerCase() === norm) return d;
    if (d.aliases.some((a) => a.toLowerCase() === norm || a.toLowerCase().replace(/\s+/g, "-") === slug.toLowerCase())) {
      return d;
    }
  }
  return null;
}

export function getPublicDeviceSummary(slug: string): PublicDeviceSummary | null {
  const device = getDeviceBySlug(slug);
  if (!device) return null;
  const db = getDb();

  const consRows = db
    .prepare(
      `SELECT * FROM package_consensus
       WHERE platform = ? AND (device_scope = ? OR device_scope = 'all')
       ORDER BY CASE WHEN device_scope = ? THEN 0 ELSE 1 END, distinct_source_count DESC`,
    )
    .all(device.platform, device.device_scope, device.device_scope)
    .map((r) => toPlain<ConsensusRow>(r));

  // Dedupe by package_id keeping device-specific priority
  const byPkg = new Map<string, ConsensusRow>();
  for (const c of consRows) {
    if (!byPkg.has(c.package_id)) byPkg.set(c.package_id, c);
  }
  const uniqueCons = Array.from(byPkg.values());

  const settledSafe = uniqueCons.filter(
    (c) => c.conflict_status === "settled_safe" && c.effective_risk === "safe",
  );
  const caution = uniqueCons.filter((c) => c.effective_risk === "caution");
  const conflicts = uniqueCons.filter((c) => c.conflict_status === "unresolved_conflict");
  const doNotTouch = uniqueCons.filter((c) => c.effective_risk === "do_not_touch");

  const extractUrls = (summaryJson: string): string[] => {
    try {
      const obj = JSON.parse(summaryJson || "{}") as {
        safe_votes?: Array<{ url?: string }>;
        negative_votes?: Array<{ url?: string }>;
      };
      const urls = new Set<string>();
      for (const v of obj.negative_votes || []) if (v.url) urls.add(v.url);
      for (const v of obj.safe_votes || []) if (v.url) urls.add(v.url);
      return Array.from(urls).slice(0, 3);
    } catch {
      return [];
    }
  };

  const procRows = db
    .prepare(
      `SELECT * FROM procedures
       WHERE platform = ? AND (device_scope = ? OR device_scope = 'all')
       ORDER BY CASE WHEN device_scope = ? THEN 0 ELSE 1 END, confidence_score DESC
       LIMIT 12`,
    )
    .all(device.platform, device.device_scope, device.device_scope)
    .map((r) => toPlain<Record<string, unknown>>(r));

  const procedures: ProcedureSummary[] = procRows.map((p) => {
    const fwRange = String(p.firmware_range || "unspecified");
    const fwMatch = evaluateFirmwareMatch("", fwRange);
    const plat = String(p.platform) as PlatformId;
    const scope = String(p.device_scope || "all");
    return {
      id: Number(p.id),
      slug: String(p.slug),
      device: String(p.device),
      device_scope: scope,
      device_slug: scope === "all" ? device.slug : deviceScopeToSlug(scope),
      platform: plat,
      category: platformToCategory(plat),
      firmware_range: fwRange,
      firmware_match_status: fwMatch.status,
      firmware_match_note: fwMatch.note,
      method: String(p.method),
      risk_level: String(p.risk_level) as RiskLevel,
      confidence_score: Number(p.confidence_score || 0),
      last_verified_date: String(p.last_verified_date || ""),
      safe_package_count: (JSON.parse(String(p.packages_to_disable_json || "[]")) as unknown[]).length,
      never_touch_count: (JSON.parse(String(p.packages_never_to_touch_json || "[]")) as unknown[]).length,
      known_breakage_count: (JSON.parse(String(p.known_breakages_json || "[]")) as unknown[]).length,
      source_count: (JSON.parse(String(p.source_links_json || "[]")) as unknown[]).length,
    };
  });

  const repCounts = db
    .prepare(
      `SELECT
         COUNT(*) AS total,
         SUM(CASE WHEN outcome = 'worked' THEN 1 ELSE 0 END) AS worked,
         SUM(CASE WHEN outcome = 'broke_something' THEN 1 ELSE 0 END) AS broke,
         SUM(CASE WHEN outcome = 'bricked' THEN 1 ELSE 0 END) AS bricked
       FROM user_reports
       WHERE platform = ? AND (device_scope = ? OR device_scope = 'all')`,
    )
    .get(device.platform, device.device_scope) as {
    total: number;
    worked: number | null;
    broke: number | null;
    bricked: number | null;
  };

  // Related devices from same brand or same category
  const allDevices = listAllDevices().filter((d) => d.device_scope !== device.device_scope);
  const sameBrand = allDevices.filter((d) => d.brand === device.brand);
  const sameCat = allDevices.filter((d) => d.brand !== device.brand && d.category === device.category);
  const related = [...sameBrand, ...sameCat].slice(0, 8).map((d) => ({
    slug: d.slug,
    display_name: d.display_name,
    brand: d.brand,
    platform: d.platform,
    category: d.category,
  }));

  return {
    device,
    stats: {
      verified_procedures: procedures.length,
      settled_safe_packages: settledSafe.length,
      caution_packages: caution.length,
      conflict_flagged_packages: conflicts.length,
      do_not_touch_packages: doNotTouch.length,
      user_reports_total: repCounts.total || 0,
      user_worked_reports: repCounts.worked || 0,
      user_broke_reports: repCounts.broke || 0,
      user_bricked_reports: repCounts.bricked || 0,
    },
    // Only free starter basics (max 6) in public HTML; full ordered scripts stay behind paid API
    starter_safe_packages: settledSafe.slice(0, 6).map((c) => ({
      package_id: c.package_id,
      source_count: c.distinct_source_count,
      user_worked_count: c.user_worked_count,
    })),
    conflict_highlights: conflicts.slice(0, 6).map((c) => ({
      package_id: c.package_id,
      effective_risk: c.effective_risk,
      dominant_breaks_what: c.dominant_breaks_what,
      resolution_reason: c.resolution_reason,
      source_urls: extractUrls(c.conflict_summary_json),
    })),
    never_touch_highlights: doNotTouch.slice(0, 6).map((c) => ({
      package_id: c.package_id,
      dominant_breaks_what: c.dominant_breaks_what || c.resolution_reason,
      bootloop_source_count: c.bootloop_source_count,
      user_bricked_count: c.user_bricked_count,
      source_urls: extractUrls(c.conflict_summary_json),
    })),
    procedures,
    related_devices: related,
  };
}

export function searchProcedures(params: {
  category?: string;
  brand?: string;
  model?: string;
  firmware?: string;
  limit?: number;
}) {
  const db = getDb();
  const cat = (params.category || "").trim().toLowerCase();
  const brand = (params.brand || "").trim().toLowerCase();
  const model = (params.model || "").trim().toLowerCase();
  const firmware = (params.firmware || "").trim();
  const limit = Math.min(50, Math.max(1, params.limit || 20));

  const allProcs = db
    .prepare(`SELECT * FROM procedures ORDER BY confidence_score DESC, last_verified_date DESC`)
    .all()
    .map((r) => toPlain<Record<string, unknown>>(r));

  const devices = listAllDevices();
  const devByScope = new Map(devices.map((d) => [d.device_scope, d]));

  const scored: Array<{ score: number; summary: ProcedureSummary }> = [];

  for (const p of allProcs) {
    const plat = String(p.platform) as PlatformId;
    const pCat = platformToCategory(plat);
    if (cat && cat !== "all" && pCat !== cat) continue;

    const scope = String(p.device_scope || "all");
    const dev = devByScope.get(scope);
    const pBrand = (dev?.brand || "").toLowerCase();
    const pDevice = String(p.device || "").toLowerCase();
    const aliases = (dev?.aliases || []).join(" ").toLowerCase();

    if (brand) {
      const brandMatches =
        pBrand.includes(brand) ||
        pDevice.includes(brand) ||
        plat.includes(brand) ||
        aliases.includes(brand);
      if (!brandMatches) continue;
    }

    let score = Number(p.confidence_score || 0) * 10;
    if (model) {
      const tokens = model.split(/\s+/).filter((t) => t.length >= 2);
      const haystack = `${pDevice} ${scope.replace(/_/g, " ")} ${aliases} ${plat}`;
      let hits = 0;
      for (const tok of tokens) {
        if (haystack.includes(tok)) hits += 1;
      }
      if (hits === 0 && scope !== "all") continue;
      score += hits * 20;
      if (pDevice.includes(model) || scope.replace(/_/g, " ").includes(model)) score += 30;
    }

    const fwRange = String(p.firmware_range || "unspecified");
    const fwMatch = evaluateFirmwareMatch(firmware, fwRange);
    if (fwMatch.status === "exact_verified") score += 25;

    scored.push({
      score,
      summary: {
        id: Number(p.id),
        slug: String(p.slug),
        device: String(p.device),
        device_scope: scope,
        device_slug: deviceScopeToSlug(scope),
        platform: plat,
        category: pCat,
        firmware_range: fwRange,
        firmware_match_status: fwMatch.status,
        firmware_match_note: fwMatch.note,
        method: String(p.method),
        risk_level: String(p.risk_level) as RiskLevel,
        confidence_score: Number(p.confidence_score || 0),
        last_verified_date: String(p.last_verified_date || ""),
        safe_package_count: (JSON.parse(String(p.packages_to_disable_json || "[]")) as unknown[]).length,
        never_touch_count: (JSON.parse(String(p.packages_never_to_touch_json || "[]")) as unknown[]).length,
        known_breakage_count: (JSON.parse(String(p.known_breakages_json || "[]")) as unknown[]).length,
        source_count: (JSON.parse(String(p.source_links_json || "[]")) as unknown[]).length,
      },
    });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((x) => x.summary);
}
