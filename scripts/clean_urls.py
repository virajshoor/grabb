"""Curate Context search results offline. Never pad a short list with rejected pages."""
import argparse
import json
import re
from collections import Counter, defaultdict
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List, Tuple
from urllib.parse import parse_qsl, unquote, urlencode, urlsplit, urlunsplit

Row = Dict[str, Any]
SECTIONS = ("Android TV / Google TV", "Fire TV", "Samsung phones", "Xiaomi phones",
            "Cross-device failures and tools")
BLOCKED = set("""
youtube.com youtu.be youtube-nocookie.com tiktok.com facebook.com instagram.com
pinterest.com pinterest.co.uk quora.com amazon.com amazon.co.uk amazon.in bestbuy.com
walmart.com ebay.com ebay.co.uk makeuseof.com howtogeek.com techradar.com tomsguide.com
digitaltrends.com lifewire.com pcmag.com cnet.com beebom.com guidingtech.com
gadgetstouse.com smartprix.com 91mobiles.com cashify.in imyfone.com tenorshare.com
drfone.wondershare.com easeus.com aliexpress.com flipkart.com play.google.com
thedroidguy.com getdroidtips.com appitika.com en.androidguias.com androidguias.com
en.androidayuda.com en.androidsis.com lifetips.alibaba.com time.news webnuz.com
wikihow.com minitool.com mobikin.com cybernews.com engadget.com pcworld.com
alphr.com cloudwards.net tbreak.com technicskeyboard.com howpremium.com
gadgetjunction.in explainx.ai toolyardhub.com techbiva.com techqe.com
fixmytablet.net droidrooter.com androidinfotech.com androidscroll.com yugatech.com
gizchina.com cloudspress.com androidpolice.com androidauthority.com appuals.com
tvcomparepro.com technobezz.com theverge.com slashgear.com pocket-lint.com
lifehacker.com groovypost.com hardreset.info ihardreset.com blog.csdn.net csdn.net
gadgets360.com asurion.com justanswer.com robots.net smarthomestarter.com
techwiser.com ytechb.com addicivetips.com addictivetips.com techrepublic.com
techsarjan.com techrbun.com techjunctions.com moneycontrol.com sundayguardianlive.com
grokipedia.com mashable.com cbc.ca att.com o2.co.uk phonerepair.co.uk
whizz-experts.com whizz-mobile.com laptopjudge.com laptop251.com
""".split())
CODE = set("github.com raw.githubusercontent.com gist.github.com gitlab.com codeberg.org".split())
SPECIAL = set("""
tvbloat.com debloattv.com tvdebloat.com adbtoolkit.com adbkit.com aftvnews.com deepwiki.com
techdoctoruk.com kodi.wiki androidtvnews.com grapheneos.org lineageos.org xiaomi.eu
selinuxproject.org source.android.com developer.android.com avsforum.com
android.stackexchange.com stackoverflow.com cleanyour.tv cleanyourtv.tools cleanyourtv.wiki
tidytv.winkle.dev tvremotely.com firetoolbox.net dumbtv.org dev.to github.io gitlab.io
xiaomifirmware.com velmo.one
samsung.com support.google.com oneplus.com motorola.com nothing.tech helpguide.sony.net
sony.com oppo.com realme.com vivo.com iqoo.com honor.com asus.com mi.com po.co support.apple.com
support.roku.com roku.com support.vizio.com vizio.com hisense-usa.com hisense.com vidaa.com
lg.com lge.com webosbrew.org meta.com fairphone.com huawei.com nubia.com redmagic.gg lenovo.com
""".split())
SUBS = set("""
androidtv firetv degoogle googletv shieldandroidtv android samsunggalaxy galaxys24
galaxys25 galaxys23 galaxytab oneui xiaomi pocophones redmi hyperos miui bravia hisense
tcltvs chromecast mibox onngoogletv universalandroiddebloater
googlepixel pixel_phones oneplus motorola nothingtech sonyxperia sony oppo realme vivo
honor asus samsung galaxyfold galaxyzflip androidquestions privacy iphone lineageos grapheneos
roku vizio appletv lgtv samsungtv wearos galaxywatch pixelwatch kindlefire oculusquest
questpiracy metaquest fairphone huawei redmagic androidtablets
""".split())
BASE = {"tier1_github": 44, "tier1_xda": 42, "tier1_reddit": 39,
        "tier2_specialist_blog": 34, "tier3_technical_blog": 16, "other": 0}
