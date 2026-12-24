"""Offline extraction of grabb evidence from curated Markdown. Python 3.9+."""
import argparse
import hashlib
import json
import re
from collections import Counter, defaultdict
from pathlib import Path
from urllib.parse import urlsplit

if __package__:
    from .scrape_curated import firmware_mentions
else:
    from scrape_curated import firmware_mentions

WEIGHTS = dict(github_issue=1.3, measured_db=1.2, github_list=1.1, xda_thread=1.,
               reddit_wiki=1., oem_doc=1., reddit_thread=.8, qa_thread=.8, tech_blog=.6)
FAMILIES = dict(android_tv=["Android TV"], google_tv=["Google TV", "Android TV"],
                samsung_oneui=["One UI"], fire_tv=["Fire OS"],
                xiaomi_hyperos=["HyperOS", "MIUI"], android_generic=["Android"],
                ios=["iOS"], webos=["webOS"], tizen=["Tizen"],
                roku=["Roku OS"], vidaa=["VIDAA U"], smartcast=["SmartCast"], tvos=["tvOS"],
                fire_tablet=["Fire OS 7", "Fire OS 8"], wear_os=["Wear OS 4", "Wear OS 5"],
                quest_os=["Meta Horizon OS"])
ADB_PLATFORMS = {"android_tv", "google_tv", "fire_tv", "samsung_oneui", "xiaomi_hyperos",
                 "android_generic", "fire_tablet", "wear_os", "quest_os"}
MODELS = {
    "android_tv": ["Google:Android TV:ATV", "Xiaomi:Xiaomi TV:Mi TV",
                   "Nvidia:Nvidia Shield TV:Shield TV", "Xiaomi:Mi Box S:Xiaomi Box S"],
    "google_tv": ["Google:Google TV:GTV", "TCL:TCL Google TV:TCL TV",
                  "Sony:Sony Bravia Google TV:Sony Bravia", "Hisense:Hisense Google TV:Hisense TV",
                  "Google:Chromecast Google TV:Chromecast with Google TV:CCwGTV",
                  "onn:onn Google TV:onn 4K"],
    "fire_tv": ["Amazon:Fire TV Stick 4K:Firestick 4K", "Amazon:Fire TV Stick 4K Max:Firestick 4K Max",
                "Amazon:Fire TV Cube:Fire Cube", "Amazon:Fire TV Stick Lite:Firestick Lite",
                "Insignia:Insignia Fire TV:Insignia TV", "Toshiba:Toshiba Fire TV:Toshiba TV",
                "Amazon:Fire OS 7:FireOS 7", "Amazon:Fire OS 8:FireOS 8"],
    "webos": ["LG:LG webOS TV:LG TV:webOS"],
    "tizen": ["Samsung:Samsung Tizen TV:Tizen TV:Samsung Smart TV"],
    "roku": ["Roku:Roku TV:Roku OS:Roku Streaming Stick"],
    "smartcast": ["Vizio:Vizio SmartCast TV:Vizio TV:SmartCast"],
    "vidaa": ["Hisense:Hisense VIDAA TV:VIDAA TV:VIDAA"],
    "tvos": ["Apple:Apple TV 4K:Apple TV:tvOS"],
    "samsung_oneui": [f"Samsung:Samsung Galaxy {m}:Galaxy {m}:{m}" for m in
                      ("S24", "S25", "S23", "A55", "A35", "M35", "Z Fold", "Z Flip", "Tab")] +
                     [f"Samsung:Samsung One UI {v}:One UI {v}:OneUI {v}" for v in (6, 7)],
    "xiaomi_hyperos": ["Xiaomi:Xiaomi HyperOS:HyperOS", "Xiaomi:Redmi Note 13:RN13",
                       "Xiaomi:Redmi Note 14:RN14", "Xiaomi:POCO X6:Pocophone X6",
                       "Xiaomi:POCO X7:POCO X7 Pro:Pocophone X7",
                       "Xiaomi:POCO F6:Pocophone F6", "Xiaomi:Xiaomi 14:Mi 14",
                       "Xiaomi:Xiaomi 15:Mi 15",
                       "Xiaomi:Redmi 13C:Xiaomi Redmi 13C", "Xiaomi:MIUI 14:MIUI14",
                       "Xiaomi:HyperOS 2:HyperOS2"],
    "android_generic": [
        "Generic:Android Generic:Generic Android",
        "Google:Google Pixel:Pixel:Pixel 8:Pixel 9:Pixel 9 Pro:Pixel 8a:Pixel 9a",
        "OnePlus:OnePlus Phone:OnePlus:OxygenOS:OnePlus 12:OnePlus 13:OnePlus Nord",
        "Motorola:Motorola Phone:Motorola:Moto G:Motorola Edge:Motorola Razr:Hello UI:MyUX",
        "Nothing:Nothing Phone:Nothing:Nothing OS:CMF Phone",
        "Sony:Sony Xperia:Xperia:Xperia 1:Xperia 5:Xperia 10",
        "OPPO:OPPO ColorOS:OPPO:ColorOS:OPPO Find:OPPO Reno",
        "Realme:Realme UI:Realme:Realme GT:Narzo",
        "Vivo:Vivo Funtouch OS:Vivo:iQOO:Funtouch OS:OriginOS",
        "Honor:Honor MagicOS:Honor:MagicOS",
        "ASUS:ASUS Phone:ASUS:Zenfone:ROG Phone",
        "Huawei:Huawei Phone:Huawei:EMUI:HarmonyOS",
        "Nubia:Nubia RedMagic:RedMagic:Nubia:RedMagic 9:RedMagic 10",
        "Fairphone:Fairphone:Fairphone 5:Fairphone 4",
        "Lenovo:Android Tablet:Lenovo Tab:Xiaomi Pad:Android Tablets",
    ],
    "fire_tablet": ["Amazon:Amazon Fire Tablet:Fire Tablet:Fire HD 10:Fire HD 8:Fire Max 11:Fire Toolbox"],
    "wear_os": ["WearOS:Wear OS Smartwatch:Wear OS:Galaxy Watch:Galaxy Watch 6:Galaxy Watch 7:Pixel Watch"],
    "quest_os": ["Meta:Meta Quest:Meta Quest 3:Meta Quest 2:Quest 3:Quest 2:Oculus Quest"],
    "ios": ["Apple:Apple iPhone:iPhone:iOS 18"],
}


