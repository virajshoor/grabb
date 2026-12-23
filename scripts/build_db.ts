// Offline seed. Resolve the project's NodeNext .js import directly from source
// when running under Node's TypeScript stripper, even before the first build.
import { readFileSync } from "node:fs";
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
  // Node 22.13 and 22.14 predate synchronous hooks.
  nodeModule.register("data:text/javascript," + encodeURIComponent(`
  export function resolve(specifier, context, next) {
    if (context.parentURL === ${JSON.stringify(consensusURL)} && specifier === "./db.js")
      return next("./db.ts", context);
    return next(specifier, context);
  }
`));
}
const { ensureSchema, openGrabbDb, withTransaction } = await import("../src/db.ts");
const { recomputeAllConsensus, recomputeAffectedProcedures } = await import("../src/consensus.ts");

type Row = Record<string, string | number | unknown[]>;
const bundle = JSON.parse(readFileSync(process.argv[2] ??
  join(import.meta.dirname, "../data/extracted_bundle.json"), "utf8")) as Record<string, Row[]>;
const db = openGrabbDb(process.env.GRABB_DB_PATH?.trim() || join(import.meta.dirname, "../data/grabb.db"));

function upsert(table: string, keys: string[], fields: string) {
  const cols = fields.split(/\s+/);
  const updates = cols.filter(c => !keys.includes(c)).map(c => `${c}=excluded.${c}`);
  if (table === "devices" || table === "procedures") updates.push("updated_at=CURRENT_TIMESTAMP");
  const stmt = db.prepare(`INSERT INTO ${table} (${cols.join()}) VALUES (${cols.map(() => "?").join()})
    ON CONFLICT (${keys.join()}) DO UPDATE SET ${updates.join()}
    ${table === "procedures" ? "WHERE procedures.origin='curated'" : ""}`);
  for (const row of bundle[table]) {
    stmt.run(...cols.map(col => {
      const value = row[col.replace(/_json$/, "")];
      if (col.endsWith("_json") && Array.isArray(value)) return JSON.stringify(value);
      if (!col.endsWith("_json") && (typeof value === "string" || typeof value === "number")) return value;
      throw new Error(`Invalid ${table}.${col}`);
    }));
  }
}

function enforceLocks() {
  const warnings = db.prepare(`SELECT package_id, verdict, breaks_what, firmware_hint, source_url
    FROM package_evidence WHERE verdict IN ('never_touch','causes_bootloop')
    ORDER BY verdict, source_url`).all();
  const locks = new Map<string, typeof warnings>();
  for (const warning of warnings) {
    const pkg = String(warning.package_id);
    if (!locks.has(pkg)) locks.set(pkg, []);
    locks.get(pkg)!.push(warning);
  }
  const update = db.prepare(`UPDATE procedures SET packages_to_disable_json=?,
    packages_never_to_touch_json=?, known_breakages_json=?, rollback_steps_json=?,
    risk_level='do_not_touch', confidence_score=0 WHERE id=?`);
  for (const proc of db.prepare("SELECT * FROM procedures WHERE origin='curated'").all()) {
    const items: {package_id: string, rollback_cmd: string}[] = JSON.parse(String(proc.packages_to_disable_json));
    const blocked = items.filter(item => locks.has(item.package_id));
    if (!blocked.length) continue;
    const never = JSON.parse(String(proc.packages_never_to_touch_json));
    const issues = JSON.parse(String(proc.known_breakages_json));
    for (const item of blocked) {
      const votes = locks.get(item.package_id)!;
      const worst = votes[0];
      never.push({ package_id: item.package_id, reason: worst.verdict,
        breaks_what: worst.breaks_what, source_urls: votes.map(v => v.source_url) });
      issues.push({ affected_package: item.package_id, symptom: worst.breaks_what || worst.verdict,
        firmware: worst.firmware_hint, fix: item.rollback_cmd });
    }
    const steps = JSON.parse(String(proc.rollback_steps_json))
      .filter((step: {command: string}) => !blocked.some(item => step.command?.endsWith(" " + item.package_id)));
    update.run(JSON.stringify(items.filter(item => !locks.has(item.package_id))),
      JSON.stringify(never), JSON.stringify(issues), JSON.stringify(steps), proc.id);
  }
}

try {
  ensureSchema(db);
  withTransaction(db, () => {
    upsert("devices", ["device_scope"], "device_scope display_name brand platform aliases_json firmware_families_json pitfalls_json");
    upsert("sources", ["url"], "url domain source_type trust_weight title published_date fetched_at body_sha256 section syndication_group");
    upsert("package_evidence", ["package_id", "platform", "device_scope", "source_url"],
      "package_id device device_scope platform firmware_hint verdict breaks_what source_url source_type source_date excerpt");
    upsert("procedures", ["slug"], "slug device device_scope platform firmware_range method packages_to_disable_json packages_never_to_touch_json risk_level rollback_steps_json known_breakages_json source_links_json last_verified_date");
    // A partial import may introduce a hard warning for a previously seeded
    // procedure. Move those items to its warning list before computing risk.
    enforceLocks();
    recomputeAllConsensus(db);
    db.exec(`CREATE TEMP TRIGGER preserve_user_procedures BEFORE UPDATE ON procedures
      WHEN OLD.origin='user' BEGIN SELECT RAISE(IGNORE); END`);
    // Include older procedures too, since a platform-wide warning can affect any model.
    const scopes = db.prepare(`SELECT p.platform,p.device_scope,
      json_group_array(json_extract(item.value,'$.package_id')) AS packages
      FROM procedures p, json_each(p.packages_to_disable_json) item
      GROUP BY p.platform,p.device_scope`).all();
    for (const row of scopes) {
      recomputeAffectedProcedures(db, row.platform as PlatformId, String(row.device_scope),
        JSON.parse(String(row.packages)));
    }
  });
  console.table(db.prepare(`SELECT
    (SELECT count(*) FROM devices) devices, (SELECT count(*) FROM sources) sources,
    (SELECT count(*) FROM package_evidence) evidence_rows, count(*) consensus_rows,
    count(*) FILTER (WHERE conflict_status='settled_safe') settled_safe,
    count(*) FILTER (WHERE conflict_status='unresolved_conflict') unresolved_conflicts,
    count(*) FILTER (WHERE effective_risk='do_not_touch') do_not_touch,
    (SELECT count(*) FROM procedures) procedures FROM package_consensus`).all());
} finally {
  db.close();
}
