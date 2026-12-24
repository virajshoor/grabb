#!/usr/bin/env python3
"""Extract structured OEM manual metadata + synthesized Developer Options, ADB,
factory-reset, and recovery checklists from data/manual_searches.jsonl,
data/scraped_manuals.jsonl, and CleanYourTV device_hints.

Zero external dependencies. Python 3.9+ compatible.
NEVER copies verbatim copyrighted manual text — emits structured facts, concise
original steps, model numbers, and direct official vendor URLs only.
"""

import argparse
import json
import re
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, List, Set, Tuple
from urllib.parse import urlsplit

OEM_HOSTS = (
    "support.google.com", "samsung.com", "sony.com", "sony.co.uk", "sony.net",
    "helpguide.sony.net", "tcl.com", "hisense-usa.com", "hisense.com", "amazon.com",
    "nvidia.com", "mi.com", "po.co", "philips.com", "philips.co.uk", "panasonic.com",
    "lg.com", "lge.com", "support.apple.com", "motorola.com", "oneplus.com",
    "nothing.tech", "sharpusa.com", "jvc.com", "acer.com", "benq.com",
    "seenebula.com", "xgimi.com", "haier.com", "skyworth.com", "thomson.tv",
    "homatics.com", "mecool.com", "streamview.com", "strong-eu.com", "tivo.com",
    "vutvs.com", "insigniaproducts.com",
    "oppo.com", "realme.com", "vivo.com", "iqoo.com", "honor.com", "asus.com",
    "roku.com", "vizio.com", "vidaa.com", "meta.com", "fairphone.com",
    "huawei.com", "lenovo.com", "nubia.com", "redmagic.gg", "webosbrew.org",
)
MODEL_NUM_RE = re.compile(
    r"\b(?:SM-[A-Z]\d{3}[A-Z0-9]*|AFT[A-Z0-9]{3,8}|OLED\d{2}[A-Z0-9]+|QN\d{2}[A-Z0-9]+|"
    r"KD-\d{2}[A-Z0-9]+|XR-\d{2}[A-Z0-9]+|NS-\d{2}[A-Z0-9]+|\d{2}[A-Z]{1,3}\d{3,4}[A-Z0-9]*|"
    r"2[345]\d{2}[A-Z0-9]{4,7}|M\d{4}[A-Z0-9]+|GA\d{4}|GZ\d{4}|G9N9N|A\d{4})\b"
)

