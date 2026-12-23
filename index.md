# grabb — Master Repository Index

> **Start here.** Every dataset, device safety sheet, conflict report, MCP tool, agent skill, script, architecture doc, and test in `grabb` is linked directly from this index.

## Corpus Snapshot (`data/grabb.db`)

| Metric | Count |
|---|---:|
| Canonical TV & Phone Devices | **37** |
| Verified Independent Sources (XDA, GitHub, Reddit, Measured DBs) | **416** |
| Atomic Package Evidence Rows | **5765** |
| Cross-Checked Package Consensus Records | **4585** |
| Settled-Safe Packages (multi-source corroborated) | **460** |
| Unresolved Source Conflicts (auto-flagged risky/locked) | **143** |
| Do-Not-Touch / Bootloop-Risk Packages | **287** |
| Structured Procedures | **129** |

## Quick Links

- **Project Overview & Copy-Paste Agent Prompt:** [README.md](README.md)
- **Universal Agent Safety Skill:** [skill/SKILL.md](skill/SKILL.md)
- **SQLite Database (queryable locally or via MCP):** [data/grabb.db](data/grabb.db)
- **Database Schema (SQLite + FTS5 + Triggers):** [scripts/schema.sql](scripts/schema.sql)
- **Corpus Extraction & Conflict Summary:** [data/extraction_report.md](data/extraction_report.md)
- **URL Curation Report (420 kept of 1,071 unique URLs):** [data/curation_report.md](data/curation_report.md)
- **Compiled 300-Query Search Index:** [data/search_results_300.md](data/search_results_300.md)
- **Curated URLs JSON:** [data/curated_urls.json](data/curated_urls.json)
- **Deduplicated Search URLs JSON:** [data/dedup_urls.json](data/dedup_urls.json)

## TV Devices (`data/devices/`)

| Device | Platform | Firmware Families | Settled Safe | Conflicts | Never Touch | Procedures |
|---|---|---|---:|---:|---:|---:|
| [Android TV](data/devices/android-tv.md) | `android_tv` | Android TV | 36 | 8 | 21 | 6 |
| [Nvidia Shield TV](data/devices/nvidia-shield-tv.md) | `android_tv` | Android TV | 40 | 9 | 23 | 9 |
| [Mi Box S](data/devices/mi-box-s.md) | `android_tv` | Android TV | 36 | 20 | 34 | 11 |
| [Xiaomi TV](data/devices/xiaomi-tv.md) | `android_tv` | Android TV | 33 | 8 | 37 | 10 |
| [Fire OS 7](data/devices/fire-os-7.md) | `fire_tv` | Fire OS 7 | 48 | 19 | 12 | 9 |
| [Fire OS 8](data/devices/fire-os-8.md) | `fire_tv` | Fire OS 8 | 43 | 17 | 8 | 10 |
| [Fire TV Cube](data/devices/fire-tv-cube.md) | `fire_tv` | Fire OS | 29 | 10 | 9 | 9 |
| [Fire TV Stick 4K](data/devices/fire-tv-stick-4k.md) | `fire_tv` | Fire OS | 49 | 20 | 10 | 7 |
| [Fire TV Stick 4K Max](data/devices/fire-tv-stick-4k-max.md) | `fire_tv` | Fire OS | 29 | 16 | 10 | 10 |
| [Fire TV Stick Lite](data/devices/fire-tv-stick-lite.md) | `fire_tv` | Fire OS | 12 | 6 | 4 | 10 |
| [Insignia Fire TV](data/devices/insignia-fire-tv.md) | `fire_tv` | Fire OS | 22 | 6 | 6 | 10 |
| [Toshiba Fire TV](data/devices/toshiba-fire-tv.md) | `fire_tv` | Fire OS | 50 | 20 | 17 | 8 |
| [Chromecast Google TV](data/devices/chromecast-google-tv.md) | `google_tv` | Google TV, Android TV | 9 | 6 | 19 | 8 |
| [Google TV](data/devices/google-tv.md) | `google_tv` | Google TV, Android TV | 3 | 8 | 15 | 6 |
| [Hisense Google TV](data/devices/hisense-google-tv.md) | `google_tv` | Google TV, Android TV | 3 | 18 | 48 | 12 |
| [onn Google TV](data/devices/onn-google-tv.md) | `google_tv` | Google TV, Android TV | 4 | 5 | 12 | 9 |
| [Sony Bravia Google TV](data/devices/sony-bravia-google-tv.md) | `google_tv` | Google TV, Android TV | 30 | 10 | 13 | 9 |
| [TCL Google TV](data/devices/tcl-google-tv.md) | `google_tv` | Google TV, Android TV | 8 | 5 | 15 | 10 |

## Phone & Tablet Devices (`data/devices/`)

