#!/usr/bin/env node
/**
 * Generates browsable Markdown reference files directly from data/grabb.db:
 *   - data/devices/<slug>.md (per canonical device + linked manual & tested model count)
 *   - data/manuals/README.md + data/manuals/<brand>.md (official TV & phone manuals + recovery guides)
 *   - data/cleanyourtv_models.md (all 552+ tested CleanYourTV TV models)
 *   - data/troubleshooting.md (structured troubleshooting & recovery entries)
 *   - index.md (master repository index linking everything)
 */

import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const REPO_ROOT = process.cwd();
const DB_PATH = path.resolve(REPO_ROOT, "data", "grabb.db");
const DEVICES_DIR = path.resolve(REPO_ROOT, "data", "devices");
const MANUALS_DIR = path.resolve(REPO_ROOT, "data", "manuals");
const CYTV_MODELS_PATH = path.resolve(REPO_ROOT, "data", "cleanyourtv_models.md");
const TROUBLE_PATH = path.resolve(REPO_ROOT, "data", "troubleshooting.md");
const INDEX_PATH = path.resolve(REPO_ROOT, "index.md");

const CORE_PROTECTED = new Set([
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
const CORE_RE =
  /^(android|android\.ext\.(services|shared)|com\.(google\.)?android\.sdksandbox|com\.android\.location\.fused|com\.android\.systemui|com\.android\.shell|com\.android\.phone|com\.android\.settings|com\.android\.tv\.settings|com\.(google\.)?android\.(permissioncontroller|packageinstaller|ext\.services|ext\.shared|modulemetadata)|com\.google\.android\.overlay\.modules.*|com\.android\.providers\..*|com\.cltv\.mal|com\.mediatek\.(tis|tv\.service|tv\.agent))$/;
const CORE_OK = /^com\.android\.providers\.(calendar|contacts|userdictionary|blockednumber)$/;

function isCoreProtected(pkg) {
  return CORE_PROTECTED.has(pkg) || (CORE_RE.test(pkg) && !CORE_OK.test(pkg));
}

function scopeToSlug(scope) {
  return scope.toLowerCase().replace(/_/g, "-");
}

function platformCategory(platform, scope = "") {
  if (["android_tv", "google_tv", "fire_tv", "webos", "tizen", "roku", "smartcast", "vidaa", "tvos"].includes(platform)) {
    return "TV";
  }
  if (["fire_tablet", "wear_os", "quest_os"].includes(platform) || ["android_tablet", "samsung_galaxy_tab"].includes(scope)) {
    return "Tablet / Wearable / XR";
  }
  return "Phone";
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

function cell(s) {
  return String(s || "").replace(/\|/g, "/").replace(/\r?\n/g, " ").trim();
}

const db = new DatabaseSync(DB_PATH, { readOnly: true });
const hasTable = (name) =>
  Boolean(db.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name=?").get(name));
const count = (sql) => db.prepare(sql).get().c;

const stats = {
  devices: count("SELECT COUNT(*) AS c FROM devices"),
  testedModels: hasTable("tested_models") ? count("SELECT COUNT(*) AS c FROM tested_models") : 0,
  manuals: hasTable("manuals") ? count("SELECT COUNT(*) AS c FROM manuals") : 0,
  troubleshooting: hasTable("troubleshooting") ? count("SELECT COUNT(*) AS c FROM troubleshooting") : 0,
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

// Map manuals by device_scope and brand
const manualsAll = hasTable("manuals")
  ? db.prepare("SELECT * FROM manuals ORDER BY category ASC, brand ASC, device_name ASC").all()
  : [];
const manualByScope = new Map();
const manualsByBrand = new Map();
for (const m of manualsAll) {
  manualByScope.set(m.device_scope, m);
  if (!manualsByBrand.has(m.brand)) manualsByBrand.set(m.brand, []);
  manualsByBrand.get(m.brand).push(m);
}

// 1. Generate data/manuals/<brand>.md and data/manuals/README.md
fs.mkdirSync(MANUALS_DIR, { recursive: true });
for (const f of fs.readdirSync(MANUALS_DIR)) {
  if (f.endsWith(".md")) fs.unlinkSync(path.join(MANUALS_DIR, f));
}

const brandLinks = [];
for (const [brand, list] of [...manualsByBrand.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
  const bSlug = scopeToSlug(brand);
  const lines = [
    `# ${brand.charAt(0).toUpperCase() + brand.slice(1)} — Official Manuals & Recovery Guides`,
    "",
    `> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)`,
    "",
    "Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.",
    "",
  ];
  for (const m of list) {
    const models = JSON.parse(m.model_numbers_json || "[]");
    const devSteps = JSON.parse(m.developer_options_steps_json || "[]");
    const resetSteps = JSON.parse(m.factory_reset_steps_json || "[]");
    const recSteps = JSON.parse(m.recovery_mode_steps_json || "[]");
    const buttons = JSON.parse(m.remote_and_buttons_json || "[]");
    const quirks = JSON.parse(m.known_quirks_json || "[]");
    const links = JSON.parse(m.source_links_json || "[]");

    lines.push(`## ${m.device_name}`);
    lines.push("");
    lines.push(`- **Category:** ${m.category.toUpperCase()} | **Platform:** \`${m.platform}\` | **Scope:** \`${m.device_scope}\``);
    if (models.length) lines.push(`- **Model codes observed:** ${models.join(", ")}`);
    if (m.manual_url) lines.push(`- **Official Manual / Guide:** [${cell(m.manual_title) || m.source_domain}](${m.manual_url})`);
    if (m.support_page_url && m.support_page_url !== m.manual_url) {
      lines.push(`- **Support Page:** [${m.support_page_url}](${m.support_page_url})`);
    }
    if (m.adb_notes) lines.push(`- **ADB / Debug Notes:** ${m.adb_notes}`);
    lines.push("");

    if (devSteps.length) {
      lines.push("### Developer Options & Debugging", "");
      devSteps.forEach((s, i) => lines.push(`${i + 1}. ${s}`));
      lines.push("");
    }
    if (resetSteps.length) {
      lines.push("### Factory Reset", "");
      resetSteps.forEach((s, i) => lines.push(`${i + 1}. ${s}`));
      lines.push("");
    }
    if (recSteps.length) {
      lines.push("### Recovery / Fastboot / Hardware Reset", "");
      recSteps.forEach((s, i) => lines.push(`${i + 1}. ${s}`));
      lines.push("");
    }
    if (buttons.length) {
      lines.push("### Remote & Button Combos", "");
      buttons.forEach((b) => lines.push(`- ${b}`));
      lines.push("");
    }
    if (quirks.length) {
      lines.push("### Known Quirks", "");
      quirks.forEach((q) => lines.push(`- ${q}`));
      lines.push("");
    }
    if (links.length) {
      lines.push("### Sources", "");
      links.forEach((l) => lines.push(`- [${cell(l.title) || l.url}](${l.url})${l.date ? ` (${l.date})` : ""}`));
      lines.push("");
    }
  }
  fs.writeFileSync(path.join(MANUALS_DIR, `${bSlug}.md`), lines.join("\n"), "utf8");
  const cats = Array.from(new Set(list.map((x) => x.category.toUpperCase()))).join(", ");
  brandLinks.push(`| [${brand.charAt(0).toUpperCase() + brand.slice(1)}](${bSlug}.md) | ${cats} | ${list.length} |`);
}

const manualsIndex = [
  "# TV & Phone Official Manuals & Recovery Guides",
  "",
  `> Back to [index.md](../../index.md) | Total manual records: **${manualsAll.length}** across **${manualsByBrand.size}** brands.`,
  "",
  "| Brand | Categories | Manual Records |",
  "|---|---|---:|",
  ...brandLinks,
  "",
];
fs.writeFileSync(path.join(MANUALS_DIR, "README.md"), manualsIndex.join("\n"), "utf8");

// 2. Generate data/cleanyourtv_models.md
if (hasTable("tested_models")) {
  const models = db
    .prepare("SELECT * FROM tested_models ORDER BY brand ASC, model_name ASC")
    .all();
  const mLines = [
    "# CleanYourTV Tested TV Models",
    "",
    `> Back to [index.md](../index.md) | Attribution: [Gathin23/cleanyourtv](https://github.com/Gathin23/cleanyourtv) (MIT License — see [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md)).`,
    "",
    `Total owner-tested TV configurations imported: **${models.length}**.`,
    "",
    "| Model | Brand | Platform | OS | Build | Disabled | Kept | Canonical Sheet | Source |",
    "|---|---|---|---|---|---:|---:|---|---|",
  ];
  for (const m of models) {
    const devLink =
      m.device_scope && m.device_scope !== "all"
        ? `[${m.device_scope}](devices/${scopeToSlug(m.device_scope)}.md)`
        : "platform-wide";
    mLines.push(
      `| ${cell(m.model_name)} | ${cell(m.brand)} | \`${m.platform}\` | ${cell(m.os_version)} | ${cell(m.build_hint)} | ${m.disabled_count} | ${m.kept_count} | ${devLink} | [list](${m.source_url}) |`,
    );
  }
  mLines.push("");
  fs.writeFileSync(CYTV_MODELS_PATH, mLines.join("\n"), "utf8");
}

// 3. Generate data/troubleshooting.md
if (hasTable("troubleshooting")) {
  const items = db
    .prepare("SELECT * FROM troubleshooting ORDER BY category ASC, title ASC")
    .all();
  const tLines = [
    "# Troubleshooting & Recovery Guide",
    "",
    `> Back to [index.md](../index.md) | Synthesized from [Gathin23/cleanyourtv](https://github.com/Gathin23/cleanyourtv) (MIT — see [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md)).`,
    "",
    `Total structured troubleshooting entries: **${items.length}**.`,
    "",
  ];
  let lastCat = "";
  for (const t of items) {
    if (t.category !== lastCat) {
      lastCat = t.category;
      tLines.push(`## ${lastCat.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}`, "");
    }
    const brands = JSON.parse(t.brands_json || "[]").join(", ");
    const plats = JSON.parse(t.platforms_json || "[]").join(", ");
    const steps = JSON.parse(t.fix_steps_json || "[]");
    const cmds = JSON.parse(t.commands_json || "[]");
    const pkgs = JSON.parse(t.affected_packages_json || "[]");
    tLines.push(`### ${t.title}`);
    tLines.push("");
    tLines.push(`- **Brands:** ${brands} | **Platforms:** \`${plats}\``);
    tLines.push(`- **Cause:** ${t.cause}`);
    if (pkgs.length) tLines.push(`- **Affected packages:** ${pkgs.map((p) => `\`${p}\``).join(", ")}`);
    if (steps.length) {
      tLines.push("- **Fix steps:**");
      steps.forEach((s) => tLines.push(`  - ${s}`));
    }
    if (cmds.length) {
      tLines.push("- **Diagnostic / recovery commands:**");
      tLines.push("```sh");
      cmds.forEach((c) => tLines.push(c));
      tLines.push("```");
    }
    const srcLabel = String(t.source_url || "").includes("cleanyourtv") ? "CleanYourTV docs" : "source reference";
    tLines.push(`- **Source:** [${srcLabel}](${t.source_url})`);
    tLines.push("");
  }
  fs.writeFileSync(TROUBLE_PATH, tLines.join("\n"), "utf8");
}

// 4. Generate data/devices/<slug>.md
const devices = db
  .prepare("SELECT * FROM devices ORDER BY platform ASC, brand ASC, display_name ASC")
  .all();

fs.mkdirSync(DEVICES_DIR, { recursive: true });
for (const f of fs.readdirSync(DEVICES_DIR)) {
  if (f.endsWith(".md")) fs.unlinkSync(path.join(DEVICES_DIR, f));
}

const tvRows = [];
const phoneRows = [];
const otherRows = [];

for (const dev of devices) {
  const slug = scopeToSlug(dev.device_scope);
  const cat = platformCategory(dev.platform, dev.device_scope);
  const aliases = JSON.parse(dev.aliases_json || "[]");
  const fws = JSON.parse(dev.firmware_families_json || "[]");
  const manual = manualByScope.get(dev.device_scope);
  const testedCount = hasTable("tested_models")
    ? count(`SELECT COUNT(*) AS c FROM tested_models WHERE device_scope = '${dev.device_scope.replace(/'/g, "''")}'`)
    : 0;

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
      !isCoreProtected(c.package_id),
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
    `- **Aliases:** ${aliases.length ? aliases.slice(0, 18).join(", ") : "None"}`,
    `- **Firmware families:** ${fws.length ? fws.join(", ") : "Unspecified"}`,
    `- **Summary counts:** ${safePkgs.length} settled-safe · ${conflictPkgs.length} conflict-flagged · ${neverTouchPkgs.length} do-not-touch · ${procs.length} procedures${testedCount ? ` · ${testedCount} tested CleanYourTV models` : ""}`,
  ];

  if (manual) {
    const brandFile = `../manuals/${scopeToSlug(manual.brand)}.md`;
    lines.push(`- **Manual & recovery guide:** [${manual.device_name} manual](${brandFile})${manual.manual_url ? ` · [Official doc](${manual.manual_url})` : ""}`);
  }

  lines.push(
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
  );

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
      const note = cell(c.dominant_breaks_what || c.resolution_reason || "");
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
      const warn = cell(c.dominant_breaks_what || c.resolution_reason || "");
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
        `| \`${p.slug}\` | \`${p.method}\` | ${cell(p.firmware_range)} | \`${p.risk_level}\` | ${dCount} | ${nCount} | ${p.last_verified_date} |`,
      );
    }
  }
  lines.push("");

  fs.writeFileSync(path.join(DEVICES_DIR, `${slug}.md`), lines.join("\n"), "utf8");

  const manualCell = manual ? `[manual](data/manuals/${scopeToSlug(manual.brand)}.md)` : "—";
  const row = `| [${dev.display_name}](data/devices/${slug}.md) | \`${dev.platform}\` | ${fws.slice(0, 3).join(", ") || "Unspecified"} | ${safePkgs.length} | ${conflictPkgs.length} | ${neverTouchPkgs.length} | ${procs.length} | ${manualCell} |`;
  if (cat === "TV") tvRows.push(row);
  else if (cat === "Phone") phoneRows.push(row);
  else otherRows.push(row);
}

