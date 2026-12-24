# grabb — Master Repository Index

> **Start here.** Every dataset, device safety sheet, official TV/phone manual guide, CleanYourTV tested model list, troubleshooting entry, conflict report, MCP tool, agent skill, script, doc, and test in `grabb` is linked directly from this index.

## Corpus Snapshot (`data/grabb.db`)

| Metric | Count |
|---|---:|
| Canonical TV & Phone Devices | **67** |
| CleanYourTV Owner-Tested TV Models | **552** |
| Official TV & Phone Manuals / Recovery Guides | **57** |
| Structured Troubleshooting Entries | **62** |
| Verified Independent Sources (XDA, GitHub, CleanYourTV, Reddit, OEM Docs) | **1252** |
| Atomic Package Evidence Rows | **23197** |
| Cross-Checked Package Consensus Records | **9092** |
| Settled-Safe Packages (effective risk = `safe`) | **1451** |
| Unresolved Source Conflicts (auto-flagged risky/locked) | **662** |
| Do-Not-Touch / Bootloop-Risk Packages | **657** |
| Structured Procedures | **150** |

## Quick Links

- **Project Overview & Copy-Paste Agent Prompt:** [README.md](README.md)
- **Universal Agent Safety Skill:** [skill/SKILL.md](skill/SKILL.md)
- **License (MIT):** [LICENSE](LICENSE)
- **Third-Party Attribution (CleanYourTV MIT):** [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)
- **SQLite Database (queryable locally or via MCP):** [data/grabb.db](data/grabb.db)
- **TV & Phone Manuals & Recovery Index:** [data/manuals/README.md](data/manuals/README.md)
- **CleanYourTV Tested Models Table:** [data/cleanyourtv_models.md](data/cleanyourtv_models.md)
- **Troubleshooting & Recovery Guide:** [data/troubleshooting.md](data/troubleshooting.md)
- **Database Schema (SQLite + FTS5 + Triggers):** [scripts/schema.sql](scripts/schema.sql)
- **Corpus Extraction & Conflict Summary:** [data/extraction_report.md](data/extraction_report.md)
- **URL Curation Report:** [data/curation_report.md](data/curation_report.md)
- **Compiled 300-Query Search Index:** [data/search_results_300.md](data/search_results_300.md)
- **Curated URLs JSON:** [data/curated_urls.json](data/curated_urls.json)
- **Deduplicated Search URLs JSON:** [data/dedup_urls.json](data/dedup_urls.json)

## TV Devices (`data/devices/`)

