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
                xiaomi_hyperos=["HyperOS", "MIUI"], android_generic=["Android"])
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
    "samsung_oneui": [f"Samsung:Samsung Galaxy {m}:Galaxy {m}:{m}" for m in
                      ("S24", "S25", "A55", "A35", "M35", "Z Flip", "Tab")] +
                     [f"Samsung:Samsung One UI {v}:One UI {v}:OneUI {v}" for v in (6, 7)],
    "xiaomi_hyperos": ["Xiaomi:Xiaomi HyperOS:HyperOS", "Xiaomi:Redmi Note 13:RN13",
                       "Xiaomi:Redmi Note 14:RN14", "Xiaomi:POCO X6:Pocophone X6",
                       "Xiaomi:POCO F6:Pocophone F6", "Xiaomi:Xiaomi 14:Mi 14",
                       "Xiaomi:Redmi 13C:Xiaomi Redmi 13C", "Xiaomi:MIUI 14:MIUI14",
                       "Xiaomi:HyperOS 2:HyperOS2"],
    "android_generic": ["Generic:Android Generic:Generic Android"],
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
    elif matches("support.google.com", "support.tcl.com", "sony.com", "samsung.com", "mi.com", "amazon.com") or "oem" in tier:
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
            if not vote or (pkg in best and RANK[best[pkg][0]["verdict"]] >= RANK[vote]):
                continue
            symptom = ""
            if vote != "safe":
                detail = next((s for s in [local, section, *nearby] if PATTERNS[vote].search(s)), local)
                symptom = detail.replace(pkg, "").strip(" |#*:-`")[:150]
            start = max(0, line.index(pkg) - 100)
            fw = next((matches for h in reversed(headings.values())
                       if (matches := firmware_mentions(h))), None)
            fw = fw or page.get("firmware_mentions") or ["unspecified"]
            excerpt = line[start:start+300]
            if not PATTERNS[vote].search(line):
                for j in range(max(0, i-2), min(len(lines), i+3)):
                    if PATTERNS[vote].search(lines[j]):
                        snippet = "\n".join(lines[min(i,j):max(i,j)+1])
                        if len(snippet) <= 300 and snippet in page["markdown"]:
                            excerpt = snippet
                            break
            row = dict(package_id=pkg, verdict=vote, firmware_hint=fw[0], breaks_what=symptom,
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
                                    rollback_cmd=restore, notes=votes[0]["excerpt"]))
            steps.append(dict(order=len(steps)+1, action="Restore package", command="adb shell " + restore))
        yield dict(slug=f"{platform}-{scope}-{action}".replace("_", "-"), device=rows[0]["device"],
                   platform=platform, device_scope=scope, method=action,
                   firmware_range=", ".join(sorted({r["firmware_hint"] for r in rows} - {"unspecified"})) or "unspecified",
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
    conflicts = sorted(k for k, v in votes.items() if "safe" in v and len(v) > 1)
    counts = Counter(e["verdict"] for e in evidence)
    report = ["# Corpus extraction", "", f"- Pages kept {len(sources)} of {len(pages)}",
              *[f"- Skipped {n} ({why})" for why, n in sorted(skipped.items())],
              f"- Distinct packages {len({e['package_id'] for e in evidence})}",
              f"- Evidence rows {len(evidence)}", f"- Procedures {len(procs)}", "", "## Verdicts", "",
              *[f"- {v} {counts[v]}" for v in RULES], "", f"## Preliminary conflicts ({len(conflicts)})", "",
              *["- " + " / ".join(k) + " — " + ", ".join(sorted(votes[k])) for k in conflicts]]
    return dict(devices=list(devices.values()), sources=list(sources.values()), package_evidence=evidence,
                procedures=procs), "\n".join(report) + "\n"


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("scraped_jsonl", "extracted_bundle_json", "extraction_report_md"):
        parser.add_argument(name, type=Path)
    args = parser.parse_args()
    bundle, report = run(args.scraped_jsonl)
    args.extracted_bundle_json.write_text(json.dumps(bundle, ensure_ascii=False, indent=2) + "\n", encoding="utf8")
    args.extraction_report_md.write_text(report, encoding="utf8")
