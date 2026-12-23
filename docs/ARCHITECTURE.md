# grabb — Architecture & Data Specification

> **grabb** is a local [Model Context Protocol (MCP)](https://modelcontextprotocol.io) server backed by a curated SQLite database of owner-authorized TV and phone modding knowledge: debloating, custom launchers, sideloading, bootloader unlocking, rooting, custom ROMs, jailbreaking, service menus, dialer codes, DNS ad/telemetry blocking, and modding tools.

---

## 1. System Overview & Pipeline

```mermaid
flowchart LR
  SP["docs/search_plan.json<br/>(28 queries)"] --> CTX["Context.dev /v1/search<br/>+ page fetch"]
  CTX --> RAW["data/raw/<br/>raw corpus + URLs"]
  RAW --> PARSE["Astra Medium<br/>structured extraction"]
  PARSE --> JSON["data/seed/*.json<br/>IngestionBundle"]
  JSON --> SEED["scripts/seed.ts<br/>validate + upsert"]
  SEED --> DB[("data/grabb.db<br/>SQLite + FTS5")]
  DB --> MCP["src/index.ts<br/>MCP Server (stdio)"]
  MCP --> CLIENT["AI Client<br/>(Claude / Cursor / T3)"]
  CLIENT -. "add_entry (origin='user')" .-> DB
```

### Core Design Goals
1. **Zero native build pain**: Runs cleanly on Node.js 22.13+ (verified on local `v26.15.0`) using built-in `node:sqlite` with zero C++ compilation or `node-gyp`.
2. **Instant, forgiving local search**: Per-entity FTS5 virtual tables (`porter unicode61` + `trigram` for package IDs) paired with safe query escaping and `LIKE` fallback for dialer/remote sequences containing `*` or `#`.
3. **Reversible & safety-first outputs**: Every debloat package carries risk level, `breaks_what`, and rollback command; scripts default to `pm disable-user --user 0` and include safety headers and undo sections.
4. **User-extensible without clobbering**: Rows track `origin` (`'curated'` vs `'user'`). Re-running the curated seeder updates `'curated'` rows idempotently while leaving `'user'` rows intact.
5. **LLM-token disciplined**: List/search tools return compact summaries with hard caps; full step arrays load only via `get_guide` or `grabb://guide/{slug}`.

---

## 2. Runtime & Stack Recommendation

### Verified Local Environment
| Component | Verified Version | Notes |
| --- | --- | --- |
| Node.js | `v26.15.0` | Built-in `node:sqlite`, native TypeScript type-stripping enabled by default |
| Embedded SQLite (`node:sqlite`) | `3.55.0` | `ENABLE_FTS5`, `ENABLE_FTS3`, `ENABLE_MATH_FUNCTIONS`, `WAL`, `THREADSAFE=1` |
| System `sqlite3` CLI | `3.54.0` | Handy for offline inspection & `.backup` |
| npm | `11.21.3` | Standard lockfile + scripts |
| `@modelcontextprotocol/sdk` | `1.32.3` | Peer deps: `zod: '^3.25 \|\| ^4.0'`, `@cfworker/json-schema: '^4.1.1'` |
| `zod` | `4.6.7` | Compatible with SDK `1.32.3` peer range (`^3.25 \|\| ^4.0`) |

### Language & Module System
- **TypeScript (strict, ESM)** with `"type": "module"` in `package.json`.
- **Dev / seed execution**: Node 26 runs `.ts` directly via built-in type-stripping (`node scripts/seed.ts`) — avoid non-erasable TS syntax (`enum`, parameter properties, namespaces); use string literal unions and `as const` objects instead.
- **Distribution build**: Compile with `tsc` (`module: "NodeNext"`, `moduleResolution: "NodeNext"`, `target: "ES2023"`) into `dist/` so `bin.grabb` works cleanly across any compatible Node runtime without flags.

### MCP SDK Transport & Rules
- Use `@modelcontextprotocol/sdk/server/mcp.js` (`McpServer`, `ResourceTemplate`) and `@modelcontextprotocol/sdk/server/stdio.js` (`StdioServerTransport`).
- Use the current registration API: `server.registerTool()`, `server.registerResource()`, and `server.registerPrompt()`.
- **Strict stdio hygiene**: `stdout` is exclusively reserved for JSON-RPC frames. **Never call `console.log()`** inside server code or imported helpers. Route all diagnostics to `console.error()`.
- **Dual responses**: Return concise human-readable Markdown/JSON in `content: [{ type: "text", text }]` **and** typed `structuredContent` (matching `outputSchema` where declared) so both LLMs and programmatic MCP clients consume responses cleanly.

### SQLite Driver Evaluation: `node:sqlite` vs `better-sqlite3`

| Criterion | `node:sqlite` (`Database` / `DatabaseSync`) | `better-sqlite3` |
| --- | --- | --- |
| Native build / `node-gyp` | **None** (built into Node binary) | Requires native addon compile or matching prebuild per Node ABI |
| Local Node `v26.15.0` status | **Verified**, zero runtime warnings, SQLite `3.55.0` | Works if rebuilt for ABI, lags on brand-new Node majors |
| API naming | `Database` (`DatabaseSync` is identical alias: `Database === DatabaseSync`) | `Database` |
| FTS5 (`porter unicode61`, `trigram`, `bm25()`, `snippet()`) | **Verified working** (`ENABLE_FTS5` compiled in) | Built in |
| JSON functions (`json_each`, `json_array`) | **Verified working** | Built in |
| Foreign keys | Constructor option `{ enableForeignKeyConstraints: true }` | `db.pragma('foreign_keys = ON')` |
| Busy timeout & WAL | `{ timeout: 5000 }` + `PRAGMA journal_mode = WAL;` | `db.pragma(...)` |
| Transaction helper | Manual `BEGIN`/`COMMIT`/`ROLLBACK` wrapper (~10 lines) | Built-in `db.transaction()` |
| Row object prototype | Null-prototype (`[Object: null prototype]`) — normalize if needed | Standard `Object.prototype` |
| Custom extensions (`sqlite-vec`, etc.) | Opt-in via `enableLoadExtension`, depends on build | Supported |
| Cross-version Node floor | Node `>=22.13` (FTS5 availability can vary on early 22.x builds) | Node `>=18` |

**Decision: Use `node:sqlite` (`Database`, imported from `'node:sqlite'`).**
Set `"engines": { "node": ">=22.13.0" }` and run a fast startup capability check for FTS5 (`CREATE TEMP VIRTUAL TABLE ...` or `PRAGMA compile_options` check for `ENABLE_FTS5`) so any older/custom Node build fails with an actionable error message. Reconsider `better-sqlite3` only if support for Node `<=20` or native extensions like `sqlite-vec` becomes a hard requirement.

**Recommended `node:sqlite` wrapper conventions (`src/db.ts`):**
```ts
import { Database } from 'node:sqlite';

export function openGrabbDb(dbPath: string, readOnly = false): Database {
  const db = new Database(dbPath, {
    readOnly,
    timeout: 5000,
    enableForeignKeyConstraints: true,
  });
  db.exec('PRAGMA busy_timeout = 5000;');
  if (!readOnly) {
    db.exec('PRAGMA journal_mode = WAL;');
    db.exec('PRAGMA synchronous = NORMAL;');
  }
  return db;
}

export function withTransaction<T>(db: Database, fn: () => T): T {
  db.exec('BEGIN IMMEDIATE;');
  try {
    const result = fn();
    db.exec('COMMIT;');
    return result;
  } catch (err) {
    if (db.isTransaction) db.exec('ROLLBACK;');
    throw err;
  }
}

export function toPlain<T extends Record<string, unknown>>(row: unknown): T {
  return Object.assign({}, row) as T;
}
```

### Database Path Resolution & Env Vars
| Env Var | Default | Purpose |
| --- | --- | --- |
| `GRABB_DB_PATH` | `<repo>/data/grabb.db` | Override SQLite database location (e.g., `~/.local/share/grabb/grabb.db`) |
| `GRABB_READ_ONLY` | `false` (`"0"`) | Set `"1"` / `"true"` to open SQLite `readOnly` and disable `add_entry` |

### Proposed Repository Layout
```text
grabb/
├── package.json
├── tsconfig.json
├── README.md
├── assets/
│   └── icon.svg
├── docs/
│   ├── ARCHITECTURE.md          # This specification
│   └── search_plan.json         # 28 Context.dev /v1/search queries
├── data/
│   ├── raw/                     # (gitignored or archived) fetched search outputs
│   ├── seed/                    # Curated IngestionBundle JSON files
│   └── grabb.db                 # Built SQLite database (WAL sidecars ignored)
├── scripts/
│   ├── schema.sql               # Canonical DDL (also bundled/loaded on init)
│   └── seed.ts                  # Validated, idempotent IngestionBundle loader
├── src/
│   ├── index.ts                 # MCP stdio entrypoint (zero stdout logging)
│   ├── db.ts                    # node:sqlite open, pragmas, migrations, helpers
│   ├── search.ts                # FTS5 sanitizer, per-entity BM25 search, fallback
│   ├── formatters.ts            # ADB script generator, DNS blocklist formatters
│   ├── validation.ts            # Shared Zod schemas & safe regex validators
│   ├── tools/                   # One module per logical tool group
│   ├── resources.ts             # grabb:// resource registrations
│   └── prompts.ts               # plan-device-mod, audit-debloat-list, troubleshoot-mod
└── tests/                       # node:test suite (schema, FTS5, injection, MCP)
```

---

## 3. SQLite Database Schema

### Canonical Enumerations
- **`target_type`**: `'tv' | 'phone' | 'both'` (for guides; devices/platforms use `'tv' | 'phone'`).
- **`platform` (canonical PK values in `platforms`)**:
  - TV: `android_tv`, `google_tv`, `fire_tv`, `webos`, `tizen`, `roku`, `tvos`, `vidaa`, `smartcast`
  - Phone: `android`, `ios`
- **`brand`**: Lowercase canonical slug (`'samsung'`, `'lg'`, `'sony'`, `'tcl'`, `'hisense'`, `'vizio'`, `'amazon'`, `'roku'`, `'google'`, `'apple'`, `'xiaomi'`, `'redmi'`, `'poco'`, `'oneplus'`, `'nothing'`, `'motorola'`, `'nvidia'`, `'all'`). Use `'all'` (never `NULL`) for platform-wide entries so SQLite `UNIQUE(...)` constraints deduplicate reliably.
- **Package `risk_level`** (ordered numerically for `max_risk` filtering):
  1. `safe` — Zero expected side effects; safe across nearly all devices.
  2. `recommended` — High-value bloat/ad/telemetry removal; rarely missed.
  3. `caution` — May break OEM features, casting, voice, OTA, or accessories; inspect `breaks_what`.
  4. `dangerous` — Risk of bootloop, lost System UI, telephony, Widevine/DRM, or Settings breakage.
- **Guide & Secret Code `risk_level`**: `'low' | 'medium' | 'high' | 'brick_risk'`.
- **Guide `category`**: `'debloat' | 'launcher' | 'sideload' | 'root' | 'bootloader' | 'custom_rom' | 'service_menu' | 'adblock' | 'customization' | 'recovery' | 'jailbreak' | 'hidden_codes'`.
- **Guide `difficulty`**: `'beginner' | 'intermediate' | 'advanced' | 'expert'`.
- **`origin`**: `'curated' | 'user'`.

### Canonical DDL (`scripts/schema.sql`)

```sql
-- ============================================================================
-- grabb SQLite schema (SQLite >= 3.38 with FTS5 + JSON1; tested on 3.55.0)
-- ============================================================================

CREATE TABLE IF NOT EXISTS schema_migrations (
  version     INTEGER PRIMARY KEY,
  applied_at  TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  description TEXT    NOT NULL
);

-- 1. Reference platforms
CREATE TABLE IF NOT EXISTS platforms (
  id                 TEXT PRIMARY KEY,
  category           TEXT NOT NULL CHECK (category IN ('tv', 'phone')),
  display_name       TEXT NOT NULL,
  default_mod_vector TEXT NOT NULL, -- e.g. 'adb', 'sdb_developer_mode', 'webos_dev_mode', 'remote_codes', 'side_load_apple'
  ecosystem_notes    TEXT NOT NULL DEFAULT ''
);

-- 2. Devices & compatibility matrix
CREATE TABLE IF NOT EXISTS devices (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  category              TEXT NOT NULL CHECK (category IN ('tv', 'phone')),
  platform              TEXT NOT NULL REFERENCES platforms(id) ON UPDATE CASCADE,
  brand                 TEXT NOT NULL,
  model_family          TEXT NOT NULL,
  os_versions           TEXT NOT NULL DEFAULT '',
  bootloader_unlockable TEXT NOT NULL DEFAULT 'unknown'
                        CHECK (bootloader_unlockable IN ('yes', 'partial', 'regional', 'no', 'unknown')),
  root_status           TEXT NOT NULL DEFAULT 'unknown'
                        CHECK (root_status IN ('available', 'exploit_only', 'version_dependent', 'none', 'unknown')),
  notes                 TEXT NOT NULL DEFAULT '',
  source_url            TEXT NOT NULL DEFAULT '',
  origin                TEXT NOT NULL DEFAULT 'curated' CHECK (origin IN ('curated', 'user')),
  created_at            TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at            TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  UNIQUE (platform, brand, model_family)
);

-- 3. Debloatable / notable packages
CREATE TABLE IF NOT EXISTS packages (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  package_id    TEXT NOT NULL,
  platform      TEXT NOT NULL REFERENCES platforms(id) ON UPDATE CASCADE,
  brand         TEXT NOT NULL DEFAULT 'all',
  app_name      TEXT NOT NULL DEFAULT '',
  category      TEXT NOT NULL DEFAULT 'bloatware'
                CHECK (category IN (
                  'telemetry', 'adware', 'bloatware', 'oem', 'carrier',
                  'google', 'amazon', 'microsoft', 'social', 'media',
                  'launcher', 'voice', 'store', 'ota', 'system', 'other'
                )),
  risk_level    TEXT NOT NULL
                CHECK (risk_level IN ('safe', 'recommended', 'caution', 'dangerous')),
  description   TEXT NOT NULL DEFAULT '',
  disable_cmd   TEXT NOT NULL DEFAULT '',
  uninstall_cmd TEXT NOT NULL DEFAULT '',
  restore_cmd   TEXT NOT NULL DEFAULT '',
  breaks_what   TEXT NOT NULL DEFAULT '',
  source_url    TEXT NOT NULL DEFAULT '',
  origin        TEXT NOT NULL DEFAULT 'curated' CHECK (origin IN ('curated', 'user')),
  created_at    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  UNIQUE (platform, brand, package_id)
);

-- 4. Step-by-step guides & hacks
CREATE TABLE IF NOT EXISTS guides (
  id                 INTEGER PRIMARY KEY AUTOINCREMENT,
  slug               TEXT NOT NULL UNIQUE,
  title              TEXT NOT NULL,
  summary            TEXT NOT NULL DEFAULT '',
  category           TEXT NOT NULL
                     CHECK (category IN (
                       'debloat', 'launcher', 'sideload', 'root', 'bootloader',
                       'custom_rom', 'service_menu', 'adblock', 'customization',
                       'recovery', 'jailbreak', 'hidden_codes'
                     )),
  target_type        TEXT NOT NULL CHECK (target_type IN ('tv', 'phone', 'both')),
  platforms_json     TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(platforms_json) AND json_type(platforms_json) = 'array'),
  brands_json        TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(brands_json) AND json_type(brands_json) = 'array'),
  difficulty         TEXT NOT NULL CHECK (difficulty IN ('beginner', 'intermediate', 'advanced', 'expert')),
  risk_level         TEXT NOT NULL CHECK (risk_level IN ('low', 'medium', 'high', 'brick_risk')),
  root_required      INTEGER NOT NULL DEFAULT 0 CHECK (root_required IN (0, 1)),
  os_version_notes   TEXT NOT NULL DEFAULT '',
  prerequisites_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(prerequisites_json) AND json_type(prerequisites_json) = 'array'),
  steps_json         TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(steps_json) AND json_type(steps_json) = 'array'),
  commands_json      TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(commands_json) AND json_type(commands_json) = 'array'),
  undo_steps_json    TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(undo_steps_json) AND json_type(undo_steps_json) = 'array'),
  warnings_json      TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(warnings_json) AND json_type(warnings_json) = 'array'),
  sources_json       TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(sources_json) AND json_type(sources_json) = 'array'),
  origin             TEXT NOT NULL DEFAULT 'curated' CHECK (origin IN ('curated', 'user')),
  created_at         TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at         TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

-- 5. Secret dialer codes, TV remote sequences, ADB triggers & hidden URLs
CREATE TABLE IF NOT EXISTS secret_codes (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  platform         TEXT NOT NULL REFERENCES platforms(id) ON UPDATE CASCADE,
  brand            TEXT NOT NULL DEFAULT 'all',
  code_or_sequence TEXT NOT NULL,
  input_method     TEXT NOT NULL CHECK (input_method IN ('dialer', 'remote', 'adb', 'url')),
  name             TEXT NOT NULL,
  description      TEXT NOT NULL DEFAULT '',
  risk_level       TEXT NOT NULL CHECK (risk_level IN ('low', 'medium', 'high', 'brick_risk')),
  model_notes      TEXT NOT NULL DEFAULT '',
  warning          TEXT NOT NULL DEFAULT '',
  source_url       TEXT NOT NULL DEFAULT '',
  origin           TEXT NOT NULL DEFAULT 'curated' CHECK (origin IN ('curated', 'user')),
  created_at       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  UNIQUE (platform, brand, code_or_sequence, input_method)
);

-- 6. Telemetry / ad / ACR DNS blocklist domains
CREATE TABLE IF NOT EXISTS blocklists (
  id                 INTEGER PRIMARY KEY AUTOINCREMENT,
  platform           TEXT NOT NULL REFERENCES platforms(id) ON UPDATE CASCADE,
  brand              TEXT NOT NULL DEFAULT 'all',
  domain             TEXT NOT NULL,
  purpose            TEXT NOT NULL DEFAULT 'telemetry',
  breaks_what        TEXT NOT NULL DEFAULT '',
  recommended_method TEXT NOT NULL DEFAULT 'dns', -- e.g. 'dns', 'pihole', 'adguard_home', 'nextdns', 'router_firewall'
  source_url         TEXT NOT NULL DEFAULT '',
  origin             TEXT NOT NULL DEFAULT 'curated' CHECK (origin IN ('curated', 'user')),
  created_at         TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at         TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  UNIQUE (platform, brand, domain)
);

-- 7. Curated modding tools catalog
CREATE TABLE IF NOT EXISTS tools_catalog (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  slug           TEXT NOT NULL UNIQUE,
  name           TEXT NOT NULL UNIQUE,
  category       TEXT NOT NULL, -- e.g. 'launcher', 'debloater', 'sideload', 'root', 'homebrew', 'adblock', 'media', 'recovery'
  platforms_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(platforms_json) AND json_type(platforms_json) = 'array'),
  repo_or_url    TEXT NOT NULL DEFAULT '',
  requires_root  INTEGER NOT NULL DEFAULT 0 CHECK (requires_root IN (0, 1)),
  is_open_source INTEGER NOT NULL DEFAULT 1 CHECK (is_open_source IN (0, 1)),
  description    TEXT NOT NULL DEFAULT '',
  install_notes  TEXT NOT NULL DEFAULT '',
  source_url     TEXT NOT NULL DEFAULT '',
  origin         TEXT NOT NULL DEFAULT 'curated' CHECK (origin IN ('curated', 'user')),
  created_at     TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at     TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

-- 8. Provenance sources
CREATE TABLE IF NOT EXISTS sources (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  url        TEXT NOT NULL UNIQUE,
  title      TEXT NOT NULL DEFAULT '',
  domain     TEXT NOT NULL DEFAULT '',
  fetched_at TEXT NOT NULL DEFAULT '',
  topic      TEXT NOT NULL DEFAULT '',
  query_id   TEXT NOT NULL DEFAULT '',
  notes      TEXT NOT NULL DEFAULT ''
);

-- Standard secondary indexes for fast filtered lookups
CREATE INDEX IF NOT EXISTS idx_devices_cat_plat_brand    ON devices(category, platform, brand);
CREATE INDEX IF NOT EXISTS idx_packages_plat_brand_risk  ON packages(platform, brand, risk_level);
CREATE INDEX IF NOT EXISTS idx_packages_category         ON packages(category);
CREATE INDEX IF NOT EXISTS idx_guides_cat_target_diff    ON guides(category, target_type, difficulty);
CREATE INDEX IF NOT EXISTS idx_guides_risk_root          ON guides(risk_level, root_required);
CREATE INDEX IF NOT EXISTS idx_codes_plat_brand_method   ON secret_codes(platform, brand, input_method);
CREATE INDEX IF NOT EXISTS idx_blocklists_plat_brand     ON blocklists(platform, brand);
CREATE INDEX IF NOT EXISTS idx_blocklists_domain         ON blocklists(domain);
CREATE INDEX IF NOT EXISTS idx_tools_category_root       ON tools_catalog(category, requires_root);
CREATE INDEX IF NOT EXISTS idx_sources_topic_domain      ON sources(topic, domain);

-- ============================================================================
-- FTS5 External-Content Virtual Tables (zero duplicate text storage)
-- ============================================================================

-- Devices FTS
CREATE VIRTUAL TABLE IF NOT EXISTS devices_fts USING fts5(
  brand, model_family, platform, os_versions, notes,
  content='devices', content_rowid='id', tokenize='porter unicode61'
);

-- Packages FTS (word/stem search + dedicated trigram table for dotted ID substrings)
CREATE VIRTUAL TABLE IF NOT EXISTS packages_fts USING fts5(
  package_id, app_name, brand, platform, category, description, breaks_what,
  content='packages', content_rowid='id', tokenize='porter unicode61'
);
CREATE VIRTUAL TABLE IF NOT EXISTS packages_trigram_fts USING fts5(
  package_id, app_name,
  content='packages', content_rowid='id', tokenize='trigram'
);

-- Guides FTS (steps/commands JSON included so command names like 'disable-user' match)
CREATE VIRTUAL TABLE IF NOT EXISTS guides_fts USING fts5(
  slug, title, summary, category, platforms_json, brands_json,
  prerequisites_json, steps_json, commands_json, warnings_json,
  content='guides', content_rowid='id', tokenize='porter unicode61'
);

-- Secret codes FTS
CREATE VIRTUAL TABLE IF NOT EXISTS secret_codes_fts USING fts5(
  name, code_or_sequence, brand, platform, input_method, description, model_notes, warning,
  content='secret_codes', content_rowid='id', tokenize='porter unicode61'
);

-- Blocklists FTS
CREATE VIRTUAL TABLE IF NOT EXISTS blocklists_fts USING fts5(
  domain, brand, platform, purpose, breaks_what, recommended_method,
  content='blocklists', content_rowid='id', tokenize='porter unicode61'
);

-- Tools FTS
CREATE VIRTUAL TABLE IF NOT EXISTS tools_fts USING fts5(
  name, slug, category, platforms_json, description, install_notes,
  content='tools_catalog', content_rowid='id', tokenize='porter unicode61'
);

-- ============================================================================
-- FTS5 Synchronization Triggers (INSERT / DELETE / UPDATE)
-- Pattern repeated identically for each external-content table.
-- ============================================================================

CREATE TRIGGER IF NOT EXISTS trg_devices_ai AFTER INSERT ON devices BEGIN
  INSERT INTO devices_fts(rowid, brand, model_family, platform, os_versions, notes)
  VALUES (new.id, new.brand, new.model_family, new.platform, new.os_versions, new.notes);
END;
CREATE TRIGGER IF NOT EXISTS trg_devices_ad AFTER DELETE ON devices BEGIN
  INSERT INTO devices_fts(devices_fts, rowid, brand, model_family, platform, os_versions, notes)
  VALUES ('delete', old.id, old.brand, old.model_family, old.platform, old.os_versions, old.notes);
END;
CREATE TRIGGER IF NOT EXISTS trg_devices_au AFTER UPDATE ON devices BEGIN
  INSERT INTO devices_fts(devices_fts, rowid, brand, model_family, platform, os_versions, notes)
  VALUES ('delete', old.id, old.brand, old.model_family, old.platform, old.os_versions, old.notes);
  INSERT INTO devices_fts(rowid, brand, model_family, platform, os_versions, notes)
  VALUES (new.id, new.brand, new.model_family, new.platform, new.os_versions, new.notes);
END;

CREATE TRIGGER IF NOT EXISTS trg_packages_ai AFTER INSERT ON packages BEGIN
  INSERT INTO packages_fts(rowid, package_id, app_name, brand, platform, category, description, breaks_what)
  VALUES (new.id, new.package_id, new.app_name, new.brand, new.platform, new.category, new.description, new.breaks_what);
  INSERT INTO packages_trigram_fts(rowid, package_id, app_name)
  VALUES (new.id, new.package_id, new.app_name);
END;
CREATE TRIGGER IF NOT EXISTS trg_packages_ad AFTER DELETE ON packages BEGIN
  INSERT INTO packages_fts(packages_fts, rowid, package_id, app_name, brand, platform, category, description, breaks_what)
  VALUES ('delete', old.id, old.package_id, old.app_name, old.brand, old.platform, old.category, old.description, old.breaks_what);
  INSERT INTO packages_trigram_fts(packages_trigram_fts, rowid, package_id, app_name)
  VALUES ('delete', old.id, old.package_id, old.app_name);
END;
CREATE TRIGGER IF NOT EXISTS trg_packages_au AFTER UPDATE ON packages BEGIN
  INSERT INTO packages_fts(packages_fts, rowid, package_id, app_name, brand, platform, category, description, breaks_what)
  VALUES ('delete', old.id, old.package_id, old.app_name, old.brand, old.platform, old.category, old.description, old.breaks_what);
  INSERT INTO packages_trigram_fts(packages_trigram_fts, rowid, package_id, app_name)
  VALUES ('delete', old.id, old.package_id, old.app_name);
  INSERT INTO packages_fts(rowid, package_id, app_name, brand, platform, category, description, breaks_what)
  VALUES (new.id, new.package_id, new.app_name, new.brand, new.platform, new.category, new.description, new.breaks_what);
  INSERT INTO packages_trigram_fts(rowid, package_id, app_name)
  VALUES (new.id, new.package_id, new.app_name);
END;

CREATE TRIGGER IF NOT EXISTS trg_guides_ai AFTER INSERT ON guides BEGIN
  INSERT INTO guides_fts(rowid, slug, title, summary, category, platforms_json, brands_json, prerequisites_json, steps_json, commands_json, warnings_json)
  VALUES (new.id, new.slug, new.title, new.summary, new.category, new.platforms_json, new.brands_json, new.prerequisites_json, new.steps_json, new.commands_json, new.warnings_json);
END;
CREATE TRIGGER IF NOT EXISTS trg_guides_ad AFTER DELETE ON guides BEGIN
  INSERT INTO guides_fts(guides_fts, rowid, slug, title, summary, category, platforms_json, brands_json, prerequisites_json, steps_json, commands_json, warnings_json)
  VALUES ('delete', old.id, old.slug, old.title, old.summary, old.category, old.platforms_json, old.brands_json, old.prerequisites_json, old.steps_json, old.commands_json, old.warnings_json);
END;
CREATE TRIGGER IF NOT EXISTS trg_guides_au AFTER UPDATE ON guides BEGIN
  INSERT INTO guides_fts(guides_fts, rowid, slug, title, summary, category, platforms_json, brands_json, prerequisites_json, steps_json, commands_json, warnings_json)
  VALUES ('delete', old.id, old.slug, old.title, old.summary, old.category, old.platforms_json, old.brands_json, old.prerequisites_json, old.steps_json, old.commands_json, old.warnings_json);
  INSERT INTO guides_fts(rowid, slug, title, summary, category, platforms_json, brands_json, prerequisites_json, steps_json, commands_json, warnings_json)
  VALUES (new.id, new.slug, new.title, new.summary, new.category, new.platforms_json, new.brands_json, new.prerequisites_json, new.steps_json, new.commands_json, new.warnings_json);
END;

CREATE TRIGGER IF NOT EXISTS trg_codes_ai AFTER INSERT ON secret_codes BEGIN
  INSERT INTO secret_codes_fts(rowid, name, code_or_sequence, brand, platform, input_method, description, model_notes, warning)
  VALUES (new.id, new.name, new.code_or_sequence, new.brand, new.platform, new.input_method, new.description, new.model_notes, new.warning);
END;
CREATE TRIGGER IF NOT EXISTS trg_codes_ad AFTER DELETE ON secret_codes BEGIN
  INSERT INTO secret_codes_fts(secret_codes_fts, rowid, name, code_or_sequence, brand, platform, input_method, description, model_notes, warning)
  VALUES ('delete', old.id, old.name, old.code_or_sequence, old.brand, old.platform, old.input_method, old.description, old.model_notes, old.warning);
END;
CREATE TRIGGER IF NOT EXISTS trg_codes_au AFTER UPDATE ON secret_codes BEGIN
  INSERT INTO secret_codes_fts(secret_codes_fts, rowid, name, code_or_sequence, brand, platform, input_method, description, model_notes, warning)
  VALUES ('delete', old.id, old.name, old.code_or_sequence, old.brand, old.platform, old.input_method, old.description, old.model_notes, old.warning);
  INSERT INTO secret_codes_fts(rowid, name, code_or_sequence, brand, platform, input_method, description, model_notes, warning)
  VALUES (new.id, new.name, new.code_or_sequence, new.brand, new.platform, new.input_method, new.description, new.model_notes, new.warning);
END;

CREATE TRIGGER IF NOT EXISTS trg_blocklists_ai AFTER INSERT ON blocklists BEGIN
  INSERT INTO blocklists_fts(rowid, domain, brand, platform, purpose, breaks_what, recommended_method)
  VALUES (new.id, new.domain, new.brand, new.platform, new.purpose, new.breaks_what, new.recommended_method);
END;
CREATE TRIGGER IF NOT EXISTS trg_blocklists_ad AFTER DELETE ON blocklists BEGIN
  INSERT INTO blocklists_fts(blocklists_fts, rowid, domain, brand, platform, purpose, breaks_what, recommended_method)
  VALUES ('delete', old.id, old.domain, old.brand, old.platform, old.purpose, old.breaks_what, old.recommended_method);
END;
CREATE TRIGGER IF NOT EXISTS trg_blocklists_au AFTER UPDATE ON blocklists BEGIN
  INSERT INTO blocklists_fts(blocklists_fts, rowid, domain, brand, platform, purpose, breaks_what, recommended_method)
  VALUES ('delete', old.id, old.domain, old.brand, old.platform, old.purpose, old.breaks_what, old.recommended_method);
  INSERT INTO blocklists_fts(rowid, domain, brand, platform, purpose, breaks_what, recommended_method)
  VALUES (new.id, new.domain, new.brand, new.platform, new.purpose, new.breaks_what, new.recommended_method);
END;

CREATE TRIGGER IF NOT EXISTS trg_tools_ai AFTER INSERT ON tools_catalog BEGIN
  INSERT INTO tools_fts(rowid, name, slug, category, platforms_json, description, install_notes)
  VALUES (new.id, new.name, new.slug, new.category, new.platforms_json, new.description, new.install_notes);
END;
CREATE TRIGGER IF NOT EXISTS trg_tools_ad AFTER DELETE ON tools_catalog BEGIN
  INSERT INTO tools_fts(tools_fts, rowid, name, slug, category, platforms_json, description, install_notes)
  VALUES ('delete', old.id, old.name, old.slug, old.category, old.platforms_json, old.description, old.install_notes);
END;
CREATE TRIGGER IF NOT EXISTS trg_tools_au AFTER UPDATE ON tools_catalog BEGIN
  INSERT INTO tools_fts(tools_fts, rowid, name, slug, category, platforms_json, description, install_notes)
  VALUES ('delete', old.id, old.name, old.slug, old.category, old.platforms_json, old.description, old.install_notes);
  INSERT INTO tools_fts(rowid, name, slug, category, platforms_json, description, install_notes)
  VALUES (new.id, new.name, new.slug, new.category, new.platforms_json, new.description, new.install_notes);
END;
```

### Querying JSON Array Columns Safely
Always filter `platforms_json` and `brands_json` using SQLite's `json_each()` — never `LIKE '%"android"%'` (which falsely matches `"android_tv"`):
```sql
SELECT g.* FROM guides g
WHERE EXISTS (SELECT 1 FROM json_each(g.platforms_json) WHERE value = :platform);
```

### FTS5 Query Sanitization & Exact-Code Fallback (`src/search.ts`)
Dialer codes (`*#0*#`, `*#*#4636#*#*`), dotted package names (`com.amazon.vizzini`), and remote sequences (`Mute 1 8 2 Power`) contain FTS5 syntax characters (`*`, `#`, `-`, `+`, `:`, `"`).
- **Standard FTS5 sanitizer**: Split query on whitespace, strip stray quotes, wrap each token in double quotes with internal `"` doubled (`"token"`), optionally append `*` for prefix match on the last alphanumeric token (`>= 3` chars).
- **Secret-code exact fallback**: If query matches `/[*#]/`, bypass FTS5 on `secret_codes` and run parameterized `LIKE` against `code_or_sequence` (and `name`/`description`).
- **Package substring fallback**: For `packages`, union `packages_fts` BM25 hits with `packages_trigram_fts` when query length `>= 3` and has no whitespace (catches partial substrings like `firetv`, `bixby`, `msa`).
- **Cross-table BM25 weighting**: SQLite `bm25()` returns negative floats (more negative = better match). Normalize per entity using `-bm25(...)` with column weights (e.g., `guides_fts`: title `5.0`, slug `4.0`, summary `2.5`, category/brands/platforms `2.0`, steps/commands/warnings `1.0`) and merge via reciprocal rank or entity-boosted sort.

### Guide JSON Column Shapes (Contract for Astra Medium & `add_entry`)
```json
{
  "prerequisites_json": ["PC or Mac with platform-tools (adb)", "USB/Wireless Debugging enabled"],
  "steps_json": [
    { "order": 1, "title": "Enable Developer Options", "detail": "Tap Build Number 7 times.", "verification": "Developer options menu appears under System." }
  ],
  "commands_json": [
    { "label": "Check connected TV", "shell": "adb", "command": "adb devices", "reversible": true }
  ],
  "undo_steps_json": [
    { "order": 1, "title": "Re-enable disabled package", "command": "adb shell pm enable --user 0 com.example.bloat" }
  ],
  "warnings_json": ["Disabling the stock launcher before setting a replacement causes a black home screen."],
  "sources_json": [
    { "url": "https://example.org/guide", "title": "Source Title", "checked_at": "2026-12-23" }
  ]
}
```

### Seeded `platforms` Reference Rows (11 canonical rows)
| `id` | `category` | `display_name` | `default_mod_vector` |
| --- | --- | --- | --- |
| `android_tv` | `tv` | Android TV | `adb` |
| `google_tv` | `tv` | Google TV | `adb` |
| `fire_tv` | `tv` | Amazon Fire TV | `adb` |
| `webos` | `tv` | LG webOS | `webos_dev_mode` |
| `tizen` | `tv` | Samsung Tizen | `sdb_developer_mode` |
| `roku` | `tv` | Roku OS | `remote_codes_and_dns` |
| `tvos` | `tv` | Apple tvOS | `apple_sideload` |
| `vidaa` | `tv` | Hisense VIDAA | `remote_codes_and_dns` |
| `smartcast` | `tv` | Vizio SmartCast | `remote_codes_and_dns` |
| `android` | `phone` | Android | `adb_and_fastboot` |
| `ios` | `phone` | Apple iOS | `apple_sideload` |

---

## 4. MCP Server Interface

### Shared Zod Constants (`src/validation.ts`)
- `PlatformId`: `z.enum(['android_tv','google_tv','fire_tv','webos','tizen','roku','tvos','vidaa','smartcast','android','ios'])`
- `TargetType`: `z.enum(['tv','phone','both'])`
- `PackageRisk`: `z.enum(['safe','recommended','caution','dangerous'])`
- `GuideRisk`: `z.enum(['low','medium','high','brick_risk'])`
- `GuideCategory`: `z.enum(['debloat','launcher','sideload','root','bootloader','custom_rom','service_menu','adblock','customization','recovery','jailbreak','hidden_codes'])`
- `Difficulty`: `z.enum(['beginner','intermediate','advanced','expert'])`
- `PackageIdRegex`: `/^[a-zA-Z0-9][a-zA-Z0-9._-]{1,180}$/` (prevents shell injection in generated ADB scripts)
- `DomainRegex`: `/^(\*\.)?([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i` (prevents hosts/dnsmasq/AdGuard injection)
- `SlugRegex`: `/^[a-z0-9]+(?:-[a-z0-9]+)*$/`

### Tools (10 composable tools)

#### 1. `search_knowledge`
Full-text + filtered cross-entity search across `guides`, `packages`, `secret_codes`, `blocklists`, `tools`, and `devices`.
```ts
inputSchema: {
  query: z.string().min(1).max(200),
  types: z.array(z.enum(['guide', 'package', 'secret_code', 'blocklist', 'tool', 'device'])).optional(),
  target_type: z.enum(['tv', 'phone']).optional(),
  platform: PlatformId.optional(),
  brand: z.string().min(1).max(64).optional(),
  limit: z.number().int().min(1).max(50).default(15),
}
```
Returns `{ query, total_returned, results: Array<{ type, id_or_slug, title, platform, brand, risk_level?, snippet, summary }> }`.

#### 2. `list_devices_and_platforms`
Browse supported TV & phone platforms, brands, and database coverage counts.
```ts
inputSchema: {
  category: z.enum(['tv', 'phone']).optional(),
  platform: PlatformId.optional(),
  include_devices: z.boolean().default(true),
}
```
Returns per-platform metadata, counts (`devices`, `packages`, `guides`, `secret_codes`, `blocklists`, `tools`), distinct brands, and optional device matrix rows.

#### 3. `get_debloat_packages`
Filter packages for safe inspection with inline disable, uninstall, and restore commands.
```ts
inputSchema: {
  platform: PlatformId,
  brand: z.string().min(1).max(64).optional(),
  include_universal: z.boolean().default(true), // also include brand='all'
  max_risk: PackageRisk.optional(),             // cumulative: safe < recommended < caution < dangerous
  risk_levels: z.array(PackageRisk).optional(), // explicit override if provided
  category: z.string().max(40).optional(),
  query: z.string().max(120).optional(),
  limit: z.number().int().min(1).max(200).default(50),
  offset: z.number().int().min(0).default(0),
}
```
Returns `{ total, returned, risk_summary, packages: [...] }` (including `disable_cmd`, `uninstall_cmd`, `restore_cmd`, `breaks_what`, `source_url`).

#### 4. `generate_debloat_script`
Generates a copy-pasteable shell/PowerShell ADB script with safety headers, pre-flight checks, per-package comments, and paired rollback commands. **Never executes commands on the host.**
```ts
inputSchema: {
  platform: PlatformId,
  brand: z.string().min(1).max(64).optional(),
  include_universal: z.boolean().default(true),
  max_risk: PackageRisk.default('recommended'),
  mode: z.enum(['disable', 'uninstall', 'restore']).default('disable'),
  include_categories: z.array(z.string()).optional(),
  exclude_packages: z.array(z.string().regex(PackageIdRegex)).max(200).default([]),
  include_rollback: z.boolean().default(true),
  shell_format: z.enum(['posix', 'powershell']).default('posix'),
  target_user: z.number().int().min(0).max(99).default(0),
}
```
Behavior notes:
- Validates every emitted `package_id` against `PackageIdRegex` and quotes arguments safely before interpolation.
- Emits `#!/usr/bin/env bash` + `set -euo pipefail`, `adb devices` check, optional `adb shell pm list packages > packages_backup.txt` tip, and `|| echo "skipped: <pkg>"` so missing packages do not abort the script.
- If `platform` is non-ADB (`webos`, `tizen`, `roku`, `tvos`, `vidaa`, `smartcast`), returns `supported: false` with a clear explanation and points to relevant `guides`/`blocklists`/`tools`.
- Returns `{ supported, mode, package_count, risk_ceiling, warnings, script, rollback_script? }`.

#### 5. `list_guides`
Browse lightweight guide metadata cards (omits bulky `steps_json`/`commands_json` arrays).
```ts
inputSchema: {
  target_type: TargetType.optional(),
  platform: PlatformId.optional(),
  brand: z.string().min(1).max(64).optional(),
  category: GuideCategory.optional(),
  difficulty: Difficulty.optional(),
  max_risk: GuideRisk.optional(),
  root_required: z.boolean().optional(),
  query: z.string().max(120).optional(),
  limit: z.number().int().min(1).max(50).default(20),
  offset: z.number().int().min(0).default(0),
}
```

#### 6. `get_guide`
Fetch full step-by-step guide by `slug`, with parsed JSON fields, related `tools_catalog` entries matching its platforms/category, and an explicit top-level safety banner when `risk_level` is `'high'` or `'brick_risk'`.
```ts
inputSchema: {
  slug: z.string().regex(SlugRegex),
}
```
Returns `isError: true` if slug is not found (suggests close matches via `guides_fts`).

#### 7. `get_secret_codes`
Retrieve TV remote service-menu sequences, phone dialer codes, ADB intents, and hidden URLs.
```ts
inputSchema: {
  platform: PlatformId.optional(),
  brand: z.string().min(1).max(64).optional(),
  input_method: z.enum(['dialer', 'remote', 'adb', 'url']).optional(),
  max_risk: GuideRisk.optional(),
  query: z.string().max(120).optional(),
  limit: z.number().int().min(1).max(100).default(40),
}
```
Always highlights `warning` and `brick_risk` entries (e.g., LG `IN_STOP`, Samsung service menu factory calibration).

#### 8. `get_adblock_domains`
Retrieve OEM telemetry, ACR, and ad domains formatted for Pi-hole, AdGuard Home, NextDNS, hosts files, or dnsmasq.
```ts
inputSchema: {
  platform: PlatformId.optional(),
  brand: z.string().min(1).max(64).optional(),
  purpose: z.string().max(40).optional(),
  exclude_breaking: z.boolean().default(false), // filters rows where breaks_what is non-empty
  format: z.enum(['json', 'hosts', 'adblock', 'dnsmasq']).default('json'),
  limit: z.number().int().min(1).max(500).default(200),
}
```
Validates each domain against `DomainRegex` before rendering `hosts` (`0.0.0.0 domain`), `adblock` (`||domain^`), or `dnsmasq` (`local=/domain/`).

#### 9. `get_modding_tools`
Browse curated modding tools (Projectivy, SmartTube, UAD-ng, Shizuku, Canta, Magisk, KernelSU, webOS Dev Manager, TizenBrew, TrollStore, AltStore, SideStore, Nugget, Dopamine, palera1n, etc.).
```ts
inputSchema: {
  platform: PlatformId.optional(),
  category: z.string().max(40).optional(),
  requires_root: z.boolean().optional(),
  open_source_only: z.boolean().optional(),
  query: z.string().max(120).optional(),
  limit: z.number().int().min(1).max(100).default(40),
}
```

#### 10. `add_entry`
Local write tool allowing users/agents to expand their own `grabb.db` safely. Disabled cleanly if `GRABB_READ_ONLY=1` (returns `isError: true`).
```ts
inputSchema: {
  entry_type: z.enum(['device', 'package', 'guide', 'secret_code', 'blocklist', 'tool', 'source']),
  upsert: z.boolean().default(false),
  data: z.record(z.string(), z.unknown()), // validated server-side via strict per-type Zod schema
}
```
Rules:
- Always writes `origin = 'user'` (never spoofs `'curated'`).
- If `upsert: true`, refuses to overwrite an existing `'curated'` record unless `allow_override_curated: true` is explicitly passed (prevents accidental loss of reviewed baseline data).
- FTS5 indexes update automatically via SQLite triggers.

### Resources (`server.registerResource`)
| URI / Template | MIME Type | Purpose |
| --- | --- | --- |
| `grabb://stats` | `application/json` | Schema version, per-table row counts, platform breakdown, curated vs user counts, latest `updated_at` |
| `grabb://platforms` | `application/json` | Full `platforms` reference table plus distinct brand lists and row counts |
| `grabb://guide/{slug}` | `application/json` | Dynamic `ResourceTemplate` returning full parsed guide; implements `complete.slug` / `list` so clients can autocomplete slugs |
| `grabb://safety` | `text/markdown` | Concise legal scope, risk taxonomy, and reversible-first operating principles |

### Prompts (`server.registerPrompt`)
| Prompt Name | Arguments | Purpose |
| --- | --- | --- |
| `plan-device-mod` | `target_type`, `platform`, `brand`, `model?`, `goal`, `risk_tolerance?`, `allow_root?` | Directs the LLM to call `list_devices_and_platforms`, `get_guide`, `get_debloat_packages`, `get_adblock_domains`, `get_modding_tools`, and `get_secret_codes`, then output a phased, backup-first, reversible modding plan |
| `audit-debloat-list` | `platform`, `brand`, `packages_csv` | Compares a user's `adb shell pm list packages` output against `grabb` risk ratings and flags `caution`/`dangerous` entries before touching anything |
| `troubleshoot-mod` | `platform`, `brand`, `symptom` | Recovery-first troubleshooting: undo command → Safe Mode → ADB recovery → factory reset last resort |

---

## 5. Ingestion & Seeding Pipeline

1. **Search Execution**: Coordinator runs each query in [search_plan.json](file:///Users/viraj/.t3/projects/grabb/docs/search_plan.json) against Context.dev `/v1/search`, fetches top authoritative pages (GitHub repos, official wikis, XDA guides, r/AndroidTV, r/FireTV, webosbrew.org, grapheneos.org, ios.cfw.guide, Hagezi/NextDNS blocklists), and writes raw output into `data/raw/`.
2. **Structured Extraction (Astra Medium)**: Parses raw corpus into one or more `IngestionBundle` JSON files in `data/seed/`:
   ```ts
   interface IngestionBundle {
     bundle_id: string;
     generated_at: string;
     sources: SourceRow[];
     devices: DeviceRow[];
     packages: PackageRow[];
     guides: GuideRow[];
     secret_codes: SecretCodeRow[];
     blocklists: BlocklistRow[];
     tools_catalog: ToolRow[];
   }
   ```
3. **Validation & Idempotent Seeding (`scripts/seed.ts`)**:
   - Applies `scripts/schema.sql` and seeds the 11 canonical `platforms` rows.
   - Validates every record with the exact same Zod schemas used by `add_entry`.
   - Wraps each bundle inside `withTransaction(db, ...)`.
   - Upserts using `ON CONFLICT(...) DO UPDATE SET ... WHERE origin = 'curated'` so `'user'` customizations are never overwritten on re-seed.
   - Reports counts inserted / updated / skipped-user / rejected-validation to `stderr`.
4. **Freshness & Conflicting Claims**:
   - OS updates regularly break exploits or rename packages (e.g., Fire OS launcher blocks, HyperOS unlock policies, iOS TrollStore/jailbreak version cutoffs). Astra Medium MUST populate `os_version_notes` / `model_notes` rather than claiming universal applicability.

---

## 6. Safety, Legal & Security Guardrails

### Ethical & Legal Scope
- **In scope (owner-authorized device control)**: Debloating OEM/carrier apps, ad & telemetry blocking, privacy hardening, custom launchers, sideloading open-source/legitimate software (e.g., SmartTube, Kodi, Jellyfin, F-Droid, AltStore), bootloader unlocking, custom ROMs (GrapheneOS, LineageOS, CalyxOS), rooting/jailbreaking owned hardware, and diagnostic/service menus.
- **Strictly out of scope (reject during ingestion & `add_entry`)**: Widevine/DRM bypass, paid-service or subscription piracy, redistributed copyrighted APKs/IPAs, carrier SIM unlock exploits, IMEI modification, FRP/Google Account Lock bypass, iCloud Activation Lock bypass, or unauthorized access to devices the caller does not own.

### User Safety Controls
- **Reversible-first default**: Prefer `pm disable-user --user 0 <pkg>` over `pm uninstall --user 0 <pkg>`; always pair with `pm enable --user 0 <pkg>` or `cmd package install-existing <pkg>`.
- **Mandatory backup reminders**: Generated scripts and `plan-device-mod` advise exporting installed packages (`adb shell pm list packages > packages_backup.txt`) or encrypted iOS backups before modifying system state.
- **Explicit brick-risk warnings**: Any guide or secret code tagged `brick_risk` or `high` includes an unmistakable warning block explaining the failure mode (e.g., LG `IN_STOP` resetting panel/factory hours, OLED TPC/GSR burn-in impact, relocking a bootloader with a non-stock/unsupported ROM, flashing wrong `init_boot.img`, modifying MobileGestalt on incompatible iOS builds, erasing EFS/persist partitions).
- **Non-destructive server boundary**: `grabb` is a *knowledge & script-generation* server. It never invokes `adb`, `fastboot`, `sdb`, or `ssh` directly against user hardware.

### Server Security Hardening
- **Zero SQL string interpolation**: Every query uses prepared statements (`db.prepare(...).all(...)`) with bound parameters.
- **Command & config injection guards**: `PackageIdRegex` guards ADB scripts; `DomainRegex` guards `hosts`/`adblock`/`dnsmasq` output; POSIX single-quote escaping (`shellQuote`) wraps any non-regex values.
- **FTS5 injection guard**: `sanitizeFtsQuery()` quotes user tokens and falls back to parameterized `LIKE` for `*`/`#` dialer queries.
- **Stdio isolation**: Automated test asserts `stdout` contains only valid MCP JSON-RPC frames across tool calls and error paths.
- **Read-only deployment option**: `GRABB_READ_ONLY=1` disables `add_entry` and opens SQLite with `{ readOnly: true }`.
- **Input size limits**: Query strings capped (`<= 200` chars), tool result pagination capped (`limit <= 50..500`), preventing context bloat and runaway memory use.

---

## 7. Implementation Checklist & Testing Strategy

1. Initialize `package.json` (`"type": "module"`, `"engines": { "node": ">=22.13.0" }`, `@modelcontextprotocol/sdk`, `zod`, `typescript`, `@types/node`) and `tsconfig.json`.
2. Create `scripts/schema.sql`, `src/db.ts`, `src/validation.ts`, and `scripts/seed.ts`.
3. Execute `docs/search_plan.json` via Context.dev `/v1/search`, curate raw corpus, and run Astra Medium to produce `data/seed/*.json`.
4. Seed `data/grabb.db` and inspect row counts & missing provenance via `sqlite3` / `npm run seed`.
5. Implement `src/search.ts`, `src/formatters.ts`, `src/tools/*`, `src/resources.ts`, `src/prompts.ts`, and `src/index.ts`.
6. Verify with `node --test`:
   - Schema integrity, FK enforcement, FTS5 sync on `INSERT`/`UPDATE`/`DELETE`.
   - `sanitizeFtsQuery()` against `*#0*#`, `com.amazon.vizzini`, unbalanced quotes, `AND`/`OR`/`NOT`.
   - `generate_debloat_script` injection rejection (`foo; rm -rf /`), `max_risk` cumulative filtering, non-ADB platform fallback, paired rollback script.
   - `get_adblock_domains` output formatting (`hosts`, `adblock`, `dnsmasq`) and `DomainRegex` rejection.
   - `add_entry` refuses to overwrite `'curated'` rows by default and respects `GRABB_READ_ONLY=1`.
   - End-to-end stdio MCP smoke test (spawn `node dist/index.js`, initialize, call every tool/resource/prompt, verify zero non-JSON-RPC bytes on `stdout`).
