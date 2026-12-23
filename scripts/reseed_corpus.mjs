#!/usr/bin/env node
/**
 * One-command corpus-only reseed script for grabb.
 * Refreshes ONLY corpus tables (devices, sources, procedures, package_evidence, package_consensus)
 * from a seed SQLite file without deleting or modifying users, api_keys, user_reports, or report_jobs.
 * Re-queues any existing user_reports so live consensus incorporates community reports on top of the new corpus.
 *
 * Usage:
 *   node scripts/reseed_corpus.mjs [--seed /app/data/grabb.db] [--target /data/grabb.db]
 */

import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

function parseArgs(argv) {
  const args = {
    seed: process.env.GRABB_SEED_DB_PATH || path.resolve(process.cwd(), "data", "grabb.db"),
    target: process.env.GRABB_DB_PATH || path.resolve(process.cwd(), "data", "grabb.db"),
  };
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === "--seed" && argv[i + 1]) args.seed = path.resolve(argv[++i]);
    else if (argv[i] === "--target" && argv[i + 1]) args.target = path.resolve(argv[++i]);
  }
  return args;
}

const { seed, target } = parseArgs(process.argv);

if (!fs.existsSync(seed)) {
  console.error(`[reseed] ERROR: Seed DB not found at ${seed}`);
  process.exit(1);
}

if (path.resolve(seed) === path.resolve(target)) {
  console.error(`[reseed] Seed and target are the same path (${target}); nothing to copy.`);
  process.exit(0);
}

fs.mkdirSync(path.dirname(target), { recursive: true });
if (!fs.existsSync(target)) {
  fs.copyFileSync(seed, target);
  console.log(`[reseed] Target DB did not exist; copied seed directly to ${target}`);
  process.exit(0);
}

const db = new DatabaseSync(target, { timeout: 10000, enableForeignKeyConstraints: false });
db.exec("PRAGMA busy_timeout = 10000;");
db.exec("PRAGMA journal_mode = WAL;");

const safeSeedSqlPath = seed.replace(/'/g, "''");
db.exec(`ATTACH DATABASE '${safeSeedSqlPath}' AS seed_db;`);

const count = (tbl) => {
  try {
    return db.prepare(`SELECT COUNT(*) AS c FROM ${tbl}`).get().c;
  } catch {
    return 0;
  }
};

const beforeUsers = count("users");
const beforeKeys = count("api_keys");
const beforeReports = count("user_reports");

try {
  db.exec("BEGIN IMMEDIATE;");

  // Preserve procedure_slug references on user_reports before replacing curated procedures
  db.exec(`
    DELETE FROM package_consensus;
    DELETE FROM package_evidence;
    DELETE FROM procedures WHERE origin = 'curated';
    DELETE FROM sources;
    DELETE FROM devices;
  `);

  db.exec(`
    INSERT INTO devices (device_scope, display_name, brand, platform, aliases_json, firmware_families_json, pitfalls_json, updated_at)
    SELECT device_scope, display_name, brand, platform, aliases_json, firmware_families_json, pitfalls_json, updated_at
    FROM seed_db.devices;

    INSERT INTO sources (url, domain, source_type, trust_weight, title, published_date, fetched_at, body_sha256, section, syndication_group)
    SELECT url, domain, source_type, trust_weight, title, published_date, fetched_at, body_sha256, section, syndication_group
    FROM seed_db.sources;

    INSERT OR REPLACE INTO procedures (
      slug, device, device_scope, platform, firmware_range, method,
      packages_to_disable_json, packages_never_to_touch_json, risk_level,
      rollback_steps_json, known_breakages_json, source_links_json,
      last_verified_date, confidence_score, origin, updated_at
    )
    SELECT
      slug, device, device_scope, platform, firmware_range, method,
      packages_to_disable_json, packages_never_to_touch_json, risk_level,
      rollback_steps_json, known_breakages_json, source_links_json,
      last_verified_date, confidence_score, origin, updated_at
    FROM seed_db.procedures;

    INSERT INTO package_evidence (
      package_id, device, device_scope, platform, firmware_hint,
      verdict, breaks_what, source_url, source_type, source_date, excerpt
    )
    SELECT
      package_id, device, device_scope, platform, firmware_hint,
      verdict, breaks_what, source_url, source_type, source_date, excerpt
    FROM seed_db.package_evidence;

    INSERT INTO package_consensus (
      package_id, platform, device_scope, conflict_status, effective_risk,
      distinct_source_count, safe_source_count, caution_source_count,
      hard_neg_source_count, bootloop_source_count,
      user_worked_count, user_broke_count, user_bricked_count,
      weighted_score, dominant_breaks_what, conflict_summary_json,
      resolution_reason, last_recomputed_at
    )
    SELECT
      package_id, platform, device_scope, conflict_status, effective_risk,
      distinct_source_count, safe_source_count, caution_source_count,
      hard_neg_source_count, bootloop_source_count,
      user_worked_count, user_broke_count, user_bricked_count,
      weighted_score, dominant_breaks_what, conflict_summary_json,
      resolution_reason, last_recomputed_at
    FROM seed_db.package_consensus;
  `);

  // Re-queue existing user_reports so the worker re-applies all community outcomes on top of the refreshed corpus
  const hasReportJobs = db
    .prepare(`SELECT 1 FROM sqlite_master WHERE type='table' AND name='report_jobs'`)
    .get();
  if (hasReportJobs) {
    db.exec(`
      UPDATE report_jobs
      SET status = 'pending', attempts = 0, next_run_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now'),
          updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now');
      INSERT OR IGNORE INTO report_jobs (report_id, status)
      SELECT id, 'pending' FROM user_reports;
    `);
  }

  db.exec("COMMIT;");
} catch (err) {
  db.exec("ROLLBACK;");
  console.error("[reseed] FAILED:", err);
  process.exit(1);
} finally {
  db.exec("DETACH DATABASE seed_db;");
}

const afterUsers = count("users");
const afterKeys = count("api_keys");
const afterReports = count("user_reports");

console.log(
  JSON.stringify(
    {
      ok: true,
      seed,
      target,
      corpus: {
        devices: count("devices"),
        sources: count("sources"),
        procedures: count("procedures"),
        package_evidence: count("package_evidence"),
        package_consensus: count("package_consensus"),
      },
      preserved: {
        users: { before: beforeUsers, after: afterUsers },
        api_keys: { before: beforeKeys, after: afterKeys },
        user_reports: { before: beforeReports, after: afterReports },
      },
    },
    null,
    2,
  ),
);
