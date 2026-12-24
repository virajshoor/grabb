import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";

export type PlatformId =
  | "android_tv"
  | "google_tv"
  | "fire_tv"
  | "samsung_oneui"
  | "xiaomi_hyperos"
  | "android_generic"
  | "webos"
  | "tizen"
  | "ios"
  | "roku"
  | "vidaa"
  | "smartcast"
  | "tvos"
  | "fire_tablet"
  | "wear_os"
  | "quest_os";

export type RiskLevel =
  | "safe"
  | "caution"
  | "risky"
  | "conflict_flagged"
  | "do_not_touch";

export type ConflictStatus =
  | "settled_safe"
  | "settled_risky"
  | "settled_do_not_touch"
  | "unresolved_conflict"
  | "single_source_unverified";

export type Verdict =
  | "safe"
  | "caution"
  | "never_touch"
  | "causes_bootloop"
  | "breaks_feature";

export type SourceType =
  | "github_list"
  | "github_issue"
  | "xda_thread"
  | "reddit_thread"
  | "reddit_wiki"
  | "measured_db"
  | "tech_blog"
  | "oem_doc"
  | "qa_thread";

export type UserOutcome = "worked" | "broke_something" | "bricked";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const REPO_ROOT = path.resolve(__dirname, "..");

export function resolveDbPath(): string {
  const fromEnv = process.env.GRABB_DB_PATH?.trim();
  if (fromEnv) return path.resolve(fromEnv);
  return path.join(REPO_ROOT, "data", "grabb.db");
}

export function resolveSchemaPath(): string {
  const candidates = [
    path.join(REPO_ROOT, "scripts", "schema.sql"),
    path.resolve(__dirname, "..", "..", "scripts", "schema.sql"),
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error(`Unable to locate scripts/schema.sql (checked: ${candidates.join(", ")})`);
}

export function openGrabbDb(dbPath = resolveDbPath(), readOnly = false): DatabaseSync {
  if (!readOnly && dbPath !== ":memory:") {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }
  const db = new DatabaseSync(dbPath, {
    readOnly,
    timeout: 5000,
    enableForeignKeyConstraints: true,
  });

  db.exec("PRAGMA busy_timeout = 5000;");
  if (!readOnly && dbPath === ":memory:") {
    db.exec("PRAGMA synchronous = NORMAL;");
  }

  // Fast FTS5 capability check
  const opts = db.prepare("PRAGMA compile_options").all() as Array<{ compile_options: string }>;
  const hasFts5 = opts.some((r) => String(r.compile_options).includes("ENABLE_FTS5"));
  if (!hasFts5) {
    throw new Error("Embedded SQLite in this Node.js runtime lacks ENABLE_FTS5 support (Node >= 22.13 required).");
  }

  return db;
}

export function ensureSchema(db: DatabaseSync): void {
  const sql = fs.readFileSync(resolveSchemaPath(), "utf8");
  db.exec(sql);
}

export function withTransaction<T>(db: DatabaseSync, fn: () => T): T {
  db.exec("BEGIN IMMEDIATE;");
  try {
    const result = fn();
    db.exec("COMMIT;");
    return result;
  } catch (err) {
    try {
      db.exec("ROLLBACK;");
    } catch {
      // Ignore rollback error if no transaction is active
    }
    throw err;
  }
}

export function toPlain<T>(row: unknown): T {
  return Object.assign({}, row) as T;
}

export function sanitizeFtsQuery(raw: string): string {
  const tokens = raw
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter((t) => t.length >= 2);
  if (tokens.length === 0) return "";
  return tokens.map((t) => `"${t.replace(/"/g, "")}"`).join(" OR ");
}