def catalog():
    devices = {}
    for platform, entries in MODELS.items():
        for entry in entries:
            brand, name, *aliases = entry.split(":")
            scope = name.lower().replace(" ", "_")
            families = [f for f in firmware_mentions(name) if any(c.isdigit() for c in f)] or FAMILIES[platform]
            devices[scope] = dict(device_scope=scope, display_name=name, brand=brand.lower(),
                                  platform=platform, aliases=aliases, firmware_families=families,
                                  pitfalls=[])
    return devices


def scopes(page, devices):
    labels = {x.lower().replace("_", " ") for x in page.get("devices") or page.get("sections") or []}
    grouped = defaultdict(set)
    for scope, d in devices.items():
        if labels.intersection(x.lower() for x in [d["display_name"], *d["aliases"]]):
            grouped[d["platform"]].add(scope)
    for platform, names in dict(fire_tv=["fire tv"], samsung_oneui=["samsung", "samsung phones", "samsung oneui"],
                                xiaomi_hyperos=["xiaomi", "xiaomi phones"],
                                android_tv=["android tv / google tv"]).items():
        if labels.intersection(names):
            grouped[platform].add("all")
    for platform, matches in grouped.items():
        models = matches - {platform, "all"}
        yield platform, next(iter(models)) if len(models) == 1 else "all"
    if not grouped:
        yield "android_generic", "all"


def source(page):
    url = page.get("canonical_url") or page["url"]
    parsed = urlsplit(url)
    host = (parsed.hostname or page.get("domain") or "").removeprefix("www.")
    tier = str(page.get("source_tier", "")).lower()
    path = parsed.path.lower()

    def matches(*domains):
        return any(host == d or host.endswith("." + d) for d in domains)

    if matches("github.com", "githubusercontent.com") or "github" in tier:
        kind = "github_issue" if re.search(r"/(issues|discussions|pull)/", path) or tier == "github_issue" else "github_list"
    elif matches("reddit.com", "redd.it") or "reddit" in tier:
        kind = "reddit_wiki" if "/wiki/" in path or tier == "reddit_wiki" else "reddit_thread"
    elif matches("xda-developers.com", "xdaforums.com") or "xda" in tier:
        kind = "xda_thread"
    elif matches("tvbloat.com", "debloattv.com", "tvdebloat.com") or "measured" in tier:
        kind = "measured_db"
    elif matches("stackexchange.com", "stackoverflow.com", "avsforum.com"):
        kind = "qa_thread"
    elif matches(
        "support.google.com", "support.tcl.com", "sony.com", "helpguide.sony.net",
        "samsung.com", "mi.com", "po.co", "amazon.com", "oneplus.com", "motorola.com",
        "nothing.tech", "oppo.com", "realme.com", "vivo.com", "iqoo.com",
        "honor.com", "asus.com", "support.apple.com", "roku.com", "vizio.com",
        "hisense.com", "hisense-usa.com", "vidaa.com", "lg.com", "lge.com",
        "meta.com", "fairphone.com", "huawei.com", "lenovo.com", "nubia.com", "redmagic.gg",
    ) or "oem" in tier:
        kind = "oem_doc"
    else:
        kind = tier if tier in WEIGHTS else "tech_blog"
    return dict(url=url, domain=host, source_type=kind, trust_weight=WEIGHTS[kind],
                title=page.get("title") or "", published_date=str(page.get("published_at") or "")[:10],
                fetched_at=page.get("scraped_at") or "", section=", ".join(page.get("sections") or []))


LINK = re.compile(r"(?:https?://|www\.)\S+|[\w.+-]+@[\w.-]+|\]\([^)]+\)", re.I)
PACKAGE = re.compile(r"(?<![\w.@/-])(?:com|org|android|tv|net|jp|de|in|io|co|uk|eu|me|dev|app|cn|gov|edu|ru|fr|us)"
                     r"(?:\.[a-z][a-z0-9_]*){1,8}(?![\w@/-]|\.\w)")
SUFFIX = set("com org net io co uk cn jp de us ru fr in sh txt md json apk zip log exe bat ps1 py js ts html xml png jpg gif pdf csv yaml yml jar class dex so".split())
WALL = re.compile(r"access denied|verify (?:that )?you are human|just a moment\.\.\.|"
                  r"page not found|404 not found|sign in to continue|subscribe to (?:continue|read)|"
                  r"complete the captcha|before you continue to|accept cookies to continue", re.I)


def packages(line):
    for m in PACKAGE.finditer(LINK.sub(" ", line)):
        pkg = m[0]
        if pkg.rsplit(".", 1)[1] in SUFFIX or (pkg.count(".") == 1 and pkg.startswith(("com.", "org."))):
            continue
        yield pkg


