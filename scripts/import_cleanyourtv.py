#!/usr/bin/env python3
"""Import structured TV debloat data, tested models, device quirks, and
troubleshooting entries from a local shallow clone of Gathin23/cleanyourtv (MIT).

Zero external dependencies. Python 3.9+ compatible.
Emits ONLY synthesized concise summaries + exact GitHub source URLs (no verbatim
copied prose, zero raw markdown links, zero table pipes in breaks_what/summary).
"""

import argparse
import hashlib
import json
import re
from collections import Counter, defaultdict
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, List, Optional, Set, Tuple

try:
    from .extract_corpus import (
        CORE_PROTECTED_CAUTION,
        CORE_PROTECTED_NEVER_TOUCH,
        FEATURE_BREAK_PATTERNS,
        RANK,
        clean_firmware_token,
        summarize_safe_note,
        summarize_symptom,
    )
except ImportError:
    from extract_corpus import (
        CORE_PROTECTED_CAUTION,
        CORE_PROTECTED_NEVER_TOUCH,
        FEATURE_BREAK_PATTERNS,
        RANK,
        clean_firmware_token,
        summarize_safe_note,
        summarize_symptom,
    )

REPO_URL = "https://github.com/Gathin23/cleanyourtv"
RAW_BLOB = f"{REPO_URL}/blob/main"
TRUST_WEIGHT_GITHUB_LIST = 1.1

# Exact core Android / TV middleware protection regex from CleanYourTV tools/recovery.py (MIT)
CORE_RE = re.compile(
    r"^(android|android\.ext\.(services|shared)|com\.(google\.)?android\.sdksandbox|"
    r"com\.android\.location\.fused|com\.android\.systemui|com\.android\.shell|"
    r"com\.android\.phone|com\.android\.settings|com\.android\.tv\.settings|"
    r"com\.(google\.)?android\.(permissioncontroller|packageinstaller|ext\.services|ext\.shared|modulemetadata)|"
    r"com\.google\.android\.overlay\.modules.*|com\.android\.providers\..*|"
    r"com\.cltv\.mal|com\.mediatek\.(tis|tv\.service|tv\.agent))$"
)
CORE_OK = re.compile(r"^com\.android\.providers\.(calendar|contacts|userdictionary|blockednumber)$")
PACKAGE_RE = re.compile(r"^[A-Za-z_][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+$")
PACKAGE_FIND_RE = re.compile(
    r"(?<![\w.@/-])(?:android|com|org|tv|net|jp|de|in|io|co|uk|eu|me|dev|app|cn)"
    r"(?:\.[a-zA-Z][a-zA-Z0-9_]*){1,8}(?![\w@/-]|\.\w)"
)
BAD_SUFFIXES = set(
    "com org net io co uk cn jp de us ru fr in sh txt md json apk zip log exe bat ps1 py js ts html xml png jpg gif pdf csv yaml yml".split()
)
BAD_SHORT_TOKENS = {"tv.service", "tv.agent", "tv.settings", "ext.services", "ext.shared"}
STOCK_LAUNCHERS = {
    "com.google.android.tvlauncher",
    "com.google.android.apps.tv.launcherx",
    "com.google.android.leanbacklauncher",
    "com.mitv.tvhome",
    "com.droidlogic.mboxlauncher",
    "com.amazon.tv.launcher",
}
BUILD_HINT_RE = re.compile(r"\b([A-Z]{2,5}\d[A-Z0-9.]*\.\d{3,}[A-Z0-9.]*|[A-Z]{2}\d{4}\.\d+[A-Z]?)\b")
ADB_PORT_RE = re.compile(r"\bport\s+(\d{4,5})\b", re.I)
CMD_LINE_RE = re.compile(r"(?:adb\s+shell\s+|pm\s+(?:disable-user|enable|list\s+packages|hide|clear)|cmd\s+package|settings\s+(?:put|get|delete)|svc\s+power)[^\n`]{0,160}")

