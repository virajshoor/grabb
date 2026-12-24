# Meta Quest

> Back to [index.md](../../index.md) | Platform: `quest_os` | Category: **Tablet / Wearable / XR** | Scope: `meta_quest`

- **Brand:** meta
- **Aliases:** Meta Quest 3, Meta Quest 2, Quest 3, Quest 2, Oculus Quest
- **Firmware families:** Meta Horizon OS
- **Summary counts:** 0 settled-safe · 0 conflict-flagged · 0 do-not-touch · 3 procedures
- **Manual & recovery guide:** [Meta Quest (2 / 3 / Horizon OS) manual](../manuals/meta.md) · [Official doc](https://www.meta.com/help/quest/1183817963927117/)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (0)

_No multi-source settled-safe packages recorded for this specific scope yet._

## Conflict-Flagged Packages — Sources Disagree (0)

_No unresolved source conflicts recorded for this scope._

## Never-Touch / Bootloop Risk Packages (0)

_No do-not-touch packages recorded for this scope yet._

## Structured Procedures (3)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `quest-os-meta-quest-adb-disable` | `adb_disable` | Android 14 | `safe` | 39 | 3 | 2026-12-24 |
| `quest-os-meta-quest-ad-telemetry-removal` | `ad_telemetry_removal` | Android 14 | `safe` | 5 | 1 | 2026-12-24 |
| `quest-os-meta-quest-ota-block` | `ota_block` | Android 14 | `safe` | 1 | 0 | 2026-12-24 |