// 5. Master index.md
const indexLines = [
  "# grabb — Master Repository Index",
  "",
  "> **Start here.** Every dataset, device safety sheet, official TV/phone manual guide, CleanYourTV tested model list, troubleshooting entry, conflict report, MCP tool, agent skill, script, doc, and test in `grabb` is linked directly from this index.",
  "",
  "## Corpus Snapshot (`data/grabb.db`)",
  "",
  "| Metric | Count |",
  "|---|---:|",
  `| Canonical TV & Phone Devices | **${stats.devices}** |`,
  `| CleanYourTV Owner-Tested TV Models | **${stats.testedModels}** |`,
  `| Official TV & Phone Manuals / Recovery Guides | **${stats.manuals}** |`,
  `| Structured Troubleshooting Entries | **${stats.troubleshooting}** |`,
  `| Verified Independent Sources (XDA, GitHub, CleanYourTV, Reddit, OEM Docs) | **${stats.sources}** |`,
  `| Atomic Package Evidence Rows | **${stats.evidence}** |`,
  `| Cross-Checked Package Consensus Records | **${stats.consensus}** |`,
  `| Settled-Safe Packages (effective risk = \`safe\`) | **${stats.settledSafe}** |`,
  `| Unresolved Source Conflicts (auto-flagged risky/locked) | **${stats.conflicts}** |`,
  `| Do-Not-Touch / Bootloop-Risk Packages | **${stats.doNotTouch}** |`,
  `| Structured Procedures | **${stats.procedures}** |`,
  "",
  "## Quick Links",
  "",
  "- **Project Overview & Copy-Paste Agent Prompt:** [README.md](README.md)",
  "- **Universal Agent Safety Skill:** [skill/SKILL.md](skill/SKILL.md)",
  "- **License (MIT):** [LICENSE](LICENSE)",
  "- **Third-Party Attribution (CleanYourTV MIT):** [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)",
  "- **SQLite Database (queryable locally or via MCP):** [data/grabb.db](data/grabb.db)",
  "- **TV & Phone Manuals & Recovery Index:** [data/manuals/README.md](data/manuals/README.md)",
  "- **CleanYourTV Tested Models Table:** [data/cleanyourtv_models.md](data/cleanyourtv_models.md)",
  "- **Troubleshooting & Recovery Guide:** [data/troubleshooting.md](data/troubleshooting.md)",
  "- **Database Schema (SQLite + FTS5 + Triggers):** [scripts/schema.sql](scripts/schema.sql)",
  "- **Corpus Extraction & Conflict Summary (TV + Core):** [data/extraction_report.md](data/extraction_report.md)",
  "- **Phone & Expansion Extraction Reports:** [data/phone_extraction_report.md](data/phone_extraction_report.md) | [data/bonus_extraction_report.md](data/bonus_extraction_report.md)",
  "- **URL Curation Reports:** [data/curation_report.md](data/curation_report.md) | [data/phone_curation_report.md](data/phone_curation_report.md) | [data/bonus_curation_report.md](data/bonus_curation_report.md)",
  "- **Compiled Search Indexes:** [data/search_results_300.md](data/search_results_300.md) | [data/phone_search_results_300.md](data/phone_search_results_300.md) | [data/bonus_search_results_22.md](data/bonus_search_results_22.md)",
  "- **Curated URLs JSON:** [data/curated_urls.json](data/curated_urls.json) | [data/phone_curated_urls.json](data/phone_curated_urls.json) | [data/bonus_curated_urls.json](data/bonus_curated_urls.json)",
  "- **Deduplicated Search URLs JSON:** [data/dedup_urls.json](data/dedup_urls.json) | [data/phone_dedup_urls.json](data/phone_dedup_urls.json) | [data/bonus_dedup_urls.json](data/bonus_dedup_urls.json)",
  "",
  "## TV Devices (`data/devices/`)",
  "",
  "| Device | Platform | Firmware Families | Settled Safe | Conflicts | Never Touch | Procedures | Manual |",
  "|---|---|---|---:|---:|---:|---:|---|",
  ...tvRows,
  "",
  "## Phone Devices (`data/devices/`)",
  "",
  "| Device | Platform | Firmware Families | Settled Safe | Conflicts | Never Touch | Procedures | Manual |",
  "|---|---|---|---:|---:|---:|---:|---|",
  ...phoneRows,
  "",
  "## Tablets, Wearables & XR Headsets (`data/devices/`)",
  "",
  "| Device | Platform | Firmware Families | Settled Safe | Conflicts | Never Touch | Procedures | Manual |",
  "|---|---|---|---:|---:|---:|---:|---|",
  ...otherRows,
  "",
  "## MCP Server Source (`src/`)",
  "",
  "- [src/index.ts](src/index.ts) — Local stdio MCP server entrypoint (zero stdout pollution, zero API keys)",
  "- [src/tools.ts](src/tools.ts) — All 8 open-source MCP tools (`identify_device`, `check_debloat_list`, `get_safe_basics`, `get_verified_procedure`, `generate_safe_script`, `report_outcome`, `get_device_manual`, `search_troubleshooting`) + 2 resources (`grabb://stats`, `grabb://safety`)",
  "- [src/consensus.ts](src/consensus.ts) — Deterministic two-source conflict state machine, `CORE_RE` protection, bootloop safety lock, and procedure rollup",
  "- [src/db.ts](src/db.ts) — Built-in `node:sqlite` wrapper (FTS5, transactions, zero native addons)",
  "- [src/parser.ts](src/parser.ts) — Raw `adb shell pm ...` / `pm list packages` line parser & package ID validator",
  "- [src/script_gen.ts](src/script_gen.ts) — Dry-run reversible `pm disable-user` + paired `rollback.sh` generator",
  "",
  "## Data Pipeline & Automation Scripts (`scripts/`)",
  "",
  "- [scripts/schema.sql](scripts/schema.sql) — Canonical 9-table + FTS5 + trigram DDL",
  "- [scripts/queries_300.json](scripts/queries_300.json) — 300 curated TV/phone debloat & failure search queries",
  "- [scripts/phone_queries_300.json](scripts/phone_queries_300.json) — 300 curated cross-brand phone debloat, breakage & official manual queries",
  "- [scripts/bonus_queries_22.json](scripts/bonus_queries_22.json) — 22 targeted TV, phone, tablet, Wear OS & Meta Quest queries",
  "- [scripts/run_searches.py](scripts/run_searches.py) — Rate-limited Context.dev search collector",
  "- [scripts/clean_urls.py](scripts/clean_urls.py) — Deduplicator & SEO/AI content-farm filter",
  "- [scripts/scrape_curated.py](scripts/scrape_curated.py) — Rate-limited page scraper with firmware detection",
  "- [scripts/extract_corpus.py](scripts/extract_corpus.py) — Structured package/verdict/procedure extractor (synthesized summaries only)",
  "- [scripts/import_cleanyourtv.py](scripts/import_cleanyourtv.py) — Importer for `Gathin23/cleanyourtv` (552 models, evidence, quirks, troubleshooting)",
  "- [scripts/manual_queries.json](scripts/manual_queries.json) — Official TV & phone manual discovery queries",
  "- [scripts/fetch_manuals.py](scripts/fetch_manuals.py) — Rate-limited official manual search & HTML scraper",
  "- [scripts/extract_manuals.py](scripts/extract_manuals.py) — Structured OEM manual & recovery checklist extractor",
  "- [scripts/build_db.ts](scripts/build_db.ts) — Multi-bundle idempotent SQLite builder & consensus recomputer",
  "- [scripts/generate_index.mjs](scripts/generate_index.mjs) — Regenerates `data/devices/*.md`, `data/manuals/*.md`, `data/cleanyourtv_models.md`, `data/troubleshooting.md`, and `index.md`",
  "",
  "## Documentation & Tests",
  "",
  "- [docs/PRODUCT_SPEC.md](docs/PRODUCT_SPEC.md) — Lean v1 schema, conflict state machine, and URL quality rubric",
  "- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — Original engineering & SQLite evaluation notes",
  "- [docs/VALIDATION_POSTS.md](docs/VALIDATION_POSTS.md) — Community feedback post drafts",
  "- [tests/grabb.test.ts](tests/grabb.test.ts) — TypeScript unit, conflict-engine, `CORE_RE`, 8-tool MCP E2E, and live-DB/index link checks",
  "- [tests/test_pipeline.py](tests/test_pipeline.py) — Python extractor, CleanYourTV importer, and manual extractor unit tests",
  "",
  "## Contributing & Sponsoring",
  "",
  "- Found a broken package, new firmware regression, missing device/manual, or improvement? Open a Pull Request on GitHub (`https://github.com/virajshoor/grabb`).",
  "- Interested in sponsoring **grabb**? Email **grabb@virajshoor.com**.",
  "",
];

fs.writeFileSync(INDEX_PATH, indexLines.join("\n"), "utf8");
db.close();
console.log(
  `Generated ${devices.length} device sheets, ${manualsByBrand.size} brand manual sheets (${manualsAll.length} manuals), cleanyourtv_models.md, troubleshooting.md, and index.md`,
);
