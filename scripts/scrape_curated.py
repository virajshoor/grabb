"""Scrape curated URLs serially, with a rolling request limit and resumable JSONL."""
import argparse
import hashlib
import json
import math
import os
import re
import time
from collections import deque
from datetime import datetime, timezone
from http.client import HTTPException
from pathlib import Path
from typing import Any, Deque, Dict, List, Optional, Set, Tuple
from urllib.error import HTTPError
from urllib.request import HTTPRedirectHandler, Request, build_opener

Row = Dict[str, Any]
ENDPOINT = "https://api.context.dev/v1/web/scrape"
VERSION = r"\d{1,2}(?:\.(?:\d+|x))*"
FIRMWARE = re.compile(
    rf"\b(?:(?:Android(?:\s+TV)?|Fire\s*OS|One\s*UI|MIUI|Hyper\s*OS|"
    rf"Oxygen\s*OS|Nothing\s*OS|Color\s*OS|Realme\s*UI|Funtouch\s*OS|Origin\s*OS|Magic\s*OS|Hello\s*UI|"
    rf"EMUI|Harmony\s*OS|Wear\s*OS|Horizon\s*OS|webOS|Tizen|Roku\s*OS|VIDAA|tvOS|iOS)"
    rf"\s*v?{VERSION}(?:\s*/\s*{VERSION})*|Google\s+TV(?:\s*{VERSION})?|"
    r"(?:UTT1|PS7|RS8)[A-Z0-9]*(?:[.\-/][A-Z0-9]+)*)\b", re.I)
FIELDS = ("url", "canonical_url", "source_tier", "devices", "sections", "query_numbers",
          "published_at", "scraped_at", "firmware_mentions", "title")


def firmware_mentions(text: str) -> List[str]:
    found = {}
    for match in FIRMWARE.finditer(text):
        value = " ".join(match[0].split())
        found.setdefault(value.casefold(), value)
    return list(found.values())


class NoRedirect(HTTPRedirectHandler):
    """Never forward the Authorization header to a redirect target."""
    def redirect_request(self, *args: Any, **kwargs: Any) -> None:
        return None


class RateLimit:
    def __init__(self, size: int, interval: float):
        self.starts: Deque[float] = deque(maxlen=size)
        self.interval = interval

    def wait(self) -> None:
        if len(self.starts) == self.starts.maxlen:
            delay = self.starts[0] + self.interval - time.monotonic()
            if delay > 0:
                time.sleep(delay)
        self.starts.append(time.monotonic())


def credits(response: Row) -> Optional[float]:
    metadata = response.get("key_metadata") or {}
    try:
        remaining = float(metadata["credits_remaining"])
    except (KeyError, TypeError, ValueError):
        return None
    return remaining if math.isfinite(remaining) else None


def fetch(url: str, key: str, limiter: RateLimit, reserve: int) -> Tuple[Row, bool]:
    body = {"url": url, "formats": {"markdown": True}, "sharedParams": {"mainContentOnly": True}}
    request = Request(ENDPOINT, data=json.dumps(body).encode(),
                      headers={"Content-Type": "application/json", "Authorization": "Bearer " + key})
    opener = build_opener(NoRedirect())
    for attempt in range(5):
        limiter.wait()
        delay = 2 ** attempt
        try:
            with opener.open(request, timeout=90) as response:
                result = json.load(response)
            if not isinstance(result, dict):
                return {}, True
            remaining = credits(result)
            # Without a balance we cannot safely authorize another paid request.
            return result, remaining is None or remaining <= reserve
        except HTTPError as exc:
            with exc:
                try:
                    error = json.load(exc)
                except (ValueError, OSError, HTTPException):
                    error = {}
                remaining = credits(error) if isinstance(error, dict) else None
                if remaining is not None and remaining <= reserve:
                    return {}, True
                if exc.code != 429 and not 500 <= exc.code < 600:
                    print(f"HTTP {exc.code}")
                    return {}, exc.code in (401, 402, 403)
                retry_after = exc.headers.get("Retry-After", "") if exc.headers else ""
                if retry_after.isdigit():
                    delay = max(delay, int(retry_after))
        except (OSError, HTTPException):
            pass
        except ValueError:
            return {}, True
        if attempt < 4:
            time.sleep(delay)
    return {}, False