| Device | Platform | Firmware Families | Settled Safe | Conflicts | Never Touch | Procedures | Manual |
|---|---|---|---:|---:|---:|---:|---|
| [Acer Android TV](data/devices/acer-android-tv.md) | `android_tv` | Android TV 11, Android TV 14, Google TV 14 | 168 | 77 | 66 | 7 | [manual](data/manuals/acer.md) |
| [Anker Nebula Projector](data/devices/anker-nebula-android-tv.md) | `android_tv` | Android TV 11, Google TV 12 | 163 | 74 | 64 | 7 | [manual](data/manuals/anker.md) |
| [BenQ Projector Android TV](data/devices/benq-android-tv.md) | `android_tv` | Android TV 11, Android TV 14 | 165 | 75 | 67 | 7 | [manual](data/manuals/benq.md) |
| [Changhong / AI PONT TV](data/devices/changhong-android-tv.md) | `android_tv` | Android TV 11, Android TV 14 | 174 | 80 | 68 | 7 | [manual](data/manuals/changhong.md) |
| [Coocaa Android TV](data/devices/coocaa-android-tv.md) | `android_tv` | Android TV 11, Google TV 12 | 181 | 89 | 69 | 7 | — |
| [Android TV](data/devices/android-tv.md) | `android_tv` | Android TV | 164 | 76 | 65 | 6 | [manual](data/manuals/google.md) |
| [Haier Android TV](data/devices/haier-android-tv.md) | `android_tv` | Android TV 11, Android TV 14 | 185 | 75 | 63 | 7 | [manual](data/manuals/haier.md) |
| [Homatics Box R 4K Plus](data/devices/homatics-box-r-4k-plus.md) | `android_tv` | Android TV 11, Android TV 12, Android TV 14 | 159 | 71 | 63 | 7 | [manual](data/manuals/homatics.md) |
| [JVC Android TV](data/devices/jvc-android-tv.md) | `android_tv` | Android TV 11, Android TV 14 | 166 | 80 | 64 | 7 | [manual](data/manuals/jvc.md) |
| [Mecool KM2 / KM2 Plus](data/devices/mecool-km2.md) | `android_tv` | Android TV 11, Android TV 12 | 161 | 74 | 66 | 7 | [manual](data/manuals/mecool.md) |
| [Nokia Streaming Box](data/devices/nokia-streaming-box.md) | `android_tv` | Android TV 11, Android TV 12, Android TV 14 | 160 | 72 | 58 | 7 | [manual](data/manuals/nokia.md) |
| [Nvidia Shield TV](data/devices/nvidia-shield-tv.md) | `android_tv` | Android TV | 176 | 77 | 64 | 9 | [manual](data/manuals/nvidia.md) |
| [OnePlus TV](data/devices/oneplus-tv.md) | `android_tv` | Android TV 9, Android TV 11 | 173 | 83 | 70 | 7 | [manual](data/manuals/oneplus.md) |
| [Panasonic Android TV](data/devices/panasonic-android-tv.md) | `android_tv` | Android TV 11, Android TV 12 | 158 | 73 | 67 | 7 | [manual](data/manuals/panasonic.md) |
| [Philips Android TV](data/devices/philips-android-tv.md) | `android_tv` | Android TV 9, Android TV 11, Android TV 12 | 185 | 86 | 86 | 7 | [manual](data/manuals/philips.md) |
| [Sharp Android TV](data/devices/sharp-android-tv.md) | `android_tv` | Android TV 11, Google TV 12 | 172 | 74 | 67 | 7 | [manual](data/manuals/sharp.md) |
| [Skyworth Android TV](data/devices/skyworth-android-tv.md) | `android_tv` | Android TV 11, Google TV 12 | 178 | 80 | 86 | 7 | [manual](data/manuals/skyworth.md) |
| [Thomson Android TV](data/devices/thomson-android-tv.md) | `android_tv` | Android TV 11, Google TV 12 | 151 | 76 | 63 | 7 | [manual](data/manuals/thomson.md) |
| [TiVo Stream 4K](data/devices/tivo-stream-4k.md) | `android_tv` | Android TV 10, Android TV 11 | 160 | 75 | 65 | 7 | [manual](data/manuals/tivo.md) |
| [Toshiba Android TV](data/devices/toshiba-android-tv.md) | `android_tv` | Android TV 11, Google TV 12 | 157 | 73 | 66 | 7 | — |
| [Vu Android TV](data/devices/vu-android-tv.md) | `android_tv` | Android TV 11, Google TV 12 | 163 | 75 | 73 | 7 | [manual](data/manuals/vu.md) |
| [XGIMI Projector](data/devices/xgimi-android-tv.md) | `android_tv` | Android TV 11, Google TV 14 | 177 | 81 | 64 | 7 | [manual](data/manuals/xgimi.md) |
| [Mi Box S](data/devices/mi-box-s.md) | `android_tv` | Android TV | 164 | 93 | 76 | 11 | [manual](data/manuals/xiaomi.md) |
| [Xiaomi TV](data/devices/xiaomi-tv.md) | `android_tv` | Android TV | 213 | 95 | 84 | 10 | [manual](data/manuals/xiaomi.md) |
| [Fire OS 7](data/devices/fire-os-7.md) | `fire_tv` | Fire OS 7 | 18 | 46 | 25 | 9 | — |
| [Fire OS 8](data/devices/fire-os-8.md) | `fire_tv` | Fire OS 8 | 32 | 16 | 13 | 10 | — |
| [Fire TV Cube](data/devices/fire-tv-cube.md) | `fire_tv` | Fire OS | 6 | 10 | 9 | 9 | [manual](data/manuals/amazon.md) |
| [Fire TV Stick 4K](data/devices/fire-tv-stick-4k.md) | `fire_tv` | Fire OS | 21 | 31 | 26 | 7 | [manual](data/manuals/amazon.md) |
| [Fire TV Stick 4K Max](data/devices/fire-tv-stick-4k-max.md) | `fire_tv` | Fire OS | 12 | 43 | 23 | 10 | [manual](data/manuals/amazon.md) |
| [Fire TV Stick Lite](data/devices/fire-tv-stick-lite.md) | `fire_tv` | Fire OS | 5 | 15 | 7 | 10 | [manual](data/manuals/amazon.md) |
| [Insignia Fire TV](data/devices/insignia-fire-tv.md) | `fire_tv` | Fire OS | 19 | 4 | 7 | 10 | [manual](data/manuals/insignia.md) |
| [Toshiba Fire TV](data/devices/toshiba-fire-tv.md) | `fire_tv` | Fire OS | 15 | 18 | 19 | 8 | [manual](data/manuals/toshiba.md) |
| [Chromecast Google TV](data/devices/chromecast-google-tv.md) | `google_tv` | Google TV, Android TV | 41 | 13 | 30 | 8 | [manual](data/manuals/google.md) |
| [Google TV](data/devices/google-tv.md) | `google_tv` | Google TV, Android TV | 35 | 17 | 27 | 6 | [manual](data/manuals/google.md) |
| [Google TV Streamer 4K](data/devices/google-tv-streamer-4k.md) | `google_tv` | Google TV 14 | 38 | 14 | 28 | 7 | [manual](data/manuals/google.md) |
| [Hisense Google TV](data/devices/hisense-google-tv.md) | `google_tv` | Google TV, Android TV | 78 | 57 | 50 | 12 | [manual](data/manuals/hisense.md) |
| [onn Google TV](data/devices/onn-google-tv.md) | `google_tv` | Google TV, Android TV | 43 | 18 | 24 | 9 | [manual](data/manuals/onn.md) |
| [Sony Bravia Google TV](data/devices/sony-bravia-google-tv.md) | `google_tv` | Google TV, Android TV | 77 | 70 | 35 | 9 | [manual](data/manuals/sony.md) |
| [Strong Leap S3](data/devices/strong-leap-s3.md) | `google_tv` | Google TV 11, Google TV 12 | 35 | 17 | 27 | 6 | [manual](data/manuals/strong.md) |
| [TCL Google TV](data/devices/tcl-google-tv.md) | `google_tv` | Google TV, Android TV | 48 | 70 | 53 | 10 | [manual](data/manuals/tcl.md) |
| [Samsung Tizen TV](data/devices/samsung-tizen-tv.md) | `tizen` | Tizen 6.5, Tizen 7, Tizen 8 | 0 | 0 | 0 | 0 | [manual](data/manuals/samsung.md) |
| [LG webOS TV](data/devices/lg-webos-tv.md) | `webos` | webOS 22, webOS 23, webOS 24 | 0 | 0 | 0 | 0 | [manual](data/manuals/lg.md) |

