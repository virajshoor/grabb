import {
  type PlatformId,
  type UserOutcome,
  getDb,
  recomputeAffectedProcedures,
  recomputePackageConsensus,
  toPlain,
  withTransaction,
} from "./db";

interface JobRow {
  id: number;
  report_id: number;
  status: "pending" | "processing" | "done" | "failed";
  attempts: number;
  max_attempts: number;
  next_run_at: string;
  last_error: string;
  result_json: string;
}

interface ReportRecord {
  id: number;
  device: string;
  device_scope: string;
  platform: PlatformId;
  firmware: string;
  procedure_slug: string | null;
  package_ids_json: string;
  outcome: UserOutcome;
  breakage_details: string;
}

/**
 * Processes a single report job idempotently inside a SQLite transaction.
 * Because consensus recomputation is a pure deterministic function of
 * package_evidence + user_reports, retrying a job is 100% idempotent and
 * a failed job NEVER deletes or loses the user_reports row.
 */
export function processJobById(jobId: number): {
  processed: boolean;
  status: string;
  updated_packages: Array<{ package_id: string; conflict_status: string; effective_risk: string }>;
  escalated_procedures: string[];
  error?: string;
} {
  const db = getDb();
  const jobRaw = db.prepare(`SELECT * FROM report_jobs WHERE id = ?`).get(jobId);
  if (!jobRaw) {
    return { processed: false, status: "missing", updated_packages: [], escalated_procedures: [] };
  }
  const job = toPlain<JobRow>(jobRaw);
  if (job.status === "done") {
    const prev = JSON.parse(job.result_json || "{}") as {
      updated_packages?: Array<{ package_id: string; conflict_status: string; effective_risk: string }>;
      escalated_procedures?: string[];
    };
    return {
      processed: false,
      status: "done",
      updated_packages: prev.updated_packages || [],
      escalated_procedures: prev.escalated_procedures || [],
    };
  }

  db.prepare(
    `UPDATE report_jobs
     SET status = 'processing', attempts = attempts + 1, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
     WHERE id = ?`,
  ).run(job.id);

  try {
    const result = withTransaction(db, () => {
      const repRaw = db.prepare(`SELECT * FROM user_reports WHERE id = ?`).get(job.report_id);
      if (!repRaw) {
        throw new Error(`Referenced user_report ${job.report_id} not found`);
      }
      const rep = toPlain<ReportRecord>(repRaw);
      const pkgs = JSON.parse(rep.package_ids_json || "[]") as string[];

      const updatedPackages: Array<{
        package_id: string;
        conflict_status: string;
        effective_risk: string;
      }> = [];

      for (const pkgId of pkgs) {
        const cons = recomputePackageConsensus(db, pkgId, rep.platform, rep.device_scope);
        updatedPackages.push({
          package_id: pkgId,
          conflict_status: cons?.conflict_status || "unknown",
          effective_risk: cons?.effective_risk || "unknown",
        });
      }

      const escalatedProcedures = recomputeAffectedProcedures(
        db,
        rep.platform,
        rep.device_scope,
        pkgs,
        rep.procedure_slug,
        rep.outcome,
      );

      const summary = {
        updated_packages: updatedPackages,
        escalated_procedures: escalatedProcedures,
      };

      db.prepare(
        `UPDATE report_jobs
         SET status = 'done', last_error = '', result_json = ?,
             updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
         WHERE id = ?`,
      ).run(JSON.stringify(summary), job.id);

      return summary;
    });

    return {
      processed: true,
      status: "done",
      ...result,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    const nextAttempts = job.attempts + 1;
    const isTerminal = nextAttempts >= job.max_attempts;
    const backoffSeconds = Math.min(300, 5 * Math.pow(2, nextAttempts));

    db.prepare(
      `UPDATE report_jobs
       SET status = ?, last_error = ?,
           next_run_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now', '+' || ? || ' seconds'),
           updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
       WHERE id = ?`,
    ).run(isTerminal ? "failed" : "pending", msg.slice(0, 500), backoffSeconds, job.id);

    console.error(`[grabb-worker] Job #${job.id} error (attempt ${nextAttempts}): ${msg}`);
    return {
      processed: false,
      status: isTerminal ? "failed" : "pending",
      updated_packages: [],
      escalated_procedures: [],
      error: msg,
    };
  }
}

export function drainDueReportJobs(maxBatch = 10): number {
  const db = getDb();
  // Recover any stale 'processing' jobs older than 2 minutes (e.g. crash during deploy)
  db.prepare(
    `UPDATE report_jobs
     SET status = 'pending', updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
     WHERE status = 'processing'
       AND updated_at < strftime('%Y-%m-%dT%H:%M:%fZ', 'now', '-120 seconds')`,
  ).run();

  const due = db
    .prepare(
      `SELECT id FROM report_jobs
       WHERE status = 'pending'
         AND next_run_at <= strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
       ORDER BY id ASC
       LIMIT ?`,
    )
    .all(maxBatch)
    .map((r) => toPlain<{ id: number }>(r));

  let processed = 0;
  for (const row of due) {
    const res = processJobById(row.id);
    if (res.processed) processed += 1;
  }
  return processed;
}

const globalWorker = globalThis as unknown as {
  __grabbWorkerTimer?: NodeJS.Timeout;
};

export function startReportWorkerLoop(): void {
  if (globalWorker.__grabbWorkerTimer) return;
  // Drain immediately on startup, then poll every 2.5 seconds
  try {
    drainDueReportJobs(20);
  } catch (err) {
    console.error("[grabb-worker] Initial drain error:", err);
  }
  globalWorker.__grabbWorkerTimer = setInterval(() => {
    try {
      drainDueReportJobs(10);
    } catch (err) {
      console.error("[grabb-worker] Poll error:", err);
    }
  }, 2500);
  if (typeof globalWorker.__grabbWorkerTimer.unref === "function") {
    globalWorker.__grabbWorkerTimer.unref();
  }
}

export function scheduleAsyncDrain(): void {
  setTimeout(() => {
    try {
      drainDueReportJobs(10);
    } catch (err) {
      console.error("[grabb-worker] Async drain error:", err);
    }
  }, 50);
}