def make_record(page: Row, result: Row) -> Optional[Row]:
    markdown = result.get("markdown")
    if isinstance(markdown, dict):
        markdown = markdown.get("data")
    if not isinstance(markdown, str) or not markdown.strip():
        return None
    metadata = result.get("metadata") or {}
    if not isinstance(metadata, dict):
        metadata = {}
    title = str(metadata.get("title") or page.get("title") or "")
    published = metadata.get("publishedTime") or metadata.get("datePublished") or page.get("published_at")
    identifier = hashlib.sha256(page["canonical_url"].encode()).hexdigest()[:16]
    return dict(page, id=identifier, title=title, published_at=published, metadata=metadata,
                scraped_at=datetime.now(timezone.utc).isoformat(), markdown=markdown,
                firmware_mentions=firmware_mentions(title + "\n" + markdown))


def write_markdown(directory: Path, record: Row, repair: bool = False) -> None:
    slug = re.sub("[^a-z0-9]+", "-", record["title"].lower())[:80].strip("-") or "page"
    target = directory / f"{record['id']}_{slug}.md"
    if repair and target.is_file():
        return
    # JSON scalars and flow sequences are valid YAML and escape embedded newlines.
    lines = [f"{key}: {json.dumps(record.get(key), ensure_ascii=False)}" for key in FIELDS]
    temp = target.with_suffix(".md.tmp")
    temp.write_text("\n".join(["---", *lines, "---", "", record["markdown"].strip(), ""]), encoding="utf-8")
    temp.replace(target)


def resume(path: Path, directory: Path) -> Set[str]:
    """Repair missing files and discard only an incomplete final JSONL line."""
    seen = set()
    if not path.exists():
        return seen
    with path.open("rb+") as stream:
        while True:
            start = stream.tell()
            line = stream.readline()
            if not line:
                break
            if not line.strip():
                continue
            try:
                record = json.loads(line)
            except ValueError:
                if line.endswith(b"\n"):
                    raise ValueError(f"Invalid JSONL record at byte {start}") from None
                stream.truncate(start)
                break
            seen.add(record["canonical_url"])
            if record.get("markdown") and record.get("id"):
                write_markdown(directory, record, repair=True)
            if not line.endswith(b"\n"):
                stream.write(b"\n")
                break
    return seen


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    for arg in ("curated_urls_json", "key_file", "scraped_jsonl_out", "scraped_dir_out"):
        parser.add_argument(arg, type=Path)
    parser.add_argument("--max-scrapes", type=int, default=450, help="Total page limit including prior successes")
    parser.add_argument("--batch-size", type=int, default=2)
    parser.add_argument("--batch-interval", type=float, default=5.1)
    parser.add_argument("--min-credits-reserve", type=int, default=50)
    args = parser.parse_args()
    if (args.max_scrapes < 0 or args.batch_size < 1 or args.min_credits_reserve < 0
            or not math.isfinite(args.batch_interval) or args.batch_interval <= 0):
        parser.error("Invalid scrape limit, batch size, interval or reserve")
    output, directory = args.scraped_jsonl_out, args.scraped_dir_out
    if output.resolve() in (args.key_file.resolve(), args.curated_urls_json.resolve()):
        parser.error("Output must be separate from inputs")
    pages = json.loads(args.curated_urls_json.read_text(encoding="utf-8"))["urls"]
    directory.mkdir(parents=True, exist_ok=True)
    output.parent.mkdir(parents=True, exist_ok=True)
    seen = resume(output, directory)
    limiter = RateLimit(args.batch_size, args.batch_interval)
    remaining = args.max_scrapes - len(seen)
    key = None
    failed = saved = 0
    with output.open("a", encoding="utf-8") as stream:
        for page in pages:
            if remaining <= 0:
                break
            canonical = page["canonical_url"]
            if canonical in seen:
                continue
            if key is None:
                key = args.key_file.read_text(encoding="utf-8").strip()
                if not key or not key.isascii() or not key.isprintable() or re.search(r"\s", key):
                    parser.error("Invalid key file")
            seen.add(canonical)
            remaining -= 1
            result, stop = fetch(page["url"], key, limiter, args.min_credits_reserve)
            record = make_record(page, result)
            if record:
                stream.write(json.dumps(record, ensure_ascii=False) + "\n")
                stream.flush()
                os.fsync(stream.fileno())
                write_markdown(directory, record)
                saved += 1
            else:
                failed += 1
                print(f"No markdown saved for rank {page.get('rank', '?')}")
            if stop:
                print("Stopped due to credit reserve, unavailable balance or authorization error.")
                break
    print(f"Saved {saved} pages, {failed} failed.")
    return int(failed > 0)


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except KeyboardInterrupt:
        raise SystemExit(130)
