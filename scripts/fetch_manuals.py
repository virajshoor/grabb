#!/usr/bin/env python3
"""Rate-limited Context.dev search & scrape pipeline for official TV & phone manuals.

Phase 1: Runs manual discovery searches -> data/manual_searches.jsonl (resumable).
Phase 2: Deduplicates URLs, preserves PDF links without wasting scrape credits on binaries,
         ranks official OEM support/manual domains first, and scrapes top HTML pages
         -> data/scraped_manuals.jsonl (resumable, credit-reserve guarded).

NEVER prints, logs, or writes the API key anywhere. Python 3.9+ compatible.
"""

import argparse
import json
import re
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Dict, List, Tuple

SEARCH_URL = "https://api.context.dev/v1/search"
SCRAPE_URL = "https://api.context.dev/v1/web/scrape"

OEM_DOMAINS = (
    "support.google.com",
    "samsung.com",
    "downloadcenter.samsung.com",
    "sony.com",
    "sony.co.uk",
    "sony.net",
    "helpguide.sony.net",
    "tcl.com",
    "support.tcl.com",
    "hisense-usa.com",
    "hisense.com",
    "amazon.com",
    "nvidia.com",
    "docs.nvidia.com",
    "mi.com",
    "po.co",
    "philips.com",
    "philips.co.uk",
    "download.p4c.philips.com",
    "panasonic.com",
    "na.panasonic.com",
    "lg.com",
    "webostv.developer.lge.com",
    "developer.samsung.com",
    "support.apple.com",
    "motorola.com",
    "en-us.support.motorola.com",
    "oneplus.com",
    "nothing.tech",
    "support.nothing.tech",
    "sharpusa.com",
    "jvc.com",
    "acer.com",
    "benq.com",
    "seenebula.com",
    "support.seenebula.com",
    "xgimi.com",
    "haier.com",
    "skyworth.com",
    "thomson.tv",
    "homatics.com",
    "mecool.com",
    "streamview.com",
    "strong-eu.com",
    "tivo.com",
    "vutvs.com",
    "insigniaproducts.com",
    "walmart.com",
)
FALLBACK_DOMAINS = (
    "manualslib.com",
    "ifixit.com",
    "developer.android.com",
    "source.android.com",
    "android.stackexchange.com",
    "hardreset.info",
    "devicesfaq.com",
    "usermanual.wiki",
    "manualzz.com",
)
DROP_DOMAINS = (
    "youtube.com",
    "youtu.be",
    "tiktok.com",
    "pinterest.com",
    "facebook.com",
    "instagram.com",
    "quora.com",
    "ebay.com",
    "bestbuy.com",
    "reddit.com",
)


def canon_url(url: str) -> str:
    raw = (url or "").strip()
    if not raw:
        return ""
    try:
        p = urllib.parse.urlsplit(raw)
        if p.scheme not in ("http", "https") or not p.hostname:
            return ""
        host = re.sub(r"^www\.", "", p.hostname.lower())
        path = re.sub(r"/+$", "", p.path or "")
        qs = [
            (k, v)
            for k, v in urllib.parse.parse_qsl(p.query, keep_blank_values=False)
            if not k.lower().startswith(("utm_", "fbclid", "gclid", "mc_", "si"))
        ]
        return urllib.parse.urlunsplit(("https", host, path, urllib.parse.urlencode(qs), ""))
    except Exception:
        return ""


def domain_matches(host: str, group: Tuple[str, ...]) -> bool:
    return any(host == d or host.endswith("." + d) for d in group)


def score_manual_url(url: str, title: str, desc: str) -> Tuple[int, str]:
    p = urllib.parse.urlsplit(url)
    host = p.hostname or ""
    path = p.path.lower()
    text = f"{url} {title} {desc}".lower()

    if domain_matches(host, DROP_DOMAINS):
        return -100, "drop"
    # Allow amazon.com ONLY for help/manual/support docs
    if host.endswith("amazon.com") and not ("/gp/help" in path or "/help/" in path or "manual" in text):
        return -100, "drop"
    if host.endswith("walmart.com") and "manual" not in text and "pdf" not in path:
        return -100, "drop"

    is_pdf = path.endswith(".pdf") or ".pdf?" in url.lower()
    score = 0
    if domain_matches(host, OEM_DOMAINS):
        score += 50
        tier = "oem_doc"
    elif domain_matches(host, FALLBACK_DOMAINS):
        score += 25
        tier = "fallback_doc"
    else:
        score += 5
        tier = "other"

    if is_pdf:
        score += 20
    if re.search(r"manual|user[- ]?guide|help[- ]?guide|operating instructions|e-manual|owners?[- ]?manual", text):
        score += 20
    if re.search(r"factory[- ]?reset|recovery[- ]?mode|fastboot|dfu|developer[- ]?options|usb[- ]?debugging|adb", text):
        score += 18
    if re.search(r"buy|price|review|deal|coupon|add to cart", text) and tier != "oem_doc":
        score -= 30
    return score, tier