| Device | Platform | Firmware Families | Settled Safe | Conflicts | Never Touch | Procedures |
|---|---|---|---:|---:|---:|---:|
| [Android Generic](data/devices/android-generic.md) | `android_generic` | Android | 2 | 2 | 25 | 7 |
| [Samsung Galaxy A35](data/devices/samsung-galaxy-a35.md) | `samsung_oneui` | One UI | 16 | 27 | 27 | 6 |
| [Samsung Galaxy A55](data/devices/samsung-galaxy-a55.md) | `samsung_oneui` | One UI | 9 | 9 | 24 | 9 |
| [Samsung Galaxy M35](data/devices/samsung-galaxy-m35.md) | `samsung_oneui` | One UI | 16 | 27 | 27 | 6 |
| [Samsung Galaxy S24](data/devices/samsung-galaxy-s24.md) | `samsung_oneui` | One UI | 55 | 7 | 25 | 10 |
| [Samsung Galaxy S25](data/devices/samsung-galaxy-s25.md) | `samsung_oneui` | One UI | 16 | 26 | 27 | 8 |
| [Samsung Galaxy Tab](data/devices/samsung-galaxy-tab.md) | `samsung_oneui` | One UI | 54 | 5 | 24 | 10 |
| [Samsung Galaxy Z Flip](data/devices/samsung-galaxy-z-flip.md) | `samsung_oneui` | One UI | 16 | 27 | 27 | 8 |
| [Samsung One UI 6](data/devices/samsung-one-ui-6.md) | `samsung_oneui` | One UI 6 | 16 | 27 | 27 | 7 |
| [Samsung One UI 7](data/devices/samsung-one-ui-7.md) | `samsung_oneui` | One UI 7 | 16 | 26 | 27 | 7 |
| [HyperOS 2](data/devices/hyperos-2.md) | `xiaomi_hyperos` | HyperOS 2 | 62 | 17 | 21 | 11 |
| [MIUI 14](data/devices/miui-14.md) | `xiaomi_hyperos` | MIUI 14 | 22 | 8 | 18 | 8 |
| [POCO F6](data/devices/poco-f6.md) | `xiaomi_hyperos` | HyperOS, MIUI | 57 | 12 | 15 | 8 |
| [POCO X6](data/devices/poco-x6.md) | `xiaomi_hyperos` | HyperOS, MIUI | 77 | 21 | 25 | 8 |
| [Redmi 13C](data/devices/redmi-13c.md) | `xiaomi_hyperos` | HyperOS, MIUI | 77 | 22 | 26 | 9 |
| [Redmi Note 13](data/devices/redmi-note-13.md) | `xiaomi_hyperos` | HyperOS, MIUI | 70 | 20 | 28 | 8 |
| [Redmi Note 14](data/devices/redmi-note-14.md) | `xiaomi_hyperos` | HyperOS, MIUI | 77 | 23 | 25 | 6 |
| [Xiaomi 14](data/devices/xiaomi-14.md) | `xiaomi_hyperos` | HyperOS, MIUI | 73 | 12 | 23 | 10 |
| [Xiaomi HyperOS](data/devices/xiaomi-hyperos.md) | `xiaomi_hyperos` | HyperOS, MIUI | 77 | 23 | 25 | 6 |

## MCP Server Source (`src/`)

- [src/index.ts](src/index.ts) — Local stdio MCP server entrypoint (zero stdout pollution, zero API keys)
- [src/tools.ts](src/tools.ts) — All 6 open-source MCP tools (`identify_device`, `check_debloat_list`, `get_safe_basics`, `get_verified_procedure`, `generate_safe_script`, `report_outcome`) + 2 resources (`grabb://stats`, `grabb://safety`)
- [src/consensus.ts](src/consensus.ts) — Deterministic two-source conflict state machine, bootloop safety lock, and procedure rollup
- [src/db.ts](src/db.ts) — Built-in `node:sqlite` wrapper (WAL, FTS5, transactions, zero native addons)
- [src/parser.ts](src/parser.ts) — Raw `adb shell pm ...` / `pm list packages` line parser & package ID validator
- [src/script_gen.ts](src/script_gen.ts) — Dry-run reversible `pm disable-user` + paired `rollback.sh` generator

## Data Pipeline & Automation Scripts (`scripts/`)

- [scripts/schema.sql](scripts/schema.sql) — Canonical 6-table + FTS5 + trigram DDL
- [scripts/queries_300.json](scripts/queries_300.json) — 300 curated device/failure search queries
- [scripts/run_searches.py](scripts/run_searches.py) — Rate-limited Context.dev search collector
- [scripts/clean_urls.py](scripts/clean_urls.py) — Deduplicator & SEO/AI content-farm filter
- [scripts/scrape_curated.py](scripts/scrape_curated.py) — Rate-limited page scraper with firmware detection
- [scripts/extract_corpus.py](scripts/extract_corpus.py) — Structured package/verdict/procedure extractor (synthesized summaries only)
- [scripts/build_db.ts](scripts/build_db.ts) — Idempotent SQLite builder & consensus recomputer
- [scripts/generate_index.mjs](scripts/generate_index.mjs) — Regenerates `data/devices/*.md` and `index.md` from `data/grabb.db`

## Documentation & Tests

- [docs/PRODUCT_SPEC.md](docs/PRODUCT_SPEC.md) — Lean v1 schema, conflict state machine, and URL quality rubric
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — Original engineering & SQLite evaluation notes
- [docs/VALIDATION_POSTS.md](docs/VALIDATION_POSTS.md) — Community feedback post drafts
- [tests/grabb.test.ts](tests/grabb.test.ts) — Comprehensive unit, conflict-engine, MCP protocol, and live-corpus integrity test suite

## Contributing & Sponsoring

- Found a broken package, new firmware regression, missing device, or improvement? Open a Pull Request on GitHub (`https://github.com/virajshoor/grabb`).
- Interested in sponsoring **grabb**? Email **grabb@virajshoor.com**.
