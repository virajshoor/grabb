import crypto from "node:crypto";
import fs from "node:fs";

export interface AuthResult {
  authorized: boolean;
  tier: "free" | "pro";
  reason?: string;
}

function safeEqualString(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function loadAllowlistEntries(): string[] {
  const entries: string[] = [];
  const envKeys = process.env.GRABB_VALID_KEYS?.trim();
  if (envKeys) {
    for (const part of envKeys.split(",")) {
      const v = part.trim();
      if (v) entries.push(v);
    }
  }
  const keyFile = process.env.GRABB_KEY_FILE?.trim();
  if (keyFile && fs.existsSync(keyFile)) {
    const content = fs.readFileSync(keyFile, "utf8");
    for (const line of content.split(/\r?\n/)) {
      const v = line.trim();
      if (v && !v.startsWith("#")) entries.push(v);
    }
  }
  return entries;
}

function matchesAllowlist(candidate: string, entries: string[]): boolean {
  const digest = crypto.createHash("sha256").update(candidate, "utf8").digest("hex");
  for (const entry of entries) {
    if (entry.startsWith("sha256:")) {
      const expected = entry.slice("sha256:".length).trim().toLowerCase();
      if (safeEqualString(digest, expected)) return true;
    } else if (safeEqualString(candidate, entry)) {
      return true;
    }
  }
  return false;
}

function verifyHmacKey(candidate: string, secret: string): { ok: boolean; reason?: string } {
  if (!candidate.startsWith("grabb_live_")) {
    return { ok: false, reason: "Invalid key prefix." };
  }
  const dotIdx = candidate.lastIndexOf(".");
  if (dotIdx <= "grabb_live_".length) {
    return { ok: false, reason: "Malformed API key format." };
  }
  const body = candidate.slice(0, dotIdx);
  const sig = candidate.slice(dotIdx + 1);
  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(body, "utf8")
    .digest("base64url");

  if (!safeEqualString(sig, expectedSig)) {
    return { ok: false, reason: "Invalid API key signature." };
  }

  try {
    const payloadB64 = body.slice("grabb_live_".length);
    const payload = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8")) as {
      tier?: string;
      exp?: number;
    };
    if (payload.tier !== "pro") {
      return { ok: false, reason: "API key does not grant pro tier." };
    }
    if (typeof payload.exp === "number" && Date.now() / 1000 > payload.exp) {
      return { ok: false, reason: "API key has expired." };
    }
    return { ok: true };
  } catch {
    return { ok: false, reason: "Malformed API key payload." };
  }
}

export function createSignedApiKey(secret: string, expUnixSec?: number): string {
  const payloadObj: Record<string, unknown> = { tier: "pro" };
  if (typeof expUnixSec === "number") payloadObj.exp = expUnixSec;
  const payloadB64 = Buffer.from(JSON.stringify(payloadObj), "utf8").toString("base64url");
  const body = `grabb_live_${payloadB64}`;
  const sig = crypto.createHmac("sha256", secret).update(body, "utf8").digest("base64url");
  return `${body}.${sig}`;
}

export function verifyApiKey(argKey?: string): AuthResult {
  const candidate = (argKey?.trim() || process.env.GRABB_API_KEY?.trim() || "").trim();
  if (!candidate) {
    return {
      authorized: false,
      tier: "free",
      reason: "Paid API key required. Set GRABB_API_KEY or pass api_key.",
    };
  }

  const allowlist = loadAllowlistEntries();
  if (allowlist.length > 0) {
    if (matchesAllowlist(candidate, allowlist)) {
      return { authorized: true, tier: "pro" };
    }
  }

  const hmacSecret = process.env.GRABB_KEY_SECRET?.trim();
  if (hmacSecret) {
    const res = verifyHmacKey(candidate, hmacSecret);
    if (res.ok) return { authorized: true, tier: "pro" };
    return { authorized: false, tier: "free", reason: res.reason };
  }

  if (allowlist.length === 0 && !hmacSecret) {
    return {
      authorized: false,
      tier: "free",
      reason:
        "No server key validator configured (set GRABB_VALID_KEYS, GRABB_KEY_FILE, or GRABB_KEY_SECRET).",
    };
  }

  return { authorized: false, tier: "free", reason: "Unrecognized API key." };
}