# Concise original baseline steps by platform (merged with verified extracted hints from scraped OEM docs)
BASE_DEV_STEPS: Dict[str, List[str]] = {
    "android_tv": [
        "Open Settings > System (or Device Preferences) > About.",
        "Select Build (or Android TV OS build) 7 times until Developer options are unlocked.",
        "Return to Settings > System > Developer options and enable USB debugging or Network/ADB debugging.",
        "Connect over Wi-Fi (`adb connect <tv-ip>:5555`) or USB and accept the on-screen RSA prompt; disable ADB when finished.",
    ],
    "google_tv": [
        "Open Settings > System > About > Android TV OS build.",
        "Press Select 7 times to enable Developer options.",
        "Open Settings > System > Developer options and turn on USB debugging (and Wireless debugging if available).",
        "Authorize the ADB prompt on the TV screen; turn debugging back off after completing changes.",
    ],
    "fire_tv": [
        "Open Settings > My Fire TV > About.",
        "Highlight your Fire TV device name and press Select 7 times to reveal Developer Options.",
        "Open Settings > My Fire TV > Developer Options and turn on ADB Debugging.",
        "Connect via `adb connect <stick-ip>:5555` and accept the authorization prompt; turn ADB Debugging off afterward.",
    ],
    "samsung_oneui": [
        "Open Settings > About phone (or tablet) > Software information.",
        "Tap Build number 7 times and confirm your PIN/pattern.",
        "Open Settings > Developer options and enable USB debugging (or Wireless debugging).",
        "Connect via USB or Wi-Fi pairing, accept the prompt, and disable USB debugging when done.",
    ],
    "xiaomi_hyperos": [
        "Open Settings > About phone (or Detailed info and specs).",
        "Tap OS version / MIUI version 7 times to enable Developer options.",
        "Open Settings > Additional settings > Developer options and enable USB debugging.",
        "Connect via USB, approve the prompt (Xiaomi also shows a separate security confirmation), and disable debugging when done.",
    ],
    "android_generic": [
        "Open Settings > About phone > Build number.",
        "Tap Build number 7 times and enter your screen lock if prompted.",
        "Open Settings > System > Developer options and enable USB debugging (or Wireless debugging).",
        "Authorize your computer's RSA prompt and disable debugging after finishing.",
    ],
    "webos": [
        "LG webOS TVs do not use Android ADB.",
        "Create an LG Developer account and install the 'Developer Mode' app from the LG Content Store.",
        "Sign in and toggle Dev Mode Status ON (reboot when prompted), then toggle Key Server ON.",
        "Use webOS CLI (`ares-*`) or webOS Dev Manager; remember Developer Mode sessions expire unless renewed.",
    ],
    "tizen": [
        "Samsung Tizen TVs do not use Android ADB; they use SDB (Smart Development Bridge).",
        "Open Apps on the TV and press 1-2-3-4-5 on the remote to open Developer Mode.",
        "Toggle Developer Mode ON, enter your host computer's LAN IP, and reboot the TV.",
        "Connect via `sdb connect <tv-ip>` using Tizen Studio / compatible developer tools.",
    ],
    "ios": [
        "Apple iPhones do not expose ADB or Android Developer options.",
        "For legitimate developer testing, open Settings > Privacy & Security > Developer Mode (appears after pairing with Xcode/Apple developer tools).",
        "Use Finder (macOS) or Apple Devices (Windows) for backups, diagnostics, and IPSW recovery/restore.",
    ],
    "roku": [
        "Roku TVs/players do not use Android ADB; they expose Developer Mode via remote keypresses and secret diagnostic menus.",
        "Secret menu access varies by Roku OS build (e.g., Home x5 + directional codes) and can reset or change system settings — proceed carefully.",
        "To limit ad tracking, open Settings > Privacy > Advertising and Smart TV Experience > Disable Use info from TV inputs (ACR).",
    ],
    "smartcast": [
        "Vizio SmartCast TVs do not expose Android ADB.",
        "Disable Viewing Data (ACR) under Menu > System > Reset & Admin > Viewing Data (turn Off).",
        "For network-level ad/telemetry blocking, use DNS filtering (Pi-hole / NextDNS) on your router rather than modifying TV firmware.",
    ],
    "vidaa": [
        "Hisense VIDAA TVs run Linux/VIDAA U (not Android TV) and do not support Android ADB.",
        "Disable ACR / Enhanced Viewing and ad personalization under Settings > System / Support > Privacy & Terms.",
        "Use router-level DNS blocking for ad/telemetry domains if desired; avoid modifying service menu calibration values.",
    ],
    "tvos": [
        "Apple TV (tvOS) does not use Android ADB.",
        "Disable analytics & personalized ads under Settings > General > Privacy & Security > Analytics & Improvements and Apple Advertising.",
        "Developer pairing uses Xcode over the local network; no sideloading/debloat ADB scripts apply.",
    ],
    "fire_tablet": [
        "Open Settings > Device Options > About Fire Tablet and tap Serial Number 7 times to unlock Developer Options.",
        "Open Settings > Device Options > Developer Options and enable USB Debugging.",
        "Connect via USB-C/Micro-USB, authorize the RSA fingerprint prompt, and disable USB Debugging when done.",
    ],
    "wear_os": [
        "On the watch, open Settings > About watch > Software information and tap Software version / Build number 7 times.",
        "Open Settings > Developer options and enable ADB debugging + Wireless debugging (pair with `adb pair <ip>:<pair-port>` then `adb connect <ip>:<port>`).",
        "Always disable ADB & Wireless debugging immediately afterward to prevent severe watch battery drain.",
    ],
    "quest_os": [
        "Enable Developer Mode in the Meta Horizon mobile app under Menu > Devices > Headset Settings > Developer Mode (requires a registered Meta developer org).",
        "Connect the headset to your computer via USB-C and accept the 'Allow USB debugging' prompt inside the headset.",
        "Always keep a backup of enabled packages before disabling any `com.oculus.*` or `com.meta.*` service.",
    ],
}

