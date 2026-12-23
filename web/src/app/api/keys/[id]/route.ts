import { auth, currentUser } from "@clerk/nextjs/server";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { ensureUserForClerk } from "@/lib/api-auth";
import { getDb } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const clerkUser = await currentUser();
  const email = clerkUser?.primaryEmailAddress?.emailAddress || "";
  const user = ensureUserForClerk(userId, email);

  const { id } = await context.params;
  if (!/^\d+$/.test(id)) {
    return NextResponse.json({ error: "invalid_key_id" }, { status: 400 });
  }

  const db = getDb();
  const res = db
    .prepare(
      `UPDATE api_keys
       SET revoked_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
       WHERE id = ? AND user_id = ? AND revoked_at IS NULL`,
    )
    .run(Number(id), user.id);

  if (res.changes === 0) {
    return NextResponse.json({ error: "not_found_or_already_revoked" }, { status: 404 });
  }

  return NextResponse.json({ ok: true, revoked_id: Number(id) });
}
