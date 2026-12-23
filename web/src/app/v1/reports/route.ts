import crypto from "node:crypto";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { z } from "zod";
import { authenticateApiRequest } from "@/lib/api-auth";
import { type PlatformId, getDb, toPlain, withTransaction } from "@/lib/db";
import { processJobById, scheduleAsyncDrain } from "@/lib/jobs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PACKAGE_ID_REGEX = /^[a-zA-Z0-9][a-zA-Z0-9._-]{1,180}$/;

const ReportBodySchema = z.object({
  device: z.string().min(2).max(160),
  platform: z
    .enum([
      "android_tv",
      "google_tv",
      "fire_tv",
      "samsung_oneui",
      "xiaomi_hyperos",
      "android_generic",
    ])
    .optional(),
  firmware: z.string().min(1).max(80).default("unspecified"),
  procedure_slug: z.string().max(160).optional(),
  package_ids: z.array(z.string().regex(PACKAGE_ID_REGEX)).min(1).max(50),
  outcome: z.enum(["worked", "broke_something", "bricked"]),
  breakage_details: z.string().max(1000).default(""),
  recovery_steps_used: z.string().max(1000).default(""),
});

function resolveDeviceScopeAndPlatform(
  deviceInput: string,
  explicitPlatform?: PlatformId,
): { deviceName: string; deviceScope: string; platform: PlatformId } {
  const db = getDb();
  const qLower = deviceInput.trim().toLowerCase();
  const devices = db
    .prepare(`SELECT device_scope, display_name, platform, aliases_json FROM devices`)
    .all()
    .map((r) =>
      toPlain<{
        device_scope: string;
        display_name: string;
        platform: PlatformId;
        aliases_json: string;
      }>(r),
    );

  for (const d of devices) {
    const aliases = JSON.parse(d.aliases_json || "[]") as string[];
    const candidates = [d.device_scope, d.device_scope.replace(/_/g, " "), d.display_name, ...aliases];
    if (candidates.some((c) => c.toLowerCase() === qLower || qLower.includes(c.toLowerCase()))) {
      return {
        deviceName: d.display_name,
        deviceScope: d.device_scope,
        platform: explicitPlatform || d.platform,
      };
    }
  }

  let platform: PlatformId = explicitPlatform || "android_generic";
  if (!explicitPlatform) {
    if (/fire\s*(tv|stick|os|cube)|insignia|toshiba/i.test(deviceInput)) platform = "fire_tv";
    else if (/google\s*tv|chromecast|tcl|bravia|hisense|onn/i.test(deviceInput)) platform = "google_tv";
    else if (/android\s*tv|shield|mi\s*box|xiaomi\s*tv/i.test(deviceInput)) platform = "android_tv";
    else if (/samsung|galaxy|one\s*ui/i.test(deviceInput)) platform = "samsung_oneui";
    else if (/xiaomi|redmi|poco|hyperos|miui/i.test(deviceInput)) platform = "xiaomi_hyperos";
  }

  return { deviceName: deviceInput.trim(), deviceScope: "all", platform };
}

export async function POST(req: NextRequest) {
  // Free & paid API keys can both report outcomes (the feedback moat is always open!)
  const auth = authenticateApiRequest(req, { requirePaid: false });
  if (!auth.ok) return auth.response;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "invalid_json", message: "Request body must be valid JSON." },
      { status: 400 },
    );
  }

  const parsed = ReportBodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "validation_error",
        message: "Invalid report payload.",
        details: parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })),
      },
      { status: 400 },
    );
  }

  const data = parsed.data;
  const resolved = resolveDeviceScopeAndPlatform(data.device, data.platform);
  const uniquePkgs = Array.from(new Set(data.package_ids));
  const pkgsJson = JSON.stringify(uniquePkgs);

  const salt = process.env.GRABB_REPORTER_SALT || "grabb-default-salt";
  const reporterHash = crypto
    .createHash("sha256")
    .update(`${salt}:${auth.caller.user.id}`, "utf8")
    .digest("hex");

  const db = getDb();
  const validSlug = data.procedure_slug
    ? (db.prepare(`SELECT slug FROM procedures WHERE slug = ?`).get(data.procedure_slug) as
        | { slug: string }
        | undefined)?.slug ?? null
    : null;

  // Insert user_report + enqueue retryable report_job atomically in one transaction
  const created = withTransaction(db, () => {
    const repRes = db
      .prepare(
        `INSERT INTO user_reports (
           device, device_scope, platform, firmware, procedure_slug,
           package_ids_json, outcome, breakage_details, recovery_steps_used, reporter_hash
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        resolved.deviceName,
        resolved.deviceScope,
        resolved.platform,
        data.firmware,
        validSlug,
        pkgsJson,
        data.outcome,
        data.breakage_details,
        data.recovery_steps_used,
        reporterHash,
      );

    const reportId = Number(repRes.lastInsertRowid);
    const jobRes = db
      .prepare(`INSERT INTO report_jobs (report_id, status) VALUES (?, 'pending')`)
      .run(reportId);

    return {
      reportId,
      jobId: Number(jobRes.lastInsertRowid),
    };
  });

  // Safety rule: 'bricked' reports escalate IMMEDIATELY; non-bricked are processed asynchronously via worker queue
  if (data.outcome === "bricked") {
    const immediate = processJobById(created.jobId);
    return NextResponse.json(
      {
        recorded: true,
        report_id: created.reportId,
        job_id: created.jobId,
        job_status: immediate.status,
        immediate_escalation: true,
        updated_packages: immediate.updated_packages,
        escalated_procedures: immediate.escalated_procedures,
      },
      { status: 201 },
    );
  }

  scheduleAsyncDrain();

  return NextResponse.json(
    {
      recorded: true,
      report_id: created.reportId,
      job_id: created.jobId,
      job_status: "queued",
      immediate_escalation: false,
      message: "Outcome saved and queued for consensus recalculation.",
    },
    { status: 202 },
  );
}