BASE_RESET_STEPS: Dict[str, List[str]] = {
    "android_tv": [
        "Software reset: Settings > System (or Device Preferences) > About > Reset > Factory data reset.",
        "Before resetting, save installed packages (`adb shell pm list packages > packages_backup.txt`) if ADB still responds.",
    ],
    "google_tv": [
        "Software reset: Settings > System > About > Reset > Factory data reset.",
        "If stuck in a launcher loop, try re-enabling the stock launcher via ADB before resetting.",
    ],
    "fire_tv": [
        "Software reset: Settings > My Fire TV > Reset to Factory Defaults.",
        "Remote shortcut (most Fire TV sticks/cubes): hold Back + Right on the directional ring for ~10 seconds.",
    ],
    "samsung_oneui": [
        "Software reset: Settings > General management > Reset > Factory data reset.",
        "Back up photos, contacts, and 2FA apps before erasing.",
    ],
    "xiaomi_hyperos": [
        "Software reset: Settings > About phone > Factory reset > Erase all data.",
        "Sign out of your Xiaomi account / Google account beforehand if you want to avoid activation prompts after reset.",
    ],
    "android_generic": [
        "Software reset: Settings > System > Reset options > Erase all data (factory reset).",
        "Back up personal files and 2FA authenticators before resetting.",
    ],
    "webos": [
        "Software reset: Settings > General > System > Reset to Initial Settings (menu path varies slightly by webOS version).",
        "Picture/sound calibrations and installed apps are wiped on reset.",
    ],
    "tizen": [
        "Software reset: Settings > General (or All Settings > General & Privacy) > Reset (default PIN is often 0000).",
    ],
    "ios": [
        "Software reset: Settings > General > Transfer or Reset iPhone > Erase All Content and Settings.",
        "Make an encrypted local backup or iCloud backup first.",
    ],
    "roku": [
        "Software reset: Settings > System > Advanced system settings > Factory reset.",
        "Hardware reset: hold the recessed physical Reset button on the back/side of the Roku TV/player for ~10 seconds.",
    ],
    "smartcast": [
        "Software reset: Menu > System > Reset & Admin > Reset to Factory Settings.",
        "Hardware reset (many Vizio sets): hold Input + Volume Down on the TV chassis for 10–15 seconds, then hold Input for 5 seconds.",
    ],
    "vidaa": [
        "Software reset: Settings > Support > Reset to Factory Default (default PIN is usually 0000).",
    ],
    "tvos": [
        "Software reset: Settings > System > Reset > Reset (or Reset and Update).",
    ],
    "fire_tablet": [
        "Software reset: Settings > Device Options > Reset to Factory Defaults.",
        "Back up local files and note your Amazon account details beforehand.",
    ],
    "wear_os": [
        "Software reset: Settings > General (or System) > Reset / Disconnect & reset.",
        "Back up watch settings in the Galaxy Wearable / Watch companion app before resetting.",
    ],
    "quest_os": [
        "Software reset: Meta Horizon phone app > Devices > Headset Settings > Advanced Settings > Factory Reset.",
        "Cloud-saved games sync automatically, but local recordings/sideloaded files are erased.",
    ],
}

BASE_RECOVERY_STEPS: Dict[str, List[str]] = {
    "android_tv": [
        "Unplug power, hold the physical Power (or Reset pinhole) button on the TV/box, and reconnect power until the Recovery screen appears.",
        "Exact button combos vary by chassis — consult the linked official OEM manual below before attempting recovery.",
    ],
    "google_tv": [
        "Chromecast/Streamer: hold the physical button on the device until the LED changes/blinks to initiate factory reset.",
        "TV sets (TCL/Sony/Hisense): unplug power, hold the rear/bottom physical button while plugging back in — see OEM link for exact timing.",
    ],
    "fire_tv": [
        "Fire TV remotes generally do not boot an Android Recovery menu directly; use the Back + Right 10-second reset shortcut or official Amazon Help steps.",
        "OTG keyboard combo (Alt + PrintScreen + I) or hardware reset applies only to specific older Fire OS builds.",
    ],
    "samsung_oneui": [
        "Power off completely. Connect USB-C cable to a PC (required on One UI 4+/Exynos/Snapdragon newer models).",
        "Hold Volume Up + Side (Power) button until the Samsung logo appears, then release Side while holding Volume Up.",
    ],
    "xiaomi_hyperos": [
        "Recovery mode: power off, then hold Volume Up + Power until the Mi/Redmi/POCO logo appears.",
        "Fastboot mode: power off, then hold Volume Down + Power until FASTBOOT appears.",
    ],
    "android_generic": [
        "Power off completely, then hold Volume Down + Power to reach Fastboot/Bootloader mode.",
        "Use volume keys to select Recovery mode and confirm with Power (on Pixel, hold Power + press Volume Up once at the No Command screen).",
    ],
    "webos": [
        "LG webOS consumer sets have no Android-style Recovery menu; unplug for 60 seconds for hard power cycle or use LG Service/Support reset guidance.",
    ],
    "tizen": [
        "Samsung Tizen consumer sets have no Android Recovery menu; unplug for 60 seconds for cold boot or perform Reset via Settings.",
    ],
    "ios": [
        "Force restart (Face ID models): press Volume Up, press Volume Down, then hold Side button until the Apple logo appears.",
        "Recovery mode: connect to Mac/PC, run the force-restart sequence and keep holding Side until the Restore screen appears.",
    ],
    "roku": [
        "Unplug AC power for 60 seconds, or hold the physical Reset pinhole for 10+ seconds to enter Recovery / Factory Reset.",
    ],
    "smartcast": [
        "Unplug power, hold the TV's physical Power button for 10 seconds to drain capacitors, then reconnect power.",
    ],
    "vidaa": [
        "Unplug AC power for 60 seconds for cold boot; firmware recovery uses an official Hisense USB image per model serial.",
    ],
    "tvos": [
        "Apple TV 4K models have no USB-C port for user DFU restore; hold Back + TV/Control Center on Siri Remote to restart, or use Settings > System > Reset.",
    ],
    "fire_tablet": [
        "Power off completely, then hold Volume Down + Power (or Volume Up + Power on older HD generations) until the Amazon System Recovery menu appears.",
    ],
    "wear_os": [
        "Galaxy Watch: hold both Home (Power) + Back buttons until 'Rebooting' appears, then quickly press Home repeatedly to open the Reboot Mode menu and choose Recovery.",
        "Pixel Watch: hold Crown + Side button to reach Fastboot, then select Recovery mode.",
    ],
    "quest_os": [
        "Power off completely, then hold Power + Volume Down until the USB Update Mode boot menu appears; use Volume keys to select Factory Reset or Boot Device.",
    ],
}