NEW_DEVICES = [
    # Additional TV / streaming / projector brands from CleanYourTV
    ("google_tv_streamer_4k", "Google TV Streamer 4K", "google", "google_tv", ["Kirkwood", "Google TV Streamer"], ["Google TV 14"]),
    ("philips_android_tv", "Philips Android TV", "philips", "android_tv", ["Philips Smart TV", "Philips Google TV"], ["Android TV 9", "Android TV 11", "Android TV 12"]),
    ("panasonic_android_tv", "Panasonic Android TV", "panasonic", "android_tv", ["Panasonic 4KTV", "Panasonic Google TV"], ["Android TV 11", "Android TV 12"]),
    ("sharp_android_tv", "Sharp Android TV", "sharp", "android_tv", ["Sharp AQUOS", "AQUOS Android TV"], ["Android TV 11", "Google TV 12"]),
    ("skyworth_android_tv", "Skyworth Android TV", "skyworth", "android_tv", ["Skyworth TV", "Skyworth Google TV"], ["Android TV 11", "Google TV 12"]),
    ("thomson_android_tv", "Thomson Android TV", "thomson", "android_tv", ["Thomson Smart TV", "Thomson Google TV"], ["Android TV 11", "Google TV 12"]),
    ("jvc_android_tv", "JVC Android TV", "jvc", "android_tv", ["JVC Smart TV", "JVC Google TV"], ["Android TV 11", "Android TV 14"]),
    ("acer_android_tv", "Acer Android TV", "acer", "android_tv", ["Acer Smart TV", "Acer Google TV", "Acerpure"], ["Android TV 11", "Android TV 14", "Google TV 14"]),
    ("benq_android_tv", "BenQ Projector Android TV", "benq", "android_tv", ["BenQ QS01", "BenQ QS02", "BenQ Projector"], ["Android TV 11", "Android TV 14"]),
    ("anker_nebula_android_tv", "Anker Nebula Projector", "anker", "android_tv", ["Nebula Cosmos", "Nebula Mars", "Anker Nebula"], ["Android TV 11", "Google TV 12"]),
    ("xgimi_android_tv", "XGIMI Projector", "xgimi", "android_tv", ["XGIMI Horizon", "XGIMI MoGo", "XGIMI RS10"], ["Android TV 11", "Google TV 14"]),
    ("homatics_box_r_4k_plus", "Homatics Box R 4K Plus", "homatics", "android_tv", ["Homatics Box 4K", "Homatics"], ["Android TV 11", "Android TV 12", "Android TV 14"]),
    ("mecool_km2", "Mecool KM2 / KM2 Plus", "mecool", "android_tv", ["Mecool KM2", "Mecool"], ["Android TV 11", "Android TV 12"]),
    ("nokia_streaming_box", "Nokia Streaming Box", "nokia", "android_tv", ["Nokia 8000", "Nokia 8010", "Nokia ATV"], ["Android TV 11", "Android TV 12", "Android TV 14"]),
    ("oneplus_tv", "OnePlus TV", "oneplus", "android_tv", ["OnePlus TV Y1", "OnePlus TV U1", "OnePlus TV Q1"], ["Android TV 9", "Android TV 11"]),
    ("haier_android_tv", "Haier Android TV", "haier", "android_tv", ["Haier Smart TV", "Haier Google TV"], ["Android TV 11", "Android TV 14"]),
    ("changhong_android_tv", "Changhong / AI PONT TV", "changhong", "android_tv", ["Changhong", "AI PONT", "CHiQ"], ["Android TV 11", "Android TV 14"]),
    ("coocaa_android_tv", "Coocaa Android TV", "coocaa", "android_tv", ["Coocaa Smart TV"], ["Android TV 11", "Google TV 12"]),
    ("strong_leap_s3", "Strong Leap S3", "strong", "google_tv", ["Leap S3", "Strong TV Box"], ["Google TV 11", "Google TV 12"]),
    ("tivo_stream_4k", "TiVo Stream 4K", "tivo", "android_tv", ["TiVo Stream"], ["Android TV 10", "Android TV 11"]),
    ("toshiba_android_tv", "Toshiba Android TV", "toshiba", "android_tv", ["Toshiba Google TV", "Toshiba ATV"], ["Android TV 11", "Google TV 12"]),
    ("vu_android_tv", "Vu Android TV", "vu", "android_tv", ["Vu Smart TV", "Vu Vibe TV", "Vu 4K"], ["Android TV 11", "Google TV 12"]),
    # Non-ADB TV platforms (for manuals & troubleshooting)
    ("lg_webos_tv", "LG webOS TV", "lg", "webos", ["LG OLED", "LG C3", "LG C4", "LG G4", "webOS"], ["webOS 22", "webOS 23", "webOS 24", "webOS 25"]),
    ("samsung_tizen_tv", "Samsung Tizen TV", "samsung", "tizen", ["Samsung Smart TV", "Samsung QLED", "Tizen TV", "The Frame"], ["Tizen 6.5", "Tizen 7", "Tizen 8"]),
    # Additional phone platforms/brands (for manuals)
    ("google_pixel", "Google Pixel", "google", "android_generic", ["Pixel 8", "Pixel 9", "Pixel 8 Pro", "Pixel 9 Pro", "Pixel 8a"], ["Android 14", "Android 15", "Android 16"]),
    ("oneplus_phone", "OnePlus Phone", "oneplus", "android_generic", ["OnePlus 12", "OnePlus 13", "OnePlus 12R", "OxygenOS"], ["Android 14", "Android 15"]),
    ("nothing_phone", "Nothing Phone", "nothing", "android_generic", ["Nothing Phone 2", "Nothing Phone 2a", "Nothing Phone 3a", "Nothing OS"], ["Android 14", "Android 15"]),
    ("motorola_phone", "Motorola Phone", "motorola", "android_generic", ["Moto Edge", "Moto G", "Motorola Razr", "Hello UI"], ["Android 14", "Android 15"]),
    ("sony_xperia", "Sony Xperia", "sony", "android_generic", ["Xperia 1 VI", "Xperia 5 V", "Xperia 10 VI"], ["Android 14", "Android 15"]),
    ("apple_iphone", "Apple iPhone", "apple", "ios", ["iPhone 15", "iPhone 16", "iPhone 16 Pro", "iPhone 14", "iOS"], ["iOS 17", "iOS 18", "iOS 19"]),
]


