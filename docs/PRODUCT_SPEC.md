# grabb — Lean v1 Product Specification

> **Positioning:** A local, zero-account MCP server and Agent Skill backed by a conflict-checked SQLite database of verified TV & phone debloat and recovery procedures. Before an AI agent or user runs any ADB command list, `grabb` audits every package against cross-checked evidence, flags disagreements and bootloop reports, emits reversible-only scripts with paired rollback, and closes the loop with live user outcome reports.

This document refines [ARCHITECTURE.md](/Users/viraj/.t3/projects/grabb/docs/ARCHITECTURE.md) into the exact **v1 build spec**. Where the two differ, this spec governs v1 (see [Section 3.6](#36-delta-from-architecturemd-v1-cuts-vs-v2-backlog)).

---

## 0. Current Corpus Snapshot & v1 Scope

Grounded in the existing repo collection setup:

- **Query corpus:** [queries_300.json](/Users/viraj/.t3/projects/grabb/scripts/queries_300.json) — **300 queries** across 5 sections:
  - `Android TV / Google TV`: **80** queries (IDs 1–80)
  - `Fire TV`: **64** queries (IDs 81–144)
  - `Samsung phones`: **72** queries (IDs 145–216)
  - `Xiaomi phones`: **72** queries (IDs 217–288)
  - `Cross-device failures and tools`: **12** queries (IDs 289–300)
- **Runner:** [run_searches.py](/Users/viraj/.t3/projects/grabb/scripts/run_searches.py) writing checkpoints to [raw_searches.jsonl](/Users/viraj/.t3/projects/grabb/data/raw_searches.jsonl). Each result object contains `{ url, title, description, published_at, entities }` inside a query record `{ id, section, device, query, fetched_at, results }`.
- **Observed early sample (first 37 queries):** 370 raw result slots → 223 unique URLs (~6.0 unique/query before filtering). Extrapolating across all 300 queries yields ~1,200–1,800 raw unique URLs before hard drops, **~600–900 candidate URLs** after domain/pattern filtering, and **300–500 fetched real pages** (target sweet spot: **~420**) after deterministic scoring, caps, and post-fetch quality gates.
- **Runtime:** Node.js `>=22.13.0` (`v26.15.0` verified), built-in `node:sqlite` (SQLite `3.55.0`, `ENABLE_FTS5`, WAL, zero native addons), TypeScript strict ESM, `@modelcontextprotocol/sdk` `^1.32.3`, `zod` `^4.6.7`.

### In Scope (v1) vs Out of Scope

| In Scope (v1) | Out of Scope (v1 / Deferred) |
| --- | --- |
| Owner-authorized ADB debloating, ad/telemetry removal, custom launcher replacement, OTA blocking caveats, rollback & bootloop recovery across Android TV, Google TV, Fire TV, Samsung One UI, Xiaomi HyperOS/MIUI, and generic Android | Accounts, login, dashboards, web UI, hosted auth server, billing backend, direct `adb` execution against user devices |
| Conflict detection across independent sources + immediate user outcome feedback loop | Secret dialer/service-menu codes, iOS/webOS/Tizen/Roku/VIDAA/SmartCast, rooting/bootloader unlocking, custom ROMs, DNS blocklists, full modding tools catalog (parked for v2) |
| Legitimate open-source/owner tools referenced in debloat & recovery procedures (e.g., Projectivy, FLauncher, UAD-ng, Shizuku, Canta, CleanYourTV, tv-detox, dumbtv) | Piracy, Widevine/DRM bypass, FRP/Google Lock bypass, carrier SIM unlock, IMEI editing, redistributed copyrighted APKs |

---

## 1. URL Cleaning Rubric

**Pipeline target:** `300 searches` → `~1,200–1,800 raw unique URLs` → **`~600–900 kept unique candidate URLs`** → **`300–500 real fetched pages` (hard floor: 300, target: 420, hard ceiling: 500)**.

### 1.1 Canonicalization & Deduplication Rules

Run before allow/drop matching (extends `canonicalize_url()` in [run_searches.py](/Users/viraj/.t3/projects/grabb/scripts/run_searches.py)):

1. **Scheme & host normalization**
   - Force `https`, lowercase host, strip leading `www.`.
   - `old.reddit.com`, `np.reddit.com`, `m.reddit.com`, `amp.reddit.com`, `sh.reddit.com` → `reddit.com`.
   - `forum.xda-developers.com`, `m.xdaforums.com` → `xdaforums.com`.
   - `m.github.com` → `github.com`.
   - `github.com/<owner>/<repo>/blob/<ref>/<path>` → keep canonical `blob` URL for provenance, and **fetch** the mapped `raw.githubusercontent.com/<owner>/<repo>/<ref>/<path>` when raw text/markdown/JSON is available; dedupe `blob` and `raw` pointing to the same `(owner, repo, ref, path)` into **one** candidate.
   - `m.en.wikipedia.org` → `en.wikipedia.org` (if ever encountered).
2. **Fragment & tracking query stripping**
   - Drop `#fragment` unconditionally (except record `#issuecomment-...` metadata internally if needed, never as a separate URL).
   - Drop exact tracking keys: `fbclid`, `gclid`, `yclid`, `dclid`, `msclkid`, `igshid`, `si`, `ref`, `ref_src`, `ref_url`, `share`, `source`, `s`, `context`, `t`, `feature`, `app`, `amp`, `outputType`, and any key starting with `utm_` or `mc_`. (Note: exact matching avoids over-stripping legitimate keys like `reference`.)
   - Collapse Reddit trailing slug edits: `/r/<sub>/comments/<post_id>/<any_slug>/...` → canonical `/r/<sub>/comments/<post_id>/` (dedupes duplicate links to the same thread).
   - Collapse XDA thread pagination & post anchors: `/t/<slug>.<id>/page-<n>` (for `n >= 2`) and `/post-<id>` → canonical `/t/<slug>.<id>/` (unless a specific page is manually flagged as a curated exception).
   - Strip trailing `/` and collapse repeated slashes in path.
3. **Cross-query metadata merge**
   - When the same canonical URL appears in multiple queries, merge into **one** row keeping:
     - `query_ids[]`, `sections[]`, `devices[]`
     - `best_rank` (lowest 1-based result index across queries)
     - `hit_count` (number of distinct queries returning it)
     - `is_failure_query` (`true` if any matching query matches failure keywords in Section 1.4)
     - `published_at` (latest non-empty date)

### 1.2 Exact KEEP Rules (Domain & Path Allowlist)

Each kept candidate is assigned a `source_tier` (`tier_1`, `tier_2`, `tier_3`, or `conditional`):

#### Tier 1 — Primary Community & Code Repositories (High Trust)
| Domain | Keep Patterns | Drop Within Domain |
| --- | --- | --- |
| `xdaforums.com`, `forum.xda-developers.com` | `/t/...` threads, `/threads/...` guides, XDA forums with ADB/debloat/bootloop/recovery content | `/m/`, `/members/`, `/tags/`, `/search/`, `/find-threads/`, `/whats-new/`, `/forums/` index pages with no thread |
| `github.com` | `/<org>/<repo>` (debloat/launcher/tool repos), `/blob/` package lists/JSON/MD/sh, `/issues/<n>`, `/discussions/<n>`, `/releases/tag/`, `/wiki/` | `/topics/`, `/search`, `/orgs/`, `/sponsors/`, `/stargazers`, `/forks`, `/graphs/`, `/actions`, `/commits` index pages, user profile roots `/<user>` |
| `raw.githubusercontent.com` | `.md`, `.txt`, `.json`, `.csv`, `.sh`, `.ps1`, `.yml` package lists, READMEs, UAD-ng `uad_lists.json` | Binary assets (`.apk`, `.zip`, `.img`, `.exe`) |
| `gist.github.com` | `/<user>/<gist_id>` (ADB command lists, debloat scripts, rollback notes) | `/<user>` profile index, `/discover`, `/search`, `/starred` |
| `reddit.com` | `/r/<allowlisted_sub>/comments/<id>` and `/r/<allowlisted_sub>/wiki/...` | Subreddit roots (`/r/<sub>/`), `/r/<sub>/new`, `/top`, `/hot`, `/search`, `/user/`, `/u/`, `/gallery/` without text |

**Allowlisted Reddit Subreddits (case-insensitive):**
- TV: `androidtv`, `googletv`, `firetv`, `shieldandroidtv`, `bravia`, `tcltvs`, `mibox`, `chromecast`, `hisense`, `sony`, `onngoogletv`, `smarttv`, `cordcutters` (only if ADB/debloat/failure signal matches)
- Phone: `degoogle`, `android`, `androidquestions`, `privacy`, `fossdroid`, `samsunggalaxy`, `galaxys24`, `galaxys25`, `galaxys23`, `galaxytab`, `oneui`, `samsungs24`, `samsungs25`, `xiaomi`, `pocophones`, `redmi`, `hyperos`, `miui`, `lineageos`, `universalandroiddebloater` (plus any other `/r/<sub_name>/comments/` thread **only** if title+description contains both a target device token AND a concrete ADB/package/bootloop token)

#### Tier 2 — Named Technical Blogs, Measured Debloat DBs & Q&A
| Domain | Keep Scope |
| --- | --- |
| `tvbloat.com` | Package lists, risk ratings, device debloat guides |
| `debloattv.com` | Per-device debloat lists and breakage/restore pages |
| `tvdebloat.com` | Package review lists & ADB command guides |
| `aftvnews.com` | Fire TV / Fire OS ADB, launcher, OTA block, breakage news & guides (drop deals/coupon posts) |
| `adbtoolkit.com` | Concrete ADB command guides & package lists |
| `adbkit.com` | Concrete ADB TV/phone debloat guides (observed in raw corpus) |
| `deepwiki.com` | Repo architecture/issue/package docs for debloat tools (e.g., UAD-ng, CleanYourTV) |
| `techdoctoruk.com` | Fire TV / Android TV ADB debloat, launcher & recovery guides (drop piracy/streaming-app promos) |
| `cleanyour.tv`, `tidytv.winkle.dev`, `tvremotely.com` | Focused debloat/undo guides & failure recovery docs (observed in raw corpus; cap 4 pages/domain) |
| `avsforum.com` | `/threads/...` technical owner threads covering TV firmware/ADB/debloat/bootloop issues |
| `android.stackexchange.com` | `/questions/<id>/...` ADB, `pm disable-user`, bootloop recovery answers |
| `stackoverflow.com` | `/questions/<id>/...` only if ADB/package-manager/Android TV/Fire OS failure signal matches |

#### Tier 3 — Official OEM / Platform Recovery Docs (Narrow Verification Only)
- `support.google.com`, `support.tcl.com`, `sony.com` (support paths), `samsung.com` (support paths), `mi.com` (support/community paths), `amazon.com/gp/help/` (ONLY help/factory-reset/recovery docs — NEVER store pages).
- Kept **strictly** for verifying official factory-reset / Safe Mode / recovery steps and OS version details. Capped aggressively (see Section 1.5).

#### Conditional Keep (Strict Concrete-Signal Gate)
Allowed **ONLY** if `title + description` matches **at least one** concrete technical pattern (`CONCRETE_SIGNAL_RE`) **AND** fails **every** fluff pattern (`FLUFF_RE`):

- Conditional domains: `troypoint.com`, `xda-developers.com`, `howtogeek.com`, `droidwin.com`, `androidauthority.com`, `velmo.one`, `cleanyourtv.com`, `saferooting.com`, `medium.com`, `dev.to`, `substack.com`, `techpp.app`.
- **`CONCRETE_SIGNAL_RE`** (case-insensitive):
  - `\b(pm\s+(disable-user|uninstall|enable|hide|clear|list\s+packages))\b`
  - `\b(cmd\s+package\s+install-existing)\b`
  - `\b(com\.[a-z][a-z0-9_]*\.[a-z0-9_.]+)\b` (real Android package ID)
  - `\b(adb\s+shell|bootloop|soft[- ]?brick|hard[- ]?brick|factory\s+reset\s+loop|won'?t\s+boot|black\s+screen|launcher\s+crash|broke\s+(wifi|wi-fi|cast|voice|remote|cec|hdmi|notifications|ota|play\s+store))\b`
  - `\b(safe[- ]to[- ]disable|debloat\s+list|package\s+list|packages\s+to\s+remove|never\s+(disable|remove|uninstall))\b`
- **`FLUFF_RE`** (disqualifies conditional domains):
  - `\b(best\s+\d+|top\s+\d+\s+apps?|buyer'?s?\s+guide|price\s+drop|deal|coupon|discount|black\s+friday|prime\s+day|review:|hands[- ]on|vs\.?\s+|unboxing|spec\s+sheet|rumors?|leaked|wallpaper|ringtone|free\s+movies|iptv|jailbreak\s+firestick\s+kodi)\b`

*(For `troypoint.com`, `howtogeek.com`, and `droidwin.com`, also require at least one concrete ADB package ID or `pm disable-user` / `pm uninstall` snippet in the fetched page body during post-fetch QA; otherwise drop the fetched page.)*

### 1.3 Exact DROP Rules (Hard Denylist & Path Filters)

Drop unconditionally **before** scoring (zero exceptions unless explicitly listed under Tier 3 above):

1. **Generic SEO listicles & AI content farms:**
   - `makeuseof.com`, `techradar.com`, `tomsguide.com`, `beebom.com`, `gadgetstouse.com`, `guidingtech.com`, `ytechb.com`, `getdroidtips.com`, `thedroidguy.com`, `cnet.com`, `zdnet.com`, `pcmag.com`, `lifewire.com`, `digitaltrends.com`, `bgr.com`, `slashgear.com`, `androidpolice.com` (news fluff), `androidcentral.com` (news fluff), `9to5google.com` (news fluff), `sammobile.com` (news fluff unless concrete package list? Drop in v1; XDA/Reddit/GitHub cover One UI), `xiaomitime.com`, `en.androidguias.com`, `androidguias.com`, `tvcomparepro.com`, `appitika.com`, `blog.csdn.net`, `csdn.net`, `tbreak.com`, `wccftech.com`, `gadgets360.com`, `91mobiles.com`, `smartprix.com`, `indiatoday.in`, `indiatimes.com`, `mashable.com`, `businessinsider.com`, `forbes.com`, `theverge.com`, `engadget.com`, `wired.com`.
   - Default-drop `howtogeek.com`, `droidwin.com`, `troypoint.com`, `medium.com`, `dev.to`, `xda-developers.com` **whenever** they fail the Conditional Concrete-Signal Gate in Section 1.2.
2. **Social, Q&A noise & untranscribed video:**
   - `pinterest.*`, `quora.com`, `tiktok.com`, `facebook.com`, `m.facebook.com`, `instagram.com`, `threads.net`, `x.com`, `twitter.com`, `linkedin.com`, `tumblr.com`, `discord.com`, `t.me`, `telegram.org`, `snapchat.com`, `vk.com`.
   - `youtube.com` (`/watch`, `/shorts`, `/results`, `/channel/`, `/@`, `/playlist`), `m.youtube.com`, `youtu.be`, `vimeo.com`, `dailymotion.com` — **dropped unless a verified transcript file is already attached in `data/raw/`**.
3. **E-commerce, stores, affiliates & download portals:**
   - `amazon.*` (all paths **except** `/gp/help/`), `bestbuy.com`, `walmart.com`, `target.com`, `costco.com`, `ebay.*`, `aliexpress.com`, `alibaba.com`, `temu.com`, `shein.com`, `newegg.com`, `flipkart.com`, `shopee.*`, `lazada.*`, `mercadolibre.*`, `argos.co.uk`, `currys.co.uk`, `rtings.com` (great TV reviews, wrong domain for ADB packages).
   - APK/download mirrors & sketchy sites: `apkpure.com`, `apkmirror.com`, `apkcombo.com`, `uptodown.com`, `softonic.com`, `cnet.com/downloads`, `filehippo.com`, `malavida.com`.
4. **Duplicate pagination, tags, archives, auth & binary paths (all domains):**
   - Path regexes: `/(tag|tags|category|categories|topic|topics|author|authors|user|users|member|members|archive|archives|page/\d+|feed|rss|sitemap|login|signin|signup|register|privacy|terms|cookie|contact|about|advertise|deals?|coupons?|shop|store|cart|checkout)(/|$)`
   - File extensions: `\.(pdf|apk|xapk|apks|zip|tar|gz|7z|rar|exe|dmg|pkg|msi|img|bin|iso|mp4|webm|mov|jpg|jpeg|png|webp|gif|svg)(\?|$)`
   - Pagination query params: `[?&](page|paged|p|start|offset)=([2-9]|\d{2,})(&|$)`
   - Non-English spam/auto-translate subdomains or paths: `/(zh|ru|pt|es|fr|de|it|pl|tr|vi|id|th|ja|ko|ar|hi)/` **unless** on `github.com`/`xdaforums.com`/`reddit.com` (avoid dropping repos or threads with coincidental folders).
   - Piracy/out-of-scope keywords in URL slug or title: `iptv|free-cable|cracked|mod-apk|widevine-bypass|frp-bypass|imei-repair|sim-unlock`.

### 1.4 Deterministic Scoring Rubric (0–100, Clamp `[0, 100]`)

Every surviving candidate URL gets a deterministic integer score computed solely from its merged search metadata (`url`, `title`, `description`, `published_at`, `hit_count`, `best_rank`, `query_ids`, `section`, `device`):

| Component | Rule | Points |
| --- | --- | ---: |
| **Source Authority** | Tier 1 (`github.com`/`raw.githubusercontent.com`/`gist.github.com`, `xdaforums.com`, allowlisted `reddit.com` comments/wiki) | `+30` |
| | Tier 2 (`tvbloat.com`, `debloattv.com`, `tvdebloat.com`, `aftvnews.com`, `adbtoolkit.com`, `deepwiki.com`, `techdoctoruk.com`, `adbkit.com`, `cleanyour.tv`, `tidytv.winkle.dev`, `tvremotely.com`, `avsforum.com`, `android.stackexchange.com`) | `+24` |
| | Tier 3 (Official OEM support/recovery docs) | `+12` |
| | Conditional domain (passed Concrete-Signal Gate) | `+10` |
| **Evidence Signal** *(stackable, max +30)* | Mentions concrete package ID (`com\.\w+\.\w+`) in URL/title/desc | `+12` |
| | Mentions `pm disable-user` / `pm uninstall` / `cmd package` / `adb shell` / `debloat list` / `package list` | `+10` |
| | GitHub `/issues/`, `/discussions/`, `gist.github.com`, or `uad_lists.json` / `.sh` / `.json` list path | `+8` |
| **Failure / Breakage Priority Boost** *(stackable, max +25)* | Failure keywords in title/desc/URL: `bootloop`, `brick`, `bricked`, `softbrick`, `unbrick`, `won't boot`, `stuck on logo`, `black screen`, `recovery`, `fastboot`, `undo`, `rollback`, `restore` | `+15` |
| | Specific breakage keywords: `broke`, `broken`, `breaks`, `crash`, `freezing`, `wifi`, `wi-fi`, `hdmi`, `cec`, `remote`, `voice`, `cast`, `launcher`, `setupwraith`, `ota`, `notifications`, `play integrity`, `banking`, `safetynet`, `fingerprint`, `nfc` | `+10` |
| | Originated from a Cross-device failure query (IDs 289–300) or query containing `broke`/`bootloop`/`brick`/`issues`/`risks` | `+5` *(counts toward +25 cap)* |
| **Search Consensus** | `best_rank <= 3` (`+6`), else `best_rank <= 6` (`+3`) | `+0..6` |
| | `hit_count >= 3` (`+6`), `hit_count == 2` (`+3`) | `+0..6` |
| **Freshness** | `published_at` in `2025–2026` (`+6`), `2023–2024` (`+3`), `2021–2022` (`+1`), older than `2021` (`-4`), missing (`0`) | `-4..+6` |
| **Penalties** | Title/desc mentions generic `overview` / `what is` / `review` without package ID | `-8` |
| | URL is a generic brand/platform hub rather than a specific model/issue/list | `-6` |

**Minimum fetch score:** `>= 40` (fallback floor `>= 32` only if a section or failure bucket is below its quota floor).

### 1.5 Section Quotas, Failure Guarantee & Domain Caps (Target: 420 Pages)

Deterministic greedy selection in **three passes** guarantees balanced coverage and prioritizes failure/bootloop/breakage evidence alongside package lists:

| Section (matches `queries_300.json`) | Search Queries | Floor | Target Cap | Min Failure/Recovery Share |
| --- | ---: | ---: | ---: | ---: |
| `Android TV / Google TV` | 80 | 80 | **115** | `>= 35%` (≥40 pages) |
| `Fire TV` | 64 | 65 | **90** | `>= 35%` (≥32 pages) |
| `Samsung phones` | 72 | 65 | **90** | `>= 30%` (≥27 pages) |
| `Xiaomi phones` | 72 | 65 | **90** | `>= 30%` (≥27 pages) |
| `Cross-device failures and tools` | 12 | 25 | **35** | `>= 80%` (≥28 pages) |
| **Total** | **300** | **300** | **420** *(hard ceiling: **500**)* | **≥154 failure/recovery pages (~37%)** |

**Hard diversity caps (prevent single-site dominance):**
- **Per-domain cap:**
  - `github.com` + `raw.githubusercontent.com` + `gist.github.com` combined: max **110** pages (max **8** pages per single `<owner>/<repo>` except max **15** issues for flagship repos like `CleanYourTV`, `tv-detox`, `dumbtv`, `universal-android-debloater-next-generation`).
  - `reddit.com`: max **110** pages (max **25** pages per single subreddit).
  - `xdaforums.com`: max **90** pages.
  - Any Tier 2 domain (e.g., `debloattv.com`, `tvbloat.com`, `aftvnews.com`): max **25** pages each (max **4** pages each for `cleanyour.tv`, `tidytv.winkle.dev`, `tvremotely.com`).
  - Any Tier 3 OEM domain: max **6** pages each (max **20** total across Tier 3).
  - Any Conditional domain: max **10** pages each (max **40** total across all Conditional domains).
- **Per-device cap:** Max **18** pages per exact `device` value (so popular models like `Fire TV Stick 4K` don't starve `Insignia Fire TV` or `POCO F6`).

**Three-pass selection algorithm:**
1. **Pass 1 (Failure & Breakage Lock-in):** For each section, select top-scoring candidates with `failure_boost > 0` up to `min_failure_share`, respecting per-domain and per-device caps.
2. **Pass 2 (Package List & Procedure Balance):** For each section, guarantee up to **2** top-scoring non-failure package-list/guide URLs per distinct `device` value, then fill remaining section quota by descending score (tie-break: `source_tier` asc, `hit_count` desc, `published_at` desc, canonical URL asc for 100% determinism).
3. **Pass 3 (Overflow Buffer):** Reserve a ranked waitlist of next-best **150** URLs (`reserve_manifest.jsonl`) to backfill slots lost during fetching (HTTP 404/403/timeout/thin page), stopping cleanly once **300–500 real valid pages** are stored.

### 1.6 Post-Fetch Real-Page Quality Gates

A fetched URL counts toward the 300–500 real-page corpus **only if**:
- HTTP `200`, text/markdown/JSON/HTML readable body `>= 400` stripped characters (exceptions: concise GitHub issue comments or raw package lists `>= 150` chars if they contain `>= 3` package IDs).
- Not a soft-404, GDPR interstitial, login wall, paywall, or anti-bot/CAPTCHA challenge. *(If a page is gated by a login wall or CAPTCHA, skip it and pull from the reserve waitlist — never attempt to bypass it.)*
- Body hash dedupe: normalized text SHA-256 unique (and drop near-duplicates with token Jaccard similarity `>= 0.90` against an already-kept higher-tier page, keeping the higher-trust original source — prevents syndicated list clones from creating fake consensus votes).
- Conditional domain verification: confirm body actually contains at least one concrete package ID (`com.*.*`) or `pm disable-user`/`pm uninstall` command.

---

## 2. Strict Extracted Record Schema (SQLite `node:sqlite` + FTS5)

Every verified procedure is **one structured record** (never prose essays). All tables live in `data/grabb.db` using built-in `node:sqlite` (`PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;`).

### 2.1 Canonical Enumerations

- **`platform`**: `'android_tv' | 'google_tv' | 'fire_tv' | 'samsung_oneui' | 'xiaomi_hyperos' | 'android_generic'`
- **`method`**: `'adb_disable' | 'adb_uninstall_user0' | 'launcher_replace' | 'ota_block' | 'ad_telemetry_removal' | 'rollback' | 'recovery'`
- **`risk_level` (and `effective_risk`)**: `'safe' | 'caution' | 'risky' | 'conflict_flagged' | 'do_not_touch'`
  - Severity rank (monotonic for escalation): `safe (1) < caution (2) < risky (3) < conflict_flagged (4) < do_not_touch (5)`
- **`verdict` (in `package_evidence`)**: `'safe' | 'caution' | 'never_touch' | 'causes_bootloop' | 'breaks_feature'`
- **`conflict_status` (in `package_consensus`)**: `'settled_safe' | 'settled_risky' | 'settled_do_not_touch' | 'unresolved_conflict' | 'single_source_unverified'`
- **`source_type`**: `'github_list' | 'github_issue' | 'xda_thread' | 'reddit_thread' | 'reddit_wiki' | 'measured_db' | 'tech_blog' | 'oem_doc' | 'qa_thread'`
- **`outcome` (in `user_reports`)**: `'worked' | 'broke_something' | 'bricked'`
- **`device_scope`**: lowercase canonical slug (e.g. `'tcl_google_tv'`, `'fire_tv_stick_4k_max'`, `'samsung_galaxy_s24'`, `'xiaomi_hyperos'`), or `'all'` (never `NULL`) for platform-wide entries so SQLite `UNIQUE` constraints always deduplicate reliably.

### 2.2 Canonical SQLite DDL (`v1`)

```sql
-- ============================================================================
-- grabb v1 Lean Schema (node:sqlite / SQLite >= 3.38 with FTS5 + JSON1)
-- ============================================================================

CREATE TABLE IF NOT EXISTS schema_migrations (
  version     INTEGER PRIMARY KEY,
  applied_at  TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  description TEXT    NOT NULL
);

-- 1. Canonical devices & alias resolver (powers free `identify_device`)
CREATE TABLE IF NOT EXISTS devices (
  id                   INTEGER PRIMARY KEY AUTOINCREMENT,
  device_scope         TEXT    NOT NULL UNIQUE,               -- e.g. 'fire_tv_stick_4k_max'
  display_name         TEXT    NOT NULL,                      -- e.g. 'Fire TV Stick 4K Max'
  brand                TEXT    NOT NULL,                      -- e.g. 'amazon', 'tcl', 'samsung', 'xiaomi'
  platform             TEXT    NOT NULL CHECK (platform IN (
                         'android_tv', 'google_tv', 'fire_tv',
                         'samsung_oneui', 'xiaomi_hyperos', 'android_generic'
                       )),
  aliases_json         TEXT    NOT NULL DEFAULT '[]'
                       CHECK (json_valid(aliases_json) AND json_type(aliases_json) = 'array'),
  firmware_families_json TEXT  NOT NULL DEFAULT '[]'
                       CHECK (json_valid(firmware_families_json) AND json_type(firmware_families_json) = 'array'),
  pitfalls_json        TEXT    NOT NULL DEFAULT '[]'
                       CHECK (json_valid(pitfalls_json) AND json_type(pitfalls_json) = 'array'),
  updated_at           TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

-- 2. Provenance ledger for fetched real pages (deduped URL + body hash)
CREATE TABLE IF NOT EXISTS sources (
  url              TEXT    PRIMARY KEY,                       -- canonicalized URL
  domain           TEXT    NOT NULL,
  source_type      TEXT    NOT NULL CHECK (source_type IN (
                     'github_list', 'github_issue', 'xda_thread', 'reddit_thread',
                     'reddit_wiki', 'measured_db', 'tech_blog', 'oem_doc', 'qa_thread'
                   )),
  trust_weight     REAL    NOT NULL CHECK (trust_weight > 0 AND trust_weight <= 2.0),
  title            TEXT    NOT NULL DEFAULT '',
  published_date   TEXT    NOT NULL DEFAULT '',               -- ISO YYYY-MM-DD or ''
  fetched_at       TEXT    NOT NULL DEFAULT '',
  body_sha256      TEXT    NOT NULL DEFAULT '',
  section          TEXT    NOT NULL DEFAULT '',
  syndication_group TEXT   NOT NULL DEFAULT ''                -- shared hash/id collapses copied mirrors
);

-- 3. Structured verified procedures (ONE record per procedure, NOT prose)
CREATE TABLE IF NOT EXISTS procedures (
  id                         INTEGER PRIMARY KEY AUTOINCREMENT,
  slug                       TEXT    NOT NULL UNIQUE,         -- e.g. 'fire-tv-stick-4k-max-fos8-adb-disable'
  device                     TEXT    NOT NULL,                -- display name e.g. 'Fire TV Stick 4K Max'
  device_scope               TEXT    NOT NULL DEFAULT 'all',  -- canonical slug or 'all'
  platform                   TEXT    NOT NULL CHECK (platform IN (
                               'android_tv', 'google_tv', 'fire_tv',
                               'samsung_oneui', 'xiaomi_hyperos', 'android_generic'
                             )),
  firmware_range             TEXT    NOT NULL DEFAULT 'unspecified', -- e.g. 'Fire OS 8.1.x', 'One UI 6.1-7.0'
  method                     TEXT    NOT NULL CHECK (method IN (
                               'adb_disable', 'adb_uninstall_user0', 'launcher_replace',
                               'ota_block', 'ad_telemetry_removal', 'rollback', 'recovery'
                             )),
  packages_to_disable_json   TEXT    NOT NULL DEFAULT '[]'
                             CHECK (json_valid(packages_to_disable_json) AND json_type(packages_to_disable_json) = 'array'),
  packages_never_to_touch_json TEXT  NOT NULL DEFAULT '[]'
                             CHECK (json_valid(packages_never_to_touch_json) AND json_type(packages_never_to_touch_json) = 'array'),
  risk_level                 TEXT    NOT NULL CHECK (risk_level IN (
                               'safe', 'caution', 'risky', 'conflict_flagged', 'do_not_touch'
                             )),
  rollback_steps_json        TEXT    NOT NULL DEFAULT '[]'
                             CHECK (json_valid(rollback_steps_json) AND json_type(rollback_steps_json) = 'array'),
  known_breakages_json       TEXT    NOT NULL DEFAULT '[]'
                             CHECK (json_valid(known_breakages_json) AND json_type(known_breakages_json) = 'array'),
  source_links_json          TEXT    NOT NULL DEFAULT '[]'
                             CHECK (json_valid(source_links_json) AND json_type(source_links_json) = 'array'),
  last_verified_date         TEXT    NOT NULL DEFAULT '',     -- ISO YYYY-MM-DD
  confidence_score           REAL    NOT NULL DEFAULT 0.0 CHECK (confidence_score >= 0.0 AND confidence_score <= 1.0),
  origin                     TEXT    NOT NULL DEFAULT 'curated' CHECK (origin IN ('curated', 'user')),
  updated_at                 TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

-- 4. Atomic per-source package verdicts (1 vote per canonical source per scope)
CREATE TABLE IF NOT EXISTS package_evidence (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  package_id     TEXT    NOT NULL,                            -- validated against PackageIdRegex
  device         TEXT    NOT NULL DEFAULT 'All',              -- human label
  device_scope   TEXT    NOT NULL DEFAULT 'all',              -- canonical slug or 'all'
  platform       TEXT    NOT NULL CHECK (platform IN (
                   'android_tv', 'google_tv', 'fire_tv',
                   'samsung_oneui', 'xiaomi_hyperos', 'android_generic'
                 )),
  firmware_hint  TEXT    NOT NULL DEFAULT 'unspecified',
  verdict        TEXT    NOT NULL CHECK (verdict IN (
                   'safe', 'caution', 'never_touch', 'causes_bootloop', 'breaks_feature'
                 )),
  breaks_what    TEXT    NOT NULL DEFAULT '',
  source_url     TEXT    NOT NULL REFERENCES sources(url) ON UPDATE CASCADE,
  source_type    TEXT    NOT NULL CHECK (source_type IN (
                   'github_list', 'github_issue', 'xda_thread', 'reddit_thread',
                   'reddit_wiki', 'measured_db', 'tech_blog', 'oem_doc', 'qa_thread'
                 )),
  source_date    TEXT    NOT NULL DEFAULT '',                 -- ISO YYYY-MM-DD or ''
  excerpt        TEXT    NOT NULL DEFAULT '',                 -- short verbatim evidence (<= 400 chars)
  UNIQUE (package_id, platform, device_scope, source_url)
);

-- 5. Materialized consensus per (package_id, platform, device_scope)
CREATE TABLE IF NOT EXISTS package_consensus (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  package_id            TEXT    NOT NULL,
  platform              TEXT    NOT NULL CHECK (platform IN (
                          'android_tv', 'google_tv', 'fire_tv',
                          'samsung_oneui', 'xiaomi_hyperos', 'android_generic'
                        )),
  device_scope          TEXT    NOT NULL DEFAULT 'all',
  conflict_status       TEXT    NOT NULL CHECK (conflict_status IN (
                          'settled_safe', 'settled_risky', 'settled_do_not_touch',
                          'unresolved_conflict', 'single_source_unverified'
                        )),
  effective_risk        TEXT    NOT NULL CHECK (effective_risk IN (
                          'safe', 'caution', 'risky', 'conflict_flagged', 'do_not_touch'
                        )),
  distinct_source_count INTEGER NOT NULL DEFAULT 0,
  safe_source_count     INTEGER NOT NULL DEFAULT 0,
  caution_source_count  INTEGER NOT NULL DEFAULT 0,           -- 'caution' + 'breaks_feature'
  hard_neg_source_count INTEGER NOT NULL DEFAULT 0,           -- 'never_touch' + 'causes_bootloop'
  bootloop_source_count INTEGER NOT NULL DEFAULT 0,           -- 'causes_bootloop' only
  user_worked_count     INTEGER NOT NULL DEFAULT 0,
  user_broke_count      INTEGER NOT NULL DEFAULT 0,
  user_bricked_count    INTEGER NOT NULL DEFAULT 0,
  weighted_score        REAL    NOT NULL DEFAULT 0.0,         -- >0 favors safe, <0 favors unsafe
  dominant_breaks_what  TEXT    NOT NULL DEFAULT '',
  conflict_summary_json TEXT    NOT NULL DEFAULT '{}'
                        CHECK (json_valid(conflict_summary_json) AND json_type(conflict_summary_json) = 'object'),
  resolution_reason     TEXT    NOT NULL DEFAULT '',
  last_recomputed_at    TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  UNIQUE (package_id, platform, device_scope)
);

-- 6. Real-world user outcome reports (ALWAYS free feedback moat)
CREATE TABLE IF NOT EXISTS user_reports (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at          TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  device              TEXT    NOT NULL,
  device_scope        TEXT    NOT NULL DEFAULT 'all',
  platform            TEXT    NOT NULL CHECK (platform IN (
                        'android_tv', 'google_tv', 'fire_tv',
                        'samsung_oneui', 'xiaomi_hyperos', 'android_generic'
                      )),
  firmware            TEXT    NOT NULL DEFAULT 'unspecified',
  procedure_slug      TEXT    NULL REFERENCES procedures(slug) ON DELETE SET NULL,
  package_ids_json    TEXT    NOT NULL
                      CHECK (json_valid(package_ids_json) AND json_type(package_ids_json) = 'array'),
  outcome             TEXT    NOT NULL CHECK (outcome IN ('worked', 'broke_something', 'bricked')),
  breakage_details    TEXT    NOT NULL DEFAULT '',
  recovery_steps_used TEXT    NOT NULL DEFAULT '',
  reporter_hash       TEXT    NOT NULL DEFAULT ''             -- optional salted anonymous SHA-256
);

-- Secondary indexes
CREATE INDEX IF NOT EXISTS idx_devices_plat_brand     ON devices(platform, brand);
CREATE INDEX IF NOT EXISTS idx_proc_plat_scope_risk   ON procedures(platform, device_scope, risk_level);
CREATE INDEX IF NOT EXISTS idx_proc_method            ON procedures(method);
CREATE INDEX IF NOT EXISTS idx_ev_pkg_plat_scope      ON package_evidence(package_id, platform, device_scope);
CREATE INDEX IF NOT EXISTS idx_ev_verdict             ON package_evidence(verdict);
CREATE INDEX IF NOT EXISTS idx_cons_plat_scope_status ON package_consensus(platform, device_scope, conflict_status);
CREATE INDEX IF NOT EXISTS idx_cons_effective_risk    ON package_consensus(effective_risk);
CREATE INDEX IF NOT EXISTS idx_reports_scope_outcome  ON user_reports(platform, device_scope, outcome, created_at);
CREATE INDEX IF NOT EXISTS idx_reports_reporter       ON user_reports(reporter_hash, created_at);

-- ============================================================================
-- FTS5 External-Content Virtual Tables + Sync Triggers
-- ============================================================================

CREATE VIRTUAL TABLE IF NOT EXISTS devices_fts USING fts5(
  device_scope, display_name, brand, platform, aliases_json, firmware_families_json,
  content='devices', content_rowid='id', tokenize='porter unicode61'
);

CREATE VIRTUAL TABLE IF NOT EXISTS procedures_fts USING fts5(
  slug, device, platform, firmware_range, method,
  packages_to_disable_json, packages_never_to_touch_json, known_breakages_json,
  content='procedures', content_rowid='id', tokenize='porter unicode61'
);

CREATE VIRTUAL TABLE IF NOT EXISTS package_consensus_fts USING fts5(
  package_id, platform, device_scope, dominant_breaks_what, resolution_reason,
  content='package_consensus', content_rowid='id', tokenize='porter unicode61'
);

CREATE VIRTUAL TABLE IF NOT EXISTS package_consensus_trigram_fts USING fts5(
  package_id, dominant_breaks_what,
  content='package_consensus', content_rowid='id', tokenize='trigram'
);

-- Devices FTS triggers
CREATE TRIGGER IF NOT EXISTS trg_devices_ai AFTER INSERT ON devices BEGIN
  INSERT INTO devices_fts(rowid, device_scope, display_name, brand, platform, aliases_json, firmware_families_json)
  VALUES (new.id, new.device_scope, new.display_name, new.brand, new.platform, new.aliases_json, new.firmware_families_json);
END;
CREATE TRIGGER IF NOT EXISTS trg_devices_ad AFTER DELETE ON devices BEGIN
  INSERT INTO devices_fts(devices_fts, rowid, device_scope, display_name, brand, platform, aliases_json, firmware_families_json)
  VALUES ('delete', old.id, old.device_scope, old.display_name, old.brand, old.platform, old.aliases_json, old.firmware_families_json);
END;
CREATE TRIGGER IF NOT EXISTS trg_devices_au AFTER UPDATE ON devices BEGIN
  INSERT INTO devices_fts(devices_fts, rowid, device_scope, display_name, brand, platform, aliases_json, firmware_families_json)
  VALUES ('delete', old.id, old.device_scope, old.display_name, old.brand, old.platform, old.aliases_json, old.firmware_families_json);
  INSERT INTO devices_fts(rowid, device_scope, display_name, brand, platform, aliases_json, firmware_families_json)
  VALUES (new.id, new.device_scope, new.display_name, new.brand, new.platform, new.aliases_json, new.firmware_families_json);
END;

-- Procedures FTS triggers
CREATE TRIGGER IF NOT EXISTS trg_proc_ai AFTER INSERT ON procedures BEGIN
  INSERT INTO procedures_fts(rowid, slug, device, platform, firmware_range, method, packages_to_disable_json, packages_never_to_touch_json, known_breakages_json)
  VALUES (new.id, new.slug, new.device, new.platform, new.firmware_range, new.method, new.packages_to_disable_json, new.packages_never_to_touch_json, new.known_breakages_json);
END;
CREATE TRIGGER IF NOT EXISTS trg_proc_ad AFTER DELETE ON procedures BEGIN
  INSERT INTO procedures_fts(procedures_fts, rowid, slug, device, platform, firmware_range, method, packages_to_disable_json, packages_never_to_touch_json, known_breakages_json)
  VALUES ('delete', old.id, old.slug, old.device, old.platform, old.firmware_range, old.method, old.packages_to_disable_json, old.packages_never_to_touch_json, old.known_breakages_json);
END;
CREATE TRIGGER IF NOT EXISTS trg_proc_au AFTER UPDATE ON procedures BEGIN
  INSERT INTO procedures_fts(procedures_fts, rowid, slug, device, platform, firmware_range, method, packages_to_disable_json, packages_never_to_touch_json, known_breakages_json)
  VALUES ('delete', old.id, old.slug, old.device, old.platform, old.firmware_range, old.method, old.packages_to_disable_json, old.packages_never_to_touch_json, old.known_breakages_json);
  INSERT INTO procedures_fts(rowid, slug, device, platform, firmware_range, method, packages_to_disable_json, packages_never_to_touch_json, known_breakages_json)
  VALUES (new.id, new.slug, new.device, new.platform, new.firmware_range, new.method, new.packages_to_disable_json, new.packages_never_to_touch_json, new.known_breakages_json);
END;

-- Package consensus FTS + trigram triggers
CREATE TRIGGER IF NOT EXISTS trg_cons_ai AFTER INSERT ON package_consensus BEGIN
  INSERT INTO package_consensus_fts(rowid, package_id, platform, device_scope, dominant_breaks_what, resolution_reason)
  VALUES (new.id, new.package_id, new.platform, new.device_scope, new.dominant_breaks_what, new.resolution_reason);
  INSERT INTO package_consensus_trigram_fts(rowid, package_id, dominant_breaks_what)
  VALUES (new.id, new.package_id, new.dominant_breaks_what);
END;
CREATE TRIGGER IF NOT EXISTS trg_cons_ad AFTER DELETE ON package_consensus BEGIN
  INSERT INTO package_consensus_fts(package_consensus_fts, rowid, package_id, platform, device_scope, dominant_breaks_what, resolution_reason)
  VALUES ('delete', old.id, old.package_id, old.platform, old.device_scope, old.dominant_breaks_what, old.resolution_reason);
  INSERT INTO package_consensus_trigram_fts(package_consensus_trigram_fts, rowid, package_id, dominant_breaks_what)
  VALUES ('delete', old.id, old.package_id, old.dominant_breaks_what);
END;
CREATE TRIGGER IF NOT EXISTS trg_cons_au AFTER UPDATE ON package_consensus BEGIN
  INSERT INTO package_consensus_fts(package_consensus_fts, rowid, package_id, platform, device_scope, dominant_breaks_what, resolution_reason)
  VALUES ('delete', old.id, old.package_id, old.platform, old.device_scope, old.dominant_breaks_what, old.resolution_reason);
  INSERT INTO package_consensus_trigram_fts(package_consensus_trigram_fts, rowid, package_id, dominant_breaks_what)
  VALUES ('delete', old.id, old.package_id, old.dominant_breaks_what);
  INSERT INTO package_consensus_fts(rowid, package_id, platform, device_scope, dominant_breaks_what, resolution_reason)
  VALUES (new.id, new.package_id, new.platform, new.device_scope, new.dominant_breaks_what, new.resolution_reason);
  INSERT INTO package_consensus_trigram_fts(rowid, package_id, dominant_breaks_what)
  VALUES (new.id, new.package_id, new.dominant_breaks_what);
END;
```

### 2.3 JSON Column Shapes

```json
// procedures.packages_to_disable_json
[
  {
    "package_id": "com.amazon.device.metrics",
    "category": "telemetry",
    "recommended_cmd": "pm disable-user --user 0 com.amazon.device.metrics",
    "rollback_cmd": "pm enable --user 0 com.amazon.device.metrics",
    "notes": "Stops device metrics upload; Prime Video unaffected on Fire OS 7.6.x"
  }
]

// procedures.packages_never_to_touch_json
[
  {
    "package_id": "com.google.android.tungsten.setupwraith",
    "reason": "causes_bootloop",
    "breaks_what": "Home button and initial setup loop after reboot on Google TV 12-14",
    "source_urls": ["https://github.com/example/repo/issues/42"]
  }
]

// procedures.rollback_steps_json
[
  { "order": 1, "action": "Re-enable package", "command": "adb shell pm enable --user 0 com.amazon.device.metrics" },
  { "order": 2, "action": "If uninstalled for user 0", "command": "adb shell cmd package install-existing com.amazon.device.metrics" }
]

// procedures.known_breakages_json
[
  { "symptom": "Voice remote stops responding", "affected_package": "com.amazon.vizzini", "firmware": "Fire OS 7.6.x", "fix": "pm enable --user 0 com.amazon.vizzini && adb reboot" }
]

// procedures.source_links_json
[
  { "url": "https://xdaforums.com/t/example.12345", "source_type": "xda_thread", "date": "2026-03-11" }
]

// package_consensus.conflict_summary_json
{
  "safe_votes": [{ "url": "https://debloattv.com/...", "source_type": "measured_db", "date": "2026-02-01", "firmware": "Google TV 12" }],
  "negative_votes": [{ "url": "https://github.com/.../issues/42", "verdict": "causes_bootloop", "breaks_what": "Bootloop on reboot", "firmware": "Google TV 14" }],
  "user_outcomes": { "worked": 0, "broke_something": 1, "bricked": 0 },
  "disagreement_axis": "firmware_version_or_severity"
}
```

### 2.4 Conflict Cross-Check State Machine (`recomputePackageConsensus`)

Run after every ingestion batch **and** synchronously inside the same transaction as every `user_reports` insert.

#### Source Deduplication & Trust Weights
- **Unit of vote:** Distinct canonical `source_url` **collapsed by non-empty `syndication_group`** (if two blogs mirror the same upstream list, they count as **1** independent source using the highest `trust_weight`).
- **Base `trust_weight` by `source_type`:**

| `source_type` | Base Weight | Rationale |
| --- | ---: | --- |
| `github_issue` | `1.3` | Reproducible failure reports with device/firmware logs |
| `measured_db` | `1.2` | Curated package DBs (`tvbloat`, `debloattv`, `tvdebloat`) |
| `github_list` | `1.1` | Versioned community lists (UAD-ng, gists, open repos) |
| `xda_thread` | `1.0` | Technical owner threads |
| `reddit_wiki` | `1.0` | Moderated subreddit wikis |
| `oem_doc` | `1.0` | Official recovery/firmware docs |
| `reddit_thread` | `0.8` | Individual user reports (noisy unless corroborated) |
| `qa_thread` | `0.8` | StackExchange Q&A |
| `tech_blog` | `0.6` | Secondary guides / conditional blogs |

- **Verdict polarity weights (multiplied by `trust_weight`):**
  - `safe`: `+1.0 * trust_weight`
  - `caution`: `-0.5 * trust_weight`
  - `breaks_feature`: `-1.0 * trust_weight`
  - `never_touch`: `-1.5 * trust_weight`
  - `causes_bootloop`: `-3.0 * trust_weight`
- **User report weights (deduped per unique `(reporter_hash || id, package_id, device_scope, outcome)`):**
  - `worked`: `+0.5` *(capped contribution of `+1.0` total per firmware unless `>= 2` distinct `reporter_hash` values match the target firmware)*
  - `broke_something`: `-1.5`
  - `bricked`: `-10.0` *(hard safety latch — see rules below)*

#### Exact Deterministic State Machine (Evaluated Top-to-Bottom)

Let:
- `S = safe_source_count`, `C = caution_source_count` (`caution` + `breaks_feature`), `H = hard_neg_source_count` (`never_touch` + `causes_bootloop`), `B = bootloop_source_count` (`causes_bootloop`).
- `N = C + H` (total distinct negative sources).
- `UW = distinct_user_worked`, `UB = distinct_user_broke`, `UR = distinct_user_bricked`.
- `has_pos = (S >= 1)`, `has_neg = (N >= 1 || UB >= 1 || UR >= 1)`.
- `has_catastrophic = (B >= 1 || UR >= 1)`.
- `total_sources = S + N`.

| Priority | Condition | `conflict_status` | `effective_risk` | Resolution Rule |
| ---: | --- | --- | --- | --- |
| **1** | `UR >= 1` AND `S == 0` | `settled_do_not_touch` | `do_not_touch` | User-reported brick; hard stop across this scope. |
| **2** | `has_catastrophic` AND `has_pos` | **`unresolved_conflict`** | **`do_not_touch`** | **Safety lock:** Sources disagree (some say `safe`, at least one reports bootloop/brick). Flagged as conflicted **and** blocked as `do_not_touch` until firmware-scoped maintainer review splits the record by firmware version. |
| **3** | `B >= 2` AND `S == 0` | `settled_do_not_touch` | `do_not_touch` | ≥2 independent sources report bootloop. |
| **4** | `B == 1` AND `S == 0` AND `H == 1` AND `C == 0` | `single_source_unverified` | `do_not_touch` | Single bootloop report: unverified count, **precautionary `do_not_touch`** floor (never wait for a second brick). |
| **5** | `has_pos` AND `has_neg` *(non-catastrophic conflict)* | Check settlement rule below; if not settled → **`unresolved_conflict`** | **`risky`** | ≥2 distinct sources disagree (e.g., `safe` vs `never_touch` / `breaks_feature` / `caution`), or `safe` vs `broke_something`. Held as `unresolved_conflict` (`risky`) until settled. |
| **6** | `total_sources == 1` AND `UB == 0` | `single_source_unverified` | `safe` if `S==1` *(still flagged `unverified` in output!)*; `caution` if `caution`; `risky` if `breaks_feature`; `do_not_touch` if `never_touch`/`causes_bootloop` | Only 1 source exists; never labeled `settled_*` without corroboration. |
| **7** | `S == 0` AND (`H >= 2` OR (`H >= 1` AND `UB >= 1`)) | `settled_do_not_touch` | `do_not_touch` | Corroborated `never_touch` with zero `safe` votes. |
| **8** | `S == 0` AND (`C >= 2` OR `UB >= 2` OR (`C >= 1` AND `UB >= 1`)) | `settled_risky` | `caution` if all votes are `caution` only; else `risky` | Corroborated breakage/caution with zero `safe` votes. |
| **9** | `S >= 2` AND `N == 0` AND `UB == 0` AND `UR == 0` | `settled_safe` | `safe` | ≥2 independent sources agree `safe` with zero negative evidence. |
| **10** | `S == 0` AND `N == 0` AND `UB >= 1` *(user-only breakage)* | `unresolved_conflict` | `risky` | Unknown package received a `broke_something` report. |
| **11** | `S == 0` AND `N == 0` AND `UW >= 2` *(user-only success)* | `settled_safe` | `safe` | 2+ independent users reported `worked` with zero failures. |

**Settlement rule for Priority 5 (non-catastrophic `has_pos && has_neg`):**
- **Can settle to `settled_do_not_touch` (`do_not_touch`):** If `H >= 2` and `weighted_score <= -2.0` (e.g., 3rd corroborating source confirms `never_touch` and outweighs lone `safe` claim).
- **Can settle to `settled_risky` (`risky`):** If `(N + UB) >= 2`, `N + UB > S`, and `weighted_score <= -1.0`.
- **Can settle to `settled_safe` (`caution` — downgraded from silent `safe` for transparency):** **ONLY** when ALL hold:
  1. `H == 0` AND `B == 0` AND `UR == 0` *(never settle over `never_touch`, `causes_bootloop`, or `bricked`!)*
  2. `UB == 0` *(an unresolved user breakage report blocks auto-settling to safe)*
  3. Either `S >= 3` with `weighted_score >= +2.0` (3rd+ corroborating source settles mild `caution`/`breaks_feature`), **OR** `S >= 1` with `>= 2` independent firmware-matched `worked` user reports (`UW >= 2`) and `weighted_score >= +1.5`.
- **Otherwise:** Remains `conflict_status = 'unresolved_conflict'`, `effective_risk = 'risky'`.

#### Lookup Precedence at Audit Time (`check_debloat_list`)
When checking `(package_id, device_scope, platform)`, query up to **3** scopes:
1. Exact `(package_id, platform, device_scope)`
2. Platform-wide `(package_id, platform, 'all')`
3. Generic fallback `(package_id, 'android_generic', 'all')`

**Conservative merge rule:** Return the exact device-scoped record if present, **AND** overlay any higher-severity `effective_risk` or `unresolved_conflict` from the platform-wide row (marked `"inherited_from": "<platform>/all"`). A model-specific `safe` claim never silently hides a platform-wide bootloop report.

### 2.5 `user_reports` Immediate Feedback Loop Rules

Every `report_outcome` call writes to `user_reports` and recomputes `package_consensus` **synchronously inside one SQLite `BEGIN IMMEDIATE` transaction**, so the very next query reflects the update immediately:

| Reported `outcome` | Immediate Consensus Effect | Procedure Rollup Effect |
| --- | --- | --- |
| **`bricked`** | Inserts report; recomputes every `package_id` in `package_ids_json` → immediately escalates `effective_risk` to **`do_not_touch`** (`settled_do_not_touch` if `safe_source_count == 0`, else `unresolved_conflict` with `effective_risk = 'do_not_touch'`). | Any referencing `procedure` (or procedure containing any affected `package_id` in `packages_to_disable_json`) immediately escalates to `risk_level = 'do_not_touch'`. |
| **`broke_something`** | Immediately escalates `settled_safe` / `safe` → **`unresolved_conflict`** with `effective_risk = 'risky'`; appends `breakage_details` to `conflict_summary_json.user_outcomes` and `dominant_breaks_what`. | Referencing `procedure` escalates `safe`/`caution`/`risky` → **`conflict_flagged`** (or keeps `do_not_touch` if already higher). |
| **`worked`** | Increments `user_worked_count` (deduped by `reporter_hash`). `>= 2` independent `worked` reports on matching `firmware` can help settle a **mild `caution` / `breaks_feature` conflict** per Section 2.4. **Cannot** clear `causes_bootloop`, `bricked`, `never_touch`, or `broke_something`. | Recomputes `confidence_score` upward (bounded `[0.0, 1.0]`). |

**Anti-poisoning & privacy guardrails:**
- `reporter_hash`: optional opaque SHA-256 hash (`SHA256(salt + caller_token)` or client-generated random install UUID). **Never** store IPs, emails, serial numbers, or device IDs.
- Dedupe window: the same non-empty `reporter_hash` counts **at most once** per `(package_id, platform, device_scope, outcome)` — prevents a single caller from brigading `worked` counts to clear a conflict. (For `bricked`/`broke_something`, even 1 unique report escalates immediately.)
- Rate guard: reject single `report_outcome` calls with `> 50` packages or duplicate identical payload within 60 seconds.
- When `outcome = 'worked'` is submitted without `reporter_hash`, it is recorded in `user_reports` and shown as unhashed, but **cannot** count toward the `>= 2` independent settlement threshold.

### 2.6 Procedure Rollup & Confidence Formula

Whenever consensus updates, update affected `procedures`:
- `risk_level` = highest rank across all `package_id`s in `packages_to_disable_json` (mapping `effective_risk` directly; if any package is `unresolved_conflict` and none is `do_not_touch`, set `conflict_flagged`).
- `confidence_score` (`0.00–1.00`):
  ```
  base = min(1.0, 0.30 * distinct_source_count_for_procedure)
  settled_ratio = count(settled_safe) / max(1, count(packages_to_disable))
  conflict_penalty = 0.25 * count(unresolved_conflict) + 0.50 * count(do_not_touch_in_disable_list)
  user_bonus = min(0.15, 0.05 * distinct_matched_worked_reports)
  confidence_score = clamp(0.0, 1.0, round2(0.45 * base + 0.45 * settled_ratio + user_bonus - conflict_penalty))
  ```

---

## 3. Thinnest Possible MCP + Skill + Free/Paid Gating

- **Transport:** `StdioServerTransport` (`node dist/index.js`), strict stdout hygiene (JSON-RPC only; diagnostics to `stderr`; never log API keys).
- **Zero infrastructure:** No accounts, no dashboards, no web UI, no remote auth server, no background daemon, no direct ADB execution.
- **Total surface:** **6 MCP tools** (4 Free, 2 Paid) + **2 minimal resources** (`grabb://stats`, `grabb://safety`).

### 3.1 Tool Catalog & Exact Contracts

Shared validators (Zod):
- `PackageIdRegex = /^[a-zA-Z0-9][a-zA-Z0-9._-]{1,180}$/`
- `SlugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/`
- `PlatformId = z.enum(['android_tv','google_tv','fire_tv','samsung_oneui','xiaomi_hyperos','android_generic'])`

#### FREE Tier (No API Key Required)

##### 1. `identify_device`
Resolves free-text brand/model/OS strings into canonical `device_scope`, `platform`, firmware families, known pitfalls, and coverage counts.
- **Input:** `{ query: z.string().min(2).max(160) }` (e.g., `"TCL QM8 Google TV 14"`, `"Firestick 4K Max 2nd gen"`, `"S24 Ultra One UI 7"`).
- **Logic:** Exact alias hit → `devices_fts` BM25 → platform heuristic fallback (`android_generic` if unknown, with low-confidence flag).
- **Output:**
  ```json
  {
    "matched": true,
    "confidence": "high",
    "device": "Fire TV Stick 4K Max",
    "device_scope": "fire_tv_stick_4k_max",
    "platform": "fire_tv",
    "firmware_families": ["Fire OS 7.6.x", "Fire OS 8.1.x"],
    "high_level_pitfalls": ["Fire OS 8 restricts pm disable-user on launcher and OTA packages"],
    "coverage": {
      "verified_procedures": 4,
      "consensus_packages": 68,
      "unresolved_conflicts": 9,
      "do_not_touch_packages": 14,
      "user_reports": 11
    }
  }
  ```

##### 2. `check_debloat_list` *(Primary Reddit Validation Hook)*
Audits **any** list of package names or raw pasted ADB commands/script lines against consensus, conflict, and never-touch records.
- **Input:**
  ```ts
  {
    device: z.string().min(2).max(160),           // resolved via identify_device
    firmware: z.string().max(80).optional(),
    input: z.union([
      z.array(z.string().min(1).max(200)).min(1).max(300),
      z.string().min(1).max(30_000),              // raw pasted `adb shell pm ...` script or `pm list packages`
    ]),
  }
  ```
- **Raw line parser rules:**
  - Strips `package:` prefix (from `pm list packages`), shell comments (`#...`), `adb shell` prefixes, `pm disable-user [--user N]`, `pm uninstall [-k] [--user N]`, `pm hide`, `cmd package ...`, quotes, and trailing `;`/`&&`.
  - Extracts tokens matching `PackageIdRegex` containing at least one `.` (deduped in input order, capped at 300 packages).
  - Never executes or echoes unsafe shell tokens into commands.
- **Output buckets:**
  - `safe`: settled safe (plus `single_source_unverified` marked explicitly with `unverified: true` — **never** silently lumped in with `settled_safe`!)
  - `caution`: mild side effects (`breaks_what` shown)
  - `conflict_flagged`: `unresolved_conflict` — shows **both sides** (why sources disagree, source URLs/types, firmware hints, user outcome counts)
  - `never_touch`: `do_not_touch` — shows `causes_bootloop` / `bricked` / `breaks_what` warnings and source citations
  - `unknown`: not in DB yet (advises dry-run/skip and submitting `report_outcome` if tested)
  - Summary header: `{ total_checked, safe_count, unverified_safe_count, caution_count, conflict_count, never_touch_count, unknown_count, overall_verdict: 'safe' | 'review_conflicts' | 'unsafe_do_not_run' }`.

##### 3. `get_safe_basics`
Returns the safest, **reversible-only** starter packages (`conflict_status = 'settled_safe'`, `effective_risk = 'safe'`, zero conflicts/bootloops) plus minimal ADB connection & backup/rollback basics for the device.
- **Input:** `{ device: z.string().min(2).max(160), firmware: z.string().max(80).optional(), limit: z.number().int().min(1).max(15).default(8) }`
- **Output:** `{ device_scope, platform, adb_basics, backup_command, starter_packages: [{ package_id, disable_cmd, restore_cmd, source_count }], omitted_counts: { conflicts, risky, never_touch }, upgrade_hint }`.

##### 4. `report_outcome` *(ALWAYS Free — Feedback Loop Moat)*
Records real-world outcome after a debloat attempt and **immediately** updates `package_consensus` and affected `procedures`.
- **Input:**
  ```ts
  {
    device: z.string().min(2).max(160),
    firmware: z.string().max(80).default('unspecified'),
    procedure_slug: z.string().regex(SlugRegex).optional(),
    package_ids: z.array(z.string().regex(PackageIdRegex)).min(1).max(50),
    outcome: z.enum(['worked', 'broke_something', 'bricked']),
    breakage_details: z.string().max(1000).default(''),
    recovery_steps_used: z.string().max(1000).default(''),
    reporter_hash: z.string().regex(/^[a-f0-9]{16,64}$/).optional(),
  }
  ```
- **Output:** `{ report_id, recorded: true, updated_packages: [{ package_id, previous_status, new_status, previous_risk, new_risk }], escalated_procedures: string[] }`.

#### PAID API Key Tier (`GRABB_API_KEY` env var or `api_key` tool arg)

##### 5. `get_verified_procedure`
Returns the complete firmware-scoped verified procedure record.
- **Input:** `{ slug: z.string().regex(SlugRegex).optional(), device: z.string().max(160).optional(), firmware: z.string().max(80).optional(), method: z.enum(['adb_disable','adb_uninstall_user0','launcher_replace','ota_block','ad_telemetry_removal','rollback','recovery']).optional(), api_key: z.string().max(256).optional() }` (requires `slug` OR `device`).
- **Output:** Full `procedures` row parsed into typed JSON: safe + caution packages with exact ordered `adb shell` commands, paired rollback commands, full `packages_never_to_touch` with breakage forensics, complete conflict matrix with source citations & dates, `last_verified_date`, and `confidence_score`.

##### 6. `generate_safe_script`
Generates an **executable-ready (never auto-run)** POSIX shell script + automatically paired `rollback.sh` script.
- **Input:**
  ```ts
  {
    device: z.string().min(2).max(160),
    firmware: z.string().max(80).optional(),
    procedure_slug: z.string().regex(SlugRegex).optional(),
    requested_packages: z.array(z.string().regex(PackageIdRegex)).max(200).optional(), // if omitted, uses verified procedure safe list
    include_caution: z.boolean().default(false),
    dry_run_default: z.boolean().default(true),
    target_user: z.number().int().min(0).max(99).default(0),
    api_key: z.string().max(256).optional(),
  }
  ```
- **Safety invariants (hard-coded):**
  - Every `package_id` passes `PackageIdRegex` before emission (zero shell injection).
  - **ALWAYS excludes** `do_not_touch`, `unresolved_conflict`, and `risky` packages — prints them only as `# SKIPPED (reason)` comments.
  - Emits **reversible `pm disable-user --user <N>` only** (never `pm uninstall` or `rm`).
  - Defaults to `DRY_RUN=1` (user runs `APPLY=1 bash debloat.sh` to execute).
  - Runs pre-flight `adb devices` check and writes `packages_before_<timestamp>.txt` backup via `adb shell pm list packages -e --user <N>` **before** disabling anything.
  - Auto-generates paired `rollback_script` (`adb shell pm enable --user <N> <pkg>` for every included package, in reverse order).
- **Output:** `{ device_scope, platform, included_count, excluded_summary, warnings, script_filename, script, rollback_filename, rollback_script }`.

### 3.2 Zero-Server API Key Gating

- **Key resolution:** `args.api_key?.trim() || process.env.GRABB_API_KEY?.trim() || ''`.
- **Key format:** `grabb_live_<payload_b64url>.<sig_b64url>` (or raw pre-shared key in allowlist mode).
- **Validation order (zero network calls, constant-time via `crypto.timingSafeEqual`):**
  1. **Local allowlist (`GRABB_VALID_KEYS` or `GRABB_KEY_FILE`):** Comma-separated or newline-delimited list of valid keys (or `sha256:<hex>` digests). If set, key must match one entry.
  2. **Offline HMAC verification (`GRABB_KEY_SECRET`):** Verify HMAC-SHA256 signature over `grabb_live_<payload_b64url>`, parse JSON `{ tier: 'pro', exp?: unix_sec }`, confirm `exp` not elapsed.
  3. **Missing config / invalid key:** Return structured unpaid response (NOT a process crash, `isError: true` with `{ error: "api_key_required", tool, message, free_alternatives: ["identify_device", "check_debloat_list", "get_safe_basics", "report_outcome"] }`).
- **v1 threat-model honesty:** Because v1 ships a local SQLite DB with no auth server, local env-var/HMAC gating is a lightweight **convenience gate** suitable for early paid-key pilots (manually issued keys via Stripe Payment Link + email). Once paid demand is validated, **v1.5** puts `get_verified_procedure` and `generate_safe_script` behind a thin hosted HTTP MCP endpoint holding the server-side key check and full curated DB — zero client protocol changes required.
- **Logging rule:** Never print, return, or persist `api_key` values anywhere.

### 3.3 Minimal Resources

- `grabb://stats` (`application/json`): schema version, row counts (`devices`, `sources`, `procedures`, `package_evidence`, `package_consensus`, `user_reports`), unresolved conflict count, latest `last_verified_date`.
- `grabb://safety` (`text/markdown`): concise owner-authorized scope, risk taxonomy, and reversible-first rules.

### 3.4 Thin Agent Skill (`SKILL.md`) Layout

Ship a single portable skill file — no wrapper scripts, no extra config:

```text
skill/
└── SKILL.md        # Works verbatim in Claude Code, Cursor, Codex, and Antigravity
```

**2-line install:**
```bash
# 1. Register MCP server (Claude Code / Cursor / Codex MCP config)
claude mcp add grabb -- npx -y grabb
# 2. Drop the thin safety skill into your agent's skills folder
mkdir -p ~/.claude/skills/grabb && cp skill/SKILL.md ~/.claude/skills/grabb/SKILL.md
```
*(For paid tier, append `-e GRABB_API_KEY=grabb_live_...` to line 1. Cursor/Codex/Antigravity use the equivalent `"grabb": { "command": "npx", "args": ["-y", "grabb"] }` entry in `mcp.json` / `config.toml`.)*

**Exact behavioral rules inside `skill/SKILL.md` (target: <45 lines):**
1. **Never run or recommend a debloat list blindly** — even if pasted from Reddit, XDA, YouTube, or another AI prompt.
2. Call `identify_device` first to confirm the exact canonical device and firmware family.
3. Call `check_debloat_list` on **every** candidate package list before touching the device.
4. Refuse to disable any package returned as `never_touch` (`do_not_touch`) or `conflict_flagged` (`unresolved_conflict`); explain the specific breakage or disagreement clearly with source citations.
5. Prefer `pm disable-user --user 0` (reversible) over `pm uninstall --user 0`, always save a `pm list packages` backup first, and pair changes with rollback commands (use `generate_safe_script` when `GRABB_API_KEY` is configured, else `get_safe_basics`).
6. After the user finishes, ask whether everything worked, broke something, or bootlooped, and call `report_outcome` so the database improves immediately for the next owner.

### 3.5 Clean Architecture Module Layout (Minimal v1)

```text
grabb/
├── skill/SKILL.md           # Thin portable agent skill
├── scripts/
│   ├── queries_300.json     # Existing (untouched)
│   ├── run_searches.py      # Existing (untouched)
│   ├── clean_urls.py        # Rubric implementation (Section 1)
│   ├── schema.sql           # DDL from Section 2.2
│   └── build_db.ts          # Extraction bundle validator + consensus builder (package.json `seed`)
├── src/
│   ├── index.ts             # MCP stdio server entrypoint
│   ├── db.ts                # node:sqlite wrapper, WAL, withTransaction, FTS5 check
│   ├── consensus.ts         # Deterministic state machine + procedure rollup
│   ├── auth.ts              # Zero-server API key validator (allowlist + HMAC)
│   ├── parser.ts            # Raw ADB/pm-list parser + PackageIdRegex sanitizer
│   ├── script_gen.ts        # Reversible dry-run script + paired rollback generator
│   └── tools.ts             # All 6 MCP tool registrations + 2 resources
└── data/
    ├── raw_searches.jsonl   # Existing search checkpoints
    └── grabb.db             # Built SQLite DB
```

### 3.6 Delta from `ARCHITECTURE.md` (v1 Cuts vs v2 Backlog)

| Dimension | `ARCHITECTURE.md` (Broad Draft) | `PRODUCT_SPEC.md` (Lean v1) | Status of Cut Items |
| --- | --- | --- | --- |
| Platforms | 11 (`webos`, `tizen`, `roku`, `tvos`, `vidaa`, `smartcast`, `ios`, …) | 6 ADB platforms (`android_tv`, `google_tv`, `fire_tv`, `samsung_oneui`, `xiaomi_hyperos`, `android_generic`) | Deferred to v2 |
| Tables | 8 content tables (`guides`, `packages`, `secret_codes`, `blocklists`, `tools_catalog`, …) | 6 evidence-first tables (`devices`, `sources`, `procedures`, `package_evidence`, `package_consensus`, `user_reports`) | `secret_codes`, `blocklists`, `tools_catalog` deferred to v2 |
| Tools | 10 general browse/write tools | 6 sharp tools (4 Free + 2 Paid) | `add_entry` replaced by outcome-only `report_outcome` |
| Conflict Detection | Single `risk_level` string per package | Multi-source `package_evidence` + deterministic `package_consensus` state machine | **Added (core v1 moat)** |
| Feedback Loop | None | Always-free `report_outcome` with instant transactional escalation | **Added (core v1 moat)** |
| Skill & Gating | None | Thin `SKILL.md` + zero-server API key gating on 2 tools | **Added (core v1 launch)** |

---

## 4. Human Validation Plan (Reddit Post Drafts)

**Core message:** *"I built a checker that tells you if a debloat list is safe for your exact model. Free to try."*

### 4.1 Pre-Launch Minimum Data Bar (Before Posting)
Do **not** post until `check_debloat_list` answers real lists with low "Unknown" rate:
- `>= 300` real fetched pages processed into `package_evidence` and `procedures`.
- `>= 350` distinct `package_consensus` entries across the 4 device sections (at least 60+ each for Android TV/Google TV, Fire TV, Samsung One UI, Xiaomi HyperOS).
- `>= 25` real documented `unresolved_conflict` or `do_not_touch` packages with concrete breakage excerpts + source links (this is what makes the checker immediately eye-opening vs generic LLM advice).
- Smoke-tested on 3 real viral debloat lists pasted straight from Reddit/GitHub/XDA so every example in the post is verified and true.

### 4.2 Subreddit Post Drafts

#### Draft 1 — `r/AndroidTV`
**Title:** I built a free checker that tells you if a debloat list is safe for your exact Android TV / Google TV model

> People keep pasting ADB debloat lists from Reddit, GitHub, and Claude Code prompts onto their TCL, Sony, Hisense, onn, or Shield TVs — and half the time two guides flat-out disagree on whether a package is safe or causes a bootloop/broken home button (especially `setupwraith` and launcher packages across Android TV 12 vs 14).
>
> I pulled together cross-checked lists, GitHub issue threads, XDA posts, and failure reports into a local MCP server called **grabb**. No account, no dashboard, no web tracking.
>
> The safety checker is free to try:
> - Pass your TV model + any raw `adb shell pm disable-user` list (or `pm list packages` dump)
> - It flags each package as **Safe**, **Caution**, **Conflict-Flagged** (showing both sources and why they disagree), **Never-Touch** (what breaks / bootloop reports), or **Unknown**
> - It never executes ADB itself — it just audits lists and lets you report back if something worked, broke a feature, or bootlooped (which immediately updates the flag for everyone else)
>
> Drop a debloat list you've been thinking of running + your TV model/OS version in the comments if you want me to run it through and paste back the exact safety audit. Also genuinely want to hear which packages actually broke things on your model so I can log them.
>
> *[Link to repo / 2-line install]*

#### Draft 2 — `r/firetv`
**Title:** Built a free checker to flag conflicting/broken Fire TV ADB debloat lists before you disable anything

> Fire TV debloat guides age horribly — a `com.amazon.*` package that was "totally safe" on Fire OS 6 or early 7 either silently breaks voice/Appstore/updates or won't even disable on Fire OS 7.6+/8. Worse, a lot of copied blog lists still recommend nuking things that cause headaches.
>
> I built a small local tool (**grabb**) that cross-checks Fire TV Stick / 4K Max / Cube / Insignia / Toshiba package lists against XDA, GitHub issues, r/firetv, and measured debloat DBs — and explicitly highlights when sources contradict each other instead of pretending one list is universal.
>
> Free, no signup, runs locally as an MCP tool (never touches your Stick directly):
> - Paste any debloat list or raw ADB commands + your Fire OS version
> - Get back Safe / Caution / Conflict-Flagged (with the disagreeing links) / Never-Touch / Unknown
> - Includes a free outcome reporter (`worked` / `broke_something` / `bricked`) so new Fire OS updates flag regressions right away
>
> Happy to audit anyone's Fire TV list right here in the comments — tell me your model + Fire OS version and paste the package names.
>
> *[Link to repo / 2-line install]*

#### Draft 3 — `r/degoogle`
**Title:** I built a local, no-account checker that audits ADB debloat lists for breakage & conflicting sources (free to try)

> Most "debloat your phone/TV" lists treat every package as a clean yes/no. In practice, one list marks a Samsung, Xiaomi/HyperOS, or Android TV package safe while a GitHub issue on the next firmware shows it breaks notifications, Wi-Fi, NFC, or causes a bootloop.
>
> I built **grabb** — a local SQLite + MCP checker (no accounts, no cloud dashboard, never runs ADB on your device) that cross-checks every package in a pasted ADB list against real community & issue-tracker evidence:
> - **Safe** (corroborated) vs **Single-source unverified** (explicitly separated)
> - **Conflict-Flagged** when 2+ distinct sources disagree, linking both sides
> - **Never-Touch** when breakage or bootloop reports exist
> - Free **outcome reporting** (`worked` / `broke_something` / `bricked`) so real regressions escalate risk automatically instead of waiting for someone to update a blog post
>
> Right now it covers Android TV/Google TV, Fire TV, Samsung One UI, and Xiaomi HyperOS/MIUI. If you want to test it without installing anything, reply with your device + OS version + the list you're considering and I'll post the audit.
>
> *[Link to repo / 2-line install]*

### 4.3 Posting Hygiene
- Check each subreddit's self-promotion / flair rules before posting; space posts 24–48 hours apart so we refine copy using feedback from post 1.
- Never bury the answer behind a signup or key — actually audit pasted lists in comments for free within hours.
- Do **not** pitch the paid tier aggressively in the main post; mention it only if asked about full verified firmware-pinned procedures or automated rollback scripts.

### 4.4 Demand Signals vs Kill Criteria (14-Day Validation Window)

| Signal | Strong **GO** (Invest in v1.5 Hosted MCP + Stripe) | **PIVOT** (Adjust Distribution / Scope) | **KILL / PARK** (Stop After v1) |
| --- | --- | --- | --- |
| **List Audits Requested / Run** | `>= 30` real debloat lists pasted (comments + local/reported usage) across ≥2 subreddits | Heavy comment pastes, zero MCP installs → people want a **zero-install web paste box / CLI**, not MCP | `< 8` total lists pasted across all 3 posts |
| **Outcome Reports / Corrections** | `>= 10` real breakage/worked reports submitted (proves the moat loop works) | Corrections arrive only in comments → add a 1-click GitHub Issue template before scaling | `0–1` user reports and indifference to conflicts |
| **Model / Firmware Pull** | `>= 15` comments asking *"does it cover <exact model/OS>?"* | Strong pull concentrated on **one** platform (e.g., only Fire TV or only HyperOS) → narrow to that vertical | Comments say *"I just ask ChatGPT / use UAD-ng directly"* with no pain felt |
| **Willingness to Pay Signal** | `>= 5` users ask for or buy a paid key (`$5–$15` one-time or pack) for firmware-pinned verified procedures + paired `rollback.sh` scripts | Users love free checker but refuse paid local key → explore sponsor/donation/web-export or hosted safety API for AI-coding-tool builders | `0` paid interest when offered cleanly to active power users |

**Decision rule on Day 14:**
- **GO:** Hit `>= 3` of the 4 Strong GO thresholds → ship thin hosted HTTP MCP endpoint for the 2 paid tools + Stripe Payment Link key issuance + expand to top requested models.
- **PIVOT:** High audit demand but MCP friction → wrap the exact same `grabb.db` + `check_debloat_list` logic in a 1-page CLI (`npx grabb check list.txt --device ...`) or static paste-checker before touching paid API infra.
- **KILL / PARK:** Miss both list-audit and paid-interest thresholds → leave the repo open-source as a free community utility and stop further ingestion/infra spend.