BRAND_LABELS = {
    "google": "Google", "tcl": "TCL", "sony": "Sony", "hisense": "Hisense",
    "nvidia": "NVIDIA", "xiaomi": "Xiaomi", "onn": "onn", "amazon": "Amazon",
    "insignia": "Insignia", "toshiba": "Toshiba", "philips": "Philips",
    "panasonic": "Panasonic", "sharp": "Sharp", "skyworth": "Skyworth",
    "thomson": "Thomson", "jvc": "JVC", "acer": "Acer", "benq": "BenQ",
    "anker": "Anker Nebula", "xgimi": "XGIMI", "oneplus": "OnePlus",
    "haier": "Haier", "changhong": "Changhong / CHiQ", "homatics": "Homatics",
    "mecool": "Mecool", "nokia": "Nokia", "strong": "Strong", "tivo": "TiVo",
    "vu": "Vu", "lg": "LG", "samsung": "Samsung", "nothing": "Nothing",
    "motorola": "Motorola", "apple": "Apple",
    "oppo": "OPPO", "realme": "Realme", "vivo": "Vivo / iQOO", "honor": "Honor", "asus": "ASUS",
    "roku": "Roku", "vizio": "Vizio", "meta": "Meta", "wearos": "Wear OS",
    "huawei": "Huawei", "nubia": "Nubia / RedMagic", "fairphone": "Fairphone", "lenovo": "Lenovo / Xiaomi",
}

DEVICE_NAMES = {
    "android_tv": "Android TV (Platform Guide)",
    "google_tv": "Google TV (Platform Guide)",
    "chromecast_google_tv": "Chromecast with Google TV",
    "google_tv_streamer_4k": "Google TV Streamer 4K",
    "tcl_google_tv": "TCL Google TV",
    "sony_bravia_google_tv": "Sony Bravia Google TV",
    "hisense_google_tv": "Hisense Google TV",
    "nvidia_shield_tv": "NVIDIA Shield TV",
    "xiaomi_tv": "Xiaomi TV",
    "mi_box_s": "Xiaomi Mi Box S",
    "onn_google_tv": "onn Google TV 4K",
    "fire_tv_stick_4k": "Fire TV Stick 4K",
    "fire_tv_stick_4k_max": "Fire TV Stick 4K Max",
    "fire_tv_stick_lite": "Fire TV Stick Lite",
    "fire_tv_cube": "Fire TV Cube",
    "insignia_fire_tv": "Insignia Fire TV",
    "toshiba_fire_tv": "Toshiba Fire TV",
    "philips_android_tv": "Philips Android TV",
    "panasonic_android_tv": "Panasonic Android TV",
    "sharp_android_tv": "Sharp AQUOS Android TV",
    "skyworth_android_tv": "Skyworth / Coocaa Android TV",
    "thomson_android_tv": "Thomson Android TV",
    "jvc_android_tv": "JVC Android TV",
    "acer_android_tv": "Acer Android TV",
    "benq_android_tv": "BenQ Projector (QS01/QS02)",
    "anker_nebula_android_tv": "Anker Nebula Projector",
    "xgimi_android_tv": "XGIMI Projector",
    "oneplus_tv": "OnePlus TV",
    "haier_android_tv": "Haier Android TV",
    "changhong_android_tv": "Changhong / CHiQ AI PONT TV",
    "homatics_box_r_4k_plus": "Homatics Box R 4K Plus",
    "mecool_km2": "Mecool KM2 / KM2 Plus",
    "nokia_streaming_box": "Nokia Streaming Box 8000/8010",
    "strong_leap_s3": "Strong Leap S3",
    "tivo_stream_4k": "TiVo Stream 4K",
    "vu_android_tv": "Vu Smart TV",
    "lg_webos_tv": "LG webOS TV",
    "samsung_tizen_tv": "Samsung Tizen TV",
    "samsung_galaxy_s24": "Samsung Galaxy S24",
    "samsung_galaxy_s25": "Samsung Galaxy S25",
    "samsung_galaxy_s23": "Samsung Galaxy S23",
    "samsung_galaxy_a55": "Samsung Galaxy A55 5G",
    "samsung_galaxy_a35": "Samsung Galaxy A35 5G",
    "samsung_galaxy_m35": "Samsung Galaxy M35 5G",
    "samsung_galaxy_z_fold": "Samsung Galaxy Z Fold",
    "samsung_galaxy_z_flip": "Samsung Galaxy Z Flip",
    "samsung_galaxy_tab": "Samsung Galaxy Tab",
    "xiaomi_14": "Xiaomi 14",
    "xiaomi_15": "Xiaomi 15",
    "redmi_note_13": "Redmi Note 13",
    "redmi_note_14": "Redmi Note 14",
    "redmi_13c": "Redmi 13C",
    "poco_x6": "POCO X6 / X6 Pro",
    "poco_x7": "POCO X7 / X7 Pro",
    "poco_f6": "POCO F6",
    "google_pixel": "Google Pixel (8 / 9 Series)",
    "oneplus_phone": "OnePlus (12 / 13 Series)",
    "nothing_phone": "Nothing Phone (2 / 2a / 3a)",
    "motorola_phone": "Motorola Edge / Moto G / Razr",
    "sony_xperia": "Sony Xperia",
    "oppo_coloros": "OPPO ColorOS (Find / Reno)",
    "realme_ui": "Realme UI (GT / Narzo)",
    "vivo_funtouch_os": "Vivo / iQOO (Funtouch OS)",
    "honor_magicos": "Honor MagicOS",
    "asus_phone": "ASUS Zenfone / ROG Phone",
    "huawei_phone": "Huawei (EMUI / HarmonyOS)",
    "nubia_redmagic": "Nubia RedMagic (9 / 10 Series)",
    "fairphone": "Fairphone (4 / 5)",
    "apple_iphone": "Apple iPhone",
    "roku_tv": "Roku TV / Roku OS",
    "vizio_smartcast_tv": "Vizio SmartCast TV",
    "hisense_vidaa_tv": "Hisense VIDAA TV",
    "apple_tv_4k": "Apple TV 4K (tvOS)",
    "amazon_fire_tablet": "Amazon Fire Tablet (HD 8 / HD 10 / Max 11)",
    "wear_os_smartwatch": "Wear OS Smartwatch (Galaxy Watch / Pixel Watch)",
    "android_tablet": "Android Tablets (Lenovo Tab / Xiaomi Pad)",
    "meta_quest": "Meta Quest (2 / 3 / Horizon OS)",
}