def post_json(url: str, payload: dict, api_key: str, max_retries: int = 3) -> dict:
    data = json.dumps(payload).encode("utf-8")
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {api_key}",
        "User-Agent": "grabb-manual-collector/1.0",
    }
    for attempt in range(1, max_retries + 1):
        req = urllib.request.Request(url, data=data, headers=headers, method="POST")
        try:
            with urllib.request.urlopen(req, timeout=35) as resp:
                return json.loads(resp.read().decode("utf-8", errors="replace"))
        except urllib.error.HTTPError as e:
            body = ""
            try:
                body = e.read().decode("utf-8", errors="replace")[:240]
            except Exception:
                pass
            if e.code in (429, 500, 502, 503, 504) and attempt < max_retries:
                time.sleep(min(45, 8 * attempt))
                continue
            return {"error": f"HTTP {e.code}: {body}"}
        except Exception as e:
            if attempt < max_retries:
                time.sleep(min(45, 6 * attempt))
                continue
            return {"error": f"{type(e).__name__}"}
    return {"error": "max_retries_exceeded"}


def extract_markdown(resp: dict) -> str:
    md = resp.get("markdown")
    if isinstance(md, dict):
        return str(md.get("data") or "")
    if isinstance(md, str):
        return md
    return ""


def load_jsonl_map(path: Path, key_field: str) -> Dict[str, dict]:
    out: Dict[str, dict] = {}
    if not path.exists():
        return out
    for line in path.read_text(encoding="utf-8", errors="replace").splitlines():
        if not line.strip():
            continue
        try:
            obj = json.loads(line)
            k = str(obj.get(key_field) or "")
            if k:
                out[k] = obj
        except json.JSONDecodeError:
            continue
    return out


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("queries_json", type=Path)
    parser.add_argument("key_file", type=Path)
    parser.add_argument("searches_jsonl", type=Path)
    parser.add_argument("scraped_jsonl", type=Path)
    parser.add_argument("--batch-size", type=int, default=2)
    parser.add_argument("--batch-interval", type=float, default=5.1)
    parser.add_argument("--max-per-device", type=int, default=3)
    parser.add_argument("--max-scrapes", type=int, default=150)
    parser.add_argument("--min-credits-reserve", type=int, default=50)
    args = parser.parse_args()

    api_key = args.key_file.read_text(encoding="utf-8").strip()
    if not api_key:
        raise SystemExit("API key file is empty.")

    queries: List[dict] = json.loads(args.queries_json.read_text(encoding="utf-8"))
    args.searches_jsonl.parent.mkdir(parents=True, exist_ok=True)
    args.scraped_jsonl.parent.mkdir(parents=True, exist_ok=True)

    # Phase 1: Search
    done_searches = load_jsonl_map(args.searches_jsonl, "id")
    pending_q = [q for q in queries if str(q["id"]) not in done_searches]
    print(f"[phase1] total={len(queries)} cached={len(done_searches)} pending={len(pending_q)}", flush=True)

    credits_remaining = None
    for i in range(0, len(pending_q), args.batch_size):
        if credits_remaining is not None and credits_remaining <= args.min_credits_reserve:
            print(f"[phase1] Stopping early at credits_remaining={credits_remaining}", flush=True)
            break
        batch = pending_q[i : i + args.batch_size]
        t0 = time.monotonic()
        with args.searches_jsonl.open("a", encoding="utf-8") as fh:
            for q in batch:
                resp = post_json(SEARCH_URL, {"query": q["query"]}, api_key)
                km = resp.get("key_metadata") or {}
                if km.get("credits_remaining") is not None:
                    credits_remaining = int(km["credits_remaining"])
                rec = {
                    "id": str(q["id"]),
                    "category": q["category"],
                    "brand": q["brand"],
                    "device_scope": q["device_scope"],
                    "platform": q["platform"],
                    "query": q["query"],
                    "results": resp.get("results") or [],
                    "credits_remaining": credits_remaining,
                    "error": resp.get("error"),
                }
                done_searches[str(q["id"])] = rec
                fh.write(json.dumps(rec, ensure_ascii=False) + "\n")
                fh.flush()
        if (i + args.batch_size) % 10 == 0 or i + args.batch_size >= len(pending_q):
            print(f"[phase1] progress {len(done_searches)}/{len(queries)} credits_remaining={credits_remaining}", flush=True)
        if i + args.batch_size < len(pending_q):
            wait = args.batch_interval - (time.monotonic() - t0)
            if wait > 0:
                time.sleep(wait)

    # Phase 2: Select top HTML pages per device (PDFs stay in searches JSONL — don't waste scrape credits!)
    done_scrapes = load_jsonl_map(args.scraped_jsonl, "canonical_url")
    to_scrape: List[dict] = []
    seen_targets = set(done_scrapes.keys())

    for q in queries:
        srec = done_searches.get(str(q["id"]))
        if not srec:
            continue
        ranked = []
        for r in srec.get("results") or []:
            cu = canon_url(r.get("url") or "")
            if not cu:
                continue
            path_low = urllib.parse.urlsplit(cu).path.lower()
            if path_low.endswith(".pdf") or ".pdf?" in cu.lower():
                continue  # keep PDF links in manifest without binary scrape
            sc, tier = score_manual_url(cu, str(r.get("title") or ""), str(r.get("description") or ""))
            if sc >= 25:
                ranked.append((sc, tier, cu, r))
        ranked.sort(key=lambda x: (-x[0], x[2]))
        picked = 0
        for sc, tier, cu, r in ranked:
            if cu in seen_targets:
                continue
            seen_targets.add(cu)
            to_scrape.append(
                {
                    "canonical_url": cu,
                    "url": r.get("url") or cu,
                    "domain": urllib.parse.urlsplit(cu).hostname or "",
                    "tier": tier,
                    "score": sc,
                    "device_scope": q["device_scope"],
                    "brand": q["brand"],
                    "category": q["category"],
                    "platform": q["platform"],
                    "title": str(r.get("title") or ""),
                    "published_at": str(r.get("published_at") or ""),
                }
            )
            picked += 1
            if picked >= args.max_per_device:
                break

    to_scrape = to_scrape[: args.max_scrapes]
    print(f"[phase2] cached_scrapes={len(done_scrapes)} queued_html={len(to_scrape)}", flush=True)

    scraped_ok = 0
    for i in range(0, len(to_scrape), args.batch_size):
        if credits_remaining is not None and credits_remaining <= args.min_credits_reserve:
            print(f"[phase2] Stopping early at credits_remaining={credits_remaining}", flush=True)
            break
        batch = to_scrape[i : i + args.batch_size]
        t0 = time.monotonic()
        with args.scraped_jsonl.open("a", encoding="utf-8") as fh:
            for item in batch:
                resp = post_json(
                    SCRAPE_URL,
                    {
                        "url": item["url"],
                        "formats": {"markdown": True},
                        "sharedParams": {"mainContentOnly": True},
                    },
                    api_key,
                )
                km = resp.get("key_metadata") or {}
                if km.get("credits_remaining") is not None:
                    credits_remaining = int(km["credits_remaining"])
                md = extract_markdown(resp)
                meta = resp.get("metadata") or {}
                rec = {
                    **item,
                    "title": str(meta.get("title") or item["title"]),
                    "published_at": str(meta.get("publishedTime") or item["published_at"]),
                    "scraped_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
                    "markdown": md[:40000],  # cap huge docs cleanly
                    "credits_remaining": credits_remaining,
                    "error": resp.get("error"),
                }
                if md and not resp.get("error"):
                    scraped_ok += 1
                fh.write(json.dumps(rec, ensure_ascii=False) + "\n")
                fh.flush()
        if (i + args.batch_size) % 20 == 0 or i + args.batch_size >= len(to_scrape):
            print(
                f"[phase2] progress {min(i + args.batch_size, len(to_scrape))}/{len(to_scrape)} "
                f"ok={scraped_ok} credits_remaining={credits_remaining}",
                flush=True,
            )
        if i + args.batch_size < len(to_scrape):
            wait = args.batch_interval - (time.monotonic() - t0)
            if wait > 0:
                time.sleep(wait)

    print(f"[done] searches={len(done_searches)} scraped_ok={scraped_ok} credits_remaining={credits_remaining}", flush=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
