import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import {
  CORE_PROTECTED_PACKAGES,
  lookupPackageAudit,
  recomputeAllConsensus,
  recomputePackageConsensus,
  resolveDevice,
} from "../dist/consensus.js";
import { ensureSchema, openGrabbDb } from "../dist/db.js";
import { parsePackageListInput } from "../dist/parser.js";
import { generateSafeDebloatScripts } from "../dist/script_gen.js";
import { registerGrabbToolsAndResources } from "../dist/tools.js";

function seedFixtureDb() {
  const db = openGrabbDb(":memory:", false);
  ensureSchema(db);

  db.prepare(
    `INSERT INTO devices (device_scope, display_name, brand, platform, aliases_json, firmware_families_json, pitfalls_json)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    "tcl_google_tv",
    "TCL Google TV",
    "tcl",
    "google_tv",
    JSON.stringify(["TCL QM8", "TCL C845", "TCL Google TV"]),
    JSON.stringify(["Android TV 12", "Android TV 14"]),
    JSON.stringify(["Disabling setupwraith causes reboot loop on Google TV 14"]),
  );

  const insertSrc = db.prepare(
    `INSERT INTO sources (url, domain, source_type, trust_weight, title, published_date, fetched_at, body_sha256, section, syndication_group)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  );
  insertSrc.run(
    "https://debloattv.com/tcl-google-tv",
    "debloattv.com",
    "measured_db",
    1.2,
    "TCL Google TV Debloat",
    "2026-05-01",
    "2026-12-23T00:00:00Z",
    "hash1",
    "Android TV / Google TV",
    "",
  );
  insertSrc.run(
    "https://xdaforums.com/t/tcl-debloat.12345",
    "xdaforums.com",
    "xda_thread",
    1.0,
    "TCL Debloat XDA",
    "2026-06-01",
    "2026-12-23T00:00:00Z",
    "hash2",
    "Android TV / Google TV",
    "",
  );
  insertSrc.run(
    "https://mirror.example.com/copied-list",
    "mirror.example.com",
    "tech_blog",
    0.6,
    "Copied mirror",
    "2026-06-05",
    "2026-12-23T00:00:00Z",
    "hash1",
    "Android TV / Google TV",
    "syn_group_1",
  );
  insertSrc.run(
    "https://mirror2.example.com/copied-list-2",
    "mirror2.example.com",
    "tech_blog",
    0.6,
    "Copied mirror 2",
    "2026-06-06",
    "2026-12-23T00:00:00Z",
    "hash1",
    "Android TV / Google TV",
    "syn_group_1",
  );
  insertSrc.run(
    "https://github.com/example/cleanyourtv/issues/99",
    "github.com",
    "github_issue",
    1.3,
    "Bootloop after disabling setupwraith",
    "2026-07-01",
    "2026-12-23T00:00:00Z",
    "hash3",
    "Cross-device failures and tools",
    "",
  );
  insertSrc.run(
    "https://reddit.com/r/AndroidTV/comments/abc123",
    "reddit.com",
    "reddit_thread",
    0.8,
    "Cast broke after disabling package",
    "2026-08-01",
    "2026-12-23T00:00:00Z",
    "hash4",
    "Android TV / Google TV",
    "",
  );

  const insertEv = db.prepare(
    `INSERT INTO package_evidence (package_id, device, device_scope, platform, firmware_hint, verdict, breaks_what, source_url, source_type, source_date, excerpt)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  );

  // 1. Settled safe (2 independent sources agree)
  insertEv.run(
    "com.tcl.partnercustomizer",
    "TCL Google TV",
    "tcl_google_tv",
    "google_tv",
    "Android TV 12-14",
    "safe",
    "",
    "https://debloattv.com/tcl-google-tv",
    "measured_db",
    "2026-05-01",
    "Safe OEM partner customizer",
  );
  insertEv.run(
    "com.tcl.partnercustomizer",
    "TCL Google TV",
    "tcl_google_tv",
    "google_tv",
    "Android TV 14",
    "safe",
    "",
    "https://xdaforums.com/t/tcl-debloat.12345",
    "xda_thread",
    "2026-06-01",
    "Verified safe to disable",
  );

  // 2. Two syndicated mirrors MUST collapse into 1 single_source_unverified vote (not settled_safe!)
  insertEv.run(
    "com.tcl.mirroronly",
    "TCL Google TV",
    "tcl_google_tv",
    "google_tv",
    "Android TV 14",
    "safe",
    "",
    "https://mirror.example.com/copied-list",
    "tech_blog",
    "2026-06-05",
    "Mirror 1",
  );
  insertEv.run(
    "com.tcl.mirroronly",
    "TCL Google TV",
    "tcl_google_tv",
    "google_tv",
    "Android TV 14",
    "safe",
    "",
    "https://mirror2.example.com/copied-list-2",
    "tech_blog",
    "2026-06-06",
    "Mirror 2",
  );

  // 3. Non-catastrophic conflict (1 safe vs 1 breaks_feature)
  insertEv.run(
    "com.google.android.apps.mediashell",
    "TCL Google TV",
    "tcl_google_tv",
    "google_tv",
    "Android TV 14",
    "safe",
    "",
    "https://debloattv.com/tcl-google-tv",
    "measured_db",
    "2026-05-01",
    "Listed in aggressive debloat list",
  );
  insertEv.run(
    "com.google.android.apps.mediashell",
    "TCL Google TV",
    "tcl_google_tv",
    "google_tv",
    "Android TV 14",
    "breaks_feature",
    "Breaks Chromecast built-in casting",
    "https://reddit.com/r/AndroidTV/comments/abc123",
    "reddit_thread",
    "2026-08-01",
    "Disabling mediashell broke Cast completely",
  );

  // 4. Catastrophic conflict (1 safe vs 1 causes_bootloop -> MUST safety-lock to do_not_touch!)
  insertEv.run(
    "com.google.android.tungsten.setupwraith",
    "TCL Google TV",
    "tcl_google_tv",
    "google_tv",
    "Android TV 12",
    "safe",
    "",
    "https://debloattv.com/tcl-google-tv",
    "measured_db",
    "2026-05-01",
    "Older guide marked safe",
  );
  insertEv.run(
    "com.google.android.tungsten.setupwraith",
    "TCL Google TV",
    "tcl_google_tv",
    "google_tv",
    "Android TV 14",
    "causes_bootloop",
    "Causes reboot/setup loop on Google TV 14",
    "https://github.com/example/cleanyourtv/issues/99",
    "github_issue",
    "2026-07-01",
    "Bootloop reported after disabling setupwraith",
  );

  // 5. Cross-scope platform-wide bootloop overlay test
  insertEv.run(
    "com.tcl.overlaytest",
    "TCL Google TV",
    "tcl_google_tv",
    "google_tv",
    "Android TV 14",
    "safe",
    "",
    "https://debloattv.com/tcl-google-tv",
    "measured_db",
    "2026-05-01",
    "Marked safe on one model",
  );
  insertEv.run(
    "com.tcl.overlaytest",
    "TCL Google TV",
    "tcl_google_tv",
    "google_tv",
    "Android TV 14",
    "safe",
    "",
    "https://xdaforums.com/t/tcl-debloat.12345",
    "xda_thread",
    "2026-06-01",
    "Marked safe on one model",
  );
  insertEv.run(
    "com.tcl.overlaytest",
    "All",
    "all",
    "google_tv",
    "Android TV 14",
    "causes_bootloop",
    "Platform-wide bootloop warning",
    "https://github.com/example/cleanyourtv/issues/99",
    "github_issue",
    "2026-07-01",
    "Bootloop reported platform-wide",
  );

  db.prepare(
    `INSERT INTO procedures (
       slug, device, device_scope, platform, firmware_range, method,
       packages_to_disable_json, packages_never_to_touch_json, risk_level,
       rollback_steps_json, known_breakages_json, source_links_json, last_verified_date, confidence_score
     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    "tcl-google-tv-adb-disable",
    "TCL Google TV",
    "tcl_google_tv",
    "google_tv",
    "Android TV 12-14",
    "adb_disable",
    JSON.stringify([
      {
        package_id: "com.tcl.partnercustomizer",
        category: "telemetry",
        recommended_cmd: "pm disable-user --user 0 com.tcl.partnercustomizer",
        rollback_cmd: "pm enable --user 0 com.tcl.partnercustomizer",
        notes: "OEM customizer",
      },
    ]),
    JSON.stringify([
      {
        package_id: "com.google.android.tungsten.setupwraith",
        reason: "causes_bootloop",
        breaks_what: "Bootloop on reboot",
        source_urls: ["https://github.com/example/cleanyourtv/issues/99"],
      },
    ]),
    "safe",
    JSON.stringify([
      { order: 1, action: "Re-enable", command: "adb shell pm enable --user 0 com.tcl.partnercustomizer" },
    ]),
    JSON.stringify([]),
    JSON.stringify([
      { url: "https://debloattv.com/tcl-google-tv", source_type: "measured_db", date: "2026-05-01" },
    ]),
    "2026-08-01",
    0.85,
  );

  recomputeAllConsensus(db);
  return db;
}

test("parsePackageListInput parses raw ADB scripts, strips comments, and rejects injection tokens", () => {
  const raw = `
    # My viral reddit debloat list
    adb shell pm disable-user --user 0 com.tcl.partnercustomizer
    adb shell pm uninstall -k --user 0 com.google.android.apps.mediashell; rm -rf /
    package:com.google.android.tungsten.setupwraith
    $(whoami).evil
    not_a_package
    run_me.sh
    1.2.3
  `;
  const parsed = parsePackageListInput(raw);
  assert.deepEqual(parsed.packages, [
    "com.tcl.partnercustomizer",
    "com.google.android.apps.mediashell",
    "com.google.android.tungsten.setupwraith",
  ]);
});

test("conflict state machine enforces settled_safe, mirror collapse, unresolved_conflict, bootloop lock, and platform overlay", () => {
  const db = seedFixtureDb();

  const safeAudit = lookupPackageAudit(db, "com.tcl.partnercustomizer", "google_tv", "tcl_google_tv");
  assert.equal(safeAudit.conflict_status, "settled_safe");
  assert.equal(safeAudit.effective_risk, "safe");
  assert.equal(safeAudit.unverified, false);

  // Two syndicated mirrors MUST collapse into 1 unverified vote
  const mirrorAudit = lookupPackageAudit(db, "com.tcl.mirroronly", "google_tv", "tcl_google_tv");
  assert.equal(mirrorAudit.conflict_status, "single_source_unverified");
  assert.equal(mirrorAudit.distinct_source_count, 1);
  assert.equal(mirrorAudit.unverified, true);

  const conflictAudit = lookupPackageAudit(
    db,
    "com.google.android.apps.mediashell",
    "google_tv",
    "tcl_google_tv",
  );
  assert.equal(conflictAudit.conflict_status, "unresolved_conflict");
  assert.equal(conflictAudit.effective_risk, "risky");

  const bootloopAudit = lookupPackageAudit(
    db,
    "com.google.android.tungsten.setupwraith",
    "google_tv",
    "tcl_google_tv",
  );
  assert.equal(bootloopAudit.conflict_status, "unresolved_conflict");
  assert.equal(bootloopAudit.effective_risk, "do_not_touch");

  // Conservative platform-wide overlay must never be hidden by model-specific safe claim
  const overlayAudit = lookupPackageAudit(db, "com.tcl.overlaytest", "google_tv", "tcl_google_tv");
  assert.equal(overlayAudit.effective_risk, "do_not_touch");
  assert.equal(overlayAudit.inherited_from, "google_tv/all");
});

test("generateSafeDebloatScripts blocks do_not_touch/conflicts, rejects invalid IDs, and pairs rollback", () => {
  const db = seedFixtureDb();
  const audits = [
    lookupPackageAudit(db, "com.tcl.partnercustomizer", "google_tv", "tcl_google_tv"),
    lookupPackageAudit(db, "com.google.android.apps.mediashell", "google_tv", "tcl_google_tv"),
    lookupPackageAudit(db, "com.google.android.tungsten.setupwraith", "google_tv", "tcl_google_tv"),
    {
      ...lookupPackageAudit(db, "com.tcl.partnercustomizer", "google_tv", "tcl_google_tv"),
      package_id: "com.bad;rm -rf /",
    },
  ];
  const bundle = generateSafeDebloatScripts({
    deviceDisplay: "TCL Google TV",
    deviceScope: "tcl_google_tv",
    platform: "google_tv",
    firmware: "Android TV 14",
    audits,
    includeCaution: false,
    dryRunDefault: true,
    targetUser: 0,
  });
  assert.equal(bundle.included_count, 1);
  assert.equal(bundle.excluded_summary.conflict_flagged, 1);
  assert.equal(bundle.excluded_summary.do_not_touch, 1);
  assert.equal(bundle.excluded_summary.invalid_rejected, 1);
  assert.match(bundle.script, /DRY_RUN="\$\{DRY_RUN:-1\}"/);
  assert.match(bundle.script, /run_disable "com\.tcl\.partnercustomizer"/);
  assert.doesNotMatch(bundle.script, /run_disable "com\.google\.android\.tungsten\.setupwraith"/);
  assert.match(bundle.rollback_script, /pm enable --user 0 "com\.tcl\.partnercustomizer"/);
});

test("MCP end-to-end: all 6 tools and 2 resources work 100% free with zero API keys + bricked latch cannot be downgraded", async () => {
  const db = seedFixtureDb();
  const server = new McpServer({ name: "grabb-test", version: "0.1.0" });
  registerGrabbToolsAndResources(server, db);

  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  await server.connect(serverTransport);
  const client = new Client({ name: "test-client", version: "1.0.0" });
  await client.connect(clientTransport);

  // 1. identify_device
  const devRes = await client.callTool({
    name: "identify_device",
    arguments: { query: "TCL QM8 Google TV" },
  });
  const devJson = JSON.parse((devRes.content as Array<{ text: string }>)[0].text);
  assert.equal(devJson.device_scope, "tcl_google_tv");
  assert.equal(devJson.coverage.unresolved_conflicts, 2);

  // 2. check_debloat_list
  const checkRes = await client.callTool({
    name: "check_debloat_list",
    arguments: {
      device: "TCL Google TV",
      input:
        "adb shell pm disable-user --user 0 com.tcl.partnercustomizer\nadb shell pm disable-user --user 0 com.google.android.tungsten.setupwraith\ncom.google.android.apps.mediashell",
    },
  });
  const checkJson = JSON.parse((checkRes.content as Array<{ text: string }>)[0].text);
  assert.equal(checkJson.summary.overall_verdict, "unsafe_do_not_run");
  assert.equal(checkJson.summary.never_touch_count, 1);
  assert.equal(checkJson.summary.conflict_count, 1);
  assert.equal(checkJson.summary.safe_count, 1);

  // 3. get_safe_basics (excludes cross-scope bootloop overlay package!)
  const basicsRes = await client.callTool({
    name: "get_safe_basics",
    arguments: { device: "TCL Google TV" },
  });
  const basicsJson = JSON.parse((basicsRes.content as Array<{ text: string }>)[0].text);
  const starterIds = basicsJson.starter_packages.map((p: { package_id: string }) => p.package_id);
  assert.ok(starterIds.includes("com.tcl.partnercustomizer"));
  assert.ok(!starterIds.includes("com.tcl.overlaytest"));

  // 4. get_verified_procedure (100% free OSS — zero API key!)
  const procRes = await client.callTool({
    name: "get_verified_procedure",
    arguments: { slug: "tcl-google-tv-adb-disable", firmware: "Android TV 14" },
  });
  assert.equal(procRes.isError, false);
  const procJson = JSON.parse((procRes.content as Array<{ text: string }>)[0].text);
  assert.equal(procJson.slug, "tcl-google-tv-adb-disable");
  assert.equal(procJson.packages_to_disable.length, 1);

  // 5. generate_safe_script (100% free OSS — zero API key!)
  const scriptRes = await client.callTool({
    name: "generate_safe_script",
    arguments: { device: "TCL Google TV", procedure_slug: "tcl-google-tv-adb-disable" },
  });
  assert.equal(scriptRes.isError, false);
  const scriptJson = JSON.parse((scriptRes.content as Array<{ text: string }>)[0].text);
  assert.equal(scriptJson.included_count, 1);
  assert.match(scriptJson.rollback_script, /pm enable/);

  // 6. report_outcome: bricked immediately locks procedure to do_not_touch AND later worked cannot downgrade it!
  const brickRes = await client.callTool({
    name: "report_outcome",
    arguments: {
      device: "TCL Google TV",
      firmware: "Android TV 14",
      procedure_slug: "tcl-google-tv-adb-disable",
      package_ids: ["com.tcl.partnercustomizer"],
      outcome: "bricked",
      breakage_details: "Stuck on boot logo after firmware patch",
    },
  });
  const brickJson = JSON.parse((brickRes.content as Array<{ text: string }>)[0].text);
  assert.equal(brickJson.recorded, true);
  assert.equal(brickJson.updated_packages[0].new_risk, "do_not_touch");
  assert.ok(brickJson.escalated_procedures.includes("tcl-google-tv-adb-disable"));

  // Later 'worked' report must NOT downgrade the bricked procedure
  await client.callTool({
    name: "report_outcome",
    arguments: {
      device: "TCL Google TV",
      firmware: "Android TV 14",
      procedure_slug: "tcl-google-tv-adb-disable",
      package_ids: ["com.tcl.partnercustomizer"],
      outcome: "worked",
      reporter_hash: "aaaaaaaaaaaaaaaa",
    },
  });
  const procAfterWorked = db
    .prepare("SELECT risk_level FROM procedures WHERE slug = 'tcl-google-tv-adb-disable'")
    .get() as { risk_level: string };
  assert.equal(procAfterWorked.risk_level, "do_not_touch");

  // 7. Resources: grabb://stats & grabb://safety
  const statsRes = await client.readResource({ uri: "grabb://stats" });
  const statsJson = JSON.parse((statsRes.contents[0] as { text: string }).text);
  assert.equal(statsJson.devices, 1);
  assert.equal(statsJson.user_reports, 2);

  const safetyRes = await client.readResource({ uri: "grabb://safety" });
  assert.match((safetyRes.contents[0] as { text: string }).text, /100% open-source/i);

  assert.equal(resolveDevice(db, "Fire TV Stick 4K Max").platform, "fire_tv");
  assert.ok(recomputePackageConsensus(db, "com.tcl.partnercustomizer", "google_tv", "tcl_google_tv"));

  await client.close();
  await server.close();
});

test("shipped data/grabb.db passes integrity, safety guardrails, zero-prose, and index.md link checks", async () => {
  const dbPath = path.resolve("data/grabb.db");
  assert.ok(fs.existsSync(dbPath), "data/grabb.db must exist");

  const db = openGrabbDb(dbPath, true);
  const integrity = db.prepare("PRAGMA integrity_check").get() as { integrity_check: string };
  assert.equal(integrity.integrity_check, "ok");

  // Ensure ZERO hosted user/key tables exist in public OSS seed DB
  const privTables = db
    .prepare("SELECT name FROM sqlite_master WHERE type='table' AND name IN ('users','api_keys','report_jobs')")
    .all();
  assert.equal(privTables.length, 0, "Public OSS grabb.db must not contain private user/key tables");

  const count = (sql: string) => (db.prepare(sql).get() as { c: number }).c;
  assert.ok(count("SELECT COUNT(*) AS c FROM devices") >= 30);
  assert.ok(count("SELECT COUNT(*) AS c FROM sources") >= 400);
  assert.ok(count("SELECT COUNT(*) AS c FROM procedures") >= 100);
  assert.ok(
    count("SELECT COUNT(*) AS c FROM package_consensus WHERE conflict_status = 'unresolved_conflict'") >= 100,
  );
  assert.ok(
    count("SELECT COUNT(*) AS c FROM package_consensus WHERE effective_risk = 'do_not_touch'") >= 200,
  );

  // Verify ZERO raw markdown links or copied prose pipes in dominant_breaks_what
  const badProse = count(
    "SELECT COUNT(*) AS c FROM package_consensus WHERE dominant_breaks_what LIKE '%](http%' OR dominant_breaks_what LIKE '%|%'",
  );
  assert.equal(badProse, 0, "No raw copied markdown links or table pipes allowed in dominant_breaks_what");

  // Verify get_safe_basics NEVER recommends a CORE_PROTECTED_PACKAGES entry on real shipped DB
  const server = new McpServer({ name: "grabb-live-check", version: "0.1.0" });
  registerGrabbToolsAndResources(server, db);
  const [ct, st] = InMemoryTransport.createLinkedPair();
  await server.connect(st);
  const client = new Client({ name: "live-db-client", version: "1.0.0" });
  await client.connect(ct);

  for (const query of ["TCL Google TV", "Fire TV Stick 4K Max", "Samsung Galaxy S24", "Xiaomi HyperOS"]) {
    const res = await client.callTool({ name: "get_safe_basics", arguments: { device: query, limit: 25 } });
    const parsed = JSON.parse((res.content as Array<{ text: string }>)[0].text);
    for (const pkg of parsed.starter_packages) {
      assert.ok(
        !CORE_PROTECTED_PACKAGES.has(pkg.package_id),
        `Protected core package ${pkg.package_id} leaked into get_safe_basics for ${query}`,
      );
    }
  }
  await client.close();
  await server.close();
  db.close();

  // Verify index.md exists and every relative Markdown file link in index.md resolves on disk
  const indexText = fs.readFileSync(path.resolve("index.md"), "utf8");
  const linkMatches = [...indexText.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]);
  assert.ok(linkMatches.length >= 45, "index.md must link all device sheets and core repo files");
  for (const target of linkMatches) {
    if (/^https?:|^mailto:|^#/.test(target)) continue;
    const resolved = path.resolve(target);
    assert.ok(fs.existsSync(resolved), `Broken relative link in index.md: ${target}`);
  }
});