def is_core_protected(pkg: str) -> bool:
    if pkg in CORE_PROTECTED_NEVER_TOUCH:
        return True
    return bool(CORE_RE.match(pkg) and not CORE_OK.match(pkg))


def sanitize_text(s: str, max_len: int = 240) -> str:
    s = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", s or "")
    s = re.sub(r"https?://\S+", "", s)
    s = s.replace("|", "/").replace("`", "")
    s = re.sub(r"\s+", " ", s).strip(" -*:#")
    if len(s) > max_len:
        s = s[: max_len - 1].rsplit(" ", 1)[0].rstrip(" ,;:") + "."
    return s


def slugify(s: str, max_len: int = 72) -> str:
    out = re.sub(r"[^a-z0-9]+", "-", (s or "").lower()).strip("-")
    return out[:max_len].strip("-") or "item"


def detect_platform(os_str: str, slug: str, brand: str) -> str:
    low = f"{os_str} {slug} {brand}".lower()
    if "fire os" in low or "fire-tv" in low or "fire tv" in low or "aft" in slug.lower():
        return "fire_tv"
    if "webos" in low:
        return "webos"
    if "tizen" in low:
        return "tizen"
    if "google tv" in low or "gtv" in low or "google-tv" in slug.lower():
        return "google_tv"
    return "android_tv"


def map_model_to_scope(slug: str, brand: str, tv_name: str, os_str: str) -> Tuple[str, str]:
    """Return (platform, device_scope) mapping any CleanYourTV example onto grabb's canonical devices."""
    low = f"{slug} {brand} {tv_name} {os_str}".lower()
    plat = detect_platform(os_str, slug, brand)

    if plat == "fire_tv":
        if "4k max" in low or "4k-max" in slug:
            return "fire_tv", "fire_tv_stick_4k_max"
        if "stick 4k" in low or "stick-4k" in slug:
            return "fire_tv", "fire_tv_stick_4k"
        if "lite" in low:
            return "fire_tv", "fire_tv_stick_lite"
        if "cube" in low:
            return "fire_tv", "fire_tv_cube"
        if "insignia" in low:
            return "fire_tv", "insignia_fire_tv"
        if "toshiba" in low:
            return "fire_tv", "toshiba_fire_tv"
        if "fire os 8" in low:
            return "fire_tv", "fire_os_8"
        if "fire os 7" in low:
            return "fire_tv", "fire_os_7"
        return "fire_tv", "all"

    if plat == "webos":
        return "webos", "lg_webos_tv"
    if plat == "tizen":
        return "tizen", "samsung_tizen_tv"

    # Specific TV/box mappings
    rules = [
        (("tcl", "ffalcon"), ("google_tv", "tcl_google_tv")),
        (("sony", "bravia"), ("google_tv", "sony_bravia_google_tv")),
        (("hisense", "vidda"), ("google_tv", "hisense_google_tv")),
        (("streamer", "kirkwood"), ("google_tv", "google_tv_streamer_4k")),
        (("chromecast", "ccwgtv"), ("google_tv", "chromecast_google_tv")),
        (("nvidia", "shield"), ("android_tv", "nvidia_shield_tv")),
        (("mi-box", "mi box", "mibox"), ("android_tv", "mi_box_s")),
        (("xiaomi", "redmi", "mitv"), ("android_tv", "xiaomi_tv")),
        (("onn",), ("google_tv", "onn_google_tv")),
        (("philips",), ("android_tv", "philips_android_tv")),
        (("panasonic",), ("android_tv", "panasonic_android_tv")),
        (("sharp", "aquos"), ("android_tv", "sharp_android_tv")),
        (("coocaa",), ("android_tv", "coocaa_android_tv")),
        (("skyworth",), ("android_tv", "skyworth_android_tv")),
        (("thomson",), ("android_tv", "thomson_android_tv")),
        (("jvc",), ("android_tv", "jvc_android_tv")),
        (("acer", "acerpure"), ("android_tv", "acer_android_tv")),
        (("benq",), ("android_tv", "benq_android_tv")),
        (("nebula", "anker"), ("android_tv", "anker_nebula_android_tv")),
        (("xgimi",), ("android_tv", "xgimi_android_tv")),
        (("homatics",), ("android_tv", "homatics_box_r_4k_plus")),
        (("mecool",), ("android_tv", "mecool_km2")),
        (("nokia",), ("android_tv", "nokia_streaming_box")),
        (("oneplus",), ("android_tv", "oneplus_tv")),
        (("haier", "candy"), ("android_tv", "haier_android_tv")),
        (("changhong", "chiq", "ai-pont", "ai pont"), ("android_tv", "changhong_android_tv")),
        (("strong", "leap-s3"), ("google_tv", "strong_leap_s3")),
        (("tivo",), ("android_tv", "tivo_stream_4k")),
        (("toshiba",), ("android_tv", "toshiba_android_tv")),
        (("vu-", "vu "), ("android_tv", "vu_android_tv")),
    ]
    for tokens, (r_plat, r_scope) in rules:
        if any(tok in low for tok in tokens):
            # Keep google_tv if explicitly identified as Google TV on Android TV brands
            if r_plat == "android_tv" and plat == "google_tv":
                return r_plat, r_scope
            return r_plat, r_scope

    return ("google_tv" if plat == "google_tv" else "android_tv"), "all"


