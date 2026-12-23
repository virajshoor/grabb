import assert from "node:assert/strict";
import test from "node:test";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { createSignedApiKey, verifyApiKey } from "../dist/auth.js";
import {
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
    "Safe OEM telemetry partner customizer",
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

  // 2. Non-catastrophic conflict (1 safe vs 1 breaks_feature)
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

  // 3. Catastrophic conflict (1 safe vs 1 causes_bootloop -> MUST safety-lock to do_not_touch!)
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
    "TV stuck in bootloop after pm disable-user setupwraith",
  );

  // Procedure referencing the safe package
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

test("parsePackageListInput parses raw ADB scripts, pm list output, and strips comments", () => {
  const raw = `
    # My viral reddit debloat list
    adb shell pm disable-user --user 0 com.tcl.partnercustomizer
    adb shell pm uninstall -k --user 0 com.google.android.apps.mediashell;
    package:com.google.android.tungsten.setupwraith
    not_a_package
    run_me.sh
  `;
  const parsed = parsePackageListInput(raw);
  assert.deepEqual(parsed.packages, [
    "com.tcl.partnercustomizer",
    "com.google.android.apps.mediashell",
    "com.google.android.tungsten.setupwraith",
  ]);
});

test("conflict state machine enforces settled_safe, unresolved_conflict, and bootloop safety lock", () => {
  const db = seedFixtureDb();

  const safeAudit = lookupPackageAudit(db, "com.tcl.partnercustomizer", "google_tv", "tcl_google_tv");
  assert.equal(safeAudit.conflict_status, "settled_safe");
  assert.equal(safeAudit.effective_risk, "safe");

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
});

test("generateSafeDebloatScripts blocks do_not_touch and unresolved_conflict and pairs rollback", () => {
  const db = seedFixtureDb();
  const audits = [
    lookupPackageAudit(db, "com.tcl.partnercustomizer", "google_tv", "tcl_google_tv"),
    lookupPackageAudit(db, "com.google.android.apps.mediashell", "google_tv", "tcl_google_tv"),
    lookupPackageAudit(db, "com.google.android.tungsten.setupwraith", "google_tv", "tcl_google_tv"),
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
  assert.match(bundle.script, /run_disable "com\.tcl\.partnercustomizer"/);
  assert.doesNotMatch(bundle.script, /run_disable "com\.google\.android\.tungsten\.setupwraith"/);
  assert.match(bundle.rollback_script, /pm enable --user 0 "com\.tcl\.partnercustomizer"/);
});

test("offline HMAC API key verification works cleanly", () => {
  const prevSecret = process.env.GRABB_KEY_SECRET;
  const prevKeys = process.env.GRABB_VALID_KEYS;
  try {
    process.env.GRABB_KEY_SECRET = "test-secret-key-grabb";
    delete process.env.GRABB_VALID_KEYS;
    const validKey = createSignedApiKey("test-secret-key-grabb", Math.floor(Date.now() / 1000) + 3600);
    assert.equal(verifyApiKey(validKey).authorized, true);
    assert.equal(verifyApiKey("grabb_live_tampered.bad").authorized, false);
    assert.equal(verifyApiKey("").authorized, false);
  } finally {
    if (prevSecret === undefined) delete process.env.GRABB_KEY_SECRET;
    else process.env.GRABB_KEY_SECRET = prevSecret;
    if (prevKeys === undefined) delete process.env.GRABB_VALID_KEYS;
    else process.env.GRABB_VALID_KEYS = prevKeys;
  }
});

test("MCP end-to-end: free check_debloat_list, paid gating, and live report_outcome escalation", async () => {
  const db = seedFixtureDb();
  const server = new McpServer({ name: "grabb-test", version: "0.1.0" });
  registerGrabbToolsAndResources(server, db);

  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  await server.connect(serverTransport);
  const client = new Client({ name: "test-client", version: "1.0.0" });
  await client.connect(clientTransport);

  const devRes = await client.callTool({
    name: "identify_device",
    arguments: { query: "TCL QM8 Google TV" },
  });
  const devJson = JSON.parse((devRes.content as Array<{ text: string }>)[0].text);
  assert.equal(devJson.device_scope, "tcl_google_tv");
  assert.equal(devJson.coverage.unresolved_conflicts, 2);

  // Free checker catches conflict & bootloop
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

  // Paid tool rejects without API key
  const unpaid = await client.callTool({
    name: "get_verified_procedure",
    arguments: { slug: "tcl-google-tv-adb-disable" },
  });
  assert.equal(unpaid.isError, true);

  // Paid tool succeeds with valid API key
  const prevValid = process.env.GRABB_VALID_KEYS;
  try {
    process.env.GRABB_VALID_KEYS = "grabb_live_testkey123";
    const paid = await client.callTool({
      name: "get_verified_procedure",
      arguments: { slug: "tcl-google-tv-adb-disable", api_key: "grabb_live_testkey123" },
    });
    assert.equal(paid.isError, false);
    const paidJson = JSON.parse((paid.content as Array<{ text: string }>)[0].text);
    assert.equal(paidJson.slug, "tcl-google-tv-adb-disable");
  } finally {
    if (prevValid === undefined) delete process.env.GRABB_VALID_KEYS;
    else process.env.GRABB_VALID_KEYS = prevValid;
  }

  // Live feedback loop: reporting broke_something immediately escalates settled_safe -> unresolved_conflict
  const repRes = await client.callTool({
    name: "report_outcome",
    arguments: {
      device: "TCL Google TV",
      firmware: "Android TV 14",
      procedure_slug: "tcl-google-tv-adb-disable",
      package_ids: ["com.tcl.partnercustomizer"],
      outcome: "broke_something",
      breakage_details: "Broke HDMI-CEC settings on latest patch",
    },
  });
  const repJson = JSON.parse((repRes.content as Array<{ text: string }>)[0].text);
  assert.equal(repJson.recorded, true);
  assert.equal(repJson.updated_packages[0].previous_status, "settled_safe");
  assert.equal(repJson.updated_packages[0].new_status, "unresolved_conflict");
  assert.equal(repJson.updated_packages[0].new_risk, "risky");
  assert.ok(repJson.escalated_procedures.includes("tcl-google-tv-adb-disable"));

  // Device resolution helper sanity check
  assert.equal(resolveDevice(db, "Fire TV Stick 4K Max").platform, "fire_tv");
  assert.ok(recomputePackageConsensus(db, "com.tcl.partnercustomizer", "google_tv", "tcl_google_tv"));

  await client.close();
  await server.close();
});