FAIL = re.compile(r"\b(?:boot[ -]?loops?|(?:un)?brick(?:ed|ing)?|broke[n]?|wi[ -]?fi|settings|"
                  r"cast(?:ing)?|knox|banking|roll[ -]?back|pm enable|never disable|warnings?|"
                  r"issues?|fix(?:ed|es)?|fail(?:ure|ed)?|crash(?:es|ed)?)\b", re.I)
TECH = re.compile(r"\b(?:adb|pm (?:disable|enable|uninstall)|packages?|debloat\w*|bloatware|"
                  r"selinux|uad(?:-ng)?|cleanYourTV|tv-detox|dumbtv)\b|\bcom\.\w+\.\w+", re.I)
LISTICLE = re.compile(r"\b(?:top|best)\s+\d+\b|\b\d+\s+(?:best|ways|tips|tricks|reasons)\b|"
                      r"\bbest .{0,45}\b(?:apps|tools|alternatives|deals)\b", re.I)


def matches(host: str, domains: set) -> bool:
    return any(host == d or host.endswith("." + d) for d in domains)


def normalize(url: str) -> Tuple[str, str]:
    p = urlsplit(url.strip())
    if (p.scheme not in ("http", "https") or not p.hostname or p.username is not None
            or re.search(r"[\s\\]", p.netloc) or p.port not in (None, 80, 443)):
        raise ValueError("Invalid web URL")
    host = re.sub(r"^(?:(?:www|m|amp)\.)+", "", p.hostname)
    path = re.sub(r"/+", "/", p.path).rstrip("/")
    path = re.sub(r"^/amp/", "/", path)
    path = re.sub(r"/amp$|\.amp(?=\.html$|$)", "", path)
    params = [(k, v) for k, v in parse_qsl(p.query, keep_blank_values=True)
              if not re.match(r"^(?:utm_.*|fbclid|gclid|amp|ref_src|mc_[ce]id)$", k, re.I)]
    if matches(host, {"reddit.com"}):
        host = "reddit.com"
        post = re.match(r"(/r/[^/]+/comments/[a-z0-9]+)(?:/|$)", path, re.I)
        if post:
            path, params = post[1].lower(), []
    elif host in ("github.com", "raw.githubusercontent.com"):
        parts = path.lstrip("/").split("/")
        if host == "raw.githubusercontent.com" and len(parts) >= 4:
            host = "github.com"
            parts.insert(2, "blob")
        if len(parts) >= 2:
            parts[:2] = [parts[0].lower(), parts[1].lower().removesuffix(".git")]
            if len(parts) >= 4 and parts[2] in ("raw", "blob", "tree"):
                if parts[2] == "raw":
                    parts[2] = "blob"
                if parts[3:5] == ["refs", "heads"]:
                    del parts[3:5]
                if parts[2:] in (["tree", "main"], ["tree", "master"]):
                    parts = parts[:2]
            elif len(parts) >= 4 and parts[2] in ("issues", "discussions") and parts[3].isdigit():
                parts = parts[:4]
            path, params = "/" + "/".join(parts), []
    return urlunsplit(("https", host, path, urlencode(sorted(params)), "")), host


