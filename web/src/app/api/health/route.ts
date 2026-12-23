import fs from "node:fs";
import { NextResponse } from "next/server";
import { getGlobalCorpusStats } from "@/lib/catalog";
import { getDb, resolveLiveDbPath } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = getDb();
    const dbPath = resolveLiveDbPath();
    const stats = getGlobalCorpusStats();
    const pendingJobs = (
      db.prepare(`SELECT COUNT(*) AS c FROM report_jobs WHERE status IN ('pending', 'processing')`).get() as {
        c: number;
      }
    ).c;

    return NextResponse.json({
      ok: true,
      db_exists: dbPath === ":memory:" ? true : fs.existsSync(dbPath),
      stats,
      pending_report_jobs: pendingJobs,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Health check failed" },
      { status: 500 },
    );
  }
}