RULES = {
    "causes_bootloop": r"boot[ -]?loops?|(?:soft[ -]?)?brick(?:s|ed|ing)?|stuck on (?:the )?logo|won.t boot|factory reset required|black screen after reboot",
    "never_touch": r"(?:never|do not|don.t|cannot|must not) (?:disable|remove|uninstall|touch)|critical|load[ -]bearing|unsafe|not safe|dangerous|warning: do not|never_touch",
    "breaks_feature": r"broke[n]?|breaks|stops working|lost wi-?fi|crash(?:es|ed)?|breaks_feature",
    "caution": r"caution|careful|optional|may break|advanced|expert|some users report|risk[y]?|warning|avoid|not recommended",
    "safe": r"safe|recommended|pm\s+disable-user|pm\s+uninstall\s+(?:-k\s+)?--user\s+0|bloat(?:ware)?|telemetry|ads",
}
PATTERNS = {v: re.compile(r"\b(?:" + s + r")\b", re.I) for v, s in RULES.items()}
RANK = {v: n for n, v in enumerate(reversed(RULES))}
LOCK = {"causes_bootloop", "never_touch"}

CORE_PROTECTED_NEVER_TOUCH = {
    "com.google.android.inputmethod.latin",
    "com.google.android.tungsten.setupwraith",
    "com.google.android.partnersetup",
    "com.android.tv.settings",
    "com.android.settings",
    "com.android.systemui",
    "com.google.android.webview",
    "com.android.vending",
    "com.google.android.gms",
    "com.google.android.gsf",
    "com.xiaomi.finddevice",
    "com.miui.securitycenter",
}
CORE_PROTECTED_CAUTION = {
    "com.google.android.leanbacklauncher",
    "com.google.android.tvlauncher",
    "com.google.android.apps.tv.launcherx",
}

FEATURE_BREAK_PATTERNS = [
    (r"wi-?fi|network|ethernet|internet", "Wi-Fi / network connectivity"),
    (r"settings|tv\.settings", "Settings app access"),
    (r"launcher|home\s*(?:button|screen)", "Home screen / launcher navigation"),
    (r"cast|chromecast|mediashell", "Chromecast / casting"),
    (r"remote|voice|alexa|assistant|mic", "Remote control / voice assistant"),
    (r"hdmi|cec", "HDMI-CEC control"),
    (r"keyboard|inputmethod|gboard", "On-screen keyboard input"),
    (r"webview", "In-app web views and sign-in screens"),
    (r"knox|banking|play integrity|safetynet|wallet|secure folder|samsung pass", "Banking apps / Knox / Play Integrity"),
    (r"notification|push|gesture", "Notifications or system gestures"),
    (r"rcs|carrier services|google messages", "RCS / Carrier Services messaging"),
    (r"volte|vowifi|wi-?fi calling|\bims\b", "VoLTE / Wi-Fi Calling / IMS"),
    (r"fingerprint|biometric|lock\s*screen", "Fingerprint / lock screen"),
    (r"android auto|quick share|link to windows|dex|ready for|smart connect", "Android Auto / Quick Share / desktop mode"),
    (r"call screen|now playing|live caption|glyph|moto actions|airtriggers|side sense", "OEM smart features / hardware gestures"),
    (r"camera|photos|gallery", "Camera or gallery features"),
    (r"finddevice|securitycenter", "Xiaomi Find Device / Security Center bootloop lock"),
    (r"play store|vending|appstore", "App store / updates"),
    (r"ota|system update", "System OTA updates"),
    (r"bluetooth|pairing", "Bluetooth / accessory pairing"),
]


def clean_firmware_token(raw):
    s = re.sub(r"\s+", " ", str(raw or "")).strip()
    if not s or "/" in s or len(s) > 32:
        return None
    checks = [
        (r"^android\s*tv\s*(\d+)(?:\.\d+)?$", 9, 15, "Android TV"),
        (r"^google\s*tv\s*(\d+)(?:\.\d+)?$", 11, 15, "Google TV"),
        (r"^fire\s*os\s*(\d+)(?:\.\d+)?$", 5, 8, "Fire OS"),
        (r"^one\s*ui\s*(\d+(?:\.\d+)?)$", 4, 8, "One UI"),
        (r"^miui\s*(\d+)$", 12, 14, "MIUI"),
        (r"^hyper\s*os\s*(\d+(?:\.\d+)?)$", 1, 3, "HyperOS"),
        (r"^oxygen\s*os\s*(\d+(?:\.\d+)?)$", 11, 16, "OxygenOS"),
        (r"^nothing\s*os\s*(\d+(?:\.\d+)?)$", 1, 4, "Nothing OS"),
        (r"^color\s*os\s*(\d+(?:\.\d+)?)$", 12, 16, "ColorOS"),
        (r"^realme\s*ui\s*(\d+(?:\.\d+)?)$", 3, 7, "Realme UI"),
        (r"^funtouch\s*os\s*(\d+(?:\.\d+)?)$", 12, 16, "Funtouch OS"),
        (r"^origin\s*os\s*(\d+(?:\.\d+)?)$", 3, 6, "OriginOS"),
        (r"^magic\s*os\s*(\d+(?:\.\d+)?)$", 7, 10, "MagicOS"),
        (r"^hello\s*ui\s*(\d+(?:\.\d+)?)$", 1, 16, "Hello UI"),
        (r"^emui\s*(\d+(?:\.\d+)?)$", 9, 16, "EMUI"),
        (r"^harmony\s*os\s*(\d+(?:\.\d+)?)$", 2, 6, "HarmonyOS"),
        (r"^wear\s*os\s*(\d+(?:\.\d+)?)$", 2, 6, "Wear OS"),
        (r"^horizon\s*os\s*(\d+(?:\.\d+)?)$", 50, 99, "Horizon OS"),
        (r"^ios\s*(\d+(?:\.\d+)?)$", 15, 20, "iOS"),
        (r"^android\s*(\d+)$", 10, 16, "Android"),
    ]
    for pat, lo, hi, label in checks:
        m = re.match(pat, s, re.I)
        if m:
            ver_str = m.group(1)
            major = int(ver_str.split(".")[0])
            if lo <= major <= hi:
                return f"{label} {ver_str}"
    return None


