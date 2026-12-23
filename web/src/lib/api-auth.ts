import crypto from "node:crypto";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { getDb, toPlain } from "./db";

export interface UserRow {
  id: number;
  clerk_user_id: string;
  email: string;
  is_paid: number;
  paid_note: string;
  paid_since: string | null;
  created_at: string;
  updated_at: string;
}

export interface ApiKeyRecord {
  id: number;
  user_id: number;
  name: string;
  key_prefix: string;
  created_at: string;
  last_used_at: string | null;
  revoked_at: string | null;
}

export interface AuthenticatedApiCaller {
  user: UserRow;
  apiKey: ApiKeyRecord;
  rateLimit: {
    limit: number;
    remaining: number;
    resetAtUnixSec: number;
  };
}

const RATE_LIMIT_WINDOW_MS = 60_000;
const FREE_LIMIT_PER_MIN = 30;
const PAID_LIMIT_PER_MIN = 120;

const rateBuckets = new Map<number, { count: number; resetAt: number }>();

export function hashApiKey(rawKey: string): string {
  return crypto.createHash("sha256").update(rawKey, "utf8").digest("hex");
}

export function generateRawApiKey(): { rawKey: string; prefix: string; hash: string } {
  const token = crypto.randomBytes(24).toString("hex");
  const rawKey = `grabb_live_${token}`;
  const prefix = rawKey.slice(0, 18);
  const hash = hashApiKey(rawKey);
  return { rawKey, prefix, hash };
}

export function ensureUserForClerk(clerkUserId: string, email: string): UserRow {
  const db = getDb();
  const existing = db
    .prepare(`SELECT * FROM users WHERE clerk_user_id = ?`)
    .get(clerkUserId);

  if (existing) {
    const row = toPlain<UserRow>(existing);
    if (email && row.email !== email) {
      db.prepare(
        `UPDATE users SET email = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = ?`,
      ).run(email, row.id);
      row.email = email;
    }
    return row;
  }

  db.prepare(`INSERT INTO users (clerk_user_id, email) VALUES (?, ?)`).run(
    clerkUserId,
    email || "",
  );
  const created = db.prepare(`SELECT * FROM users WHERE clerk_user_id = ?`).get(clerkUserId);
  return toPlain<UserRow>(created);
}

export function extractApiKeyFromRequest(req: NextRequest): string | null {
  const headerKey = req.headers.get("x-api-key")?.trim();
  if (headerKey) return headerKey;
  const authHeader = req.headers.get("authorization")?.trim();
  if (authHeader && /^Bearer\s+/i.test(authHeader)) {
    return authHeader.replace(/^Bearer\s+/i, "").trim() || null;
  }
  return null;
}

export function authenticateApiRequest(
  req: NextRequest,
  opts: { requirePaid?: boolean } = {},
):
  | { ok: true; caller: AuthenticatedApiCaller }
  | { ok: false; response: NextResponse } {
  const rawKey = extractApiKeyFromRequest(req);
  if (!rawKey) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          error: "missing_api_key",
          message: "Provide your API key in the 'X-API-Key' or 'Authorization: Bearer <key>' header.",
        },
        { status: 401 },
      ),
    };
  }

  const keyHash = hashApiKey(rawKey);
  const db = getDb();
  const joined = db
    .prepare(
      `SELECT
         k.id AS k_id, k.user_id AS k_user_id, k.name AS k_name,
         k.key_prefix AS k_prefix, k.created_at AS k_created_at,
         k.last_used_at AS k_last_used_at, k.revoked_at AS k_revoked_at,
         u.id AS u_id, u.clerk_user_id AS u_clerk_user_id, u.email AS u_email,
         u.is_paid AS u_is_paid, u.paid_note AS u_paid_note,
         u.paid_since AS u_paid_since, u.created_at AS u_created_at, u.updated_at AS u_updated_at
       FROM api_keys k
       JOIN users u ON u.id = k.user_id
       WHERE k.key_hash = ?
       LIMIT 1`,
    )
    .get(keyHash);

  if (!joined) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "invalid_api_key", message: "API key is invalid." },
        { status: 401 },
      ),
    };
  }

  const row = toPlain<Record<string, unknown>>(joined);
  if (row.k_revoked_at) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          error: "revoked_api_key",
          message: "This API key has been revoked. Generate a new key from your dashboard.",
        },
        { status: 401 },
      ),
    };
  }

  const user: UserRow = {
    id: Number(row.u_id),
    clerk_user_id: String(row.u_clerk_user_id),
    email: String(row.u_email || ""),
    is_paid: Number(row.u_is_paid),
    paid_note: String(row.u_paid_note || ""),
    paid_since: row.u_paid_since ? String(row.u_paid_since) : null,
    created_at: String(row.u_created_at),
    updated_at: String(row.u_updated_at),
  };

  const apiKey: ApiKeyRecord = {
    id: Number(row.k_id),
    user_id: Number(row.k_user_id),
    name: String(row.k_name),
    key_prefix: String(row.k_prefix),
    created_at: String(row.k_created_at),
    last_used_at: row.k_last_used_at ? String(row.k_last_used_at) : null,
    revoked_at: null,
  };

  // Per-key sliding-window rate limiting
  const now = Date.now();
  const limit = user.is_paid ? PAID_LIMIT_PER_MIN : FREE_LIMIT_PER_MIN;
  let bucket = rateBuckets.get(apiKey.id);
  if (!bucket || now >= bucket.resetAt) {
    bucket = { count: 0, resetAt: now + RATE_LIMIT_WINDOW_MS };
    rateBuckets.set(apiKey.id, bucket);
  }
  if (bucket.count >= limit) {
    const retryAfterSec = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
    return {
      ok: false,
      response: NextResponse.json(
        {
          error: "rate_limited",
          message: `Rate limit exceeded (${limit} requests/min). Retry in ${retryAfterSec}s.`,
          retry_after_seconds: retryAfterSec,
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(retryAfterSec),
            "X-RateLimit-Limit": String(limit),
            "X-RateLimit-Remaining": "0",
          },
        },
      ),
    };
  }
  bucket.count += 1;

  // Update last_used_at (lightweight write)
  db.prepare(
    `UPDATE api_keys SET last_used_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = ?`,
  ).run(apiKey.id);

  // Server-side paid check on every request when required
  if (opts.requirePaid && user.is_paid !== 1) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          error: "paid_access_required",
          message:
            "Full verified procedures require paid access ($5/month). Email viraj@grabb.io with your account email to activate access.",
          pricing_url: "/pricing",
          contact_email: "viraj@grabb.io",
        },
        { status: 403 },
      ),
    };
  }

  return {
    ok: true,
    caller: {
      user,
      apiKey,
      rateLimit: {
        limit,
        remaining: Math.max(0, limit - bucket.count),
        resetAtUnixSec: Math.ceil(bucket.resetAt / 1000),
      },
    },
  };
}

export function verifyAdminSecret(req: NextRequest): boolean {
  const configured = process.env.GRABB_ADMIN_SECRET?.trim();
  if (!configured) return false;
  const authHeader = req.headers.get("authorization")?.trim() || "";
  const candidate = authHeader.replace(/^Bearer\s+/i, "").trim() || req.headers.get("x-admin-secret")?.trim() || "";
  if (!candidate) return false;
  const a = Buffer.from(candidate, "utf8");
  const b = Buffer.from(configured, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