def extract_clean_fw(os_str: str, header_text: str) -> str:
    candidates = [os_str]
    m = re.findall(r"(?:Fire OS|Android TV|Google TV|Android|HyperOS|MIUI)\s*\d+(?:\.\d+)?", f"{os_str} {header_text}", re.I)
    candidates.extend(m)
    for c in candidates:
        cleaned = clean_firmware_token(c.split("/")[0].strip())
        if cleaned:
            return cleaned
    return "unspecified"


def extract_packages_from_line(line: str) -> List[str]:
    out = []
    for m in PACKAGE_FIND_RE.finditer(line):
        pkg = m.group(0)
        if "." not in pkg and pkg != "android":
            continue
        if pkg in BAD_SHORT_TOKENS:
            continue
        if pkg.count(".") < 2 and pkg != "android":
            continue
        if any(seg.isupper() and len(seg) > 2 for seg in pkg.split(".")):
            continue
        if "." in pkg and pkg.rsplit(".", 1)[1].lower() in BAD_SUFFIXES:
            continue
        if pkg not in out:
            out.append(pkg)
    return out


def parse_debloat_file(text: str) -> Tuple[Dict[str, str], Dict[str, str], Dict[str, Tuple[str, str]], str]:
    """Return (disabled_map, commented_map, header_warnings, header_text)."""
    disabled: Dict[str, str] = {}
    commented: Dict[str, str] = {}
    header_warnings: Dict[str, Tuple[str, str]] = {}
    header_lines: List[str] = []
    in_header = True

    for raw in text.splitlines():
        line = raw.strip()
        if not line:
            if in_header and header_lines:
                header_lines.append("")
            continue
        if in_header and line.startswith("#"):
            header_lines.append(line.lstrip("#").strip())
        elif in_header and not line.startswith("#"):
            in_header = False

        target = disabled
        body = line
        if body.startswith("#"):
            body = body[1:].strip()
            target = commented
        if not body:
            continue
        parts = body.split(None, 1)
        cand = parts[0]
        note = parts[1].lstrip("#").strip() if len(parts) > 1 else ""
        if PACKAGE_RE.fullmatch(cand) or cand == "android":
            # Avoid treating header prose sentences starting with a package ID as disabled/commented entries
            if target is commented and note and len(note.split()) > 12 and not note.startswith("#") and "#" not in body:
                pass
            elif cand not in target:
                target[cand] = note

    header_text = "\n".join(header_lines)
    # Scan header sentences for explicit protected / bootloop / kept-on-purpose package warnings
    for hline in header_lines:
        low = hline.lower()
        pkgs = extract_packages_from_line(hline)
        if not pkgs:
            continue
        if re.search(r"boot[ -]?loop|brick|recoveryactivity|crash[- ]?loop|stuck on|blank home|won'?t boot", low):
            v = "causes_bootloop"
        elif re.search(r"protected|cannot disable|never disable|do not disable|don'?t disable|load[- ]?bearing|kept on purpose|keep ", low):
            v = "never_touch"
        elif re.search(r"broke|breaks|stops working|paints nothing|blank|disabled.*failed|ignored|refused", low):
            v = "breaks_feature"
        elif re.search(r"caution|careful|may break|re-enable|optional|commented out", low):
            v = "caution"
        else:
            continue
        for pkg in pkgs:
            prev = header_warnings.get(pkg)
            if not prev or RANK[v] > RANK[prev[0]]:
                header_warnings[pkg] = (v, sanitize_text(summarize_symptom(v, hline), 180))

    return disabled, commented, header_warnings, header_text