def summarize_symptom(vote, context):
    """Synthesize original concise factual summaries — never emit raw copied forum/manual prose."""
    hits = [label for pat, label in FEATURE_BREAK_PATTERNS if re.search(pat, context, re.I)]
    if vote == "causes_bootloop":
        if hits:
            return f"Bootloop or brick risk reported; also impacts {', '.join(hits[:2])}."
        return "Bootloop or soft-brick risk reported after disabling."
    if vote == "never_touch":
        if hits:
            return f"Load-bearing system component affecting {', '.join(hits[:2])}; do not disable."
        return "Marked load-bearing / do-not-disable by community evidence."
    if vote == "breaks_feature":
        if hits:
            return f"Reported breakage: {', '.join(hits[:2])}."
        return "Reported feature breakage or app crashes after disabling."
    if vote == "caution":
        if hits:
            return f"Caution: may affect {', '.join(hits[:2])} depending on firmware."
        return "Caution: optional component with firmware-dependent side effects."
    return ""


def summarize_safe_note(action):
    labels = {
        "ad_telemetry_removal": "Telemetry or promotional package; reversible via pm enable.",
        "launcher_replace": "Launcher-related package; ensure an alternate launcher is active first.",
        "ota_block": "OTA update component; disabling stops automatic firmware updates.",
        "adb_uninstall_user0": "User-0 removable bloatware; restore via cmd package install-existing.",
    }
    return labels.get(action, "Reversible debloat candidate; disable with pm disable-user --user 0.")


def verdict(text):
    return next((v for v, regex in PATTERNS.items() if regex.search(text)), None)


def method(text):
    for pattern, name in [(r"rollback|undo|pm enable|install-existing", "rollback"),
                          (r"recovery|recover from", "recovery"), (r"launcher", "launcher_replace"),
                          (r"\bota\b|block updates", "ota_block"), (r"telemetry|\bads\b", "ad_telemetry_removal"),
                          (r"pm uninstall", "adb_uninstall_user0")]:
        if re.search(pattern, text, re.I):
            return name
    return "adb_disable"


def extract(page, src):
    lines = page["markdown"].splitlines()
    ids = [set(packages(line)) for line in lines]
    heading = header = ""
    headings = {}
    best = {}
    for i, line in enumerate(lines):
        title = re.match(r"^\s{0,3}(#{1,6})\s", line)
        if title:
            depth = len(title[1])
            headings = {k: v for k, v in headings.items() if k < depth}
            headings[depth] = line
            heading = line
        if "|" not in line:
            header = ""
        elif i+1 < len(lines) and re.fullmatch(r"[\s|:-]+", lines[i+1]) and "---" in lines[i+1]:
            header = line
        if not ids[i]:
            continue
        nearby = []
        if "|" not in line:
            for direction in (-1, 1):
                for j in (i+direction, i+2*direction):
                    if not 0 <= j < len(lines) or ids[j] or lines[j].lstrip().startswith("#") or "|" in lines[j]:
                        break
                    if lines[j].strip():
                        nearby.append(lines[j])
        for pkg in sorted(ids[i]):
            local = line
            if "|" in line and header:
                columns = header.split("|")
                cells = line.split("|")
                # A table can put separate safe and unsafe lists side by side.
                local = " ".join(cell for cell in cells if pkg in cell or not set(packages(cell)))
                local += " " + " ".join(columns[k] for k, cell in enumerate(cells)
                                        if pkg in cell and k < len(columns))
            elif len(ids[i]) > 1:
                local = " ".join(s for s in re.split(r"(?<=[.!?;])\s+", line) if pkg in s)
            # Avoid using an unrelated positive sentence as a command recommendation.
            section = next((h for h in reversed(headings.values()) if verdict(h)), heading)
            context = " ".join([local, section, *nearby])
            vote = verdict(context)
            if vote == "safe" and re.search(r"\b(?:not|never|don.t|avoid|cannot|shouldn.t|without|unsure)\b|\?", local, re.I):
                vote = "caution"
            # Core-system safety guardrails prevent misclassifying keyboards/launchers/settings/WebView as safe
            if pkg in CORE_PROTECTED_NEVER_TOUCH and vote in ("safe", "caution"):
                vote = "never_touch"
            elif pkg in CORE_PROTECTED_CAUTION and vote == "safe":
                vote = "caution"
            if not vote or (pkg in best and RANK[best[pkg][0]["verdict"]] >= RANK[vote]):
                continue
            symptom = summarize_symptom(vote, context) if vote != "safe" else ""
            raw_fws = next((matches for h in reversed(headings.values())
                            if (matches := firmware_mentions(h))), None) or page.get("firmware_mentions") or []
            clean_fws = [cf for f in raw_fws if (cf := clean_firmware_token(f))]
            fw_hint = clean_fws[0] if clean_fws else "unspecified"
            # Store original synthesized summary only — never verbatim forum/manual prose
            excerpt = symptom or summarize_safe_note(method(local + " " + heading))
            row = dict(package_id=pkg, verdict=vote, firmware_hint=fw_hint, breaks_what=symptom,
                       source_url=src["url"], source_type=src["source_type"], source_date=src["published_date"],
                       excerpt=excerpt)
            best[pkg] = row, method(local + " " + heading)
    return best


