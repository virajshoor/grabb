# Fire TV Stick Lite

> Back to [index.md](../../index.md) | Platform: `fire_tv` | Category: **TV** | Scope: `fire_tv_stick_lite`

- **Brand:** amazon
- **Aliases:** Firestick Lite
- **Firmware families:** Fire OS
- **Summary counts:** 12 settled-safe · 6 conflict-flagged · 4 do-not-touch · 10 procedures

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (12)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.amazon.client.metrics.api` | 2 | `adb shell pm disable-user --user 0 com.amazon.client.metrics.api` | `adb shell pm enable --user 0 com.amazon.client.metrics.api` |
| `com.amazon.device.software.ota.override` | 2 | `adb shell pm disable-user --user 0 com.amazon.device.software.ota.override` | `adb shell pm enable --user 0 com.amazon.device.software.ota.override` |
| `com.amazon.dp.logger` | 2 | `adb shell pm disable-user --user 0 com.amazon.dp.logger` | `adb shell pm enable --user 0 com.amazon.dp.logger` |
| `com.amazon.providers.contentsupport` | 2 | `adb shell pm disable-user --user 0 com.amazon.providers.contentsupport` | `adb shell pm enable --user 0 com.amazon.providers.contentsupport` |
| `com.amazon.shoptv.client` | 2 | `adb shell pm disable-user --user 0 com.amazon.shoptv.client` | `adb shell pm enable --user 0 com.amazon.shoptv.client` |
| `com.amazon.tv.fw.metrics` | 2 | `adb shell pm disable-user --user 0 com.amazon.tv.fw.metrics` | `adb shell pm enable --user 0 com.amazon.tv.fw.metrics` |
| `com.amazon.wifilocker` | 2 | `adb shell pm disable-user --user 0 com.amazon.wifilocker` | `adb shell pm enable --user 0 com.amazon.wifilocker` |
| `com.amazon.bueller.photos` | 4 | `adb shell pm disable-user --user 0 com.amazon.bueller.photos` | `adb shell pm enable --user 0 com.amazon.bueller.photos` |
| `com.amazon.alexashopping` | 3 | `adb shell pm disable-user --user 0 com.amazon.alexashopping` | `adb shell pm enable --user 0 com.amazon.alexashopping` |
| `com.amazon.tahoe` | 3 | `adb shell pm disable-user --user 0 com.amazon.tahoe` | `adb shell pm enable --user 0 com.amazon.tahoe` |
| `com.amazon.firehomestarter` | 2 | `adb shell pm disable-user --user 0 com.amazon.firehomestarter` | `adb shell pm enable --user 0 com.amazon.firehomestarter` |
| `com.amazon.tv.alexanotifications` | 2 | `adb shell pm disable-user --user 0 com.amazon.tv.alexanotifications` | `adb shell pm enable --user 0 com.amazon.tv.alexanotifications` |

## Conflict-Flagged Packages — Sources Disagree (6)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.amazon.tv.launcher` | `risky` | Caution: may affect Settings app access, Home screen / launcher navigation depending on firmware. | [src1](https://debloattv.com/fire-tv-stick-lite) [src2](https://github.com/deniscouto/firetv-sheldon-root-debloat) [src3](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629/page-2) |
| `com.amazon.tv.oobe` | `risky` | Load-bearing system component affecting Wi-Fi / network connectivity, System OTA updates; do not disable. | [src1](https://debloattv.com/fire-tv-stick-lite) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629/page-2) |
| `com.amazon.device.metrics` | `risky` | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://debloattv.com/fire-tv-stick-4k) [src2](https://github.com/wb2024/firestrip) [src3](https://tvremotely.com/guides/claude-code-fire-tv) |
| `com.amazon.ftvads.deeplinking` | `risky` | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://debloattv.com/fire-tv-stick-4k) [src2](https://github.com/wb2024/firestrip) [src3](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.amazon.cardinal` | `risky` | Reported breakage: Remote control / voice assistant. | [src1](https://xdaforums.com/t/fire-tv-stick-4k-packages-to-disable-and-debloat-on-firmware-6-2-6-8-test-in-progress.4060645) [src2](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.fireos.arcus.proxy` | `risky` | Caution: may affect Settings app access, System OTA updates depending on firmware. | [src1](https://xdaforums.com/t/getting-all-blacklisted-system-user-packages-back-any-fire-os-version-root-only.4579645) [src2](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |

## Never-Touch / Bootloop Risk Packages (4)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.android.systemui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629/page-2) |
| `android.ext.services` | 1 | Bootloop or brick risk reported; also impacts Settings app access. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.amazon.adep` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.amazon.prism.android.service` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |

## Structured Procedures (10)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `fire-tv-fire-tv-stick-lite-launcher-replace` | `launcher_replace` | Android 11, Android 16, Fire OS 8 | `safe` | 2 | 2 | 2026-12-23 |
| `fire-tv-fire-tv-stick-lite-ota-block` | `ota_block` | Android 16, Fire OS 8 | `conflict_flagged` | 2 | 1 | 2026-12-23 |
| `fire-tv-fire-tv-stick-lite-adb-uninstall-user0` | `adb_uninstall_user0` | Fire OS 8 | `caution` | 1 | 0 | 2026-12-23 |
| `fire-tv-fire-tv-stick-lite-adb-disable` | `adb_disable` | Android 11, Android 16 | `conflict_flagged` | 123 | 19 | 2026-12-23 |
| `fire-tv-all-ota-block` | `ota_block` | Android 11, Fire OS 6 | `safe` | 1 | 4 | 2026-12-23 |
| `fire-tv-all-launcher-replace` | `launcher_replace` | Android 11, Fire OS 5, Fire OS 6 | `safe` | 7 | 5 | 2026-12-23 |
| `fire-tv-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 11, Fire OS 7 | `safe` | 4 | 0 | 2026-12-23 |
| `fire-tv-all-adb-disable` | `adb_disable` | Android 11, Fire OS 5, Fire OS 6 | `conflict_flagged` | 153 | 26 | 2026-12-23 |
| `fire-tv-all-rollback` | `rollback` | Fire OS 6 | `caution` | 0 | 0 | 2026-12-23 |
| `fire-tv-all-recovery` | `recovery` | Fire OS 5 | `do_not_touch` | 0 | 1 | 2026-12-23 |
