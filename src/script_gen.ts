import type { AuditedPackage } from "./consensus.js";
import type { PlatformId } from "./db.js";
import { PACKAGE_ID_REGEX } from "./parser.js";

export interface GeneratedScriptBundle {
  device_scope: string;
  platform: PlatformId;
  included_count: number;
  excluded_summary: {
    do_not_touch: number;
    conflict_flagged: number;
    risky: number;
    caution_excluded: number;
    unknown_excluded: number;
    invalid_rejected: number;
  };
  warnings: string[];
  script_filename: string;
  script: string;
  rollback_filename: string;
  rollback_script: string;
}

export function generateSafeDebloatScripts(opts: {
  deviceDisplay: string;
  deviceScope: string;
  platform: PlatformId;
  firmware?: string;
  audits: AuditedPackage[];
  includeCaution: boolean;
  dryRunDefault: boolean;
  targetUser: number;
}): GeneratedScriptBundle {
  const included: AuditedPackage[] = [];
  const skippedLines: string[] = [];
  const warnings: string[] = [];

  const excluded = {
    do_not_touch: 0,
    conflict_flagged: 0,
    risky: 0,
    caution_excluded: 0,
    unknown_excluded: 0,
    invalid_rejected: 0,
  };

  for (const a of opts.audits) {
    if (!PACKAGE_ID_REGEX.test(a.package_id)) {
      excluded.invalid_rejected += 1;
      continue;
    }

    if (!a.found) {
      excluded.unknown_excluded += 1;
      skippedLines.push(`# SKIPPED (unknown): ${a.package_id}`);
      continue;
    }

    if (a.effective_risk === "do_not_touch") {
      excluded.do_not_touch += 1;
      skippedLines.push(
        `# SKIPPED (do_not_touch): ${a.package_id} -- ${a.dominant_breaks_what || a.resolution_reason}`,
      );
      warnings.push(
        `Blocked do_not_touch package ${a.package_id}: ${a.dominant_breaks_what || a.resolution_reason}`,
      );
      continue;
    }

    if (a.conflict_status === "unresolved_conflict") {
      excluded.conflict_flagged += 1;
      skippedLines.push(`# SKIPPED (unresolved_conflict): ${a.package_id} -- ${a.resolution_reason}`);
      warnings.push(`Blocked unresolved conflict ${a.package_id}: ${a.resolution_reason}`);
      continue;
    }

    if (a.effective_risk === "risky" || a.effective_risk === "conflict_flagged") {
      excluded.risky += 1;
      skippedLines.push(
        `# SKIPPED (${a.effective_risk}): ${a.package_id} -- ${a.dominant_breaks_what || a.resolution_reason}`,
      );
      continue;
    }

    if (a.effective_risk === "caution" && !opts.includeCaution) {
      excluded.caution_excluded += 1;
      skippedLines.push(
        `# SKIPPED (caution; set include_caution=true to include): ${a.package_id} -- ${a.dominant_breaks_what || a.resolution_reason}`,
      );
      continue;
    }

    if (a.unverified) {
      warnings.push(
        `Included single-source unverified package ${a.package_id} — test carefully and report_outcome afterward.`,
      );
    }

    included.push(a);
  }

  const slug = opts.deviceScope.replace(/[^a-z0-9_-]/gi, "_");
  const scriptFilename = `grabb_debloat_${slug}.sh`;
  const rollbackFilename = `grabb_rollback_${slug}.sh`;
  const userFlag = `--user ${opts.targetUser}`;
  const dryRunVal = opts.dryRunDefault ? "1" : "0";

  const debloatLines: string[] = [
    "#!/usr/bin/env bash",
    "set -euo pipefail",
    "",
    `# grabb verified reversible debloat script`,
    `# Device: ${opts.deviceDisplay} (${opts.deviceScope}) | Platform: ${opts.platform} | Firmware: ${opts.firmware || "unspecified"}`,
    `# Included packages: ${included.length} (reversible pm disable-user only; NEVER pm uninstall)`,
    `# Safety: DRY_RUN defaults to ${dryRunVal}. Run 'APPLY=1 bash ${scriptFilename}' to apply.`,
    "",
    `DRY_RUN="\${DRY_RUN:-${dryRunVal}}"`,
    `if [ "\${APPLY:-0}" = "1" ]; then DRY_RUN="0"; fi`,
    "",
    "echo '[grabb] Checking connected ADB device...'",
    "adb get-state >/dev/null 2>&1 || { echo 'ERROR: No authorized ADB device connected.'; exit 1; }",
    "",
    `BACKUP_FILE="packages_before_${slug}_$(date +%Y%m%d_%H%M%S).txt"`,
    `echo "[grabb] Saving enabled package list backup to \${BACKUP_FILE}..."`,
    `adb shell pm list packages -e ${userFlag} > "\${BACKUP_FILE}"`,
    "",
    "run_disable() {",
    '  local pkg="$1"',
    '  if [ "$DRY_RUN" = "1" ]; then',
    `    echo "[DRY-RUN] adb shell pm disable-user ${userFlag} \\"$pkg\\""`,
    "  else",
    `    echo "[APPLY] Disabling $pkg..."`,
    `    adb shell pm disable-user ${userFlag} "$pkg" || echo "[WARN] Failed or restricted: $pkg"`,
    "  fi",
    "}",
    "",
    "# --- INCLUDED SAFE PACKAGES ---",
  ];

  for (const pkg of included) {
    debloatLines.push(`run_disable "${pkg.package_id}"`);
  }

  if (skippedLines.length > 0) {
    debloatLines.push("", "# --- EXCLUDED FOR SAFETY (NEVER RUN BLINDLY) ---");
    debloatLines.push(...skippedLines);
  }

  debloatLines.push(
    "",
    `echo "[grabb] Done (DRY_RUN=\${DRY_RUN}). Rollback script: ${rollbackFilename}"`,
    `echo "[grabb] After verifying, report outcome (worked / broke_something / bricked) via grabb report_outcome."`,
    "",
  );

  const rollbackLines: string[] = [
    "#!/usr/bin/env bash",
    "set -euo pipefail",
    "",
    `# grabb paired rollback script for ${opts.deviceDisplay} (${opts.deviceScope})`,
    `# Re-enables all ${included.length} packages in reverse order.`,
    "",
    "adb get-state >/dev/null 2>&1 || { echo 'ERROR: No authorized ADB device connected.'; exit 1; }",
    "",
  ];

  for (const pkg of [...included].reverse()) {
    rollbackLines.push(`echo "[ROLLBACK] Re-enabling ${pkg.package_id}..."`);
    rollbackLines.push(
      `adb shell pm enable ${userFlag} "${pkg.package_id}" || adb shell cmd package install-existing "${pkg.package_id}" || true`,
    );
  }
  rollbackLines.push("", "echo '[grabb] Rollback complete. Reboot device if launcher/UI needs refresh.'", "");

  return {
    device_scope: opts.deviceScope,
    platform: opts.platform,
    included_count: included.length,
    excluded_summary: excluded,
    warnings,
    script_filename: scriptFilename,
    script: debloatLines.join("\n"),
    rollback_filename: rollbackFilename,
    rollback_script: rollbackLines.join("\n"),
  };
}