def procedures(groups, evidence, sources):
    locks = defaultdict(list)
    for row in evidence:
        if row["verdict"] in LOCK:
            locks[row["package_id"]].append(row)
    for (platform, scope, action), rows in sorted(groups.items()):
        by_pkg = defaultdict(list)
        for row in rows:
            by_pkg[row["package_id"]].append(row)
        disable, never, steps, issues = [], [], [], []
        urls = {r["source_url"] for r in rows}
        for pkg, votes in sorted(by_pkg.items()):
            warnings = locks[pkg] or [r for r in votes if r["verdict"] != "safe"]
            restore = f"pm enable --user 0 {pkg}"
            if action == "adb_uninstall_user0":
                restore = f"cmd package install-existing --user 0 {pkg}"
            if warnings:
                worst = max(warnings, key=lambda r: RANK[r["verdict"]])
                links = sorted({r["source_url"] for r in warnings})
                urls.update(links)
                if locks[pkg]:
                    never.append(dict(package_id=pkg, reason=worst["verdict"],
                                      breaks_what=worst["breaks_what"], source_urls=links))
                for warning in warnings:
                    issue = dict(symptom=warning["breaks_what"] or warning["verdict"],
                                 affected_package=pkg, firmware=warning["firmware_hint"], fix=restore)
                    if issue not in issues:
                        issues.append(issue)
                continue
            if action not in ("rollback", "recovery"):
                cmd = "pm uninstall -k" if action == "adb_uninstall_user0" else "pm disable-user"
                disable.append(dict(package_id=pkg, category=action, recommended_cmd=f"{cmd} --user 0 {pkg}",
                                    rollback_cmd=restore, notes=summarize_safe_note(action)))
            steps.append(dict(order=len(steps)+1, action="Restore package", command="adb shell " + restore))
        fw_set = sorted({cf for r in rows if (cf := clean_firmware_token(r["firmware_hint"]))})
        yield dict(slug=f"{platform}-{scope}-{action}".replace("_", "-"), device=rows[0]["device"],
                   platform=platform, device_scope=scope, method=action,
                   firmware_range=", ".join(fw_set[:3]) or "unspecified",
                   packages_to_disable=disable, packages_never_to_touch=never, rollback_steps=steps,
                   known_breakages=issues, risk_level="do_not_touch" if never and not disable else "caution",
                   source_links=[dict(url=u, source_type=sources[u]["source_type"], date=sources[u]["published_date"])
                                 for u in sorted(urls)],
                   last_verified_date=max(sources[u]["fetched_at"][:10] for u in urls))


def digest(value):
    return hashlib.sha256(value.encode()).hexdigest()


def run(path):
    devices, sources, evidence = catalog(), {}, []
    skipped, fingerprints, groups, votes = Counter(), {}, defaultdict(list), defaultdict(set)
    pages = []
    with path.open(encoding="utf8") as stream:
        for line in stream:
            if line.strip():
                page = json.loads(line)
                pages.append((source(page), page))
    for src, page in sorted(pages, key=lambda pair: (-pair[0]["trust_weight"], pair[0]["url"])):
        body = page.get("markdown") or ""
        url = src["url"]
        if page.get("status_code", 200) != 200 or WALL.search(src["title"] + " " + body[:500]):
            skipped["gated or unavailable"] += 1
            continue
        clean = re.sub(r"\s+", " ", LINK.sub(" ", body)).strip()
        ids = set(packages(body))
        if len(clean) < 250 and len(ids) < 3:
            skipped["thin"] += 1
            continue
        if page.get("source_tier") in ("conditional", "other") and not ids and not re.search(r"pm (disable-user|uninstall)", clean):
            skipped["no concrete signal"] += 1
            continue
        if not re.search(r"\w", clean):
            skipped["empty"] += 1
            continue
        normalized = " ".join(re.findall(r"[\w.]+", clean.casefold()))
        key = digest(normalized)
        tokens = set(normalized.split())
        extracted = extract(page, src)
        # A one-word verdict reversal must survive even in an otherwise copied list.
        signature = tuple(sorted((p, row["verdict"]) for p, (row, _) in extracted.items()))
        if url in sources or key in fingerprints or any(
                signature == previous and .9*len(other) <= len(tokens) <= len(other)/.9
                and 19*len(tokens & other) >= 9*(len(tokens)+len(other))
                for other, previous in fingerprints.values()):
            skipped["duplicate or mirror"] += 1
            continue
        fingerprints[key] = tokens, signature
        src.update(body_sha256=key, syndication_group=key)
        sources[url] = src
        for platform, scope in scopes(page, devices):
            if platform not in ADB_PLATFORMS:
                continue
            for pkg, (row, action) in extracted.items():
                record = dict(row, platform=platform, device_scope=scope,
                              device="All" if scope == "all" else devices[scope]["display_name"])
                evidence.append(record)
                groups[platform, scope, action].append(record)
                votes[platform, scope, pkg].add(row["verdict"])
                if row["verdict"] in LOCK | {"breaks_feature"}:
                    for d in devices.values():
                        if d["platform"] == platform and scope in ("all", d["device_scope"]):
                            tip = f'{pkg} — {row["breaks_what"] or row["verdict"]}'
                            if tip not in d["pitfalls"] and len(d["pitfalls"]) < 8:
                                d["pitfalls"].append(tip)
    procs = list(procedures(groups, evidence, sources))
    trouble = extract_phone_troubleshooting(sources, evidence)
    conflicts = sorted(k for k, v in votes.items() if "safe" in v and len(v) > 1)
    counts = Counter(e["verdict"] for e in evidence)
    report = ["# Corpus extraction", "", f"- Pages kept {len(sources)} of {len(pages)}",
              *[f"- Skipped {n} ({why})" for why, n in sorted(skipped.items())],
              f"- Distinct packages {len({e['package_id'] for e in evidence})}",
              f"- Evidence rows {len(evidence)}", f"- Procedures {len(procs)}",
              f"- Troubleshooting entries {len(trouble)}", "", "## Verdicts", "",
              *[f"- {v} {counts[v]}" for v in RULES], "", f"## Preliminary conflicts ({len(conflicts)})", "",
              *["- " + " / ".join(k) + " — " + ", ".join(sorted(votes[k])) for k in conflicts]]
    return dict(devices=list(devices.values()), sources=list(sources.values()), package_evidence=evidence,
                procedures=procs, troubleshooting=trouble), "\n".join(report) + "\n"