def classify(row: Row) -> Tuple[str, str]:
    host, url = row["domain"], row["canonical_url"]
    path = unquote(urlsplit(url).path).lower()
    title = row["title"]
    content = title + " " + row["description"]
    context = content + " " + path
    tech = set(m.lower() for m in TECH.findall(context))
    failures = set(m.lower() for m in FAIL.findall(context))
    thread = bool(re.search(r"/(?:threads?/[^/]+|showthread\.php|t/[^/]+)", path))
    if host in CODE:
        tier = "tier1_github"
    elif matches(host, {"xdaforums.com", "xda-developers.com"}):
        tier = "tier1_xda"
    elif host == "reddit.com":
        tier = "tier1_reddit"
    elif matches(host, SPECIAL):
        tier = "tier2_specialist_blog"
    elif re.search(r"\b(?:pm (?:disable|enable|uninstall)|com\.[a-z][a-z0-9_]*\.[a-z0-9_.]+)\b", context, re.I):
        tier = "tier3_technical_blog"
    else:
        tier = "other"

    tags = []
    score = BASE[tier]
    if failures:
        tags.append("failure")
        score += 10 + min(10, 2 * len(failures))
    if tech:
        tags.append("technical")
        score += 10 + min(10, 2 * len(tech))
    if host == "reddit.com" and path.removeprefix("/r/").split("/")[0] in SUBS:
        tags.append("priority_subreddit")
        score += 6
    frequency = max(0, len(row["query_numbers"]) - 1) + max(0, len(row["devices"]) - 1)
    if frequency:
        tags.append("cross_query")
        score += min(15, frequency * 3)
    if re.search(r"\b202[456]\b", str(row["published_at"])):
        score += 6
        tags.append("recent")
    row.update(score=score, signal_tags=tags, source_tier=tier)

    if matches(host, BLOCKED) or re.search(r"(^|\.)(amazon|ebay|pinterest|easeus)\.", host):
        return "blocked", "excluded domain"
    if path.endswith(".pdf"):
        return "blocked", "binary pdf"
    if host == "github.com" and "universal-android-debloater" in path and "uad_lists.json" in path:
        return "blocked", "gpl data file excluded"
    if (host.startswith(("shop.", "store.")) or
            re.search(r"/(?:shop|store|products?|cart|checkout|deals)(?:/|$)", path) and host not in CODE):
        return "blocked", "shopping"
    if (not path and not matches(host, SPECIAL) and not tech) or tier == "other":
        return tier, "low signal"
    if tier == "tier1_reddit" and not re.fullmatch(r"/r/[^/]+/(?:comments/[a-z0-9]+|wiki(?:/.*)?)", path):
        return tier, "non-thread"
    if tier == "tier1_xda" and not (thread or tech.difference({"package", "packages", "selinux"})):
        return tier, "generic XDA"
    if host == "github.com" and (path.count("/") < 2 or path.startswith(("/topics/", "/search/"))):
        return tier, "non-repository"
    if tier == "tier2_specialist_blog" and re.search(
            r"\b(?:as an ai language model|ai[- ]generated (?:article|content)|generated by chatgpt)\b",
            content, re.I):
        return tier, "automated content"
    if tier in ("tier2_specialist_blog", "tier1_xda") and not thread and LISTICLE.search(title):
        return tier, "listicle"
    return tier, ""


def select(rows: List[Row], limit: int) -> List[Row]:
    """Give scarce sections first choice. Count each URL once even if shared."""
    all_sections = list(dict.fromkeys(list(SECTIONS) + sorted({s for r in rows for s in r.get("sections") or []})))
    pools = {s: [r for r in rows if s in r["sections"]] for s in all_sections}
    pools = {s: p for s, p in pools.items() if p}
    order = sorted(pools, key=lambda s: len(pools[s]))
    used = set()
    counts = Counter()
    chosen = []

    def priority(r: Row) -> Tuple[bool, float]:
        least = min((counts[d] for d in r["devices"]), default=1)
        return least == 0, r["score"] + 15 / (1 + least)

    while len(chosen) < limit:
        before = len(chosen)
        for section in order:
            if len(chosen) >= limit:
                break
            candidates = (r for r in pools[section] if r["canonical_url"] not in used)
            best = max(candidates, key=priority, default=None)
            if best:
                chosen.append(best)
                used.add(best["canonical_url"])
                counts.update(best["devices"])
        if len(chosen) == before:
            break
    chosen.extend([r for r in rows if r["canonical_url"] not in used][:limit - len(chosen)])
    return sorted(chosen, key=lambda r: (-r["score"], r["canonical_url"]))


