import { auth, currentUser } from "@clerk/nextjs/server";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { z } from "zod";
import { ensureUserForClerk, generateRawApiKey } from "@/lib/api-auth";
import { getDb, toPlain } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CreateKeySchema = z.object({
  name: z.string().trim().min(1).max(60).default("Default key"),
});

export async function GET() {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const clerkUser = await currentUser();
  const email = clerkUser?.primaryEmailAddress?.emailAddress || "";
  const user = ensureUserForClerk(userId, email);

  const db = getDb();
  const keys = db
    .prepare(
      `SELECT id, name, key_prefix, created_at, last_used_at, revoked_at
       FROM api_keys
       WHERE user_id = ?
       ORDER BY id DESC`,
    )
    .all(user.id)
    .map((r) => toPlain<Record<string, unknown>>(r));

  return NextResponse.json({
    user: {
      id: user.id,
      email: user.email,
      is_paid: user.is_paid === 1,
      paid_since: user.paid_since,
    },
    keys,
  });
}

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const clerkUser = await currentUser();
  const email = clerkUser?.primaryEmailAddress?.emailAddress || "";
  const user = ensureUserForClerk(userId, email);

  let name = "Default key";
  try {
    const raw = await req.json();
    const parsed = CreateKeySchema.safeParse(raw);
    if (parsed.success) name = parsed.data.name;
  } catch {
    // Allow empty body with default name
  }

  const db = getDb();
  const activeCount = (
    db
      .prepare(`SELECT COUNT(*) AS c FROM api_keys WHERE user_id = ? AND revoked_at IS NULL`)
      .get(user.id) as { c: number }
  ).c;

  if (activeCount >= 10) {
    return NextResponse.json(
      { error: "key_limit_reached", message: "Maximum 10 active API keys per user. Revoke an unused key first." },
      { status: 400 },
    );
  }

  const { rawKey, prefix, hash } = generateRawApiKey();
  const res = db
    .prepare(
      `INSERT INTO api_keys (user_id, name, key_prefix, key_hash)
       VALUES (?, ?, ?, ?)`,
    )
    .run(user.id, name, prefix, hash);

  return NextResponse.json(
    {
      id: Number(res.lastInsertRowid),
      name,
      key_prefix: prefix,
      api_key: rawKey, // Shown ONCE; only SHA-256 hash is stored in SQLite
      warning: "Copy this key now. It will not be shown again.",
    },
    { status: 201 },
  );
}