def is_oem_host(url: str) -> bool:
    host = (urlsplit(url).hostname or "").lower()
    return any(host == d or host.endswith("." + d) for d in OEM_HOSTS)


def clean_str(s: str, max_len: int = 200) -> str:
    s = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", s or "")
    s = re.sub(r"https?://\S+", "", s)
    s = s.replace("|", "/").replace("`", "")
    s = re.sub(r"\s+", " ", s).strip()
    return s[:max_len]


def detect_extracted_quirks(text: str, platform: str) -> Tuple[List[str], List[str], List[str]]:
    """Synthesize factual flags from scraped manual text without copying prose."""
    low = text.lower()
    quirks: List[str] = []
    buttons: List[str] = []
    reset_notes: List[str] = []

    if re.search(r"volume up\s*\+\s*(?:power|side)|power\s*\+\s*volume up", low):
        buttons.append("Recovery combo referenced: Volume Up + Power/Side button.")
    if re.search(r"volume down\s*\+\s*(?:power|side)|power\s*\+\s*volume down", low):
        buttons.append("Fastboot/Bootloader combo referenced: Volume Down + Power/Side button.")
    if re.search(r"back\s*(?:\+|and)\s*right", low):
        buttons.append("Fire TV remote factory reset combo referenced: hold Back + Right.")
    if re.search(r"pinhole|reset button on the (?:back|bottom|side)", low):
        buttons.append("Physical reset pinhole/button referenced on device chassis.")
    if re.search(r"hold.*power.*button.*(?:plug|unplug|reconnect)", low):
        buttons.append("Cold-boot hardware reset: hold physical Power button while reconnecting AC power.")
    if re.search(r"usb[- ]?c.*(?:pc|computer)|connect.*computer.*recovery", low) and platform == "samsung_oneui":
        quirks.append("Requires USB-C cable attached to a computer/accessory to enter Recovery Mode on newer One UI builds.")
    if re.search(r"dfu mode|recovery mode", low) and platform == "ios":
        buttons.append("Force restart / Recovery mode requires Volume Up, Volume Down, then holding Side button while connected to Mac/PC.")
    if re.search(r"1[- ]?2[- ]?3[- ]?4[- ]?5", low) and platform == "tizen":
        buttons.append("Developer Mode keypad sequence referenced: press 1-2-3-4-5 inside Samsung Apps.")
    if re.search(r"factory reset protection|frp|google account.*after reset", low):
        quirks.append("Factory Reset Protection (FRP) applies: know the signed-in Google account credentials before resetting.")
    if re.search(r"safe mode", low):
        reset_notes.append("Official support doc also documents Safe Mode troubleshooting prior to factory reset.")
    if re.search(r"wireless debugging", low):
        quirks.append("Wireless debugging / pairing code flow documented alongside standard USB debugging.")
    if re.search(r"7 times|seven times", low):
        quirks.append("Standard 7-tap build/OS version Developer Options unlock confirmed.")

    return quirks, buttons, reset_notes


