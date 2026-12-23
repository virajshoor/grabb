export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { getDb } = await import("./lib/db");
    const { startReportWorkerLoop } = await import("./lib/jobs");
    getDb();
    startReportWorkerLoop();
    console.error("[grabb-web] Instrumentation initialized: SQLite live DB ready & report job worker active.");
  }
}
