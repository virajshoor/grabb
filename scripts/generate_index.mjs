#!/usr/bin/env node
/**
 * Generates browsable per-device Markdown reference files under data/devices/<slug>.md
 * and a root index.md linking every dataset, device page, tool, script, doc, and test in grabb.
 *
 * Uses ONLY synthesized structured facts + source URLs from data/grabb.db (zero copied prose, zero secrets).
 */

import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const REPO_ROOT = process.cwd();
const DB_PATH = path.resolve(REPO_ROOT, "data", "grabb.db");
const DEVICES_DIR = path.resolve(REPO_ROOT, "data", "devices");
const INDEX_PATH = path.resolve(REPO_ROOT, "index.md");

const CORE_PROTECTED = new Set([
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
]);

function scopeToSlug(scope) {
  return scope.toLowerCase().replace(/_/g, "-");
}

function platformCategory(platform) {
  return ["android_tv", "google_tv", "fire_tv"].includes(platform) ? "TV" : "Phone";
}

function extractUrls(summaryJson) {
  try {
    const obj = JSON.parse(summaryJson || "{}");
    const urls = new Set();
    for (const v of obj.negative_votes || []) if (v.url) urls.add(v.url);
    for (const v of obj.safe_votes || []) if (v.url) urls.add(v.url);
    return Array.from(urls).slice(0, 3);
  } catch {
    return [];
  }
}

const db = new DatabaseSync(DB_PATH, { readOnly: true });

const count = (sql) => db.prepare(sql).get().c;
const stats = {
  devices: count("SELECT COUNT(*) AS c FROM devices"),
  sources: count("SELECT COUNT(*) AS c FROM sources"),
  evidence: count("SELECT COUNT(*) AS c FROM package_evidence"),
  consensus: count("SELECT COUNT(*) AS c FROM package_consensus"),
  settledSafe: count(
    "SELECT COUNT(*) AS c FROM package_consensus WHERE conflict_status = 'settled_safe' AND effective_risk = 'safe'",
  ),
  conflicts: count(
    "SELECT COUNT(*) AS c FROM package_consensus WHERE conflict_status = 'unresolved_conflict'",
  ),
  doNotTouch: count("SELECT COUNT(*) AS c FROM package_consensus WHERE effective_risk = 'do_not_touch'"),
  procedures: count("SELECT COUNT(*) AS c FROM procedures"),
};

const devices = db
  .prepare("SELECT * FROM devices ORDER BY platform ASC, brand ASC, display_name ASC")
  .all();

fs.mkdirSync(DEVICES_DIR, { recursive: true });
for (const f of fs.readdirSync(DEVICES_DIR)) {
  if (f.endsWith(".md")) fs.unlinkSync(path.join(DEVICES_DIR, f));
}

const tvRows = [];
const phoneRows = [];

