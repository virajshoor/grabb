import type { DatabaseSync } from "node:sqlite";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import {
  type AuditedPackage,
  type ConsensusRow,
  isCoreProtectedPackage,
  lookupPackageAudit,
  recomputeAffectedProcedures,
  recomputePackageConsensus,
  resolveDevice,
} from "./consensus.js";
import { type PlatformId, type RiskLevel, sanitizeFtsQuery, toPlain, withTransaction } from "./db.js";
import { PACKAGE_ID_REGEX, SLUG_REGEX, parsePackageListInput } from "./parser.js";
import { generateSafeDebloatScripts } from "./script_gen.js";

const METHOD_ENUM = z.enum([
  "adb_disable",
  "adb_uninstall_user0",
  "launcher_replace",
  "ota_block",
  "ad_telemetry_removal",
  "rollback",
  "recovery",
]);

function jsonResult(data: Record<string, unknown>, isError = false) {
  return {
    isError,
    content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }],
    structuredContent: data,
  };
}

function tableExists(db: DatabaseSync, name: string): boolean {
  return Boolean(db.prepare(`SELECT 1 FROM sqlite_master WHERE type IN ('table','view') AND name = ?`).get(name));
}

export function registerGrabbToolsAndResources(server: McpServer, db: DatabaseSync): void {
  // ==========================================================================
  // 1. identify_device
  // ==========================================================================
  server.registerTool(
    "identify_device",
    {
      title: "Identify Device & Coverage",
      description:
        "Resolves a TV or phone model/brand/codename/OS string (including CleanYourTV tested model codes like AFTKRT or 55U8H) into grabb's canonical device_scope, platform, known pitfalls, tested model matches, and coverage/conflict counts.",
      inputSchema: {
        query: z
          .string()
          .min(2)
          .max(160)
          .describe(
            "Model, codename, brand, or OS string (e.g. 'TCL Google TV 14', 'AFTKRT', '55U8H', 'Galaxy S24 One UI 7').",
          ),
      },
    },
    async ({ query }) => {
      let res = resolveDevice(db, query);
      let testedModelMatches: Array<Record<string, unknown>> = [];

      if (tableExists(db, "tested_models_fts")) {
        const ftsQ = sanitizeFtsQuery(query);
        if (ftsQ) {
          try {
            testedModelMatches = db
              .prepare(
                `SELECT tm.model_slug, tm.brand, tm.model_name, tm.device_scope, tm.platform,
                        tm.os_version, tm.build_hint, tm.disabled_count, tm.kept_count, tm.summary, tm.source_url
                 FROM tested_models_fts f
                 JOIN tested_models tm ON tm.id = f.rowid
                 WHERE tested_models_fts MATCH ?
                 ORDER BY bm25(tested_models_fts)
                 LIMIT 5`,
              )
              .all(ftsQ)
              .map((r) => toPlain<Record<string, unknown>>(r));
          } catch {
            testedModelMatches = [];
          }
        }
        // If generic resolve missed exact model code (e.g. "AFTKRT"), refine from top tested_model match
        if ((!res.matched || res.confidence === "low") && testedModelMatches.length > 0) {
          const topScope = String(testedModelMatches[0].device_scope || "all");
          if (topScope !== "all") {
            const devRow = db.prepare(`SELECT * FROM devices WHERE device_scope = ?`).get(topScope);
            if (devRow) {
              const d = toPlain<{
                display_name: string;
                device_scope: string;
                platform: PlatformId;
                brand: string;
                firmware_families_json: string;
                pitfalls_json: string;
              }>(devRow);
              res = {
                matched: true,
                confidence: "medium",
                device: d.display_name,
                device_scope: d.device_scope,
                platform: d.platform,
                brand: d.brand,
                firmware_families: JSON.parse(d.firmware_families_json || "[]"),
                high_level_pitfalls: JSON.parse(d.pitfalls_json || "[]"),
              };
            }
          }
        }
      }

      const procCount = (
        db
          .prepare(
            `SELECT COUNT(*) AS c FROM procedures WHERE platform = ? AND (device_scope = ? OR device_scope = 'all')`,
          )
          .get(res.platform, res.device_scope) as { c: number }
      ).c;

      const consStats = db
        .prepare(
          `SELECT
             COUNT(*) AS total,
             SUM(CASE WHEN conflict_status = 'unresolved_conflict' THEN 1 ELSE 0 END) AS conflicts,
             SUM(CASE WHEN effective_risk = 'do_not_touch' THEN 1 ELSE 0 END) AS do_not_touch
           FROM package_consensus
           WHERE platform = ? AND (device_scope = ? OR device_scope = 'all')`,
        )
        .get(res.platform, res.device_scope) as {
        total: number;
        conflicts: number | null;
        do_not_touch: number | null;
      };

      const reportCount = (
        db
          .prepare(
            `SELECT COUNT(*) AS c FROM user_reports WHERE platform = ? AND (device_scope = ? OR device_scope = 'all')`,
          )
          .get(res.platform, res.device_scope) as { c: number }
      ).c;

      const testedModelsCount = tableExists(db, "tested_models")
        ? (
            db
              .prepare(
                `SELECT COUNT(*) AS c FROM tested_models WHERE platform = ? AND (device_scope = ? OR device_scope = 'all')`,
              )
              .get(res.platform, res.device_scope) as { c: number }
          ).c
        : 0;

      const manualsCount = tableExists(db, "manuals")
        ? (
            db
              .prepare(
                `SELECT COUNT(*) AS c FROM manuals WHERE platform = ? AND (device_scope = ? OR brand = ?)`,
              )
              .get(res.platform, res.device_scope, res.brand) as { c: number }
          ).c
        : 0;

      return jsonResult({
        matched: res.matched,
        confidence: res.confidence,
        device: res.device,
        device_scope: res.device_scope,
        platform: res.platform,
        brand: res.brand,
        firmware_families: res.firmware_families,
        high_level_pitfalls: res.high_level_pitfalls,
        tested_model_matches: testedModelMatches,
        coverage: {
          verified_procedures: procCount,
          consensus_packages: consStats.total || 0,
          unresolved_conflicts: consStats.conflicts || 0,
          do_not_touch_packages: consStats.do_not_touch || 0,
          tested_models_count: testedModelsCount,
          manuals_count: manualsCount,
          user_reports: reportCount,
        },
      });
    },
  );

  // ==========================================================================
  // 2. check_debloat_list
  // ==========================================================================
  server.registerTool(
    "check_debloat_list",
    {
      title: "Check Debloat List Safety & Conflicts",
      description:
        "Audits any list of package IDs or raw pasted ADB commands ('adb shell pm disable-user ...', 'pm list packages') against cross-checked consensus, source conflicts, and bootloop/never-touch warnings for your exact model.",
      inputSchema: {
        device: z.string().min(2).max(160).describe("Device model/platform string."),
        firmware: z
          .string()
          .max(80)
          .optional()
          .describe("Optional firmware/OS version (e.g. 'Fire OS 8', 'One UI 7', 'Android TV 14')."),
        input: z
          .union([z.array(z.string().min(1).max(200)).min(1).max(300), z.string().min(1).max(30_000)])
          .describe("Array of package IDs or raw pasted ADB commands / pm list packages output."),
      },
    },
    async ({ device, firmware, input }) => {
      const dev = resolveDevice(db, device);
      const parsed = parsePackageListInput(input, 300);

      const safe: AuditedPackage[] = [];
      const caution: AuditedPackage[] = [];
      const conflictFlagged: AuditedPackage[] = [];
      const neverTouch: AuditedPackage[] = [];
      const unknown: AuditedPackage[] = [];
      let unverifiedSafeCount = 0;

      for (const pkgId of parsed.packages) {
        if (isCoreProtectedPackage(pkgId)) {
          neverTouch.push({
            package_id: pkgId,
            found: true,
            conflict_status: "settled_do_not_touch",
            effective_risk: "do_not_touch",
            unverified: false,
            distinct_source_count: 1,
            safe_source_count: 0,
            caution_source_count: 0,
            hard_neg_source_count: 1,
            bootloop_source_count: 1,
            user_worked_count: 0,
            user_broke_count: 0,
            user_bricked_count: 0,
            dominant_breaks_what: "Core Android or TV middleware package protected by grabb & CleanYourTV CORE_RE; never disable.",
            resolution_reason: "Hard-blocked core system package.",
          });
          continue;
        }
        const audit = lookupPackageAudit(db, pkgId, dev.platform, dev.device_scope);
        if (!audit.found) {
          unknown.push(audit);
        } else if (audit.effective_risk === "do_not_touch") {
          neverTouch.push(audit);
        } else if (
          audit.conflict_status === "unresolved_conflict" ||
          audit.effective_risk === "conflict_flagged" ||
          audit.effective_risk === "risky"
        ) {
          conflictFlagged.push(audit);
        } else if (audit.effective_risk === "caution") {
          caution.push(audit);
        } else {
          if (audit.unverified) unverifiedSafeCount += 1;
          safe.push(audit);
        }
      }

      const overallVerdict =
        neverTouch.length > 0
          ? "unsafe_do_not_run"
          : conflictFlagged.length > 0
            ? "review_conflicts"
            : "safe";

      return jsonResult({
        device: dev.device,
        device_scope: dev.device_scope,
        platform: dev.platform,
        firmware: firmware || "unspecified",
        summary: {
          total_checked: parsed.packages.length,
          safe_count: safe.length,
          unverified_safe_count: unverifiedSafeCount,
          caution_count: caution.length,
          conflict_count: conflictFlagged.length,
          never_touch_count: neverTouch.length,
          unknown_count: unknown.length,
          ignored_lines: parsed.ignoredLines,
          truncated: parsed.truncated,
          overall_verdict: overallVerdict,
        },
        never_touch: neverTouch,
        conflict_flagged: conflictFlagged,
        caution,
        safe,
        unknown,
      });
    },
  );

  // ==========================================================================
  // 3. get_safe_basics
  // ==========================================================================
  server.registerTool(
    "get_safe_basics",
    {
      title: "Get Safe Starter Packages & Rollback Basics",
      description:
        "Returns strictly settled_safe, reversible-only starter packages (excluding any cross-scope bootloop/risky or core system/TV-middleware packages) plus ADB backup and rollback basics for a device.",
      inputSchema: {
        device: z.string().min(2).max(160),
        firmware: z.string().max(80).optional(),
        limit: z.number().int().min(1).max(25).default(8),
      },
    },
    async ({ device, firmware, limit }) => {
      const dev = resolveDevice(db, device);
      const unsafeCrossScope = new Set(
        (
          db
            .prepare(
              `SELECT DISTINCT package_id FROM package_consensus
               WHERE platform IN (?, 'android_generic')
                 AND (effective_risk IN ('do_not_touch', 'risky') OR bootloop_source_count > 0 OR user_bricked_count > 0)`,
            )
            .all(dev.platform) as Array<{ package_id: string }>
        ).map((r) => r.package_id),
      );

      const candidates = db
        .prepare(
          `SELECT * FROM package_consensus
           WHERE platform = ? AND (device_scope = ? OR device_scope = 'all')
             AND conflict_status = 'settled_safe' AND effective_risk = 'safe'
           ORDER BY
             CASE WHEN device_scope = ? THEN 0 ELSE 1 END,
             distinct_source_count DESC,
             weighted_score DESC
           LIMIT 150`,
        )
        .all(dev.platform, dev.device_scope, dev.device_scope)
        .map((r) => toPlain<ConsensusRow>(r));

      const seen = new Set<string>();
      const rows: ConsensusRow[] = [];
      for (const r of candidates) {
        if (seen.has(r.package_id)) continue;
        if (unsafeCrossScope.has(r.package_id) || isCoreProtectedPackage(r.package_id)) continue;
        seen.add(r.package_id);
        rows.push(r);
        if (rows.length >= limit) break;
      }

      const omitted = db
        .prepare(
          `SELECT
             SUM(CASE WHEN conflict_status = 'unresolved_conflict' THEN 1 ELSE 0 END) AS conflicts,
             SUM(CASE WHEN effective_risk IN ('risky','caution','conflict_flagged') THEN 1 ELSE 0 END) AS risky,
             SUM(CASE WHEN effective_risk = 'do_not_touch' THEN 1 ELSE 0 END) AS never_touch
           FROM package_consensus
           WHERE platform = ? AND (device_scope = ? OR device_scope = 'all')`,
        )
        .get(dev.platform, dev.device_scope) as {
        conflicts: number | null;
        risky: number | null;
        never_touch: number | null;
      };

      return jsonResult({
        device: dev.device,
        device_scope: dev.device_scope,
        platform: dev.platform,
        firmware: firmware || "unspecified",
        adb_basics: [
          "Enable Developer Options and USB/Network ADB debugging on the device.",
          "Run 'adb devices' to confirm authorization before changing any package.",
          "Prefer reversible 'pm disable-user --user 0 <pkg>' over 'pm uninstall --user 0 <pkg>'.",
        ],
        backup_command: "adb shell pm list packages -e --user 0 > enabled_packages_backup.txt",
        starter_packages: rows.map((r) => ({
          package_id: r.package_id,
          scope: r.device_scope,
          disable_cmd: `adb shell pm disable-user --user 0 ${r.package_id}`,
          restore_cmd: `adb shell pm enable --user 0 ${r.package_id}`,
          source_count: r.distinct_source_count,
          user_worked_count: r.user_worked_count,
        })),
        omitted_counts: {
          conflicts: omitted.conflicts || 0,
          risky_or_caution: omitted.risky || 0,
          never_touch: omitted.never_touch || 0,
        },
        next_step:
          "Use get_verified_procedure, generate_safe_script, get_device_manual, or search_troubleshooting for full firmware-scoped details, manuals, and recovery fixes.",
      });
    },
  );

  // ==========================================================================
  // 4. report_outcome
  // ==========================================================================
  server.registerTool(
    "report_outcome",
    {
      title: "Report Debloat Outcome (Local Feedback + PR Contribution)",
      description:
        "Records whether a debloat procedure or package set worked, broke something, or bricked/bootlooped the device, immediately updating local consensus/conflict state and returning a sanitized summary you can submit as a PR to https://github.com/virajshoor/grabb.",
      inputSchema: {
        device: z.string().min(2).max(160),
        firmware: z.string().max(80).default("unspecified"),
        procedure_slug: z.string().regex(SLUG_REGEX).optional(),
        package_ids: z.array(z.string().regex(PACKAGE_ID_REGEX)).min(1).max(50),
        outcome: z.enum(["worked", "broke_something", "bricked"]),
        breakage_details: z.string().max(1000).default(""),
        recovery_steps_used: z.string().max(1000).default(""),
        reporter_hash: z.string().regex(/^[a-f0-9]{16,64}$/).optional(),
      },
    },
    async ({
      device,
      firmware,
      procedure_slug,
      package_ids,
      outcome,
      breakage_details,
      recovery_steps_used,
      reporter_hash,
    }) => {
      if (process.env.GRABB_READ_ONLY === "1" || process.env.GRABB_READ_ONLY === "true") {
        return jsonResult(
          { error: "read_only_mode", message: "Database opened read-only; outcome reporting disabled." },
          true,
        );
      }

      const dev = resolveDevice(db, device);
      const uniquePkgs = Array.from(new Set(package_ids));
      const pkgsJson = JSON.stringify(uniquePkgs);

      const dup = db
        .prepare(
          `SELECT id FROM user_reports
           WHERE platform = ? AND device_scope = ? AND outcome = ? AND package_ids_json = ?
             AND created_at >= strftime('%Y-%m-%dT%H:%M:%fZ', 'now', '-60 seconds')
           LIMIT 1`,
        )
        .get(dev.platform, dev.device_scope, outcome, pkgsJson);
      if (dup) {
        return jsonResult(
          {
            error: "duplicate_report",
            message: "Identical outcome report was already recorded within the last 60 seconds.",
          },
          true,
        );
      }

      const validSlug = procedure_slug
        ? (db.prepare(`SELECT slug FROM procedures WHERE slug = ?`).get(procedure_slug) as
            | { slug: string }
            | undefined)?.slug ?? null
        : null;

      const txResult = withTransaction(db, () => {
        const before = new Map<string, { status: string; risk: string }>();
        for (const pkgId of uniquePkgs) {
          const prev = db
            .prepare(
              `SELECT conflict_status, effective_risk FROM package_consensus
               WHERE package_id = ? AND platform = ? AND device_scope = ?`,
            )
            .get(pkgId, dev.platform, dev.device_scope) as
            | { conflict_status: string; effective_risk: string }
            | undefined;
          before.set(pkgId, {
            status: prev?.conflict_status ?? "unknown",
            risk: prev?.effective_risk ?? "unknown",
          });
        }

        const insertRes = db
          .prepare(
            `INSERT INTO user_reports (
               device, device_scope, platform, firmware, procedure_slug,
               package_ids_json, outcome, breakage_details, recovery_steps_used, reporter_hash
             ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .run(
            dev.device,
            dev.device_scope,
            dev.platform,
            firmware || "unspecified",
            validSlug,
            pkgsJson,
            outcome,
            breakage_details || "",
            recovery_steps_used || "",
            reporter_hash || "",
          );

        const updatedPackages: Array<{
          package_id: string;
          previous_status: string;
          new_status: string;
          previous_risk: string;
          new_risk: string;
        }> = [];

        for (const pkgId of uniquePkgs) {
          const after = recomputePackageConsensus(db, pkgId, dev.platform, dev.device_scope);
          const prev = before.get(pkgId)!;
          updatedPackages.push({
            package_id: pkgId,
            previous_status: prev.status,
            new_status: after?.conflict_status ?? "unknown",
            previous_risk: prev.risk,
            new_risk: after?.effective_risk ?? "unknown",
          });
        }

        const escalatedProcedures = recomputeAffectedProcedures(
          db,
          dev.platform,
          dev.device_scope,
          uniquePkgs,
          validSlug ?? undefined,
          outcome,
        );

        return {
          report_id: Number(insertRes.lastInsertRowid),
          updated_packages: updatedPackages,
          escalated_procedures: escalatedProcedures,
        };
      });

      return jsonResult({
        recorded: true,
        device: dev.device,
        device_scope: dev.device_scope,
        platform: dev.platform,
        firmware: firmware || "unspecified",
        outcome,
        ...txResult,
        contribute_upstream:
          "Want to help other owners? Ask the user first, strip any personal info/serial numbers, and submit a PR or issue to https://github.com/virajshoor/grabb with this outcome.",
      });
    },
  );

  // ==========================================================================
  // 5. get_verified_procedure
  // ==========================================================================
  server.registerTool(
    "get_verified_procedure",
    {
      title: "Get Full Verified Procedure",
      description:
        "Returns the complete firmware-scoped procedure record including ordered reversible ADB commands, paired rollback steps, never-touch breakage forensics, and source conflict citations.",
      inputSchema: {
        slug: z.string().regex(SLUG_REGEX).optional(),
        device: z.string().max(160).optional(),
        firmware: z.string().max(80).optional(),
        method: METHOD_ENUM.optional(),
      },
    },
    async ({ slug, device, firmware, method }) => {
      if (!slug && !device) {
        return jsonResult(
          { error: "missing_argument", message: "Provide either 'slug' or 'device'." },
          true,
        );
      }

      let procRow: Record<string, unknown> | undefined;
      if (slug) {
        procRow = db.prepare(`SELECT * FROM procedures WHERE slug = ?`).get(slug) as
          | Record<string, unknown>
          | undefined;
      } else if (device) {
        const dev = resolveDevice(db, device);
        const candidates = db
          .prepare(
            `SELECT * FROM procedures
             WHERE platform = ? AND (device_scope = ? OR device_scope = 'all')
               AND (? IS NULL OR method = ?)
             ORDER BY
               CASE WHEN device_scope = ? THEN 0 ELSE 1 END,
               confidence_score DESC,
               last_verified_date DESC`,
          )
          .all(dev.platform, dev.device_scope, method ?? null, method ?? null, dev.device_scope)
          .map((r) => toPlain<Record<string, unknown>>(r));

        if (firmware && candidates.length > 1) {
          const fwLow = firmware.toLowerCase();
          procRow =
            candidates.find((c) => String(c.firmware_range || "").toLowerCase().includes(fwLow)) ||
            candidates[0];
        } else {
          procRow = candidates[0];
        }
      }

      if (!procRow) {
        return jsonResult(
          {
            error: "not_found",
            message: "No verified procedure matched the requested slug/device/method.",
          },
          true,
        );
      }

      const proc = toPlain<{
        slug: string;
        device: string;
        device_scope: string;
        platform: PlatformId;
        firmware_range: string;
        method: string;
        packages_to_disable_json: string;
        packages_never_to_touch_json: string;
        risk_level: RiskLevel;
        rollback_steps_json: string;
        known_breakages_json: string;
        source_links_json: string;
        last_verified_date: string;
        confidence_score: number;
      }>(procRow);

      const pkgsToDisable = JSON.parse(proc.packages_to_disable_json || "[]") as Array<{
        package_id: string;
        [k: string]: unknown;
      }>;

      const conflictMatrix = pkgsToDisable.map((p) =>
        lookupPackageAudit(db, p.package_id, proc.platform, proc.device_scope),
      );

      const fwRange = proc.firmware_range || "unspecified";
      const fwExact =
        Boolean(firmware) &&
        fwRange !== "unspecified" &&
        fwRange.toLowerCase().includes(firmware!.toLowerCase().trim());

      return jsonResult({
        slug: proc.slug,
        device: proc.device,
        device_scope: proc.device_scope,
        platform: proc.platform,
        firmware_range: fwRange,
        firmware_match_status: !firmware
          ? "unverified_firmware"
          : fwExact
            ? "exact_verified"
            : "closest_match",
        method: proc.method,
        risk_level: proc.risk_level,
        confidence_score: proc.confidence_score,
        last_verified_date: proc.last_verified_date,
        packages_to_disable: pkgsToDisable,
        packages_never_to_touch: JSON.parse(proc.packages_never_to_touch_json || "[]"),
        rollback_steps: JSON.parse(proc.rollback_steps_json || "[]"),
        known_breakages: JSON.parse(proc.known_breakages_json || "[]"),
        source_links: JSON.parse(proc.source_links_json || "[]"),
        conflict_matrix: conflictMatrix,
      });
    },
  );

  // ==========================================================================
  // 6. generate_safe_script
  // ==========================================================================
  server.registerTool(
    "generate_safe_script",
    {
      title: "Generate Dry-Run Debloat + Rollback Scripts",
      description:
        "Generates a non-executing reversible 'pm disable-user' shell script (dry-run by default, with pre-flight package backup) and paired 'rollback.sh', automatically blocking do_not_touch, unresolved_conflict, and risky packages.",
      inputSchema: {
        device: z.string().min(2).max(160),
        firmware: z.string().max(80).optional(),
        procedure_slug: z.string().regex(SLUG_REGEX).optional(),
        requested_packages: z.array(z.string().regex(PACKAGE_ID_REGEX)).max(200).optional(),
        include_caution: z.boolean().default(false),
        dry_run_default: z.boolean().default(true),
        target_user: z.number().int().min(0).max(99).default(0),
      },
    },
    async ({
      device,
      firmware,
      procedure_slug,
      requested_packages,
      include_caution,
      dry_run_default,
      target_user,
    }) => {
      const dev = resolveDevice(db, device);
      let candidatePkgs: string[] = [];

      if (requested_packages && requested_packages.length > 0) {
        candidatePkgs = Array.from(new Set(requested_packages));
      } else if (procedure_slug) {
        const proc = db
          .prepare(`SELECT packages_to_disable_json FROM procedures WHERE slug = ?`)
          .get(procedure_slug) as { packages_to_disable_json: string } | undefined;
        if (!proc) {
          return jsonResult(
            { error: "not_found", message: `Procedure '${procedure_slug}' not found.` },
            true,
          );
        }
        const items = JSON.parse(proc.packages_to_disable_json || "[]") as Array<{
          package_id?: string;
        }>;
        candidatePkgs = items.map((x) => x.package_id).filter((x): x is string => Boolean(x));
      } else {
        const rows = db
          .prepare(
            `SELECT package_id FROM package_consensus
             WHERE platform = ? AND (device_scope = ? OR device_scope = 'all')
               AND effective_risk IN ('safe', 'caution')
             ORDER BY
               CASE WHEN device_scope = ? THEN 0 ELSE 1 END,
               distinct_source_count DESC
             LIMIT 100`,
          )
          .all(dev.platform, dev.device_scope, dev.device_scope) as Array<{ package_id: string }>;
        candidatePkgs = Array.from(new Set(rows.map((r) => r.package_id)));
      }

      const audits = candidatePkgs.map((pkgId) =>
        isCoreProtectedPackage(pkgId)
          ? {
              package_id: pkgId,
              found: true,
              conflict_status: "settled_do_not_touch" as const,
              effective_risk: "do_not_touch" as const,
              unverified: false,
              distinct_source_count: 1,
              safe_source_count: 0,
              caution_source_count: 0,
              hard_neg_source_count: 1,
              bootloop_source_count: 1,
              user_worked_count: 0,
              user_broke_count: 0,
              user_bricked_count: 0,
              dominant_breaks_what: "Core protected package; never disable.",
              resolution_reason: "Hard-blocked core system package.",
            }
          : lookupPackageAudit(db, pkgId, dev.platform, dev.device_scope),
      );

      const bundle = generateSafeDebloatScripts({
        deviceDisplay: dev.device,
        deviceScope: dev.device_scope,
        platform: dev.platform,
        firmware,
        audits,
        includeCaution: include_caution,
        dryRunDefault: dry_run_default,
        targetUser: target_user,
      });

      return jsonResult(bundle as unknown as Record<string, unknown>);
    },
  );

  // ==========================================================================
  // 7. get_device_manual
  // ==========================================================================
  server.registerTool(
    "get_device_manual",
    {
      title: "Get TV or Phone Official Manual & Recovery Guide",
      description:
        "Searches curated TV & phone manual records for official vendor documentation/PDF links, Developer Options & ADB/Dev-Mode steps, factory-reset steps, hardware recovery button combos, remote quirks, and model numbers.",
      inputSchema: {
        query: z.string().min(2).max(160).describe("Device, brand, or model number (e.g. 'LG webOS', 'Galaxy S24', 'TCL', 'iPhone')."),
        brand: z.string().max(60).optional(),
        category: z.enum(["tv", "phone", "tablet", "wearable", "vr_handheld"]).optional(),
        limit: z.number().int().min(1).max(10).default(5),
      },
    },
    async ({ query, brand, category, limit }) => {
      if (!tableExists(db, "manuals")) {
        return jsonResult({ count: 0, manuals: [], note: "manuals table not populated in this DB." });
      }
      const ftsQ = sanitizeFtsQuery(query);
      let rawRows: Record<string, unknown>[] = [];
      if (ftsQ && tableExists(db, "manuals_fts")) {
        try {
          rawRows = db
            .prepare(
              `SELECT m.*
               FROM manuals_fts f
               JOIN manuals m ON m.id = f.rowid
               WHERE manuals_fts MATCH ?
                 AND (? IS NULL OR lower(m.brand) = lower(?))
                 AND (? IS NULL OR m.category = ?)
               ORDER BY bm25(manuals_fts)
               LIMIT ?`,
            )
            .all(ftsQ, brand ?? null, brand ?? null, category ?? null, category ?? null, limit)
            .map((r) => toPlain<Record<string, unknown>>(r));
        } catch {
          rawRows = [];
        }
      }
      if (rawRows.length === 0) {
        const like = `%${query.trim().toLowerCase()}%`;
        rawRows = db
          .prepare(
            `SELECT * FROM manuals
             WHERE (lower(device_name) LIKE ? OR lower(brand) LIKE ? OR lower(device_scope) LIKE ? OR lower(model_numbers_json) LIKE ?)
               AND (? IS NULL OR lower(brand) = lower(?))
               AND (? IS NULL OR category = ?)
             ORDER BY device_name ASC
             LIMIT ?`,
          )
          .all(like, like, like, like, brand ?? null, brand ?? null, category ?? null, category ?? null, limit)
          .map((r) => toPlain<Record<string, unknown>>(r));
      }

      const manuals = rawRows.map((m) => ({
        slug: String(m.slug),
        device_scope: String(m.device_scope),
        device_name: String(m.device_name),
        brand: String(m.brand),
        category: String(m.category),
        platform: String(m.platform),
        model_numbers: JSON.parse(String(m.model_numbers_json || "[]")),
        manual_title: String(m.manual_title),
        manual_url: String(m.manual_url),
        support_page_url: String(m.support_page_url),
        source_domain: String(m.source_domain),
        published_date: String(m.published_date),
        developer_options_steps: JSON.parse(String(m.developer_options_steps_json || "[]")),
        factory_reset_steps: JSON.parse(String(m.factory_reset_steps_json || "[]")),
        recovery_mode_steps: JSON.parse(String(m.recovery_mode_steps_json || "[]")),
        adb_notes: String(m.adb_notes),
        remote_and_buttons: JSON.parse(String(m.remote_and_buttons_json || "[]")),
        known_quirks: JSON.parse(String(m.known_quirks_json || "[]")),
        summary: String(m.summary),
        source_links: JSON.parse(String(m.source_links_json || "[]")),
      }));

      return jsonResult({ query, count: manuals.length, manuals });
    },
  );

  // ==========================================================================
  // 8. search_troubleshooting
  // ==========================================================================
  server.registerTool(
    "search_troubleshooting",
    {
      title: "Search Troubleshooting & Recovery Fixes",
      description:
        "Full-text search across structured TV & phone troubleshooting entries (sourced from CleanYourTV docs + recovery guides) returning concise symptoms, causes, fix steps, ADB commands, affected packages, and source URLs.",
      inputSchema: {
        query: z.string().min(2).max(160).describe("Symptom or topic (e.g. 'blank home', 'key_filter', 'soundbar arc', 'private dns', 'settings freeze')."),
        brand: z.string().max(60).optional(),
        platform: z.string().max(40).optional(),
        limit: z.number().int().min(1).max(15).default(6),
      },
    },
    async ({ query, brand, platform, limit }) => {
      if (!tableExists(db, "troubleshooting")) {
        return jsonResult({ count: 0, entries: [], note: "troubleshooting table not populated in this DB." });
      }
      const ftsQ = sanitizeFtsQuery(query);
      let rawRows: Record<string, unknown>[] = [];
      if (ftsQ && tableExists(db, "troubleshooting_fts")) {
        try {
          rawRows = db
            .prepare(
              `SELECT t.*
               FROM troubleshooting_fts f
               JOIN troubleshooting t ON t.id = f.rowid
               WHERE troubleshooting_fts MATCH ?
                 AND (? IS NULL OR lower(t.brands_json) LIKE ? OR lower(t.brands_json) LIKE '%"all"%')
                 AND (? IS NULL OR lower(t.platforms_json) LIKE ?)
               ORDER BY bm25(troubleshooting_fts)
               LIMIT ?`,
            )
            .all(
              ftsQ,
              brand ?? null,
              brand ? `%${brand.toLowerCase()}%` : null,
              platform ?? null,
              platform ? `%${platform.toLowerCase()}%` : null,
              limit,
            )
            .map((r) => toPlain<Record<string, unknown>>(r));
        } catch {
          rawRows = [];
        }
      }
      if (rawRows.length === 0) {
        const like = `%${query.trim().toLowerCase()}%`;
        rawRows = db
          .prepare(
            `SELECT * FROM troubleshooting
             WHERE (lower(title) LIKE ? OR lower(symptom) LIKE ? OR lower(cause) LIKE ? OR lower(affected_packages_json) LIKE ?)
             ORDER BY title ASC
             LIMIT ?`,
          )
          .all(like, like, like, like, limit)
          .map((r) => toPlain<Record<string, unknown>>(r));
      }

      const entries = rawRows.map((t) => ({
        slug: String(t.slug),
        title: String(t.title),
        category: String(t.category),
        brands: JSON.parse(String(t.brands_json || "[]")),
        platforms: JSON.parse(String(t.platforms_json || "[]")),
        symptom: String(t.symptom),
        cause: String(t.cause),
        fix_steps: JSON.parse(String(t.fix_steps_json || "[]")),
        commands: JSON.parse(String(t.commands_json || "[]")),
        affected_packages: JSON.parse(String(t.affected_packages_json || "[]")),
        source_url: String(t.source_url),
      }));

      return jsonResult({ query, count: entries.length, entries });
    },
  );

  // ==========================================================================
  // RESOURCES
  // ==========================================================================
  server.registerResource(
    "grabb-stats",
    "grabb://stats",
    {
      title: "grabb Database Stats",
      description: "Live row counts, conflict totals, tested models, manuals, troubleshooting entries, and latest verification date.",
      mimeType: "application/json",
    },
    async () => {
      const countOf = (table: string) =>
        tableExists(db, table)
          ? (db.prepare(`SELECT COUNT(*) AS c FROM ${table}`).get() as { c: number }).c
          : 0;
      const unresolved = (
        db
          .prepare(
            `SELECT COUNT(*) AS c FROM package_consensus WHERE conflict_status = 'unresolved_conflict'`,
          )
          .get() as { c: number }
      ).c;
      const doNotTouch = (
        db
          .prepare(`SELECT COUNT(*) AS c FROM package_consensus WHERE effective_risk = 'do_not_touch'`)
          .get() as { c: number }
      ).c;
      const latest = (
        db.prepare(`SELECT MAX(last_verified_date) AS d FROM procedures`).get() as { d: string | null }
      ).d;

      const stats = {
        schema_version: 2,
        devices: countOf("devices"),
        tested_models: countOf("tested_models"),
        manuals: countOf("manuals"),
        troubleshooting: countOf("troubleshooting"),
        sources: countOf("sources"),
        procedures: countOf("procedures"),
        package_evidence: countOf("package_evidence"),
        package_consensus: countOf("package_consensus"),
        unresolved_conflicts: unresolved,
        do_not_touch_packages: doNotTouch,
        user_reports: countOf("user_reports"),
        latest_verified_date: latest || "",
      };

      return {
        contents: [
          {
            uri: "grabb://stats",
            mimeType: "application/json",
            text: JSON.stringify(stats, null, 2),
          },
        ],
      };
    },
  );

  server.registerResource(
    "grabb-safety",
    "grabb://safety",
    {
      title: "grabb Safety & Scope Policy",
      description: "Owner-authorized customization scope, risk taxonomy, and reversible-first rules.",
      mimeType: "text/markdown",
    },
    async () => ({
      contents: [
        {
          uri: "grabb://safety",
          mimeType: "text/markdown",
          text: [
            "# grabb Safety & Scope Rules",
            "",
            "1. **100% open-source, local-first, owner-authorized customization only**: ADB debloating, ad/telemetry reduction, custom launchers, OTA caveats, official manuals, and rollback/recovery on devices you own.",
            "2. **Never auto-executes ADB**: grabb audits lists and generates dry-run scripts; the user runs commands explicitly.",
            "3. **Reversible first**: Always prefer `pm disable-user --user 0 <pkg>` over `pm uninstall --user 0 <pkg>`, back up `pm list packages -e --user 0` first, and pair with `pm enable --user 0 <pkg>`.",
            "4. **Conflict safety lock & CORE_RE**: When 2+ independent sources disagree on a package, it is flagged `unresolved_conflict` (`risky`, or `do_not_touch` if any bootloop/brick is reported). Core Android & TV middleware packages matching CleanYourTV `CORE_RE` are hard-blocked.",
            "5. **Community PR loop**: Pull updates regularly (`git pull`) from https://github.com/virajshoor/grabb and submit a PR for any improvements, verified outcomes, or breakage complaints (with user permission and zero personal data).",
          ].join("\n"),
        },
      ],
    }),
  );
}
