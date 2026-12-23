#!/usr/bin/env python3
"""
Rate-limited Context.dev search runner for grabb.
Executes up to 2 searches per 5 seconds, checkpoints every result to JSONL,
supports safe resume, preserves (query_number, device, url, date) metadata on
every result, outputs a deduplicated URL manifest, and compiles all 300 search
results into one Markdown file.
"""

import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path

API_URL = "https://api.context.dev/v1/search"
BATCH_SIZE = 2
BATCH_INTERVAL_SEC = 5.1

DEVICE_PREFIXES = [
    "Chromecast with Google TV",
    "Sony Bravia Google TV",
    "Hisense Google TV",
    "Nvidia Shield TV",
    "TCL Google TV",
    "onn Google TV",
    "Fire TV Stick 4K Max",
    "Fire TV Stick 4K",
    "Fire TV Stick Lite",
    "Fire TV Cube",
    "Insignia Fire TV",
    "Toshiba Fire TV",
    "Fire OS 7",
    "Fire OS 8",
    "Fire TV",
    "Android TV",
    "Google TV",
    "Xiaomi TV",
    "Mi Box S",
    "Samsung Galaxy Z Flip",
    "Samsung Galaxy Tab",
    "Samsung Galaxy S24",
    "Samsung Galaxy S25",
    "Samsung Galaxy A55",
    "Samsung Galaxy A35",
    "Samsung Galaxy M35",
    "Samsung One UI 6",
    "Samsung One UI 7",
    "Xiaomi HyperOS",
    "Redmi Note 13",
    "Redmi Note 14",
    "Redmi 13C",
    "POCO X6",
    "POCO F6",
    "Xiaomi 14",
    "MIUI 14",
    "HyperOS 2",
    "HyperOS",
    "Samsung",
    "Xiaomi",
    "Android",
]


def infer_device(query: str, section: str) -> str:
    q_low = query.lower()
    for d in DEVICE_PREFIXES:
        if q_low.startswith(d.lower()):
            return d
    for d in DEVICE_PREFIXES:
        if d.lower() in q_low:
            return d
    return section


def canonicalize_url(url: str) -> str:
    url = (url or "").strip()
    if not url:
        return ""
    try:
        p = urllib.parse.urlsplit(url)
        scheme = (p.scheme or "https").lower()
        netloc = p.netloc.lower()
        if netloc.startswith("www."):
            netloc = netloc[4:]
        if netloc in ("old.reddit.com", "np.reddit.com", "m.reddit.com", "amp.reddit.com"):
            netloc = "reddit.com"
        path = re.sub(r"/+$", "", p.path or "")
        # Drop tracking query params
        qs = urllib.parse.parse_qsl(p.query, keep_blank_values=False)
        drop_prefixes = ("utm_", "fbclid", "gclid", "ref", "si", "mc_", "yclid")
        kept = [(k, v) for k, v in qs if not k.lower().startswith(drop_prefixes)]
        query_str = urllib.parse.urlencode(kept)
        return urllib.parse.urlunsplit((scheme, netloc, path, query_str, ""))
    except Exception:
        return url


def load_key(key_file: str) -> str:
    key = Path(key_file).read_text(encoding="utf-8").strip()
    if not key:
        raise RuntimeError("API key file is empty")
    return key


def do_search(query: str, api_key: str, max_retries: int = 4) -> dict:
    payload = json.dumps({"query": query}).encode("utf-8")
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {api_key}",
        "User-Agent": "grabb-collector/1.0",
    }

    for attempt in range(1, max_retries + 1):
        req = urllib.request.Request(API_URL, data=payload, headers=headers, method="POST")
        try:
            with urllib.request.urlopen(req, timeout=30) as resp:
                raw = resp.read().decode("utf-8")
                return json.loads(raw)
        except urllib.error.HTTPError as e:
            body = ""
            try:
                body = e.read().decode("utf-8", errors="replace")[:300]
            except Exception:
                pass
            if e.code in (429, 500, 502, 503, 504) and attempt < max_retries:
                backoff = min(60, 10 * (2 ** (attempt - 1)))
                print(
                    f"[warn] HTTP {e.code} on attempt {attempt}; backing off {backoff}s...",
                    flush=True,
                )
                time.sleep(backoff)
                continue
            return {
                "error": f"HTTP {e.code}: {body}",
                "results": [],
            }
        except Exception as e:
            if attempt < max_retries:
                backoff = min(60, 8 * attempt)
                print(
                    f"[warn] Network error ({type(e).__name__}) attempt {attempt}; backing off {backoff}s...",
                    flush=True,
                )
                time.sleep(backoff)
                continue
            return {
                "error": f"{type(e).__name__}: {e}",
                "results": [],
            }
    return {"error": "max retries exceeded", "results": []}