def curate(records: List[Row], minimum: int, limit: int) -> Tuple[Row, str]:
    groups = defaultdict(list)
    totals = {key: defaultdict(Counter) for key in ("Domain", "Tier", "Section")}
    reasons = Counter()

    def count(domain: str, tier: str, sections: list, reason: str) -> None:
        if reason:
            reasons[reason] += 1
        for key, labels in (("Domain", [domain]), ("Tier", [tier]), ("Section", sections or ["unknown"])):
            for label in labels:
                totals[key][label]["dropped" if reason else "kept"] += 1

    for record in records:
        try:
            canonical, domain = normalize(record.get("url") or record.get("canonical_url") or "")
        except ValueError:
            count("invalid", "invalid", record.get("sections"), "invalid URL")
            continue
        groups[canonical].append(dict(record, domain=domain))

    eligible = []
    for canonical, group in groups.items():
        first = group[0]
        # Preserve direct raw files and explicit branch links as scrape targets.
        target = first.get("url") or canonical
        if first["domain"] != "github.com":
            target = canonical
        row = dict(canonical_url=canonical, url=target.split("#")[0], domain=first["domain"],
                   published_at=next((r["published_at"] for r in group if r.get("published_at")), None))
        for field in ("title", "description"):
            row[field] = max((r.get(field) or "" for r in group), key=len)
        for field in ("devices", "sections", "query_numbers"):
            row[field] = sorted({v for r in group for v in (r.get(field) or [])})
        tier, reason = classify(row)
        for duplicate in group[1:]:
            count(row["domain"], tier, duplicate.get("sections"), "duplicate")
        if reason:
            count(row["domain"], tier, row["sections"], reason)
        else:
            eligible.append(row)
    eligible.sort(key=lambda r: (-r["score"], r["canonical_url"]))
    selected = select(eligible, limit)
    kept = {r["canonical_url"] for r in selected}
    for row in eligible:
        count(row["domain"], row["source_tier"], row["sections"],
              "" if row["canonical_url"] in kept else "page cap")
    for rank, row in enumerate(selected, 1):
        row["rank"] = rank
    stats = dict(input=len(records), eligible=len(eligible), kept=len(selected),
                 dropped=sum(reasons.values()), drop_reasons=dict(reasons),
                 min_pages=minimum, max_pages=limit, shortfall=max(0, minimum - len(selected)))
    lines = ["# URL curation", "", f"Kept {len(selected)} of {len(records)} input rows. "
             f"Dropped {stats['dropped']}. Target {minimum}–{limit}.", ""]
    if stats["shortfall"]:
        lines += [f"**Below minimum by {stats['shortfall']} pages.** No rejected pages were added.", ""]
    lines += [f"- {reason} — {n}" for reason, n in reasons.most_common()]
    lines += ["", "Section counts overlap. Kept pages include all merged section labels."]
    for section in SECTIONS:
        totals["Section"].setdefault(section, Counter())
    for key, table in totals.items():
        lines += ["", f"## {key}", "", f"| {key} | Kept | Dropped |", "|---|---:|---:|"]
        for label, cnt in sorted(table.items(), key=lambda pair: (-pair[1]["kept"], pair[0])):
            name = str(label).replace("|", "&#124;").replace("\n", " ")
            lines.append(f"| {name} | {cnt['kept']} | {cnt['dropped']} |")
    return dict(curated_at=datetime.now(timezone.utc).isoformat(), stats=stats, urls=selected), "\n".join(lines) + "\n"


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    for arg in ("dedup_urls_json", "curated_urls_json", "curation_report_md"):
        parser.add_argument(arg, type=Path)
    parser.add_argument("--min-pages", type=int, default=300)
    parser.add_argument("--max-pages", type=int, default=450)
    args = parser.parse_args()
    if not 300 <= args.min_pages <= args.max_pages <= 500:
        parser.error("Require 300 <= min-pages <= max-pages <= 500")
    if len({p.resolve() for p in (args.dedup_urls_json, args.curated_urls_json, args.curation_report_md)}) != 3:
        parser.error("Input and output paths must be distinct")
    records = json.loads(args.dedup_urls_json.read_text(encoding="utf-8"))["urls"]
    result, report = curate(records, args.min_pages, args.max_pages)
    for path in (args.curated_urls_json, args.curation_report_md):
        path.parent.mkdir(parents=True, exist_ok=True)
    args.curated_urls_json.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    args.curation_report_md.write_text(report, encoding="utf-8")
    print(json.dumps(result["stats"]))


if __name__ == "__main__":
    main()