## Phone & Tablet Devices (`data/devices/`)

| Device | Platform | Firmware Families | Settled Safe | Conflicts | Never Touch | Procedures | Manual |
|---|---|---|---:|---:|---:|---:|---|
| [Android Generic](data/devices/android-generic.md) | `android_generic` | Android | 2 | 2 | 25 | 7 | — |
| [Google Pixel](data/devices/google-pixel.md) | `android_generic` | Android 14, Android 15, Android 16 | 2 | 2 | 25 | 7 | [manual](data/manuals/google.md) |
| [Motorola Phone](data/devices/motorola-phone.md) | `android_generic` | Android 14, Android 15 | 2 | 2 | 25 | 7 | [manual](data/manuals/motorola.md) |
| [Nothing Phone](data/devices/nothing-phone.md) | `android_generic` | Android 14, Android 15 | 2 | 2 | 25 | 7 | [manual](data/manuals/nothing.md) |
| [OnePlus Phone](data/devices/oneplus-phone.md) | `android_generic` | Android 14, Android 15 | 2 | 2 | 25 | 7 | [manual](data/manuals/oneplus.md) |
| [Sony Xperia](data/devices/sony-xperia.md) | `android_generic` | Android 14, Android 15 | 2 | 2 | 25 | 7 | [manual](data/manuals/sony.md) |
| [Apple iPhone](data/devices/apple-iphone.md) | `ios` | iOS 17, iOS 18, iOS 19 | 0 | 0 | 0 | 0 | [manual](data/manuals/apple.md) |
| [Samsung Galaxy A35](data/devices/samsung-galaxy-a35.md) | `samsung_oneui` | One UI | 15 | 27 | 27 | 6 | [manual](data/manuals/samsung.md) |
| [Samsung Galaxy A55](data/devices/samsung-galaxy-a55.md) | `samsung_oneui` | One UI | 9 | 9 | 24 | 9 | [manual](data/manuals/samsung.md) |
| [Samsung Galaxy M35](data/devices/samsung-galaxy-m35.md) | `samsung_oneui` | One UI | 15 | 27 | 27 | 6 | [manual](data/manuals/samsung.md) |
| [Samsung Galaxy S24](data/devices/samsung-galaxy-s24.md) | `samsung_oneui` | One UI | 54 | 7 | 25 | 10 | [manual](data/manuals/samsung.md) |
| [Samsung Galaxy S25](data/devices/samsung-galaxy-s25.md) | `samsung_oneui` | One UI | 15 | 26 | 27 | 8 | [manual](data/manuals/samsung.md) |
| [Samsung Galaxy Tab](data/devices/samsung-galaxy-tab.md) | `samsung_oneui` | One UI | 54 | 5 | 24 | 10 | [manual](data/manuals/samsung.md) |
| [Samsung Galaxy Z Flip](data/devices/samsung-galaxy-z-flip.md) | `samsung_oneui` | One UI | 15 | 27 | 27 | 8 | [manual](data/manuals/samsung.md) |
| [Samsung One UI 6](data/devices/samsung-one-ui-6.md) | `samsung_oneui` | One UI 6 | 15 | 27 | 27 | 7 | — |
| [Samsung One UI 7](data/devices/samsung-one-ui-7.md) | `samsung_oneui` | One UI 7 | 15 | 26 | 27 | 7 | — |
| [HyperOS 2](data/devices/hyperos-2.md) | `xiaomi_hyperos` | HyperOS 2 | 60 | 17 | 21 | 11 | — |
| [MIUI 14](data/devices/miui-14.md) | `xiaomi_hyperos` | MIUI 14 | 21 | 8 | 18 | 8 | — |
| [POCO F6](data/devices/poco-f6.md) | `xiaomi_hyperos` | HyperOS, MIUI | 55 | 12 | 15 | 8 | [manual](data/manuals/xiaomi.md) |
| [POCO X6](data/devices/poco-x6.md) | `xiaomi_hyperos` | HyperOS, MIUI | 75 | 21 | 25 | 8 | [manual](data/manuals/xiaomi.md) |
| [Redmi 13C](data/devices/redmi-13c.md) | `xiaomi_hyperos` | HyperOS, MIUI | 75 | 22 | 26 | 9 | [manual](data/manuals/xiaomi.md) |
| [Redmi Note 13](data/devices/redmi-note-13.md) | `xiaomi_hyperos` | HyperOS, MIUI | 68 | 20 | 28 | 8 | [manual](data/manuals/xiaomi.md) |
| [Redmi Note 14](data/devices/redmi-note-14.md) | `xiaomi_hyperos` | HyperOS, MIUI | 75 | 23 | 25 | 6 | [manual](data/manuals/xiaomi.md) |
| [Xiaomi 14](data/devices/xiaomi-14.md) | `xiaomi_hyperos` | HyperOS, MIUI | 71 | 12 | 23 | 10 | [manual](data/manuals/xiaomi.md) |
| [Xiaomi HyperOS](data/devices/xiaomi-hyperos.md) | `xiaomi_hyperos` | HyperOS, MIUI | 75 | 23 | 25 | 6 | — |