PHONE_TROUBLE_SPECS = [
    (
        "phone-samsung-knox-banking-play-integrity",
        "Samsung banking apps, Samsung Wallet, Secure Folder, or Play Integrity broken after debloat",
        "banking_knox",
        ["samsung"],
        ["samsung_oneui"],
        r"knox|samsung wallet|samsung pass|secure folder|play integrity|banking",
        "Banking apps, Samsung Wallet, Samsung Pass, or Secure Folder refuse to open or fail Play Integrity checks.",
        "Knox attestation, KLMS/SKMS agent, or Google Play Services/Play Store helper packages were disabled.",
        [
            "Re-enable Knox/Wallet/Play helpers via `adb shell pm enable --user 0 <pkg>` (or `cmd package install-existing --user 0 <pkg>` if uninstalled).",
            "Keep `com.google.android.gms`, `com.google.android.gsf`, `com.android.vending`, and Samsung Knox/Pass packages enabled.",
            "Reboot and verify Play Integrity / banking login before making any further changes.",
        ],
        ["com.google.android.gms", "com.android.vending", "com.samsung.android.knox.containercore", "com.samsung.android.samsungpass"],
    ),
    (
        "phone-xiaomi-finddevice-securitycenter-bootloop",
        "Xiaomi / Redmi / POCO bootloop after disabling Find Device or MIUI Security Center",
        "bootloop",
        ["xiaomi", "redmi", "poco"],
        ["xiaomi_hyperos"],
        r"finddevice|securitycenter|xiaomi.*bootloop|hyperos.*bootloop|miui.*bootloop",
        "Phone hangs on the Xiaomi/HyperOS/POCO boot logo or reboots into Mi Recovery after ADB debloating.",
        "`com.xiaomi.finddevice` or `com.miui.securitycenter` (both load-bearing on MIUI/HyperOS) was disabled or uninstalled.",
        [
            "If ADB still responds briefly during boot, run `adb shell cmd package install-existing --user 0 com.xiaomi.finddevice` and `com.miui.securitycenter`, then `pm enable`.",
            "If ADB is unreachable, enter Mi Recovery (Power + Volume Up) and restore via Mi Assistant or Factory Data Reset.",
            "Never disable `com.xiaomi.finddevice` or `com.miui.securitycenter` on MIUI/HyperOS.",
        ],
        ["com.xiaomi.finddevice", "com.miui.securitycenter"],
    ),
    (
        "phone-xiaomi-hyperos-gestures-notifications",
        "Xiaomi / POCO HyperOS delayed notifications or broken full-screen gestures",
        "notifications_gestures",
        ["xiaomi", "redmi", "poco"],
        ["xiaomi_hyperos"],
        r"hyperos.*(notification|gesture)|miui.*(notification|gesture)|poco.*launcher.*gesture",
        "Push notifications arrive late or system navigation gestures stop working after debloating or changing launchers.",
        "System launcher (`com.miui.home` / `com.mi.android.globallauncher`) or battery/push helper services were disabled.",
        [
            "Re-enable the stock launcher (`adb shell pm enable --user 0 com.miui.home` or `com.mi.android.globallauncher`) to restore HyperOS navigation gestures.",
            "Do not disable `com.miui.powerkeeper` without checking notification delivery; set messaging apps to No Restrictions in Battery settings.",
            "Reboot after re-enabling stock launcher or notification services.",
        ],
        ["com.miui.home", "com.mi.android.globallauncher", "com.miui.powerkeeper"],
    ),
    (
        "phone-pixel-call-screening-intelligence",
        "Google Pixel Call Screening, Now Playing, or Live Caption stopped working",
        "oem_features",
        ["google"],
        ["android_generic"],
        r"call screen|now playing|live caption|system intelligence|private compute|pixel.*debloat",
        "Pixel Call Screening, Now Playing, Live Caption, or Smart Reply stop working after ADB debloat.",
        "Android System Intelligence (`com.google.android.as`) or Private Compute Services (`com.google.android.as.oss`) was disabled.",
        [
            "Run `adb shell pm enable --user 0 com.google.android.as` and `adb shell pm enable --user 0 com.google.android.as.oss`.",
            "Reboot and re-verify Call Screening / Live Caption toggles inside Phone and Sound settings.",
        ],
        ["com.google.android.as", "com.google.android.as.oss"],
    ),
    (
        "phone-android-rcs-carrier-services",
        "RCS chat / Google Messages stuck connecting or failing after debloat",
        "messaging_network",
        ["all"],
        ["android_generic", "samsung_oneui", "xiaomi_hyperos"],
        r"\brcs\b|carrier services|google messages",
        "RCS chat in Google Messages stays stuck on Setting Up / Connecting or fails to send.",
        "Carrier Services (`com.google.android.ims`) or IMS/Play Services helpers were disabled.",
        [
            "Re-enable Carrier Services (`adb shell pm enable --user 0 com.google.android.ims`) and confirm Google Play Services (`com.google.android.gms`) is enabled.",
            "Clear cache of Google Messages, toggle RCS off and back on, and reboot.",
        ],
        ["com.google.android.ims", "com.google.android.gms"],
    ),
    (
        "phone-android-volte-vowifi-ims",
        "VoLTE or Wi-Fi Calling (VoWiFi) disappeared after phone debloat",
        "messaging_network",
        ["all"],
        ["android_generic", "samsung_oneui", "xiaomi_hyperos"],
        r"volte|vowifi|wi-?fi calling|\bims\b",
        "VoLTE icon vanishes, calls drop to 2G/3G, or Wi-Fi Calling toggle disappears.",
        "OEM IMS, carrier config, or telephony entitlement packages were disabled.",
        [
            "Re-enable IMS and carrier entitlement packages from your `rollback.sh` backup.",
            "Check `adb shell pm list packages -d --user 0 | grep -iE 'ims|carrier|epdg|wfc'` and re-enable any disabled telephony helpers.",
            "Toggle Airplane Mode on/off or reboot.",
        ],
        ["com.android.phone", "com.google.android.ims"],
    ),
    (
        "phone-android-webview-auto-signin",
        "Apps crash on login screens or Android Auto fails after debloat",
        "app_crashes",
        ["all"],
        ["android_generic", "samsung_oneui", "xiaomi_hyperos"],
        r"webview|android auto|autofill",
        "Banking/email apps crash when opening sign-in screens or Android Auto disconnects immediately.",
        "Android System WebView (`com.google.android.webview`), Chrome, or Android Auto (`com.google.android.projection.gearhead`) was disabled.",
        [
            "Re-enable WebView: `adb shell pm enable --user 0 com.google.android.webview`.",
            "For Android Auto, re-enable `com.google.android.projection.gearhead` and `com.google.android.tts`.",
            "Reboot and verify WebView implementation in Settings > Developer options > WebView implementation.",
        ],
        ["com.google.android.webview", "com.google.android.projection.gearhead"],
    ),
    (
        "phone-oneplus-oppo-realme-oplus-permissions",
        "OnePlus / OPPO / Realme ADB permission errors, broken gestures, or delayed notifications",
        "oem_features",
        ["oneplus", "oppo", "realme"],
        ["android_generic"],
        r"oxygenos|coloros|realme ui|permission monitoring|com\.oplus|com\.heytap",
        "ADB returns SecurityException on `pm disable-user`, or OxygenOS/ColorOS gestures, fingerprint, or notifications break.",
        "Disable Permission Monitoring was not toggled in Developer options, or core `com.oplus.*` system/launcher packages were disabled.",
        [
            "In Settings > Developer options, enable 'Disable permission monitoring' (or 'USB debugging (Security settings)') before running ADB commands.",
            "Re-enable stock launcher/system OPlus packages via `adb shell pm enable --user 0 <pkg>` if gestures or Settings crash.",
            "Keep `com.oplus.battery` / core telephony services enabled to avoid notification failures.",
        ],
        ["com.oplus.launcher", "com.android.launcher"],
    ),
    (
        "phone-motorola-actions-readyfor-glance",
        "Motorola Moto Actions, Smart Connect (Ready For), or lock screen broken after debloat",
        "oem_features",
        ["motorola"],
        ["android_generic"],
        r"moto actions|ready for|smart connect|motorola.*debloat|com\.motorola",
        "Chop-for-flashlight, twist-for-camera, Peek Display, or Ready For / Smart Connect stop working.",
        "`com.motorola.actions`, `com.motorola.moto`, or Smart Connect helper packages were disabled.",
        [
            "Re-enable `com.motorola.actions` and `com.motorola.moto` via `adb shell pm enable --user 0 <pkg>`.",
            "Only disable carrier/ad packages such as Live Lock Screen / Glance / AppBox rather than core `com.motorola.*` UX services.",
        ],
        ["com.motorola.actions", "com.motorola.moto"],
    ),
    (
        "phone-nothing-glyph-launcher",
        "Nothing OS Glyph Interface, Essential Notifications, or widgets broken after debloat",
        "oem_features",
        ["nothing"],
        ["android_generic"],
        r"nothing os|glyph|nothing.*debloat|com\.nothing",
        "Glyph LED patterns, Essential Notifications, or Nothing widgets stop responding.",
        "Core `com.nothing.*` Glyph or Nothing Launcher packages were disabled.",
        [
            "Run `adb shell pm list packages -d --user 0 | grep -i nothing` and re-enable affected `com.nothing.*` packages with `pm enable --user 0`.",
            "Reboot the phone to re-initialize the Glyph service.",
        ],
        ["com.nothing.launcher"],
    ),
    (
        "phone-sony-xperia-pro-apps-sidesense",
        "Sony Xperia Photography/Video Pro, Side Sense, or audio enhancements broken",
        "oem_features",
        ["sony"],
        ["android_generic"],
        r"xperia|side sense|photography pro|cinema pro|dsee",
        "Sony Pro camera apps, Side Sense bar, or DSEE/Dolby audio toggles disappear or crash.",
        "Sony camera/audio framework or Side Sense system packages were disabled.",
        [
            "Re-enable disabled `com.sonymobile.*` packages from your `rollback.sh` script.",
            "If bootlooped, use Sony Xperia Companion Software Repair on a computer.",
        ],
        [],
    ),
    (
        "phone-vivo-honor-asus-oem-quirks",
        "Vivo / iQOO, Honor MagicOS, or ASUS Zenfone/ROG Phone feature breakage after debloat",
        "oem_features",
        ["vivo", "honor", "asus"],
        ["android_generic"],
        r"funtouch|originos|magicos|airtriggers|armoury crate|com\.vivo|com\.hihonor|com\.asus",
        "Background notifications stop, AirTriggers/Game Genie fail on ROG Phone, or MagicOS/Funtouch system UI crashes.",
        "OEM-specific middleware (`com.vivo.*`, `com.hihonor.*`, `com.asus.*`) was disabled alongside ad bloat.",
        [
            "Re-enable the affected OEM package via `adb shell pm enable --user 0 <pkg>` and reboot.",
            "On Vivo/Honor, leave core security/system launcher services enabled and disable only ad stores (V-Appstore/Hot Apps/App Market).",
        ],
        [],
    ),
    (
        "tablet-amazon-fire-toolbox-ota-launcher",
        "Amazon Fire Tablet Fire OS 7/8 bootloop, OTA re-enabling ads, or launcher reset",
        "tablet_fireos",
        ["amazon"],
        ["fire_tablet"],
        r"fire tablet|fire toolbox|fire hd|fire max 11|lockscreen ads",
        "Custom launcher reverts to Amazon Fire Launcher, lockscreen ads reappear after OTA, or tablet loops after disabling core Fire OS packages.",
        "Fire OS 7.3.2.2+ and Fire OS 8 restrict disabling `com.amazon.firelauncher` and OTA updater packages without root; disabling core WebView/account services breaks setup.",
        [
            "Use `adb shell pm enable --user 0 <pkg>` to restore any broken Fire OS system component.",
            "On Fire OS 7.3.2.2+ / Fire OS 8, use a launcher reroute workaround rather than force-disabling `com.amazon.firelauncher`.",
            "Back up enabled packages before applying Fire Toolbox presets.",
        ],
        ["com.amazon.firelauncher", "com.amazon.device.software.ota"],
    ),
    (
        "wearos-galaxy-pixel-watch-health-wallet-adb",
        "Wear OS smartwatch battery drain, broken Samsung Health, Google Wallet, or pairing after ADB debloat",
        "wearable_wearos",
        ["samsung", "google", "wearos"],
        ["wear_os"],
        r"wear\s*os|galaxy watch|pixel watch|shealth|watch.*debloat",
        "Samsung Health sensors, Google Wallet tap-to-pay, watch faces, or phone pairing stop working after Wi-Fi ADB debloating.",
        "Wearable companion services, Play Services wear bridge, or Samsung Health/Pay packages were disabled over wireless ADB.",
        [
            "Reconnect over Wi-Fi ADB (`adb connect <watch-ip>:<port>`) and re-enable disabled watch packages with `adb shell pm enable --user 0 <pkg>`.",
            "Never disable `com.google.android.gms`, `com.google.android.wearable.app`, or system UI/watchface host packages.",
            "Turn off ADB & Wireless Debugging immediately after finishing so the watch battery does not drain.",
        ],
        ["com.google.android.gms", "com.google.android.wearable.app"],
    ),
    (
        "xr-meta-quest-telemetry-horizon-os",
        "Meta Quest 2/3 Horizon OS store, Guardian, or system menu broken after ADB debloat",
        "xr_quest",
        ["meta"],
        ["quest_os"],
        r"meta quest|oculus quest|horizon os|quest.*debloat|com\.oculus",
        "Meta Quest home menu hangs, Guardian boundary fails, or Store/OS updates break after disabling `com.oculus.*` / `com.meta.*` packages.",
        "Core Oculus/Meta Horizon shell, Guardian, or entitlement services were disabled via ADB.",
        [
            "Reconnect USB ADB and run `adb shell pm enable --user 0 <pkg>` on disabled `com.oculus.*` / `com.meta.*` packages.",
            "If stuck in a black screen, hold Power + Volume Down to open the USB Update / Bootloader menu and reboot or factory reset.",
        ],
        ["com.oculus.vrshell", "com.oculus.systemdriver"],
    ),
]


