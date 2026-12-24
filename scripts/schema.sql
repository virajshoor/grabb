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
  id                     INTEGER PRIMARY KEY AUTOINCREMENT,
  device_scope           TEXT    NOT NULL UNIQUE,
  display_name           TEXT    NOT NULL,
  brand                  TEXT    NOT NULL,
  platform               TEXT    NOT NULL CHECK (platform IN (
                           'android_tv', 'google_tv', 'fire_tv',
                           'samsung_oneui', 'xiaomi_hyperos', 'android_generic',
                           'webos', 'tizen', 'ios',
                           'roku', 'vidaa', 'smartcast', 'tvos',
                           'fire_tablet', 'wear_os', 'quest_os'
                         )),
  aliases_json           TEXT    NOT NULL DEFAULT '[]'
                         CHECK (json_valid(aliases_json) AND json_type(aliases_json) = 'array'),
  firmware_families_json TEXT    NOT NULL DEFAULT '[]'
                         CHECK (json_valid(firmware_families_json) AND json_type(firmware_families_json) = 'array'),
  pitfalls_json          TEXT    NOT NULL DEFAULT '[]'
                         CHECK (json_valid(pitfalls_json) AND json_type(pitfalls_json) = 'array'),
  updated_at             TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

-- 2. Provenance ledger for fetched real pages (deduped URL + body hash)
CREATE TABLE IF NOT EXISTS sources (
  url               TEXT    PRIMARY KEY,
  domain            TEXT    NOT NULL,
  source_type       TEXT    NOT NULL CHECK (source_type IN (
                      'github_list', 'github_issue', 'xda_thread', 'reddit_thread',
                      'reddit_wiki', 'measured_db', 'tech_blog', 'oem_doc', 'qa_thread'
                    )),
  trust_weight      REAL    NOT NULL CHECK (trust_weight > 0 AND trust_weight <= 2.0),
  title             TEXT    NOT NULL DEFAULT '',
  published_date    TEXT    NOT NULL DEFAULT '',
  fetched_at        TEXT    NOT NULL DEFAULT '',
  body_sha256       TEXT    NOT NULL DEFAULT '',
  section           TEXT    NOT NULL DEFAULT '',
  syndication_group TEXT    NOT NULL DEFAULT ''
);

