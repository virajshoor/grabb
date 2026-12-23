import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { authenticateApiRequest } from "@/lib/api-auth";
import { evaluateFirmwareMatch } from "@/lib/catalog";
import { type ConsensusRow, type PlatformId, getDb, platformToCategory, toPlain } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  // Paid access checked server-side on EVERY request
  const auth = authenticateApiRequest(req, { requirePaid: true });
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const firmware = req.nextUrl.searchParams.get("firmware") || "";
  const db = getDb();

  const isNumeric = /^\d+$/.test(id);
  const raw = isNumeric
    ? db.prepare(`SELECT * FROM procedures WHERE id = ?`).get(Number(id))
    : db.prepare(`SELECT * FROM procedures WHERE slug = ?`).get(id);

  if (!raw) {
    return NextResponse.json(
      { error: "procedure_not_found", message: `No procedure found for '${id}'.` },
      { status: 404 },
    );
  }

  const proc = toPlain<Record<string, unknown>>(raw);
  const platform = String(proc.platform) as PlatformId;
  const deviceScope = String(proc.device_scope || "all");
  const fwRange = String(proc.firmware_range || "unspecified");
  const fwMatch = evaluateFirmwareMatch(firmware, fwRange);

  const pkgsToDisable = JSON.parse(String(proc.packages_to_disable_json || "[]")) as Array<{
    package_id: string;
    [k: string]: unknown;
  }>;

  const conflictMatrix = pkgsToDisable.map((p) => {
    const row =
      (db
        .prepare(
          `SELECT * FROM package_consensus WHERE package_id = ? AND platform = ? AND device_scope = ?`,
        )
        .get(p.package_id, platform, deviceScope) as ConsensusRow | undefined) ||
      (db
        .prepare(
          `SELECT * FROM package_consensus WHERE package_id = ? AND platform = ? AND device_scope = 'all'`,
        )
        .get(p.package_id, platform) as ConsensusRow | undefined);

    return {
      package_id: p.package_id,
      conflict_status: row?.conflict_status || "single_source_unverified",
      effective_risk: row?.effective_risk || "caution",
      distinct_source_count: row?.distinct_source_count || 0,
      user_worked_count: row?.user_worked_count || 0,
      user_broke_count: row?.user_broke_count || 0,
      user_bricked_count: row?.user_bricked_count || 0,
      dominant_breaks_what: row?.dominant_breaks_what || "",
      resolution_reason: row?.resolution_reason || "",
      conflict_summary: row ? JSON.parse(row.conflict_summary_json || "{}") : {},
    };
  });

  return NextResponse.json(
    {
      id: Number(proc.id),
      slug: String(proc.slug),
      device: String(proc.device),
      device_scope: deviceScope,
      platform,
      category: platformToCategory(platform),
      firmware_range: fwRange,
      firmware_match_status: fwMatch.status,
      firmware_match_note: fwMatch.note,
      method: String(proc.method),
      risk_level: String(proc.risk_level),
      confidence_score: Number(proc.confidence_score || 0),
      last_verified_date: String(proc.last_verified_date || ""),
      packages_to_disable: pkgsToDisable,
      packages_never_to_touch: JSON.parse(String(proc.packages_never_to_touch_json || "[]")),
      rollback_steps: JSON.parse(String(proc.rollback_steps_json || "[]")),
      known_breakages: JSON.parse(String(proc.known_breakages_json || "[]")),
      source_links: JSON.parse(String(proc.source_links_json || "[]")),
      conflict_matrix: conflictMatrix,
    },
    {
      headers: {
        "X-RateLimit-Limit": String(auth.caller.rateLimit.limit),
        "X-RateLimit-Remaining": String(auth.caller.rateLimit.remaining),
      },
    },
  );
}
