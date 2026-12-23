import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { DatabaseSync } from "node:sqlite";

test("reseed_corpus.mjs refreshes corpus tables while preserving users, api_keys, and user_reports", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "grabb-reseed-test-"));
  const seedPath = path.join(tmpDir, "seed.db");
  const livePath = path.join(tmpDir, "live.db");
  const schemaSql = fs.readFileSync(path.resolve("scripts/schema.sql"), "utf8");

  try {
    // Build seed DB with updated corpus v2
    const seedDb = new DatabaseSync(seedPath);
    seedDb.exec(schemaSql);
    seedDb
      .prepare(
        `INSERT INTO devices (device_scope, display_name, brand, platform, aliases_json, firmware_families_json, pitfalls_json)
         VALUES ('tcl_google_tv', 'TCL Google TV (v2)', 'tcl', 'google_tv', '["TCL C845"]', '["Android TV 14"]', '[]')`,
      )
      .run();
    seedDb
      .prepare(
        `INSERT INTO sources (url, domain, source_type, trust_weight, title)
         VALUES ('https://tvbloat.com/v2', 'tvbloat.com', 'measured_db', 1.2, 'v2 list')`,
      )
      .run();
    seedDb
      .prepare(
        `INSERT INTO package_evidence (package_id, device, device_scope, platform, verdict, source_url, source_type)
         VALUES ('com.tcl.bloat', 'TCL Google TV', 'tcl_google_tv', 'google_tv', 'safe', 'https://tvbloat.com/v2', 'measured_db')`,
      )
      .run();
    seedDb.close();

    // Build live DB with v1 corpus PLUS a live user, API key, and user report
    const liveDb = new DatabaseSync(livePath);
    liveDb.exec(schemaSql);
    liveDb.exec(`
      CREATE TABLE users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        clerk_user_id TEXT NOT NULL UNIQUE,
        email TEXT NOT NULL DEFAULT '',
        is_paid INTEGER NOT NULL DEFAULT 0,
        paid_note TEXT NOT NULL DEFAULT '',
        paid_since TEXT NULL,
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
        updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
      );
      CREATE TABLE api_keys (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        name TEXT NOT NULL,
        key_prefix TEXT NOT NULL,
        key_hash TEXT NOT NULL UNIQUE,
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
        last_used_at TEXT NULL,
        revoked_at TEXT NULL
      );
      CREATE TABLE report_jobs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        report_id INTEGER NOT NULL UNIQUE REFERENCES user_reports(id) ON DELETE CASCADE,
        status TEXT NOT NULL DEFAULT 'pending',
        attempts INTEGER NOT NULL DEFAULT 0,
        max_attempts INTEGER NOT NULL DEFAULT 5,
        next_run_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
        last_error TEXT NOT NULL DEFAULT '',
        result_json TEXT NOT NULL DEFAULT '{}',
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
        updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
      );
    `);
    liveDb
      .prepare(
        `INSERT INTO devices (device_scope, display_name, brand, platform)
         VALUES ('tcl_google_tv', 'TCL Google TV (old v1)', 'tcl', 'google_tv')`,
      )
      .run();
    const u = liveDb
      .prepare(`INSERT INTO users (clerk_user_id, email, is_paid) VALUES ('user_123', 'alice@example.com', 1)`)
      .run();
    liveDb
      .prepare(`INSERT INTO api_keys (user_id, name, key_prefix, key_hash) VALUES (?, 'Laptop', 'grabb_live_abc', 'deadbeef')`)
      .run(u.lastInsertRowid);
    const rep = liveDb
      .prepare(
        `INSERT INTO user_reports (device, device_scope, platform, firmware, package_ids_json, outcome, breakage_details)
         VALUES ('TCL Google TV', 'tcl_google_tv', 'google_tv', 'Android TV 14', '["com.tcl.bloat"]', 'broke_something', 'Broke HDMI')`,
      )
      .run();
    liveDb.prepare(`INSERT INTO report_jobs (report_id, status) VALUES (?, 'done')`).run(rep.lastInsertRowid);
    liveDb.close();

    // Execute one-command reseed
    const out = execFileSync(
      process.execPath,
      [path.resolve("scripts/reseed_corpus.mjs"), "--seed", seedPath, "--target", livePath],
      { encoding: "utf8" },
    );
    const parsed = JSON.parse(out);
    assert.equal(parsed.ok, true);
    assert.equal(parsed.preserved.users.after, 1);
    assert.equal(parsed.preserved.api_keys.after, 1);
    assert.equal(parsed.preserved.user_reports.after, 1);

    // Verify corpus updated AND user/key/report survived AND report job was re-queued
    const verifyDb = new DatabaseSync(livePath);
    const dev = verifyDb.prepare(`SELECT display_name FROM devices WHERE device_scope = 'tcl_google_tv'`).get();
    assert.equal(dev.display_name, "TCL Google TV (v2)");
    const userRow = verifyDb.prepare(`SELECT email, is_paid FROM users WHERE clerk_user_id = 'user_123'`).get();
    assert.equal(userRow.email, "alice@example.com");
    assert.equal(userRow.is_paid, 1);
    const jobRow = verifyDb.prepare(`SELECT status FROM report_jobs WHERE report_id = ?`).get(rep.lastInsertRowid);
    assert.equal(jobRow.status, "pending");
    verifyDb.close();
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("admin_user.mjs sets paid status and revokes API keys cleanly", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "grabb-admin-test-"));
  const dbPath = path.join(tmpDir, "live.db");
  try {
    const db = new DatabaseSync(dbPath);
    db.exec(`
      CREATE TABLE users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        clerk_user_id TEXT NOT NULL UNIQUE,
        email TEXT NOT NULL DEFAULT '',
        is_paid INTEGER NOT NULL DEFAULT 0,
        paid_note TEXT NOT NULL DEFAULT '',
        paid_since TEXT NULL,
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
        updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
      );
      CREATE TABLE api_keys (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        key_prefix TEXT NOT NULL,
        key_hash TEXT NOT NULL UNIQUE,
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
        last_used_at TEXT NULL,
        revoked_at TEXT NULL
      );
    `);
    const u = db.prepare(`INSERT INTO users (clerk_user_id, email) VALUES ('user_abc', 'bob@example.com')`).run();
    const k = db.prepare(`INSERT INTO api_keys (user_id, name, key_prefix, key_hash) VALUES (?, 'Test', 'grabb_live_111', 'hash1')`).run(u.lastInsertRowid);
    db.close();

    const env = { ...process.env, GRABB_DB_PATH: dbPath };
    const paidOut = JSON.parse(
      execFileSync(process.execPath, [path.resolve("scripts/admin_user.mjs"), "set-paid", "bob@example.com", "UPI ref 123"], {
        env,
        encoding: "utf8",
      }),
    );
    assert.equal(paidOut.is_paid, true);

    const revOut = JSON.parse(
      execFileSync(process.execPath, [path.resolve("scripts/admin_user.mjs"), "revoke-key", String(k.lastInsertRowid)], {
        env,
        encoding: "utf8",
      }),
    );
    assert.equal(revOut.ok, true);

    const checkDb = new DatabaseSync(dbPath);
    assert.equal(checkDb.prepare(`SELECT is_paid FROM users WHERE email = 'bob@example.com'`).get().is_paid, 1);
    assert.ok(checkDb.prepare(`SELECT revoked_at FROM api_keys WHERE id = ?`).get(k.lastInsertRowid).revoked_at);
    checkDb.close();
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
