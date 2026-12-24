// Offline seed & multi-bundle merger.
// Run directly via: node --experimental-strip-types scripts/build_db.ts [bundle1.json bundle2.json ...]
import { existsSync, readFileSync } from "node:fs";
import * as nodeModule from "node:module";
import { join } from "node:path";
import type { PlatformId } from "../src/db.js";

const consensusURL = new URL("../src/consensus.ts", import.meta.url).href;
if (nodeModule.registerHooks) {
  nodeModule.registerHooks({
    resolve(specifier, context, next) {
      return next(context.parentURL === consensusURL && specifier === "./db.js" ? "./db.ts" : specifier, context);
    },
  });
} else {
  nodeModule.register("data:text/javascript," + encodeURIComponent(`
  export function resolve(specifier, context, next) {
    if (context.parentURL === ${JSON.stringify(consensusURL)} && specifier === "./db.js")
      return next("./db.ts", context);
    return next(specifier, context);
  }
`));
}

const { ensureSchema, openGrabbDb, withTransaction } = await import("../src/db.ts");
const { isCoreProtectedPackage, recomputeAllConsensus, recomputeAffectedProcedures } = await import("../src/consensus.ts");

type Row = Record<string, string | number | unknown[] | undefined>;
type Bundle = Record<string, Row[] | undefined>;

const defaultBundles = [
  "data/extracted_bundle.json",
  "data/cleanyourtv_bundle.json",
  "data/manuals_bundle.json",
]
  .map((p) => join(import.meta.dirname, "..", p))
  .filter((p) => existsSync(p));

const bundlePaths = process.argv.slice(2).length > 0 ? process.argv.slice(2) : defaultBundles;
if (bundlePaths.length === 0) {
  throw new Error("No bundle JSON files found to seed.");
}

const dbPath = process.env.GRABB_DB_PATH?.trim() || join(import.meta.dirname, "../data/grabb.db");
const db = openGrabbDb(dbPath);

function upsertRows(table: string, keys: string[], fields: string, rows: Row[]) {
  if (!rows || rows.length === 0) return;
  const cols = fields.split(/\s+/);
  const updates = cols.filter((c) => !keys.includes(c)).map((c) => `${c}=excluded.${c}`);
  if (table === "devices" || table === "procedures" || table === "tested_models" || table === "troubleshooting") {
    updates.push("updated_at=CURRENT_TIMESTAMP");
  }
  const whereClause =
    table === "procedures" || table === "manuals" ? `WHERE ${table}.origin='curated'` : "";
  const stmt = db.prepare(
    `INSERT INTO ${table} (${cols.join(",")}) VALUES (${cols.map(() => "?").join(",")})
     ON CONFLICT (${keys.join(",")}) DO UPDATE SET ${updates.join(",")} ${whereClause}`,
  );
  for (const row of rows) {
    stmt.run(
      ...cols.map((col) => {
        const value = row[col.replace(/_json$/, "")];
        if (col.endsWith("_json")) return JSON.stringify(Array.isArray(value) ? value : []);
        if (typeof value === "string" || typeof value === "number") return value;
        if (value === undefined || value === null) {
          if (col === "origin") return "curated";
          if (col === "source_repo") return "Gathin23/cleanyourtv";
          return "";
        }
        throw new Error(`Invalid ${table}.${col}: ${typeof value}`);
      }),
    );
  }
}

