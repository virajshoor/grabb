# Amazon Fire Tablet

> Back to [index.md](../../index.md) | Platform: `fire_tablet` | Category: **Tablet / Wearable / XR** | Scope: `amazon_fire_tablet`

- **Brand:** amazon
- **Aliases:** Fire Tablet, Fire HD 10, Fire HD 8, Fire Max 11, Fire Toolbox
- **Firmware families:** Fire OS 7, Fire OS 8
- **Summary counts:** 0 settled-safe · 0 conflict-flagged · 3 do-not-touch · 3 procedures
- **Manual & recovery guide:** [Amazon Fire Tablet (HD 8 / HD 10 / Max 11) manual](../manuals/amazon.md) · [Official doc](https://digprjsurvey.amazon.com/csad/help/node/GBMYCY5F7P7XFMWH)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (0)

_No multi-source settled-safe packages recorded for this specific scope yet._

## Conflict-Flagged Packages — Sources Disagree (0)

_No unresolved source conflicts recorded for this scope._

## Never-Touch / Bootloop Risk Packages (3)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.amazon.device.software.ota` | 0 | Load-bearing system component affecting System OTA updates; do not disable. | [src1](https://github.com/vapork/fire-tablet-cleaner) |
| `com.amazon.firelauncher` | 0 | Load-bearing system component affecting Home screen / launcher navigation; do not disable. | [src1](https://github.com/vapork/fire-tablet-cleaner) |
| `com.amazon.kindle.kso` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/vapork/fire-tablet-cleaner) |

## Structured Procedures (3)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `fire-tablet-amazon-fire-tablet-adb-disable` | `adb_disable` | Fire OS 7 | `safe` | 1 | 1 | 2026-12-24 |
| `fire-tablet-amazon-fire-tablet-launcher-replace` | `launcher_replace` | Fire OS 7 | `do_not_touch` | 0 | 1 | 2026-12-24 |
| `fire-tablet-amazon-fire-tablet-ota-block` | `ota_block` | Fire OS 7 | `do_not_touch` | 0 | 1 | 2026-12-24 |