def synthesize_model_summary(os_str: str, disabled_count: int, kept_count: int, notes: str) -> str:
    hits = [label for pat, label in FEATURE_BREAK_PATTERNS if re.search(pat, notes, re.I)]
    parts = [f"CleanYourTV owner-tested list ({os_str or 'Android/Google TV'}): {disabled_count} disabled, {kept_count} kept/commented."]
    low = notes.lower()
    if "debloat only" in low or "launcher protected" in low or "does not apply" in low:
        parts.append("Stock launcher is protected (debloat only).")
    if "setupwraith" in low:
        parts.append("Contains setupwraith launcher/Wi-Fi caveat.")
    if "boot" in low and ("loop" in low or "re-enable" in low):
        parts.append("Notes cold-boot behavior or loop precaution.")
    if hits:
        parts.append(f"Touches/protects: {', '.join(hits[:3])}.")
    return sanitize_text(" ".join(parts), 260)


def parse_troubleshooting_docs(repo_dir: Path) -> Tuple[List[dict], Dict[str, dict]]:
    entries: List[dict] = []
    device_hints: Dict[str, dict] = defaultdict(lambda: {"adb_ports": set(), "quirks": [], "remote_notes": []})

    docs_to_parse = [
        ("docs/TROUBLESHOOTING.md", "troubleshooting"),
        ("docs/restore.md", "recovery"),
        ("docs/REMOTE.md", "remote"),
        ("docs/firmware-updates.md", "ota"),
    ]

    for rel, default_cat in docs_to_parse:
        p = repo_dir / rel
        if not p.exists():
            continue
        text = p.read_text(encoding="utf-8", errors="replace")
        sections = re.split(r"(?m)^##\s+", text)
        for sec in sections[1:]:
            lines = sec.splitlines()
            title = sanitize_text(lines[0], 140)
            body = "\n".join(lines[1:])
            if len(title) < 4 or title.lower() in ("contents", "table of contents"):
                continue

            low = f"{title} {body}".lower()
            brands = []
            for b in ("tcl", "sony", "hisense", "xiaomi", "philips", "skyworth", "coocaa", "fire tv", "nvidia", "shield", "samsung", "lg", "haier", "acer", "insignia", "toshiba"):
                if b in low:
                    brands.append(b.replace(" ", "_"))
            platforms = []
            if "fire tv" in low or "fire os" in low:
                platforms.append("fire_tv")
            if "google tv" in low:
                platforms.append("google_tv")
            if "android tv" in low or not platforms:
                platforms.append("android_tv")

            pkgs = extract_packages_from_line(body)[:12]

            cmds = []
            for m in CMD_LINE_RE.finditer(body):
                c = m.group(0).strip().rstrip(".,;")
                if c and c not in cmds:
                    cmds.append(c)
                if len(cmds) >= 6:
                    break

            # Synthesize concise symptom/cause/fix (no verbatim doc dumps)
            hits = [label for pat, label in FEATURE_BREAK_PATTERNS if re.search(pat, low)]
            cat = default_cat
            if "remote" in low or "key" in low or "button" in low:
                cat = "remote_keys"
            elif "dns" in low or "wi-fi" in low or "wifi" in low or "network" in low or "vpn" in low:
                cat = "network_dns"
            elif "blank home" in low or "boot" in low or "restore" in low or "recovery" in low:
                cat = "recovery"
            elif "hdmi" in low or "earc" in low or "soundbar" in low or "bluetooth" in low or "audio" in low:
                cat = "audio_hdmi"
            elif "stutter" in low or "slow" in low or "lag" in low or "compile" in low:
                cat = "performance"

            symptom = sanitize_text(title, 180)
            cause = (
                f"Documented {cat.replace('_', '/')} issue affecting {', '.join(hits[:3])}."
                if hits
                else f"Hardware or firmware-specific {cat.replace('_', '/')} behavior reported on CleanYourTV devices."
            )
            fix_steps = []
            if cmds:
                fix_steps.append("Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.")
            if "pm enable" in low or "restore" in low:
                fix_steps.append("Re-enable affected package(s) with `adb shell pm enable --user 0 <pkg>` and reboot.")
            if "reboot" in low:
                fix_steps.append("Cold-reboot the TV after applying the change and re-check the affected feature.")
            if "key_filter" in low:
                fix_steps.append("Review accessibility key helper filtering (`key_filter`) if held remote buttons or Bluetooth pairing lose input.")
            if "private dns" in low:
                fix_steps.append("Check system clock sync, VPN interactions, and router DNS rules when using Private DNS.")
            if not fix_steps:
                fix_steps.append("Check the linked CleanYourTV documentation section for model-specific mitigation steps before modifying system packages.")

            slug = slugify(f"cytv-{Path(rel).stem}-{title}", 76)
            entries.append(
                {
                    "slug": slug,
                    "title": title,
                    "category": cat,
                    "brands": sorted(set(brands)) or ["all"],
                    "platforms": sorted(set(platforms)),
                    "symptom": symptom,
                    "cause": cause,
                    "fix_steps": fix_steps,
                    "commands": cmds,
                    "affected_packages": pkgs,
                    "source_url": f"{RAW_BLOB}/{rel}#{slugify(title)}",
                }
            )

    # Scan docs/devices/*.md for lightweight hardware hints (ADB port, quirk flags)
    dev_docs_dir = repo_dir / "docs" / "devices"
    if dev_docs_dir.exists():
        for md in sorted(dev_docs_dir.glob("*.md")):
            txt = md.read_text(encoding="utf-8", errors="replace")
            plat, scope = map_model_to_scope(md.stem, md.stem, md.stem, txt[:400])
            if scope == "all":
                continue
            ports = ADB_PORT_RE.findall(txt)
            for port in ports:
                if port != "5555":
                    device_hints[scope]["adb_ports"].add(port)
            low = txt.lower()
            if "key_filter" in low or "remote" in low:
                note = f"See CleanYourTV hardware note ({md.name}) for remote key handling details."
                if note not in device_hints[scope]["remote_notes"] and len(device_hints[scope]["remote_notes"]) < 3:
                    device_hints[scope]["remote_notes"].append(note)
            if "usb debugging" in low and "network" not in low:
                q = "Some firmware builds expose ADB over USB debugging rather than a separate network toggle."
                if q not in device_hints[scope]["quirks"]:
                    device_hints[scope]["quirks"].append(q)
            if "recovery" in low or "bootloop" in low:
                q = f"CleanYourTV documents recovery/boot precautions for {md.stem}."
                if q not in device_hints[scope]["quirks"] and len(device_hints[scope]["quirks"]) < 4:
                    device_hints[scope]["quirks"].append(q)

    hints_out = {
        k: {
            "adb_ports": sorted(v["adb_ports"]),
            "quirks": v["quirks"],
            "remote_notes": v["remote_notes"],
        }
        for k, v in device_hints.items()
    }
    return entries, hints_out


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo", type=Path, default=Path("/tmp/cleanyourtv"))
    parser.add_argument("--out", type=Path, default=Path("data/cleanyourtv_bundle.json"))
    args = parser.parse_args()

    repo = args.repo
    if not (repo / "examples").is_dir():
        raise SystemExit(f"CleanYourTV clone not found at {repo}")

    now_iso = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    today = now_iso[:10]

    # Seed new canonical devices map (build_db.ts upserts into devices table)
    devices_out: Dict[str, dict] = {}
    for scope, name, brand, plat, aliases, fws in NEW_DEVICES:
        devices_out[scope] = {
            "device_scope": scope,
            "display_name": name,
            "brand": brand,
            "platform": plat,
            "aliases": list(aliases),
            "firmware_families": list(fws),
            "pitfalls": [],
        }

    # Also track aliases to merge into existing devices without clobbering existing fields
    extra_aliases: Dict[str, Set[str]] = defaultdict(set)
    extra_pitfalls: Dict[str, List[str]] = defaultdict(list)

    sources_out: Dict[str, dict] = {}
    evidence_out: List[dict] = []
    tested_models: List[dict] = []
    groups: Dict[Tuple[str, str], List[dict]] = defaultdict(list)
    seen_ev_keys: Set[Tuple[str, str, str, str]] = set()
    locks_by_pkg: Dict[str, List[dict]] = defaultdict(list)

    example_dirs = sorted(p for p in (repo / "examples").iterdir() if p.is_dir())
    for ex_dir in example_dirs:
        tv_json_path = ex_dir / "tv.json"
        debloat_files = sorted(ex_dir.glob("debloat*.txt"))
        if not debloat_files:
            continue

        tv_meta = {}
        if tv_json_path.exists():
            try:
                tv_meta = json.loads(tv_json_path.read_text(encoding="utf-8", errors="replace"))
            except json.JSONDecodeError:
                tv_meta = {}

        model_slug = ex_dir.name
        brand_raw = str(tv_meta.get("brand") or model_slug.split("-")[0]).strip()
        model_name = str(tv_meta.get("tv") or model_slug.replace("-", " ").title()).strip()
        os_str = str(tv_meta.get("os") or "").strip()
        notes = str(tv_meta.get("notes") or "").strip()

        platform, device_scope = map_model_to_scope(model_slug, brand_raw, model_name, os_str)
        # Ensure short model code from parentheses (e.g. AFTKRT, 55U8H, QM751G) becomes a searchable alias
        if device_scope != "all":
            extra_aliases[device_scope].add(model_slug.replace("-", " "))
            paren = re.findall(r"\(([^)]+)\)", model_name)
            for p_txt in paren:
                for tok in re.split(r"[,/]", p_txt):
                    tok = tok.strip()
                    if 4 <= len(tok) <= 28 and re.search(r"[A-Za-z]", tok) and re.search(r"\d", tok):
                        if len(extra_aliases[device_scope]) < 24:
                            extra_aliases[device_scope].add(tok)

        primary_debloat = ex_dir / "debloat.txt" if (ex_dir / "debloat.txt").exists() else debloat_files[0]
        primary_url = f"{RAW_BLOB}/examples/{model_slug}/{primary_debloat.name}"

        total_disabled = 0
        total_kept = 0
        build_hint = ""
        header_combined = ""

        for dfile in debloat_files:
            raw_text = dfile.read_text(encoding="utf-8", errors="replace")
            disabled, commented, header_warnings, header_text = parse_debloat_file(raw_text)
            if dfile == primary_debloat:
                total_disabled = len(disabled)
                total_kept = len(commented)
                header_combined = header_text
                bm = BUILD_HINT_RE.search(header_text)
                if bm:
                    build_hint = bm.group(1)

            file_url = f"{RAW_BLOB}/examples/{model_slug}/{dfile.name}"
            body_hash = hashlib.sha256(raw_text.encode("utf-8", errors="replace")).hexdigest()
            sources_out[file_url] = {
                "url": file_url,
                "domain": "github.com",
                "source_type": "github_list",
                "trust_weight": TRUST_WEIGHT_GITHUB_LIST,
                "title": sanitize_text(f"CleanYourTV: {model_name} ({dfile.name})", 140),
                "published_date": today,
                "fetched_at": now_iso,
                "body_sha256": body_hash,
                "section": "CleanYourTV",
                "syndication_group": f"cytv:{body_hash[:16]}",
            }

            fw_hint = extract_clean_fw(os_str, header_text)
            per_file_best: Dict[str, Tuple[str, str]] = {}

            def record_vote(pkg: str, v: str, detail: str) -> None:
                if is_core_protected(pkg):
                    v = "never_touch"
                    detail = "Core Android or TV middleware package; never disable."
                elif pkg in CORE_PROTECTED_CAUTION or pkg in STOCK_LAUNCHERS:
                    if v == "safe":
                        v = "caution"
                        detail = "Stock launcher package; confirm an alternate launcher works before disabling."
                prev = per_file_best.get(pkg)
                if not prev or RANK[v] > RANK[prev[0]]:
                    per_file_best[pkg] = (v, sanitize_text(detail, 180))

            for pkg, note in disabled.items():
                record_vote(pkg, "safe", "")

            for pkg, note in commented.items():
                low_note = note.lower()
                if re.search(r"boot[ -]?loop|brick|recoveryactivity|crash[- ]?loop", low_note):
                    v = "causes_bootloop"
                elif re.search(r"protected|cannot disable|never|do not|keep|required|critical|load[- ]?bearing", low_note):
                    v = "never_touch"
                elif re.search(r"broke|breaks|stops working|crash|blank|no sound", low_note):
                    v = "breaks_feature"
                else:
                    v = "caution"
                record_vote(pkg, v, summarize_symptom(v, note))

            for pkg, (v, detail) in header_warnings.items():
                record_vote(pkg, v, detail)

            device_label = "All" if device_scope == "all" else model_name[:80]
            for pkg, (v, breaks_what) in sorted(per_file_best.items()):
                ev_key = (pkg, platform, device_scope, file_url)
                if ev_key in seen_ev_keys:
                    continue
                seen_ev_keys.add(ev_key)
                excerpt = breaks_what if v != "safe" else summarize_safe_note("adb_disable")
                row = {
                    "package_id": pkg,
                    "device": device_label,
                    "device_scope": device_scope,
                    "platform": platform,
                    "firmware_hint": fw_hint,
                    "verdict": v,
                    "breaks_what": breaks_what if v != "safe" else "",
                    "source_url": file_url,
                    "source_type": "github_list",
                    "source_date": today,
                    "excerpt": excerpt,
                }
                evidence_out.append(row)
                groups[(platform, device_scope)].append(row)
                if v in ("causes_bootloop", "never_touch"):
                    locks_by_pkg[pkg].append(row)
                    if device_scope != "all" and len(extra_pitfalls[device_scope]) < 8:
                        tip = sanitize_text(f"{pkg}: {breaks_what}", 140)
                        if tip not in extra_pitfalls[device_scope]:
                            extra_pitfalls[device_scope].append(tip)

        tested_models.append(
            {
                "model_slug": model_slug,
                "brand": brand_raw.lower(),
                "model_name": sanitize_text(model_name, 140),
                "device_scope": device_scope,
                "platform": platform,
                "os_version": sanitize_text(os_str or "unspecified", 80),
                "build_hint": build_hint,
                "disabled_count": total_disabled,
                "kept_count": total_kept,
                "summary": synthesize_model_summary(os_str, total_disabled, total_kept, f"{notes} {header_combined[:600]}"),
                "source_url": primary_url,
                "source_repo": "Gathin23/cleanyourtv",
            }
        )

    # Merge new device aliases/pitfalls for NEW_DEVICES only (existing devices keep their rows via build_db merge)
    for scope, dev in devices_out.items():
        if scope in extra_aliases:
            merged = list(dev["aliases"])
            for a in sorted(extra_aliases[scope]):
                if a not in merged and len(merged) < 28:
                    merged.append(a)
            dev["aliases"] = merged
        if scope in extra_pitfalls:
            dev["pitfalls"] = extra_pitfalls[scope][:8]

    # Build aggregated curated procedures for CleanYourTV-sourced device scopes (only new ones so we don't clobber existing curated slugs)
    procedures_out: List[dict] = []
    for (platform, scope), rows in sorted(groups.items()):
        if scope not in devices_out:
            continue
        by_pkg: Dict[str, List[dict]] = defaultdict(list)
        for r in rows:
            by_pkg[r["package_id"]].append(r)
        disable, never, rollback, breakages = [], [], [], []
        urls = sorted({r["source_url"] for r in rows})
        fws = sorted({r["firmware_hint"] for r in rows if r["firmware_hint"] != "unspecified"})

        for pkg, votes in sorted(by_pkg.items()):
            warnings = locks_by_pkg.get(pkg) or [v for v in votes if v["verdict"] != "safe"]
            if warnings or is_core_protected(pkg):
                worst = max(warnings, key=lambda x: RANK[x["verdict"]]) if warnings else {
                    "verdict": "never_touch",
                    "breaks_what": "Core Android or TV middleware package; never disable.",
                    "firmware_hint": "unspecified",
                    "source_url": urls[0],
                }
                w_urls = sorted({w["source_url"] for w in warnings})[:5] if warnings else urls[:3]
                if locks_by_pkg.get(pkg) or is_core_protected(pkg):
                    never.append(
                        {
                            "package_id": pkg,
                            "reason": worst["verdict"],
                            "breaks_what": worst["breaks_what"],
                            "source_urls": w_urls,
                        }
                    )
                breakages.append(
                    {
                        "symptom": worst["breaks_what"] or worst["verdict"],
                        "affected_package": pkg,
                        "firmware": worst["firmware_hint"],
                        "fix": f"pm enable --user 0 {pkg}",
                    }
                )
                continue

            safe_votes = [v for v in votes if v["verdict"] == "safe"]
            if not safe_votes:
                continue
            disable.append(
                {
                    "package_id": pkg,
                    "category": "adb_disable",
                    "recommended_cmd": f"pm disable-user --user 0 {pkg}",
                    "rollback_cmd": f"pm enable --user 0 {pkg}",
                    "notes": summarize_safe_note("adb_disable"),
                }
            )
            rollback.append(
                {
                    "order": len(rollback) + 1,
                    "action": "Restore package",
                    "command": f"adb shell pm enable --user 0 {pkg}",
                }
            )

        if not disable and not never:
            continue
        procedures_out.append(
            {
                "slug": f"cytv-{platform}-{scope}-adb-disable".replace("_", "-"),
                "device": devices_out[scope]["display_name"],
                "platform": platform,
                "device_scope": scope,
                "method": "adb_disable",
                "firmware_range": ", ".join(fws[:3]) or "unspecified",
                "packages_to_disable": disable[:120],
                "packages_never_to_touch": never[:80],
                "rollback_steps": rollback[:120],
                "known_breakages": breakages[:60],
                "risk_level": "do_not_touch" if never and not disable else "caution",
                "source_links": [{"url": u, "source_type": "github_list", "date": today} for u in urls[:12]],
                "last_verified_date": today,
            }
        )

    troubleshooting, device_hints = parse_troubleshooting_docs(repo)

    bundle = {
        "devices": list(devices_out.values()),
        "sources": list(sources_out.values()),
        "package_evidence": evidence_out,
        "procedures": procedures_out,
        "tested_models": tested_models,
        "troubleshooting": troubleshooting,
        "device_hints": device_hints,
    }
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(bundle, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    verdict_counts = Counter(e["verdict"] for e in evidence_out)
    print(
        json.dumps(
            {
                "tested_models": len(tested_models),
                "new_devices": len(devices_out),
                "sources": len(sources_out),
                "package_evidence": len(evidence_out),
                "procedures": len(procedures_out),
                "troubleshooting": len(troubleshooting),
                "device_hints": len(device_hints),
                "verdicts": dict(verdict_counts),
            },
            indent=2,
        )
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
