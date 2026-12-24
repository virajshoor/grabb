# Wear OS Smartwatch

> Back to [index.md](../../index.md) | Platform: `wear_os` | Category: **Tablet / Wearable / XR** | Scope: `wear_os_smartwatch`

- **Brand:** wearos
- **Aliases:** Wear OS, Galaxy Watch, Galaxy Watch 6, Galaxy Watch 7, Pixel Watch
- **Firmware families:** Wear OS 4, Wear OS 5
- **Summary counts:** 22 settled-safe · 1 conflict-flagged · 2 do-not-touch · 2 procedures
- **Manual & recovery guide:** [Wear OS Smartwatch (Galaxy Watch / Pixel Watch) manual](../manuals/wearos.md) · [Official doc](https://developer.samsung.com/health/sensor/guide/connect-watch.html)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (22)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.android.providers.userdictionary` | 2 | `adb shell pm disable-user --user 0 com.android.providers.userdictionary` | `adb shell pm enable --user 0 com.android.providers.userdictionary` |
| `com.google.android.apps.messaging` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.messaging` | `adb shell pm enable --user 0 com.google.android.apps.messaging` |
| `com.google.android.apps.wearable.retailattractloop` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.wearable.retailattractloop` | `adb shell pm enable --user 0 com.google.android.apps.wearable.retailattractloop` |
| `com.microsoft.office.outlook` | 2 | `adb shell pm disable-user --user 0 com.microsoft.office.outlook` | `adb shell pm enable --user 0 com.microsoft.office.outlook` |
| `com.samsung.android.app.reminder` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.app.reminder` | `adb shell pm enable --user 0 com.samsung.android.app.reminder` |
| `com.samsung.android.bixby.agent` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.bixby.agent` | `adb shell pm enable --user 0 com.samsung.android.bixby.agent` |
| `com.samsung.android.bixby.wakeup` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.bixby.wakeup` | `adb shell pm enable --user 0 com.samsung.android.bixby.wakeup` |
| `com.samsung.android.calendar` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.calendar` | `adb shell pm enable --user 0 com.samsung.android.calendar` |
| `com.samsung.android.messaging` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.messaging` | `adb shell pm enable --user 0 com.samsung.android.messaging` |
| `com.samsung.android.oneconnect` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.oneconnect` | `adb shell pm enable --user 0 com.samsung.android.oneconnect` |
| `com.samsung.android.samsungpay.gear` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.samsungpay.gear` | `adb shell pm enable --user 0 com.samsung.android.samsungpay.gear` |
| `com.samsung.android.watch.budscontroller` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.watch.budscontroller` | `adb shell pm enable --user 0 com.samsung.android.watch.budscontroller` |
| `com.samsung.android.watch.compass` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.watch.compass` | `adb shell pm enable --user 0 com.samsung.android.watch.compass` |
| `com.samsung.android.watch.selfdiagnostics` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.watch.selfdiagnostics` | `adb shell pm enable --user 0 com.samsung.android.watch.selfdiagnostics` |
| `com.samsung.android.watch.worldclock` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.watch.worldclock` | `adb shell pm enable --user 0 com.samsung.android.watch.worldclock` |
| `com.samsung.android.wear.smartswitchassistant` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.wear.smartswitchassistant` | `adb shell pm enable --user 0 com.samsung.android.wear.smartswitchassistant` |
| `com.samsung.android.wearable.music` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.wearable.music` | `adb shell pm enable --user 0 com.samsung.android.wearable.music` |
| `com.samsung.sree` | 2 | `adb shell pm disable-user --user 0 com.samsung.sree` | `adb shell pm enable --user 0 com.samsung.sree` |
| `com.samsung.sree.classic` | 2 | `adb shell pm disable-user --user 0 com.samsung.sree.classic` | `adb shell pm enable --user 0 com.samsung.sree.classic` |
| `com.samsung.sree.countdown` | 2 | `adb shell pm disable-user --user 0 com.samsung.sree.countdown` | `adb shell pm enable --user 0 com.samsung.sree.countdown` |
| `com.samsung.sree.digital` | 2 | `adb shell pm disable-user --user 0 com.samsung.sree.digital` | `adb shell pm enable --user 0 com.samsung.sree.digital` |
| `com.samsung.sree.spin` | 2 | `adb shell pm disable-user --user 0 com.samsung.sree.spin` | `adb shell pm enable --user 0 com.samsung.sree.spin` |

## Conflict-Flagged Packages — Sources Disagree (1)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.samsung.android.wearable.media.sessions` | `risky` | Reported feature breakage or app crashes after disabling. | [src1](https://xdaforums.com/t/debloating-and-maximizing-battery-life-for-almost-any-galaxy-watch.4757355) [src2](https://xdaforums.com/t/galaxy-watch-6-7-adb-debloat-connecting.4613093/page-7) |

## Never-Touch / Bootloop Risk Packages (2)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.google.android.partnersetup` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/debloating-and-maximizing-battery-life-for-almost-any-galaxy-watch.4757355) [src2](https://xdaforums.com/t/galaxy-watch-6-7-adb-debloat-connecting.4613093/page-7) |
| `com.android.vending` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://xdaforums.com/t/debloating-and-maximizing-battery-life-for-almost-any-galaxy-watch.4757355) |

## Structured Procedures (2)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `wear-os-wear-os-smartwatch-adb-uninstall-user0` | `adb_uninstall_user0` | One UI 6, One UI 7 | `safe` | 90 | 5 | 2026-12-24 |
| `wear-os-wear-os-smartwatch-adb-disable` | `adb_disable` | One UI 6, One UI 7, One UI 8 | `conflict_flagged` | 20 | 3 | 2026-12-24 |