function mergeDeviceMetadata(rows: Row[]) {
  if (!rows || rows.length === 0) return;
  const existingStmt = db.prepare("SELECT * FROM devices WHERE device_scope = ?");
  const insertStmt = db.prepare(
    `INSERT INTO devices (device_scope, display_name, brand, platform, aliases_json, firmware_families_json, pitfalls_json)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
  );
  const updateStmt = db.prepare(
    `UPDATE devices SET aliases_json = ?, firmware_families_json = ?, pitfalls_json = ?, updated_at = CURRENT_TIMESTAMP
     WHERE device_scope = ?`,
  );

  for (const row of rows) {
    const scope = String(row.device_scope);
    const aliases = Array.isArray(row.aliases) ? row.aliases.map(String) : [];
    const fws = Array.isArray(row.firmware_families) ? row.firmware_families.map(String) : [];
    const pitfalls = Array.isArray(row.pitfalls) ? row.pitfalls.map(String) : [];

    const existing = existingStmt.get(scope) as Record<string, unknown> | undefined;
    if (!existing) {
      insertStmt.run(
        scope,
        String(row.display_name),
        String(row.brand),
        String(row.platform),
        JSON.stringify(aliases),
        JSON.stringify(fws),
        JSON.stringify(pitfalls),
      );
      continue;
    }

    const mergedAliases = Array.from(new Set([...JSON.parse(String(existing.aliases_json || "[]")), ...aliases])).slice(0, 32);
    const mergedFws = Array.from(new Set([...JSON.parse(String(existing.firmware_families_json || "[]")), ...fws])).slice(0, 12);
    const mergedPitfalls = Array.from(new Set([...JSON.parse(String(existing.pitfalls_json || "[]")), ...pitfalls])).slice(0, 10);
    updateStmt.run(JSON.stringify(mergedAliases), JSON.stringify(mergedFws), JSON.stringify(mergedPitfalls), scope);
  }
}

function enforceLocks() {
  const warnings = db
    .prepare(
      `SELECT package_id, verdict, breaks_what, firmware_hint, source_url
       FROM package_evidence WHERE verdict IN ('never_touch','causes_bootloop')
       ORDER BY verdict, source_url`,
    )
    .all();
  const locks = new Map<string, typeof warnings>();
  for (const warning of warnings) {
    const pkg = String(warning.package_id);
    if (!locks.has(pkg)) locks.set(pkg, []);
    locks.get(pkg)!.push(warning);
  }
  const update = db.prepare(
    `UPDATE procedures SET packages_to_disable_json=?,
      packages_never_to_touch_json=?, known_breakages_json=?, rollback_steps_json=?,
      risk_level='do_not_touch', confidence_score=0 WHERE id=?`,
  );
  for (const proc of db.prepare("SELECT * FROM procedures WHERE origin='curated'").all()) {
    const items: { package_id: string; rollback_cmd: string }[] = JSON.parse(String(proc.packages_to_disable_json));
    const blocked = items.filter((item) => locks.has(item.package_id) || isCoreProtectedPackage(item.package_id));
    if (!blocked.length) continue;
    const never = JSON.parse(String(proc.packages_never_to_touch_json));
    const issues = JSON.parse(String(proc.known_breakages_json));
    for (const item of blocked) {
      const votes = locks.get(item.package_id);
      const worst = votes?.[0];
      const reason = worst ? String(worst.verdict) : "never_touch";
      const breaksWhat = worst
        ? String(worst.breaks_what || "")
        : "Core Android or TV middleware package; never disable.";
      never.push({
        package_id: item.package_id,
        reason,
        breaks_what: breaksWhat,
        source_urls: votes ? votes.slice(0, 5).map((v) => v.source_url) : [],
      });
      issues.push({
        affected_package: item.package_id,
        symptom: breaksWhat || reason,
        firmware: worst ? String(worst.firmware_hint) : "unspecified",
        fix: item.rollback_cmd,
      });
    }
    const blockedSet = new Set(blocked.map((b) => b.package_id));
    const steps = JSON.parse(String(proc.rollback_steps_json)).filter(
      (step: { command: string }) => !Array.from(blockedSet).some((pkg) => step.command?.endsWith(" " + pkg)),
    );
    update.run(
      JSON.stringify(items.filter((item) => !blockedSet.has(item.package_id))),
      JSON.stringify(never),
      JSON.stringify(issues),
      JSON.stringify(steps),
      proc.id,
    );
  }
}

try {
  ensureSchema(db);
  withTransaction(db, () => {
    for (const p of bundlePaths) {
      console.log(`[build_db] loading ${p}`);
      const bundle = JSON.parse(readFileSync(p, "utf8")) as Bundle;
      if (bundle.devices) mergeDeviceMetadata(bundle.devices);
      if (bundle.sources) {
        upsertRows(
          "sources",
          ["url"],
          "url domain source_type trust_weight title published_date fetched_at body_sha256 section syndication_group",
          bundle.sources,
        );
      }
      if (bundle.package_evidence) {
        upsertRows(
          "package_evidence",
          ["package_id", "platform", "device_scope", "source_url"],
          "package_id device device_scope platform firmware_hint verdict breaks_what source_url source_type source_date excerpt",
          bundle.package_evidence,
        );
      }
      if (bundle.procedures) {
        upsertRows(
          "procedures",
          ["slug"],
          "slug device device_scope platform firmware_range method packages_to_disable_json packages_never_to_touch_json risk_level rollback_steps_json known_breakages_json source_links_json last_verified_date",
          bundle.procedures,
        );
      }
      if (bundle.tested_models) {
        upsertRows(
          "tested_models",
          ["model_slug"],
          "model_slug brand model_name device_scope platform os_version build_hint disabled_count kept_count summary source_url source_repo",
          bundle.tested_models,
        );
      }
      if (bundle.manuals) {
        upsertRows(
          "manuals",
          ["slug"],
          "slug device_scope device_name brand category platform model_numbers_json manual_title manual_url support_page_url source_domain published_date developer_options_steps_json factory_reset_steps_json recovery_mode_steps_json adb_notes remote_and_buttons_json known_quirks_json summary source_links_json fetched_at origin",
          bundle.manuals,
        );
      }
      if (bundle.troubleshooting) {
        upsertRows(
          "troubleshooting",
          ["slug"],
          "slug title category brands_json platforms_json symptom cause fix_steps_json commands_json affected_packages_json source_url",
          bundle.troubleshooting,
        );
      }
    }

    enforceLocks();
    recomputeAllConsensus(db);

    db.exec(`CREATE TEMP TRIGGER IF NOT EXISTS preserve_user_procedures BEFORE UPDATE ON procedures
      WHEN OLD.origin='user' BEGIN SELECT RAISE(IGNORE); END`);
    const scopes = db
      .prepare(
        `SELECT p.platform, p.device_scope,
          json_group_array(json_extract(item.value,'$.package_id')) AS packages
         FROM procedures p, json_each(p.packages_to_disable_json) item
         GROUP BY p.platform, p.device_scope`,
      )
      .all();
    for (const row of scopes) {
      recomputeAffectedProcedures(
        db,
        row.platform as PlatformId,
        String(row.device_scope),
        JSON.parse(String(row.packages)),
      );
    }
  });

  // Compact cleanly for git-clean single-file distribution
  db.exec("PRAGMA wal_checkpoint(TRUNCATE);");
  db.exec("PRAGMA journal_mode = DELETE;");
  db.exec("VACUUM;");
  const integrity = db.prepare("PRAGMA integrity_check").get() as { integrity_check: string };
  console.log("integrity_check:", integrity.integrity_check);

  console.table(
    db
      .prepare(
        `SELECT
          (SELECT count(*) FROM devices) devices,
          (SELECT count(*) FROM tested_models) tested_models,
          (SELECT count(*) FROM manuals) manuals,
          (SELECT count(*) FROM troubleshooting) troubleshooting,
          (SELECT count(*) FROM sources) sources,
          (SELECT count(*) FROM package_evidence) evidence_rows,
          count(*) consensus_rows,
          count(*) FILTER (WHERE conflict_status='settled_safe') settled_safe,
          count(*) FILTER (WHERE conflict_status='unresolved_conflict') unresolved_conflicts,
          count(*) FILTER (WHERE effective_risk='do_not_touch') do_not_touch,
          (SELECT count(*) FROM procedures) procedures
         FROM package_consensus`,
      )
      .all(),
  );
} finally {
  db.close();
}
