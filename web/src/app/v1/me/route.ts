import crypto from "node:crypto";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { authenticateApiRequest } from "@/lib/api-auth";
import { getDb } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const auth = authenticateApiRequest(req, { requirePaid: false });
  if (!auth.ok) return auth.response;

  const db = getDb();
  const salt = process.env.GRABB_REPORTER_SALT || "grabb-default-salt";
  const reporterHash = crypto
    .createHash("sha256")
    .update(`${salt}:${auth.caller.user.id}`, "utf8")
    .digest("hex");

  const reportCount = (
    db.prepare(`SELECT COUNT(*) AS c FROM user_reports WHERE reporter_hash = ?`).get(reporterHash) as {
      c: number;
    }
  ).c;

  return NextResponse.json(
    {
      user: {
        id: auth.caller.user.id,
        email: auth.caller.user.email,
        tier: auth.caller.user.is_paid ? "paid" : "free",
        is_paid: auth.caller.user.is_paid === 1,
        paid_since: auth.caller.user.paid_since,
        created_at: auth.caller.user.created_at,
      },
      api_key: {
        id: auth.caller.apiKey.id,
        name: auth.caller.apiKey.name,
        prefix: auth.caller.apiKey.key_prefix,
        created_at: auth.caller.apiKey.created_at,
      },
      rate_limit: auth.caller.rateLimit,
      reports_submitted: reportCount,
    },
    {
      headers: {
        "X-RateLimit-Limit": String(auth.caller.rateLimit.limit),
        "X-RateLimit-Remaining": String(auth.caller.rateLimit.remaining),
      },
    },
  );
}