for (const dev of devices) {
  const slug = scopeToSlug(dev.device_scope);
  const cat = platformCategory(dev.platform);
  const aliases = JSON.parse(dev.aliases_json || "[]");
  const fws = JSON.parse(dev.firmware_families_json || "[]");

  const unsafeCrossScope = new Set(
    db
      .prepare(
        `SELECT DISTINCT package_id FROM package_consensus
         WHERE platform IN (?, 'android_generic')
           AND (effective_risk IN ('do_not_touch', 'risky') OR bootloop_source_count > 0 OR user_bricked_count > 0)`,
      )
      .all(dev.platform)
      .map((r) => r.package_id),
  );

  const consAll = db
    .prepare(
      `SELECT * FROM package_consensus
       WHERE platform = ? AND (device_scope = ? OR device_scope = 'all')
       ORDER BY CASE WHEN device_scope = ? THEN 0 ELSE 1 END, distinct_source_count DESC, package_id ASC`,
    )
    .all(dev.platform, dev.device_scope, dev.device_scope);

  const byPkg = new Map();
  for (const r of consAll) {
    if (!byPkg.has(r.package_id)) byPkg.set(r.package_id, r);
  }
  const uniqueCons = Array.from(byPkg.values());

  const safePkgs = uniqueCons.filter(
    (c) =>
      c.conflict_status === "settled_safe" &&
      c.effective_risk === "safe" &&
      !unsafeCrossScope.has(c.package_id) &&
      !CORE_PROTECTED.has(c.package_id),
  );
  const conflictPkgs = uniqueCons.filter((c) => c.conflict_status === "unresolved_conflict");
  const neverTouchPkgs = uniqueCons.filter((c) => c.effective_risk === "do_not_touch");

  const procs = db
    .prepare(
      `SELECT * FROM procedures
       WHERE platform = ? AND (device_scope = ? OR device_scope = 'all')
       ORDER BY CASE WHEN device_scope = ? THEN 0 ELSE 1 END, confidence_score DESC`,
    )
    .all(dev.platform, dev.device_scope, dev.device_scope);

  const lines = [
    `# ${dev.display_name}`,
    "",
    `> Back to [index.md](../../index.md) | Platform: \`${dev.platform}\` | Category: **${cat}** | Scope: \`${dev.device_scope}\``,
    "",
    `- **Brand:** ${dev.brand}`,
    `- **Aliases:** ${aliases.length ? aliases.join(", ") : "None"}`,
    `- **Firmware families:** ${fws.length ? fws.join(", ") : "Unspecified"}`,
    `- **Summary counts:** ${safePkgs.length} settled-safe · ${conflictPkgs.length} conflict-flagged · ${neverTouchPkgs.length} do-not-touch · ${procs.length} procedures`,
    "",
    "## Safety Rules",
    "",
    "- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`",
    "- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.",
    "- Restore any disabled package with `adb shell pm enable --user 0 <package>`.",
    "- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.",
    "",
    `## Settled-Safe Packages (${safePkgs.length})`,
    "",
  ];

  if (safePkgs.length === 0) {
    lines.push("_No multi-source settled-safe packages recorded for this specific scope yet._");
  } else {
    lines.push("| Package ID | Sources | Disable Command | Rollback Command |");
    lines.push("|---|---:|---|---|");
    for (const c of safePkgs.slice(0, 40)) {
      lines.push(
        `| \`${c.package_id}\` | ${c.distinct_source_count} | \`adb shell pm disable-user --user 0 ${c.package_id}\` | \`adb shell pm enable --user 0 ${c.package_id}\` |`,
      );
    }
    if (safePkgs.length > 40) {
      lines.push("", `_Showing top 40 of ${safePkgs.length}. Query \`data/grabb.db\` or use MCP tool \`get_verified_procedure\` for the full list._`);
    }
  }

  lines.push("", `## Conflict-Flagged Packages — Sources Disagree (${conflictPkgs.length})`, "");
  if (conflictPkgs.length === 0) {
    lines.push("_No unresolved source conflicts recorded for this scope._");
  } else {
    lines.push("| Package ID | Effective Risk | Summary | Sources |");
    lines.push("|---|---|---|---|");
    for (const c of conflictPkgs.slice(0, 30)) {
      const urls = extractUrls(c.conflict_summary_json)
        .map((u, idx) => `[src${idx + 1}](${u})`)
        .join(" ");
      const note = (c.dominant_breaks_what || c.resolution_reason || "").replace(/\|/g, "/");
      lines.push(`| \`${c.package_id}\` | \`${c.effective_risk}\` | ${note} | ${urls} |`);
    }
  }

  lines.push("", `## Never-Touch / Bootloop Risk Packages (${neverTouchPkgs.length})`, "");
  if (neverTouchPkgs.length === 0) {
    lines.push("_No do-not-touch packages recorded for this scope yet._");
  } else {
    lines.push("| Package ID | Bootloop Reports | Warning | Sources |");
    lines.push("|---|---:|---|---|");
    for (const c of neverTouchPkgs.slice(0, 35)) {
      const urls = extractUrls(c.conflict_summary_json)
        .map((u, idx) => `[src${idx + 1}](${u})`)
        .join(" ");
      const warn = (c.dominant_breaks_what || c.resolution_reason || "").replace(/\|/g, "/");
      lines.push(`| \`${c.package_id}\` | ${c.bootloop_source_count} | ${warn} | ${urls} |`);
    }
  }

  lines.push("", `## Structured Procedures (${procs.length})`, "");
  if (procs.length === 0) {
    lines.push("_No structured procedures recorded for this scope yet._");
  } else {
    lines.push("| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |");
    lines.push("|---|---|---|---|---:|---:|---|");
    for (const p of procs) {
      const dCount = JSON.parse(p.packages_to_disable_json || "[]").length;
      const nCount = JSON.parse(p.packages_never_to_touch_json || "[]").length;
      lines.push(
        `| \`${p.slug}\` | \`${p.method}\` | ${p.firmware_range} | \`${p.risk_level}\` | ${dCount} | ${nCount} | ${p.last_verified_date} |`,
      );
    }
  }
  lines.push("");

  fs.writeFileSync(path.join(DEVICES_DIR, `${slug}.md`), lines.join("\n"), "utf8");

  const row = `| [${dev.display_name}](data/devices/${slug}.md) | \`${dev.platform}\` | ${fws.join(", ") || "Unspecified"} | ${safePkgs.length} | ${conflictPkgs.length} | ${neverTouchPkgs.length} | ${procs.length} |`;
  if (cat === "TV") tvRows.push(row);
  else phoneRows.push(row);
}