def load_jsonl(path: Path) -> List[dict]:
    if not path.exists():
        return []
    rows = []
    for line in path.read_text(encoding="utf-8", errors="replace").splitlines():
        if line.strip():
            try:
                rows.append(json.loads(line))
            except json.JSONDecodeError:
                continue
    return rows


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--searches", type=Path, default=Path("data/manual_searches.jsonl"))
    parser.add_argument("--scraped", type=Path, default=Path("data/scraped_manuals.jsonl"))
    parser.add_argument("--extra-searches", type=Path, action="append", default=[], help="Optional extra searches JSONL(s) to merge manual/OEM links from")
    parser.add_argument("--extra-scraped", type=Path, action="append", default=[], help="Optional extra scraped JSONL(s) to enrich quirks/model numbers")
    parser.add_argument("--cytv-bundle", type=Path, default=Path("data/cleanyourtv_bundle.json"))
    parser.add_argument("--out", type=Path, default=Path("data/manuals_bundle.json"))
    args = parser.parse_args()

    searches = load_jsonl(args.searches)
    scraped = load_jsonl(args.scraped)
    cytv_hints: Dict[str, dict] = {}
    if args.cytv_bundle.exists():
        try:
            cytv_hints = json.loads(args.cytv_bundle.read_text(encoding="utf-8")).get("device_hints") or {}
        except Exception:
            cytv_hints = {}

    # Index primary searches by device_scope so extra searches can enrich or add brand/model manuals
    by_scope: Dict[str, dict] = {}
    for srec in searches:
        sc = str(srec.get("device_scope") or "")
        if sc:
            by_scope[sc] = dict(srec, results=list(srec.get("results") or []))

    EXTRA_DEVICE_META: Dict[str, Tuple[str, str, str, str]] = {
        "Samsung Galaxy S25": ("samsung_galaxy_s25", "samsung_oneui", "samsung", "phone"),
        "Samsung Galaxy S24": ("samsung_galaxy_s24", "samsung_oneui", "samsung", "phone"),
        "Samsung Galaxy S23": ("samsung_galaxy_s23", "samsung_oneui", "samsung", "phone"),
        "Samsung Galaxy A55": ("samsung_galaxy_a55", "samsung_oneui", "samsung", "phone"),
        "Samsung Galaxy A35": ("samsung_galaxy_a35", "samsung_oneui", "samsung", "phone"),
        "Samsung Galaxy M35": ("samsung_galaxy_m35", "samsung_oneui", "samsung", "phone"),
        "Samsung Galaxy Z Fold": ("samsung_galaxy_z_fold", "samsung_oneui", "samsung", "phone"),
        "Samsung Galaxy Z Flip": ("samsung_galaxy_z_flip", "samsung_oneui", "samsung", "phone"),
        "Samsung Galaxy Tab": ("samsung_galaxy_tab", "samsung_oneui", "samsung", "tablet"),
        "Xiaomi 15": ("xiaomi_15", "xiaomi_hyperos", "xiaomi", "phone"),
        "Xiaomi 14": ("xiaomi_14", "xiaomi_hyperos", "xiaomi", "phone"),
        "Redmi Note 14": ("redmi_note_14", "xiaomi_hyperos", "xiaomi", "phone"),
        "Redmi Note 13": ("redmi_note_13", "xiaomi_hyperos", "xiaomi", "phone"),
        "Redmi 13C": ("redmi_13c", "xiaomi_hyperos", "xiaomi", "phone"),
        "POCO X7": ("poco_x7", "xiaomi_hyperos", "xiaomi", "phone"),
        "POCO X6": ("poco_x6", "xiaomi_hyperos", "xiaomi", "phone"),
        "POCO F6": ("poco_f6", "xiaomi_hyperos", "xiaomi", "phone"),
        "Google Pixel": ("google_pixel", "android_generic", "google", "phone"),
        "OnePlus Phone": ("oneplus_phone", "android_generic", "oneplus", "phone"),
        "Motorola Phone": ("motorola_phone", "android_generic", "motorola", "phone"),
        "Nothing Phone": ("nothing_phone", "android_generic", "nothing", "phone"),
        "Sony Xperia": ("sony_xperia", "android_generic", "sony", "phone"),
        "OPPO ColorOS": ("oppo_coloros", "android_generic", "oppo", "phone"),
        "Realme UI": ("realme_ui", "android_generic", "realme", "phone"),
        "Vivo Funtouch OS": ("vivo_funtouch_os", "android_generic", "vivo", "phone"),
        "Honor MagicOS": ("honor_magicos", "android_generic", "honor", "phone"),
        "ASUS Phone": ("asus_phone", "android_generic", "asus", "phone"),
        "Huawei Phone": ("huawei_phone", "android_generic", "huawei", "phone"),
        "Nubia RedMagic": ("nubia_redmagic", "android_generic", "nubia", "phone"),
        "Fairphone": ("fairphone", "android_generic", "fairphone", "phone"),
        "Apple iPhone": ("apple_iphone", "ios", "apple", "phone"),
        "Roku TV": ("roku_tv", "roku", "roku", "tv"),
        "Vizio SmartCast TV": ("vizio_smartcast_tv", "smartcast", "vizio", "tv"),
        "Hisense VIDAA TV": ("hisense_vidaa_tv", "vidaa", "hisense", "tv"),
        "Apple TV 4K": ("apple_tv_4k", "tvos", "apple", "tv"),
        "LG webOS TV": ("lg_webos_tv", "webos", "lg", "tv"),
        "Samsung Tizen TV": ("samsung_tizen_tv", "tizen", "samsung", "tv"),
        "Amazon Fire Tablet": ("amazon_fire_tablet", "fire_tablet", "amazon", "tablet"),
        "Wear OS Smartwatch": ("wear_os_smartwatch", "wear_os", "wearos", "wearable"),
        "Android Tablet": ("android_tablet", "android_generic", "lenovo", "tablet"),
        "Meta Quest": ("meta_quest", "quest_os", "meta", "vr_handheld"),
    }

    for extra_path in args.extra_searches:
        if not extra_path or not extra_path.exists():
            continue
        for rec in load_jsonl(extra_path):
            dev = str(rec.get("device") or "")
            qtxt = str(rec.get("query") or "")
            if dev not in EXTRA_DEVICE_META:
                continue
            is_manual_q = bool(re.search(r"manual|user guide|help guide|recovery mode|factory reset|developer options|developer mode|usb debugging|adb debugging|support\.|secret menus|acr", qtxt, re.I))
            scope, plat, brand, cat = EXTRA_DEVICE_META[dev]
            if scope not in by_scope:
                by_scope[scope] = {
                    "device_scope": scope,
                    "platform": plat,
                    "brand": brand,
                    "category": cat,
                    "results": [],
                }
            for r in rec.get("results") or []:
                u = str(r.get("url") or "")
                if is_manual_q or is_oem_host(u):
                    by_scope[scope]["results"].append(r)

    scraped_by_scope: Dict[str, List[dict]] = defaultdict(list)
    for rec in scraped:
        if rec.get("markdown") and not rec.get("error"):
            scraped_by_scope[str(rec.get("device_scope") or "")].append(rec)

    for extra_sc_path in args.extra_scraped:
        if not extra_sc_path or not extra_sc_path.exists():
            continue
        for rec in load_jsonl(extra_sc_path):
            if not rec.get("markdown"):
                continue
            for dev in rec.get("devices") or []:
                if dev in EXTRA_DEVICE_META:
                    scope = EXTRA_DEVICE_META[dev][0]
                    if is_oem_host(str(rec.get("canonical_url") or rec.get("url") or "")) or len(scraped_by_scope[scope]) < 6:
                        scraped_by_scope[scope].append(rec)

    searches = list(by_scope.values())

    now_iso = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    manuals_out: List[dict] = []
    sources_out: Dict[str, dict] = {}

    for srec in searches:
        scope = str(srec.get("device_scope") or "")
        platform = str(srec.get("platform") or "android_generic")
        brand = str(srec.get("brand") or "generic")
        category = str(srec.get("category") or "tv")
        device_name = DEVICE_NAMES.get(scope, scope.replace("_", " ").title())
        results = srec.get("results") or []
        scraped_items = scraped_by_scope.get(scope) or []

        # Pick best official PDF/manual URL & support page URL from search results
        candidates = []
        for r in results:
            u = str(r.get("url") or "").strip()
            t = str(r.get("title") or "").strip()
            d = str(r.get("description") or "").strip()
            if not u.startswith(("http://", "https://")):
                continue
            host = (urlsplit(u).hostname or "").lower()
            if any(x in host for x in ("youtube.com", "youtu.be", "tiktok.com", "pinterest.com", "facebook.com", "ebay.com", "reddit.com")):
                continue
            if "amazon.com" in host and "/gp/help" not in u and "/help/" not in u:
                continue
            score = 0
            if is_oem_host(u):
                score += 50
            if ".pdf" in u.lower():
                score += 25
            if re.search(r"manual|user[- ]?guide|help[- ]?guide|operating instructions|e-manual", f"{u} {t} {d}", re.I):
                score += 20
            if re.search(r"reset|recovery|developer|debugging|support", f"{u} {t} {d}", re.I):
                score += 12
            candidates.append((score, u, t, d, str(r.get("published_at") or "")[:10]))

        candidates.sort(key=lambda x: (-x[0], x[1]))
        pdf_cand = next((c for c in candidates if ".pdf" in c[1].lower()), None)
        best_oem = next((c for c in candidates if is_oem_host(c[1])), None)
        best_any = candidates[0] if candidates else None

        manual_pick = pdf_cand if (pdf_cand and pdf_cand[0] >= 40) else (best_oem or best_any)
        support_pick = best_oem or (candidates[1] if len(candidates) > 1 else best_any)

        manual_url = manual_pick[1] if manual_pick else ""
        manual_title = clean_str(manual_pick[2], 140) if manual_pick else f"{device_name} Official Support"
        support_url = support_pick[1] if support_pick else manual_url
        source_domain = (urlsplit(manual_url or support_url).hostname or "").removeprefix("www.")
        pub_date = (manual_pick[4] if manual_pick else "") or ""

        # Extract factual model numbers + synthesized quirk flags from scraped markdown & search snippets
        combined_text = "\n".join(
            [str(r.get("title") or "") + " " + str(r.get("description") or "") for r in results[:8]]
            + [str(sc.get("markdown") or "")[:12000] for sc in scraped_items[:3]]
        )
        model_nums: List[str] = []
        for m in MODEL_NUM_RE.findall(combined_text):
            if m not in model_nums and len(model_nums) < 12:
                model_nums.append(m)

        ext_quirks, ext_buttons, ext_reset = detect_extracted_quirks(combined_text, platform)

        # Merge CleanYourTV hardware/remote/ADB quirks if available
        hint = cytv_hints.get(scope) or {}
        adb_ports = hint.get("adb_ports") or []
        adb_notes = (
            f"Standard TCP ADB port is 5555 (alternate port(s) observed on some firmware: {', '.join(adb_ports)})."
            if adb_ports
            else (
                "No Android ADB on this platform — see Developer Mode / Privacy steps above."
                if platform in ("webos", "tizen", "ios", "roku", "smartcast", "vidaa", "tvos")
                else "Standard TCP/USB ADB port is 5555 once Developer options are enabled."
            )
        )
        quirks = []
        for q in [*ext_quirks, *(hint.get("quirks") or [])]:
            cq = clean_str(q, 180)
            if cq and cq not in quirks and len(quirks) < 8:
                quirks.append(cq)

        buttons = []
        for b in [*ext_buttons, *(hint.get("remote_notes") or [])]:
            cb = clean_str(b, 180)
            if cb and cb not in buttons and len(buttons) < 6:
                buttons.append(cb)

        reset_steps = list(BASE_RESET_STEPS.get(platform, BASE_RESET_STEPS["android_generic"]))
        for rn in ext_reset:
            if rn not in reset_steps:
                reset_steps.append(rn)

        source_links = []
        seen_links: Set[str] = set()
        for _, u, t, _, pd in candidates[:5]:
            if u not in seen_links:
                seen_links.add(u)
                source_links.append({"url": u, "title": clean_str(t, 120), "date": pd})
                if is_oem_host(u) or len(sources_out) < 600:
                    sources_out[u] = {
                        "url": u,
                        "domain": (urlsplit(u).hostname or "").removeprefix("www."),
                        "source_type": "oem_doc" if is_oem_host(u) else "tech_blog",
                        "trust_weight": 1.0 if is_oem_host(u) else 0.6,
                        "title": clean_str(t, 140),
                        "published_date": pd,
                        "fetched_at": now_iso,
                        "body_sha256": "",
                        "section": f"Manuals ({category.upper()})",
                        "syndication_group": "",
                    }

        brand_label = BRAND_LABELS.get(brand, brand.title())
        summary = clean_str(
            f"Manual & recovery reference for {device_name} ({brand_label}, {platform}). "
            f"Includes official documentation links, Developer Options/debugging steps, factory reset guidance, "
            f"and hardware recovery button checks ({len(source_links)} linked source(s)).",
            260,
        )

        manuals_out.append(
            {
                "slug": f"{scope}-manual".replace("_", "-"),
                "device_scope": scope,
                "device_name": device_name,
                "brand": brand,
                "category": category,
                "platform": platform,
                "model_numbers": model_nums,
                "manual_title": manual_title,
                "manual_url": manual_url,
                "support_page_url": support_url,
                "source_domain": source_domain,
                "published_date": pub_date,
                "developer_options_steps": list(BASE_DEV_STEPS.get(platform, BASE_DEV_STEPS["android_generic"])),
                "factory_reset_steps": reset_steps,
                "recovery_mode_steps": list(BASE_RECOVERY_STEPS.get(platform, BASE_RECOVERY_STEPS["android_generic"])),
                "adb_notes": adb_notes,
                "remote_and_buttons": buttons,
                "known_quirks": quirks,
                "summary": summary,
                "source_links": source_links,
                "fetched_at": now_iso,
                "origin": "curated",
            }
        )

    bundle = {
        "manuals": manuals_out,
        "sources": list(sources_out.values()),
    }
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(bundle, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    tv_c = sum(1 for m in manuals_out if m["category"] == "tv")
    ph_c = sum(1 for m in manuals_out if m["category"] == "phone")
    oem_c = sum(1 for m in manuals_out if m["manual_url"] and is_oem_host(m["manual_url"]))
    print(json.dumps({"manuals_total": len(manuals_out), "tv": tv_c, "phone": ph_c, "oem_primary_url": oem_c, "sources": len(sources_out)}, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