def compile_outputs(
    queries: list,
    records_by_id: dict,
    md_path: Path,
    dedup_json_path: Path,
) -> None:
    lines = []
    now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    total_results = 0
    errors = 0
    dedup_map = {}

    for q in queries:
        rec = records_by_id.get(q["id"])
        if not rec:
            continue
        if rec.get("error"):
            errors += 1
        device = q.get("device") or infer_device(q["query"], q["section"])
        for rank, r in enumerate(rec.get("results", []), 1):
            total_results += 1
            raw_url = (r.get("url") or "").strip()
            canon = canonicalize_url(raw_url)
            if not canon:
                continue
            pub_date = r.get("published_at") or "unknown"
            domain = urllib.parse.urlsplit(canon).netloc
            if canon not in dedup_map:
                dedup_map[canon] = {
                    "canonical_url": canon,
                    "url": raw_url,
                    "domain": domain,
                    "title": (r.get("title") or "").replace("\n", " ").strip(),
                    "description": (r.get("description") or "").replace("\n", " ").strip(),
                    "published_at": pub_date,
                    "devices": [],
                    "sections": [],
                    "query_numbers": [],
                    "hits": [],
                }
            entry = dedup_map[canon]
            if device not in entry["devices"]:
                entry["devices"].append(device)
            if q["section"] not in entry["sections"]:
                entry["sections"].append(q["section"])
            if q["id"] not in entry["query_numbers"]:
                entry["query_numbers"].append(q["id"])
            entry["hits"].append(
                {
                    "query_number": q["id"],
                    "device": device,
                    "section": q["section"],
                    "rank": rank,
                    "date": pub_date,
                }
            )
            if entry["published_at"] == "unknown" and pub_date != "unknown":
                entry["published_at"] = pub_date
            if len((r.get("description") or "").strip()) > len(entry["description"]):
                entry["description"] = (r.get("description") or "").replace("\n", " ").strip()

    lines.append("# grabb: Compiled Context.dev Search Results (300 Queries)")
    lines.append("")
    lines.append(f"- **Compiled at (UTC):** {now}")
    lines.append(f"- **Total queries executed:** {len(records_by_id)} / {len(queries)}")
    lines.append(f"- **Total raw result entries:** {total_results}")
    lines.append(f"- **Unique deduplicated URLs:** {len(dedup_map)}")
    lines.append(f"- **Failed queries:** {errors}")
    lines.append("")

    current_section = None
    for q in queries:
        if q["section"] != current_section:
            current_section = q["section"]
            lines.append(f"## {current_section}")
            lines.append("")

        device = q.get("device") or infer_device(q["query"], q["section"])
        rec = records_by_id.get(q["id"])
        lines.append(f"### Query #{q['id']} | Device: `{device}` | {q['query']}")
        lines.append("")
        if not rec:
            lines.append("_Not executed._")
            lines.append("")
            continue
        if rec.get("error"):
            lines.append(f"> **Error:** `{rec['error']}`")
            lines.append("")
            continue
        results = rec.get("results") or []
        if not results:
            lines.append("_No results returned._")
            lines.append("")
            continue

        for idx, r in enumerate(results, 1):
            title = (r.get("title") or "Untitled").replace("\n", " ").strip()
            url = (r.get("url") or "").strip()
            desc = (r.get("description") or "").replace("\n", " ").strip()
            pub = r.get("published_at") or "unknown"
            lines.append(
                f"{idx}. **[Q#{q['id']} | {device} | {pub}] [{title}]({url})**"
            )
            lines.append(f"   - URL: `{url}`")
            if desc:
                lines.append(f"   - Snippet: {desc}")
        lines.append("")

    # Deduplicated URL index summary
    ranked = sorted(
        dedup_map.values(),
        key=lambda e: (-len(e["query_numbers"]), e["domain"], e["canonical_url"]),
    )
    lines.append("## Deduplicated URL Index (Sorted by Cross-Query Frequency)")
    lines.append("")
    for e in ranked:
        qnums = ", ".join(str(n) for n in e["query_numbers"][:15])
        if len(e["query_numbers"]) > 15:
            qnums += f" (+{len(e['query_numbers']) - 15} more)"
        devs = ", ".join(e["devices"])
        lines.append(
            f"- **({len(e['query_numbers'])} queries)** [{e['title'] or e['url']}]({e['url']}) | "
            f"Domain: `{e['domain']}` | Date: `{e['published_at']}` | Devices: `{devs}` | Queries: `{qnums}`"
        )
    lines.append("")

    md_path.parent.mkdir(parents=True, exist_ok=True)
    md_path.write_text("\n".join(lines), encoding="utf-8")

    dedup_json_path.parent.mkdir(parents=True, exist_ok=True)
    dedup_json_path.write_text(
        json.dumps(
            {
                "compiled_at": now,
                "total_queries": len(records_by_id),
                "total_raw_results": total_results,
                "unique_url_count": len(ranked),
                "urls": ranked,
            },
            indent=2,
            ensure_ascii=False,
        ),
        encoding="utf-8",
    )