const indexLines = [
  "# grabb — Master Repository Index",
  "",
  "> **Start here.** Every dataset, device safety sheet, conflict report, MCP tool, agent skill, script, architecture doc, and test in `grabb` is linked directly from this index.",
  "",
  "## Corpus Snapshot (`data/grabb.db`)",
  "",
  `| Metric | Count |`,
  `|---|---:|`,
  `| Canonical TV & Phone Devices | **${stats.devices}** |`,
  `| Verified Independent Sources (XDA, GitHub, Reddit, Measured DBs) | **${stats.sources}** |`,
  `| Atomic Package Evidence Rows | **${stats.evidence}** |`,
  `| Cross-Checked Package Consensus Records | **${stats.consensus}** |`,
  `| Settled-Safe Packages (multi-source corroborated) | **${stats.settledSafe}** |`,
  `| Unresolved Source Conflicts (auto-flagged risky/locked) | **${stats.conflicts}** |`,
  `| Do-Not-Touch / Bootloop-Risk Packages | **${stats.doNotTouch}** |`,
  `| Structured Procedures | **${stats.procedures}** |`,
  "",
  "## Quick Links",
  "",
  "- **Project Overview & Copy-Paste Agent Prompt:** [README.md](README.md)",
  "- **Universal Agent Safety Skill:** [skill/SKILL.md](skill/SKILL.md)",
  "- **SQLite Database (queryable locally or via MCP):** [data/grabb.db](data/grabb.db)",
  "- **Database Schema (SQLite + FTS5 + Triggers):** [scripts/schema.sql](scripts/schema.sql)",
  "- **Corpus Extraction & Conflict Summary:** [data/extraction_report.md](data/extraction_report.md)",
  "- **URL Curation Report (420 kept of 1,071 unique URLs):** [data/curation_report.md](data/curation_report.md)",
  "- **Compiled 300-Query Search Index:** [data/search_results_300.md](data/search_results_300.md)",
  "- **Curated URLs JSON:** [data/curated_urls.json](data/curated_urls.json)",
  "- **Deduplicated Search URLs JSON:** [data/dedup_urls.json](data/dedup_urls.json)",
  "",
  "## TV Devices (`data/devices/`)",
  "",
  "| Device | Platform | Firmware Families | Settled Safe | Conflicts | Never Touch | Procedures |",
  "|---|---|---|---:|---:|---:|---:|",
  ...tvRows,
  "",
  "## Phone & Tablet Devices (`data/devices/`)",
  "",
  "| Device | Platform | Firmware Families | Settled Safe | Conflicts | Never Touch | Procedures |",
  "|---|---|---|---:|---:|---:|---:|",
  ...phoneRows,
  "",
  "## MCP Server Source (`src/`)",
  "",
  "- [src/index.ts](src/index.ts) — Local stdio MCP server entrypoint (zero stdout pollution, zero API keys)",
  "- [src/tools.ts](src/tools.ts) — All 6 open-source MCP tools (`identify_device`, `check_debloat_list`, `get_safe_basics`, `get_verified_procedure`, `generate_safe_script`, `report_outcome`) + 2 resources (`grabb://stats`, `grabb://safety`)",
  "- [src/consensus.ts](src/consensus.ts) — Deterministic two-source conflict state machine, bootloop safety lock, and procedure rollup",
  "- [src/db.ts](src/db.ts) — Built-in `node:sqlite` wrapper (WAL, FTS5, transactions, zero native addons)",
  "- [src/parser.ts](src/parser.ts) — Raw `adb shell pm ...` / `pm list packages` line parser & package ID validator",
  "- [src/script_gen.ts](src/script_gen.ts) — Dry-run reversible `pm disable-user` + paired `rollback.sh` generator",
  "",
  "## Data Pipeline & Automation Scripts (`scripts/`)",
  "",
  "- [scripts/schema.sql](scripts/schema.sql) — Canonical 6-table + FTS5 + trigram DDL",
  "- [scripts/queries_300.json](scripts/queries_300.json) — 300 curated device/failure search queries",
  "- [scripts/run_searches.py](scripts/run_searches.py) — Rate-limited Context.dev search collector",
  "- [scripts/clean_urls.py](scripts/clean_urls.py) — Deduplicator & SEO/AI content-farm filter",
  "- [scripts/scrape_curated.py](scripts/scrape_curated.py) — Rate-limited page scraper with firmware detection",
  "- [scripts/extract_corpus.py](scripts/extract_corpus.py) — Structured package/verdict/procedure extractor (synthesized summaries only)",
  "- [scripts/build_db.ts](scripts/build_db.ts) — Idempotent SQLite builder & consensus recomputer",
  "- [scripts/generate_index.mjs](scripts/generate_index.mjs) — Regenerates `data/devices/*.md` and `index.md` from `data/grabb.db`",
  "",
  "## Documentation & Tests",
  "",
  "- [docs/PRODUCT_SPEC.md](docs/PRODUCT_SPEC.md) — Lean v1 schema, conflict state machine, and URL quality rubric",
  "- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — Original engineering & SQLite evaluation notes",
  "- [docs/VALIDATION_POSTS.md](docs/VALIDATION_POSTS.md) — Community feedback post drafts",
  "- [tests/grabb.test.ts](tests/grabb.test.ts) — Comprehensive unit, conflict-engine, MCP protocol, and live-corpus integrity test suite",
  "",
  "## Contributing & Sponsoring",
  "",
  "- Found a broken package, new firmware regression, missing device, or improvement? Open a Pull Request on GitHub (`https://github.com/virajshoor/grabb`).",
  "- Interested in sponsoring **grabb**? Email **grabb@virajshoor.com**.",
  "",
];

fs.writeFileSync(INDEX_PATH, indexLines.join("\n"), "utf8");
db.close();
console.log(`Generated ${devices.length} device sheets in data/devices/ and master index.md`);
