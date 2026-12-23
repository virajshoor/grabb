import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { ensureUserForClerk } from "@/lib/api-auth";
import { getDb, toPlain } from "@/lib/db";
import DashboardClient, { type KeyRow } from "@/components/DashboardClient";
import { siteUrl } from "@/components/Seo";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "API dashboard | grabb",
  robots: { index: false, follow: false },
};
export default async function Dashboard() {
  if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) redirect("/sign-in");
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");
  const clerkUser = await currentUser();
  const email = clerkUser?.primaryEmailAddress?.emailAddress || "";
  const user = ensureUserForClerk(userId, email);
  const keys = getDb()
    .prepare(
      "SELECT id,name,key_prefix,created_at,last_used_at,revoked_at FROM api_keys WHERE user_id = ? ORDER BY id DESC",
    )
    .all(user.id)
    .map((row) => toPlain<KeyRow>(row));
  return (
    <DashboardClient
      initialKeys={keys}
      user={{
        email: user.email,
        is_paid: user.is_paid === 1,
        paid_since: user.paid_since,
      }}
      siteUrl={siteUrl}
    />
  );
}