def extract_phone_troubleshooting(sources, evidence):
    """Emit source-backed phone troubleshooting entries whenever matching pages or evidence exist."""
    entries = []
    source_list = list(sources.values())
    for slug, title, cat, brands, plats, pat, symptom, cause, fixes, related in PHONE_TROUBLE_SPECS:
        rx = re.compile(pat, re.I)
        matched_urls = []
        for s in source_list:
            hay = f"{s.get('title', '')} {s.get('url', '')} {s.get('section', '')}"
            if rx.search(hay):
                matched_urls.append(s["url"])
                if len(matched_urls) >= 3:
                    break
        if not matched_urls:
            for e in evidence:
                if rx.search(f"{e.get('package_id', '')} {e.get('breaks_what', '')} {e.get('excerpt', '')}"):
                    if e["source_url"] not in matched_urls:
                        matched_urls.append(e["source_url"])
                    if len(matched_urls) >= 3:
                        break
        if matched_urls:
            entries.append({
                "slug": slug,
                "title": title,
                "category": cat,
                "brands": brands,
                "platforms": plats,
                "symptom": symptom,
                "cause": cause,
                "fix_steps": fixes,
                "related_packages": related,
                "source_url": matched_urls[0],
            })
    return entries


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("scraped_jsonl", "extracted_bundle_json", "extraction_report_md"):
        parser.add_argument(name, type=Path)
    args = parser.parse_args()
    bundle, report = run(args.scraped_jsonl)
    args.extracted_bundle_json.write_text(json.dumps(bundle, ensure_ascii=False, indent=2) + "\n", encoding="utf8")
    args.extraction_report_md.write_text(report, encoding="utf8")
