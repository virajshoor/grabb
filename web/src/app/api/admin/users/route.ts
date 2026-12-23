import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { z } from "zod";
import { verifyAdminSecret } from "@/lib/api-auth";
import { getDb, toPlain } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const AdminActionSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("set_paid"),
    email: z.string().email().optional(),
    clerk_user_id: z.string().min(3).optional(),
    is_paid: z.boolean(),
    paid_note: z.string().max(240).optional(),
  }),
  z.object({
    action: z.literal("revoke_key"),
    key_id: z.number().int().positive(),
  }),
]);

export async function GET(req: NextRequest) {
  if (!verifyAdminSecret(req)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const db = getDb();
  const users = db
    .prepare(
      `SELECT u.id, u.clerk_user_id, u.email, u.is_paid, u.paid_note, u.paid_since, u.created_at,
              (SELECT COUNT(*) FROM api_keys k WHERE k.user_id = u.id AND k.revoked_at IS NULL) AS active_keys
       FROM users u
       ORDER BY u.id DESC
       LIMIT 200`,
    )
    .all()
    .map((r) => toPlain<Record<string, unknown>>(r));

  return NextResponse.json({ users });
}

export async function POST(req: NextRequest) {
  if (!verifyAdminSecret(req)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const parsed = AdminActionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "validation_error", details: parsed.error.issues },
      { status: 400 },
    );
  }

  const db = getDb();
  const data = parsed.data;

  if (data.action === "revoke_key") {
    const res = db
      .prepare(
        `UPDATE api_keys SET revoked_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
         WHERE id = ? AND revoked_at IS NULL`,
      )
      .run(data.key_id);
    if (res.changes === 0) {
      return NextResponse.json({ error: "key_not_found_or_already_revoked" }, { status: 404 });
    }
    return NextResponse.json({ ok: true, revoked_key_id: data.key_id });
  }

  if (!data.email && !data.clerk_user_id) {
    return NextResponse.json(
      { error: "missing_identifier", message: "Provide either 'email' or 'clerk_user_id'." },
      { status: 400 },
    );
  }

  const target = data.clerk_user_id
    ? db.prepare(`SELECT * FROM users WHERE clerk_user_id = ?`).get(data.clerk_user_id)
    : db.prepare(`SELECT * FROM users WHERE lower(email) = lower(?)`).get(data.email!);

  if (!target) {
    return NextResponse.json({ error: "user_not_found" }, { status: 404 });
  }

  const u = toPlain<{ id: number; email: string; clerk_user_id: string }>(target);
  const paidInt = data.is_paid ? 1 : 0;
  db.prepare(
    `UPDATE users
     SET is_paid = ?,
         paid_note = ?,
         paid_since = CASE WHEN ? = 1 THEN COALESCE(paid_since, strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) ELSE NULL END,
         updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
     WHERE id = ?`,
  ).run(paidInt, data.paid_note || "", paidInt, u.id);

  return NextResponse.json({
    ok: true,
    user_id: u.id,
    clerk_user_id: u.clerk_user_id,
    email: u.email,
    is_paid: data.is_paid,
  });
}