## MCP Server Source (`src/`)

- [src/index.ts](src/index.ts) — Local stdio MCP server entrypoint (zero stdout pollution, zero API keys)
- [src/tools.ts](src/tools.ts) — All 8 open-source MCP tools (`identify_device`, `check_debloat_list`, `get_safe_basics`, `get_verified_procedure`, `generate_safe_script`, `report_outcome`, `get_device_manual`, `search_troubleshooting`) + 2 resources (`grabb://stats`, `grabb://safety`)
- [src/consensus.ts](src/consensus.ts) — Deterministic two-source conflict state machine, `CORE_RE` protection, bootloop safety lock, and procedure rollup
- [src/db.ts](src/db.ts) — Built-in `node:sqlite` wrapper (FTS5, transactions, zero native addons)
- [src/parser.ts](src/parser.ts) — Raw `adb shell pm ...` / `pm list packages` line parser & package ID validator
- [src/script_gen.ts](src/script_gen.ts) — Dry-run reversible `pm disable-user` + paired `rollback.sh` generator

## Data Pipeline & Automation Scripts (`scripts/`)

- [scripts/schema.sql](scripts/schema.sql) — Canonical 9-table + FTS5 + trigram DDL
- [scripts/queries_300.json](scripts/queries_300.json) — 300 curated device/failure search queries
- [scripts/run_searches.py](scripts/run_searches.py) — Rate-limited Context.dev search collector
- [scripts/clean_urls.py](scripts/clean_urls.py) — Deduplicator & SEO/AI content-farm filter
- [scripts/scrape_curated.py](scripts/scrape_curated.py) — Rate-limited page scraper with firmware detection
- [scripts/extract_corpus.py](scripts/extract_corpus.py) — Structured package/verdict/procedure extractor (synthesized summaries only)
- [scripts/import_cleanyourtv.py](scripts/import_cleanyourtv.py) — Importer for `Gathin23/cleanyourtv` (552 models, evidence, quirks, troubleshooting)
- [scripts/manual_queries.json](scripts/manual_queries.json) — Official TV & phone manual discovery queries
- [scripts/fetch_manuals.py](scripts/fetch_manuals.py) — Rate-limited official manual search & HTML scraper
- [scripts/extract_manuals.py](scripts/extract_manuals.py) — Structured OEM manual & recovery checklist extractor
- [scripts/build_db.ts](scripts/build_db.ts) — Multi-bundle idempotent SQLite builder & consensus recomputer
- [scripts/generate_index.mjs](scripts/generate_index.mjs) — Regenerates `data/devices/*.md`, `data/manuals/*.md`, `data/cleanyourtv_models.md`, `data/troubleshooting.md`, and `index.md`

## Documentation & Tests

- [docs/PRODUCT_SPEC.md](docs/PRODUCT_SPEC.md) — Lean v1 schema, conflict state machine, and URL quality rubric
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — Original engineering & SQLite evaluation notes
- [docs/VALIDATION_POSTS.md](docs/VALIDATION_POSTS.md) — Community feedback post drafts
- [tests/grabb.test.ts](tests/grabb.test.ts) — TypeScript unit, conflict-engine, `CORE_RE`, 8-tool MCP E2E, and live-DB/index link checks
- [tests/test_pipeline.py](tests/test_pipeline.py) — Python extractor, CleanYourTV importer, and manual extractor unit tests

## Contributing & Sponsoring

- Found a broken package, new firmware regression, missing device/manual, or improvement? Open a Pull Request on GitHub (`https://github.com/virajshoor/grabb`).
- Interested in sponsoring **grabb**? Email **grabb@virajshoor.com**.
