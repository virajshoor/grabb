#!/usr/bin/env node
/**
 * Local / Railway CLI admin tool for managing paid access and API keys.
 *
 * Usage:
 *   node scripts/admin_user.mjs list
 *   node scripts/admin_user.mjs set-paid <email-or-clerk-id> [note]
 *   node scripts/admin_user.mjs set-free <email-or-clerk-id>
 *   node scripts/admin_user.mjs revoke-key <key-id>
 */

import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const dbPath = process.env.GRABB_DB_PATH || path.resolve(process.cwd(), "data", "grabb.db");
const db = new DatabaseSync(dbPath, { timeout: 5000, enableForeignKeyConstraints: true });

const [cmd, arg1, ...rest] = process.argv.slice(2);

if (!cmd || cmd === "--help" || cmd === "-h") {
  console.log(`Usage:
  node scripts/admin_user.mjs list
  node scripts/admin_user.mjs set-paid <email-or-clerk-id> [note]
  node scripts/admin_user.mjs set-free <email-or-clerk-id>
  node scripts/admin_user.mjs revoke-key <key-id>`);
  process.exit(0);
}

if (cmd === "list") {
  const rows = db
    .prepare(
      `SELECT u.id, u.clerk_user_id, u.email, u.is_paid, u.paid_note, u.paid_since,
              (SELECT COUNT(*) FROM api_keys k WHERE k.user_id = u.id AND k.revoked_at IS NULL) AS active_keys
       FROM users u ORDER BY u.id DESC`,
    )
    .all();
  console.log(JSON.stringify(rows, null, 2));
  process.exit(0);
}

if (cmd === "set-paid" || cmd === "set-free") {
  if (!arg1) {
    console.error("Missing <email-or-clerk-id>");
    process.exit(2);
  }
  const isPaid = cmd === "set-paid" ? 1 : 0;
  const note = rest.join(" ") || (isPaid ? "Manual UPI activation" : "");
  const user = db
    .prepare(`SELECT id, email, clerk_user_id FROM users WHERE lower(email) = lower(?) OR clerk_user_id = ?`)
    .get(arg1, arg1);
  if (!user) {
    console.error(`User not found: ${arg1}`);
    process.exit(1);
  }
  db.prepare(
    `UPDATE users
     SET is_paid = ?,
         paid_note = ?,
         paid_since = CASE WHEN ? = 1 THEN COALESCE(paid_since, strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) ELSE NULL END,
         updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
     WHERE id = ?`,
  ).run(isPaid, note, isPaid, user.id);
  console.log(JSON.stringify({ ok: true, id: user.id, email: user.email, clerk_user_id: user.clerk_user_id, is_paid: Boolean(isPaid), note }));
  process.exit(0);
}

if (cmd === "revoke-key") {
  const keyId = Number(arg1);
  if (!Number.isInteger(keyId) || keyId <= 0) {
    console.error("Provide numeric <key-id>");
    process.exit(2);
  }
  const res = db
    .prepare(`UPDATE api_keys SET revoked_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = ? AND revoked_at IS NULL`)
    .run(keyId);
  if (res.changes === 0) {
    console.error(`Active API key #${keyId} not found.`);
    process.exit(1);
  }
  console.log(JSON.stringify({ ok: true, revoked_key_id: keyId }));
  process.exit(0);
}

console.error(`Unknown command: ${cmd}`);
process.exit(2);