def main() -> int:
    if len(sys.argv) < 6:
        print(
            "Usage: run_searches.py <queries_json> <key_file> <jsonl_out> <md_out> <dedup_json_out> [seed_q1_json]",
            file=sys.stderr,
        )
        return 2

    queries_path = Path(sys.argv[1])
    key_file = sys.argv[2]
    jsonl_path = Path(sys.argv[3])
    md_path = Path(sys.argv[4])
    dedup_json_path = Path(sys.argv[5])
    seed_q1 = Path(sys.argv[6]) if len(sys.argv) > 6 else None

    api_key = load_key(key_file)
    queries = json.loads(queries_path.read_text(encoding="utf-8"))
    for q in queries:
        if not q.get("device"):
            q["device"] = infer_device(q["query"], q["section"])
    queries_path.write_text(json.dumps(queries, indent=2, ensure_ascii=False), encoding="utf-8")

    jsonl_path.parent.mkdir(parents=True, exist_ok=True)

    records_by_id = {}
    if jsonl_path.exists():
        for line in jsonl_path.read_text(encoding="utf-8").splitlines():
            if not line.strip():
                continue
            obj = json.loads(line)
            if not obj.get("error"):
                records_by_id[obj["id"]] = obj

    if 1 not in records_by_id and seed_q1 and seed_q1.exists():
        try:
            d = json.loads(seed_q1.read_text(encoding="utf-8"))
            if d.get("results"):
                rec = {
                    "id": 1,
                    "section": queries[0]["section"],
                    "device": queries[0]["device"],
                    "query": queries[0]["query"],
                    "fetched_at": datetime.now(timezone.utc).isoformat(),
                    "results": d.get("results", []),
                    "key_metadata": d.get("key_metadata"),
                    "request_id": d.get("request_id"),
                }
                records_by_id[1] = rec
                with jsonl_path.open("a", encoding="utf-8") as f:
                    f.write(json.dumps(rec, ensure_ascii=False) + "\n")
                print("[seed] Reused query #1 from prior test result.", flush=True)
        except Exception as e:
            print(f"[warn] Could not reuse seed query #1: {e}", flush=True)

    pending = [q for q in queries if q["id"] not in records_by_id]
    print(
        f"[start] Total={len(queries)}, cached={len(records_by_id)}, pending={len(pending)}",
        flush=True,
    )

    for i in range(0, len(pending), BATCH_SIZE):
        batch = pending[i : i + BATCH_SIZE]
        batch_start = time.monotonic()

        for q in batch:
            resp = do_search(q["query"], api_key)
            rec = {
                "id": q["id"],
                "section": q["section"],
                "device": q["device"],
                "query": q["query"],
                "fetched_at": datetime.now(timezone.utc).isoformat(),
                "results": resp.get("results", []),
                "key_metadata": resp.get("key_metadata"),
                "request_id": resp.get("request_id"),
            }
            if resp.get("error"):
                rec["error"] = resp["error"]
            records_by_id[q["id"]] = rec
            with jsonl_path.open("a", encoding="utf-8") as f:
                f.write(json.dumps(rec, ensure_ascii=False) + "\n")

        done_count = len(records_by_id)
        last_rec = records_by_id[batch[-1]["id"]]
        rem = (last_rec.get("key_metadata") or {}).get("credits_remaining")
        if done_count % 20 == 0 or i + BATCH_SIZE >= len(pending):
            print(
                f"[progress] {done_count}/{len(queries)} done | last=#{batch[-1]['id']} ({batch[-1]['device']}) | credits_remaining={rem}",
                flush=True,
            )
            compile_outputs(queries, records_by_id, md_path, dedup_json_path)

        if i + BATCH_SIZE < len(pending):
            elapsed = time.monotonic() - batch_start
            sleep_for = BATCH_INTERVAL_SEC - elapsed
            if sleep_for > 0:
                time.sleep(sleep_for)

    compile_outputs(queries, records_by_id, md_path, dedup_json_path)
    print(f"[done] Compiled markdown -> {md_path} and dedup JSON -> {dedup_json_path}", flush=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
