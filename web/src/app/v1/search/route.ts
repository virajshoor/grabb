import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { authenticateApiRequest } from "@/lib/api-auth";
import { searchProcedures } from "@/lib/catalog";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const auth = authenticateApiRequest(req, { requirePaid: false });
  if (!auth.ok) return auth.response;

  const { searchParams } = req.nextUrl;
  const category = searchParams.get("category") || "";
  const brand = searchParams.get("brand") || "";
  const model = searchParams.get("model") || "";
  const firmware = searchParams.get("firmware") || "";
  const limitRaw = Number(searchParams.get("limit") || "20");
  const limit = Number.isFinite(limitRaw) ? Math.min(50, Math.max(1, limitRaw)) : 20;

  if (category && !["tv", "phone", "all"].includes(category.toLowerCase())) {
    return NextResponse.json(
      {
        error: "invalid_category",
        message: "Query parameter 'category' must be 'tv', 'phone', or omitted.",
      },
      { status: 400 },
    );
  }

  const results = searchProcedures({ category, brand, model, firmware, limit });

  return NextResponse.json(
    {
      query: { category: category || null, brand: brand || null, model: model || null, firmware: firmware || null },
      tier: auth.caller.user.is_paid ? "paid" : "free",
      count: results.length,
      safety_notice:
        "Never treat a 'closest_match' record as verified for an unverified firmware version. Fetch full package commands and rollback steps via GET /v1/procedures/:id (paid tier).",
      results,
    },
    {
      headers: {
        "X-RateLimit-Limit": String(auth.caller.rateLimit.limit),
        "X-RateLimit-Remaining": String(auth.caller.rateLimit.remaining),
      },
    },
  );
}
