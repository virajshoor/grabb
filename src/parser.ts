export const PACKAGE_ID_REGEX = /^[a-zA-Z0-9][a-zA-Z0-9._-]{1,180}$/;
export const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export interface ParsedPackageInput {
  packages: string[];
  ignoredLines: number;
  truncated: boolean;
}

const IGNORED_DOT_TOKENS = new Set([
  "0.0",
  "1.0",
  "2.0",
  "adb.exe",
  "sh.exe",
  "bash.exe",
]);

function isLikelyAndroidPackage(token: string): boolean {
  if (!PACKAGE_ID_REGEX.test(token)) return false;
  if (!token.includes(".")) return false;
  if (token.startsWith(".") || token.endsWith(".") || token.includes("..")) return false;
  const lower = token.toLowerCase();
  if (IGNORED_DOT_TOKENS.has(lower)) return false;
  if (/^\d+(\.\d+)+$/.test(token)) return false;
  if (/\.(sh|txt|md|json|apk|zip|log|exe|bat|ps1|py|js|ts|html|xml)$/i.test(token)) return false;
  // Must have at least 2 segments, first segment starts with letter
  const parts = token.split(".");
  if (parts.length < 2) return false;
  if (!/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(parts[0])) return false;
  return true;
}

function cleanLine(rawLine: string): string {
  // Strip inline shell comments
  const hashIdx = rawLine.indexOf("#");
  let line = hashIdx >= 0 ? rawLine.slice(0, hashIdx) : rawLine;
  line = line.trim();
  if (!line) return "";
  // Strip common ADB & pm wrappers
  line = line
    .replace(/^adb(\s+-s\s+\S+)?\s+shell\s+/i, "")
    .replace(/^cmd\s+package\s+(uninstall|disable-user|enable|install-existing|hide)\s+/i, "")
    .replace(/^pm\s+(uninstall|disable-user|disable|enable|hide|clear|suspend)\s+/i, "")
    .replace(/--user\s+\d+/gi, " ")
    .replace(/\s+-k(\s+|$)/gi, " ")
    .replace(/^package:/i, "")
    .replace(/[;'"`,()[\]{}|&<>]/g, " ")
    .trim();
  return line;
}

export function parsePackageListInput(
  input: string | string[],
  maxPackages = 300,
): ParsedPackageInput {
  const lines: string[] = Array.isArray(input)
    ? input.flatMap((item) => item.split(/\r?\n/))
    : input.split(/\r?\n/);

  const seen = new Set<string>();
  const packages: string[] = [];
  let ignoredLines = 0;
  let truncated = false;

  for (const rawLine of lines) {
    const cleaned = cleanLine(rawLine);
    if (!cleaned) {
      if (rawLine.trim().length > 0) ignoredLines += 1;
      continue;
    }

    const tokens = cleaned.split(/\s+/);
    let foundOnLine = false;
    for (let tok of tokens) {
      tok = tok.replace(/^package:/i, "").trim();
      if (!isLikelyAndroidPackage(tok)) continue;
      foundOnLine = true;
      if (!seen.has(tok)) {
        if (packages.length >= maxPackages) {
          truncated = true;
          break;
        }
        seen.add(tok);
        packages.push(tok);
      }
    }
    if (!foundOnLine) ignoredLines += 1;
    if (truncated) break;
  }

  return { packages, ignoredLines, truncated };
}