-- 3. Structured verified procedures (ONE record per procedure, NOT prose)
CREATE TABLE IF NOT EXISTS procedures (
  id                           INTEGER PRIMARY KEY AUTOINCREMENT,
  slug                         TEXT    NOT NULL UNIQUE,
  device                       TEXT    NOT NULL,
  device_scope                 TEXT    NOT NULL DEFAULT 'all',
  platform                     TEXT    NOT NULL CHECK (platform IN (
                                 'android_tv', 'google_tv', 'fire_tv',
                                 'samsung_oneui', 'xiaomi_hyperos', 'android_generic',
                                 'fire_tablet', 'wear_os', 'quest_os'
                               )),
  firmware_range               TEXT    NOT NULL DEFAULT 'unspecified',
  method                       TEXT    NOT NULL CHECK (method IN (
                                 'adb_disable', 'adb_uninstall_user0', 'launcher_replace',
                                 'ota_block', 'ad_telemetry_removal', 'rollback', 'recovery'
                               )),
  packages_to_disable_json     TEXT    NOT NULL DEFAULT '[]'
                               CHECK (json_valid(packages_to_disable_json) AND json_type(packages_to_disable_json) = 'array'),
  packages_never_to_touch_json TEXT    NOT NULL DEFAULT '[]'
                               CHECK (json_valid(packages_never_to_touch_json) AND json_type(packages_never_to_touch_json) = 'array'),
  risk_level                   TEXT    NOT NULL CHECK (risk_level IN (
                                 'safe', 'caution', 'risky', 'conflict_flagged', 'do_not_touch'
                               )),
  rollback_steps_json          TEXT    NOT NULL DEFAULT '[]'
                               CHECK (json_valid(rollback_steps_json) AND json_type(rollback_steps_json) = 'array'),
  known_breakages_json         TEXT    NOT NULL DEFAULT '[]'
                               CHECK (json_valid(known_breakages_json) AND json_type(known_breakages_json) = 'array'),
  source_links_json            TEXT    NOT NULL DEFAULT '[]'
                               CHECK (json_valid(source_links_json) AND json_type(source_links_json) = 'array'),
  last_verified_date           TEXT    NOT NULL DEFAULT '',
  confidence_score             REAL    NOT NULL DEFAULT 0.0 CHECK (confidence_score >= 0.0 AND confidence_score <= 1.0),
  origin                       TEXT    NOT NULL DEFAULT 'curated' CHECK (origin IN ('curated', 'user')),
  updated_at                   TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

-- 4. Atomic per-source package verdicts (1 vote per canonical source per scope)
CREATE TABLE IF NOT EXISTS package_evidence (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  package_id    TEXT    NOT NULL,
  device        TEXT    NOT NULL DEFAULT 'All',
  device_scope  TEXT    NOT NULL DEFAULT 'all',
  platform      TEXT    NOT NULL CHECK (platform IN (
                  'android_tv', 'google_tv', 'fire_tv',
                  'samsung_oneui', 'xiaomi_hyperos', 'android_generic',
                  'fire_tablet', 'wear_os', 'quest_os'
                )),
  firmware_hint TEXT    NOT NULL DEFAULT 'unspecified',
  verdict       TEXT    NOT NULL CHECK (verdict IN (
                  'safe', 'caution', 'never_touch', 'causes_bootloop', 'breaks_feature'
                )),
  breaks_what   TEXT    NOT NULL DEFAULT '',
  source_url    TEXT    NOT NULL REFERENCES sources(url) ON UPDATE CASCADE,
  source_type   TEXT    NOT NULL CHECK (source_type IN (
                  'github_list', 'github_issue', 'xda_thread', 'reddit_thread',
                  'reddit_wiki', 'measured_db', 'tech_blog', 'oem_doc', 'qa_thread'
                )),
  source_date   TEXT    NOT NULL DEFAULT '',
  excerpt       TEXT    NOT NULL DEFAULT '',
  UNIQUE (package_id, platform, device_scope, source_url)
);

-- 5. Materialized consensus per (package_id, platform, device_scope)
CREATE TABLE IF NOT EXISTS package_consensus (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  package_id            TEXT    NOT NULL,
  platform              TEXT    NOT NULL CHECK (platform IN (
                          'android_tv', 'google_tv', 'fire_tv',
                          'samsung_oneui', 'xiaomi_hyperos', 'android_generic',
                          'fire_tablet', 'wear_os', 'quest_os'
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
  caution_source_count  INTEGER NOT NULL DEFAULT 0,
  hard_neg_source_count INTEGER NOT NULL DEFAULT 0,
  bootloop_source_count INTEGER NOT NULL DEFAULT 0,
  user_worked_count     INTEGER NOT NULL DEFAULT 0,
  user_broke_count      INTEGER NOT NULL DEFAULT 0,
  user_bricked_count    INTEGER NOT NULL DEFAULT 0,
  weighted_score        REAL    NOT NULL DEFAULT 0.0,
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
  reporter_hash       TEXT    NOT NULL DEFAULT ''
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

INSERT OR IGNORE INTO schema_migrations (version, description)
VALUES (1, 'Initial grabb v1 lean schema with conflict consensus and user feedback loop');

-- ============================================================================
-- grabb v2 Expansion: CleanYourTV tested models, OEM manuals & troubleshooting
-- ============================================================================

-- 7. Tested TV/phone model configurations (e.g., 552+ Gathin23/cleanyourtv models)
CREATE TABLE IF NOT EXISTS tested_models (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  model_slug     TEXT    NOT NULL UNIQUE,
  brand          TEXT    NOT NULL,
  model_name     TEXT    NOT NULL,
  device_scope   TEXT    NOT NULL DEFAULT 'all',
  platform       TEXT    NOT NULL CHECK (platform IN (
                   'android_tv', 'google_tv', 'fire_tv',
                   'samsung_oneui', 'xiaomi_hyperos', 'android_generic',
                   'webos', 'tizen', 'ios',
                   'roku', 'vidaa', 'smartcast', 'tvos',
                   'fire_tablet', 'wear_os', 'quest_os'
                 )),
  os_version     TEXT    NOT NULL DEFAULT '',
  build_hint     TEXT    NOT NULL DEFAULT '',
  disabled_count INTEGER NOT NULL DEFAULT 0,
  kept_count     INTEGER NOT NULL DEFAULT 0,
  summary        TEXT    NOT NULL DEFAULT '',
  source_url     TEXT    NOT NULL DEFAULT '',
  source_repo    TEXT    NOT NULL DEFAULT 'Gathin23/cleanyourtv',
  updated_at     TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

-- 8. Official TV & phone manuals, developer options, factory reset & recovery guides
CREATE TABLE IF NOT EXISTS manuals (
  id                           INTEGER PRIMARY KEY AUTOINCREMENT,
  slug                         TEXT    NOT NULL UNIQUE,
  device_scope                 TEXT    NOT NULL DEFAULT 'all',
  device_name                  TEXT    NOT NULL,
  brand                        TEXT    NOT NULL,
  category                     TEXT    NOT NULL CHECK (category IN ('tv', 'phone', 'tablet', 'wearable', 'vr_handheld')),
  platform                     TEXT    NOT NULL CHECK (platform IN (
                                 'android_tv', 'google_tv', 'fire_tv',
                                 'samsung_oneui', 'xiaomi_hyperos', 'android_generic',
                                 'webos', 'tizen', 'ios',
                                 'roku', 'vidaa', 'smartcast', 'tvos',
                                 'fire_tablet', 'wear_os', 'quest_os'
                               )),
  model_numbers_json           TEXT    NOT NULL DEFAULT '[]'
                               CHECK (json_valid(model_numbers_json) AND json_type(model_numbers_json) = 'array'),
  manual_title                 TEXT    NOT NULL DEFAULT '',
  manual_url                   TEXT    NOT NULL DEFAULT '',
  support_page_url             TEXT    NOT NULL DEFAULT '',
  source_domain                TEXT    NOT NULL DEFAULT '',
  published_date               TEXT    NOT NULL DEFAULT '',
  developer_options_steps_json TEXT    NOT NULL DEFAULT '[]'
                               CHECK (json_valid(developer_options_steps_json) AND json_type(developer_options_steps_json) = 'array'),
  factory_reset_steps_json     TEXT    NOT NULL DEFAULT '[]'
                               CHECK (json_valid(factory_reset_steps_json) AND json_type(factory_reset_steps_json) = 'array'),
  recovery_mode_steps_json     TEXT    NOT NULL DEFAULT '[]'
                               CHECK (json_valid(recovery_mode_steps_json) AND json_type(recovery_mode_steps_json) = 'array'),
  adb_notes                    TEXT    NOT NULL DEFAULT '',
  remote_and_buttons_json      TEXT    NOT NULL DEFAULT '[]'
                               CHECK (json_valid(remote_and_buttons_json) AND json_type(remote_and_buttons_json) = 'array'),
  known_quirks_json            TEXT    NOT NULL DEFAULT '[]'
                               CHECK (json_valid(known_quirks_json) AND json_type(known_quirks_json) = 'array'),
  summary                      TEXT    NOT NULL DEFAULT '',
  source_links_json            TEXT    NOT NULL DEFAULT '[]'
                               CHECK (json_valid(source_links_json) AND json_type(source_links_json) = 'array'),
  fetched_at                   TEXT    NOT NULL DEFAULT '',
  origin                       TEXT    NOT NULL DEFAULT 'curated' CHECK (origin IN ('curated', 'user'))
);

-- 9. Structured troubleshooting & recovery entries
CREATE TABLE IF NOT EXISTS troubleshooting (
  id                     INTEGER PRIMARY KEY AUTOINCREMENT,
  slug                   TEXT    NOT NULL UNIQUE,
  title                  TEXT    NOT NULL,
  category               TEXT    NOT NULL DEFAULT 'general',
  brands_json            TEXT    NOT NULL DEFAULT '[]'
                         CHECK (json_valid(brands_json) AND json_type(brands_json) = 'array'),
  platforms_json         TEXT    NOT NULL DEFAULT '[]'
                         CHECK (json_valid(platforms_json) AND json_type(platforms_json) = 'array'),
  symptom                TEXT    NOT NULL DEFAULT '',
  cause                  TEXT    NOT NULL DEFAULT '',
  fix_steps_json         TEXT    NOT NULL DEFAULT '[]'
                         CHECK (json_valid(fix_steps_json) AND json_type(fix_steps_json) = 'array'),
  commands_json          TEXT    NOT NULL DEFAULT '[]'
                         CHECK (json_valid(commands_json) AND json_type(commands_json) = 'array'),
  affected_packages_json TEXT    NOT NULL DEFAULT '[]'
                         CHECK (json_valid(affected_packages_json) AND json_type(affected_packages_json) = 'array'),
  source_url             TEXT    NOT NULL DEFAULT '',
  updated_at             TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

-- v2 secondary indexes
CREATE INDEX IF NOT EXISTS idx_tested_models_scope  ON tested_models(platform, device_scope);
CREATE INDEX IF NOT EXISTS idx_tested_models_brand  ON tested_models(brand);
CREATE INDEX IF NOT EXISTS idx_manuals_scope_cat    ON manuals(category, platform, device_scope);
CREATE INDEX IF NOT EXISTS idx_manuals_brand        ON manuals(brand);
CREATE INDEX IF NOT EXISTS idx_troubleshooting_cat  ON troubleshooting(category);

-- v2 FTS5 virtual tables + sync triggers
CREATE VIRTUAL TABLE IF NOT EXISTS tested_models_fts USING fts5(
  model_slug, brand, model_name, device_scope, platform, os_version, build_hint, summary,
  content='tested_models', content_rowid='id', tokenize='porter unicode61'
);

CREATE VIRTUAL TABLE IF NOT EXISTS manuals_fts USING fts5(
  slug, device_scope, device_name, brand, category, platform,
  model_numbers_json, manual_title, adb_notes, known_quirks_json, summary,
  content='manuals', content_rowid='id', tokenize='porter unicode61'
);

CREATE VIRTUAL TABLE IF NOT EXISTS troubleshooting_fts USING fts5(
  slug, title, category, brands_json, platforms_json,
  symptom, cause, fix_steps_json, affected_packages_json,
  content='troubleshooting', content_rowid='id', tokenize='porter unicode61'
);

CREATE TRIGGER IF NOT EXISTS trg_tested_models_ai AFTER INSERT ON tested_models BEGIN
  INSERT INTO tested_models_fts(rowid, model_slug, brand, model_name, device_scope, platform, os_version, build_hint, summary)
  VALUES (new.id, new.model_slug, new.brand, new.model_name, new.device_scope, new.platform, new.os_version, new.build_hint, new.summary);
END;
CREATE TRIGGER IF NOT EXISTS trg_tested_models_ad AFTER DELETE ON tested_models BEGIN
  INSERT INTO tested_models_fts(tested_models_fts, rowid, model_slug, brand, model_name, device_scope, platform, os_version, build_hint, summary)
  VALUES ('delete', old.id, old.model_slug, old.brand, old.model_name, old.device_scope, old.platform, old.os_version, old.build_hint, old.summary);
END;
CREATE TRIGGER IF NOT EXISTS trg_tested_models_au AFTER UPDATE ON tested_models BEGIN
  INSERT INTO tested_models_fts(tested_models_fts, rowid, model_slug, brand, model_name, device_scope, platform, os_version, build_hint, summary)
  VALUES ('delete', old.id, old.model_slug, old.brand, old.model_name, old.device_scope, old.platform, old.os_version, old.build_hint, old.summary);
  INSERT INTO tested_models_fts(rowid, model_slug, brand, model_name, device_scope, platform, os_version, build_hint, summary)
  VALUES (new.id, new.model_slug, new.brand, new.model_name, new.device_scope, new.platform, new.os_version, new.build_hint, new.summary);
END;

CREATE TRIGGER IF NOT EXISTS trg_manuals_ai AFTER INSERT ON manuals BEGIN
  INSERT INTO manuals_fts(rowid, slug, device_scope, device_name, brand, category, platform, model_numbers_json, manual_title, adb_notes, known_quirks_json, summary)
  VALUES (new.id, new.slug, new.device_scope, new.device_name, new.brand, new.category, new.platform, new.model_numbers_json, new.manual_title, new.adb_notes, new.known_quirks_json, new.summary);
END;
CREATE TRIGGER IF NOT EXISTS trg_manuals_ad AFTER DELETE ON manuals BEGIN
  INSERT INTO manuals_fts(manuals_fts, rowid, slug, device_scope, device_name, brand, category, platform, model_numbers_json, manual_title, adb_notes, known_quirks_json, summary)
  VALUES ('delete', old.id, old.slug, old.device_scope, old.device_name, old.brand, old.category, old.platform, old.model_numbers_json, old.manual_title, old.adb_notes, old.known_quirks_json, old.summary);
END;
CREATE TRIGGER IF NOT EXISTS trg_manuals_au AFTER UPDATE ON manuals BEGIN
  INSERT INTO manuals_fts(manuals_fts, rowid, slug, device_scope, device_name, brand, category, platform, model_numbers_json, manual_title, adb_notes, known_quirks_json, summary)
  VALUES ('delete', old.id, old.slug, old.device_scope, old.device_name, old.brand, old.category, old.platform, old.model_numbers_json, old.manual_title, old.adb_notes, old.known_quirks_json, old.summary);
  INSERT INTO manuals_fts(rowid, slug, device_scope, device_name, brand, category, platform, model_numbers_json, manual_title, adb_notes, known_quirks_json, summary)
  VALUES (new.id, new.slug, new.device_scope, new.device_name, new.brand, new.category, new.platform, new.model_numbers_json, new.manual_title, new.adb_notes, new.known_quirks_json, new.summary);
END;

CREATE TRIGGER IF NOT EXISTS trg_troubleshooting_ai AFTER INSERT ON troubleshooting BEGIN
  INSERT INTO troubleshooting_fts(rowid, slug, title, category, brands_json, platforms_json, symptom, cause, fix_steps_json, affected_packages_json)
  VALUES (new.id, new.slug, new.title, new.category, new.brands_json, new.platforms_json, new.symptom, new.cause, new.fix_steps_json, new.affected_packages_json);
END;
CREATE TRIGGER IF NOT EXISTS trg_troubleshooting_ad AFTER DELETE ON troubleshooting BEGIN
  INSERT INTO troubleshooting_fts(troubleshooting_fts, rowid, slug, title, category, brands_json, platforms_json, symptom, cause, fix_steps_json, affected_packages_json)
  VALUES ('delete', old.id, old.slug, old.title, old.category, old.brands_json, old.platforms_json, old.symptom, old.cause, old.fix_steps_json, old.affected_packages_json);
END;
CREATE TRIGGER IF NOT EXISTS trg_troubleshooting_au AFTER UPDATE ON troubleshooting BEGIN
  INSERT INTO troubleshooting_fts(troubleshooting_fts, rowid, slug, title, category, brands_json, platforms_json, symptom, cause, fix_steps_json, affected_packages_json)
  VALUES ('delete', old.id, old.slug, old.title, old.category, old.brands_json, old.platforms_json, old.symptom, old.cause, old.fix_steps_json, old.affected_packages_json);
  INSERT INTO troubleshooting_fts(rowid, slug, title, category, brands_json, platforms_json, symptom, cause, fix_steps_json, affected_packages_json)
  VALUES (new.id, new.slug, new.title, new.category, new.brands_json, new.platforms_json, new.symptom, new.cause, new.fix_steps_json, new.affected_packages_json);
END;

INSERT OR IGNORE INTO schema_migrations (version, description)
VALUES (2, 'Add tested_models, manuals, and troubleshooting tables with FTS5 indexes and webos/tizen/ios platform support');
