# Fire TV Stick Lite

> Back to [index.md](../../index.md) | Platform: `fire_tv` | Category: **TV** | Scope: `fire_tv_stick_lite`

- **Brand:** amazon
- **Aliases:** Firestick Lite
- **Firmware families:** Fire OS
- **Summary counts:** 5 settled-safe · 15 conflict-flagged · 7 do-not-touch · 10 procedures · 1 tested CleanYourTV models
- **Manual & recovery guide:** [Fire TV Stick Lite manual](../manuals/amazon.md) · [Official doc](https://www.amazon.com/gp/help/customer/display.html?nodeId=201348270)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (5)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.amazon.media.recommendations` | 2 | `adb shell pm disable-user --user 0 com.amazon.media.recommendations` | `adb shell pm enable --user 0 com.amazon.media.recommendations` |
| `com.amazon.neo.minerva` | 2 | `adb shell pm disable-user --user 0 com.amazon.neo.minerva` | `adb shell pm enable --user 0 com.amazon.neo.minerva` |
| `com.amazon.neo.minerva.logcat` | 2 | `adb shell pm disable-user --user 0 com.amazon.neo.minerva.logcat` | `adb shell pm enable --user 0 com.amazon.neo.minerva.logcat` |
| `com.amazon.ods.kindleconnect` | 2 | `adb shell pm disable-user --user 0 com.amazon.ods.kindleconnect` | `adb shell pm enable --user 0 com.amazon.ods.kindleconnect` |
| `com.amazon.alexashopping` | 3 | `adb shell pm disable-user --user 0 com.amazon.alexashopping` | `adb shell pm enable --user 0 com.amazon.alexashopping` |

## Conflict-Flagged Packages — Sources Disagree (15)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.amazon.tv.launcher` | `risky` | Caution: may affect Settings app access, Home screen / launcher navigation depending on firmware. | [src1](https://debloattv.com/fire-tv-stick-lite) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-lite-2020/debloat.txt) [src3](https://github.com/deniscouto/firetv-sheldon-root-debloat) |
| `com.amazon.alta.h2clientservice` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-lite-2020/debloat.txt) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629/page-2) |
| `com.amazon.communication.discovery` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-lite-2020/debloat.txt) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629/page-2) |
| `com.amazon.device.crashmanager` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-lite-2020/debloat.txt) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629/page-2) |
| `com.amazon.device.logmanager` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-lite-2020/debloat.txt) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629/page-2) |
| `com.amazon.recess` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-lite-2020/debloat.txt) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629/page-2) |
| `com.amazon.sync.provider.ipc` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-lite-2020/debloat.txt) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629/page-2) |
| `com.amazon.tv.ime` | `risky` | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-lite-2020/debloat.txt) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629/page-2) |
| `com.amazon.tv.settings` | `risky` | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-lite-2020/debloat.txt) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629/page-2) |
| `com.amazon.venezia` | `risky` | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-lite-2020/debloat.txt) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629/page-2) |
| `com.ivona.orchestrator` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-lite-2020/debloat.txt) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629/page-2) |
| `com.ivona.tts.oem` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-lite-2020/debloat.txt) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629/page-2) |
| `com.amazon.device.metrics` | `risky` | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://debloattv.com/fire-tv-stick-4k) [src2](https://github.com/wb2024/firestrip) [src3](https://tvremotely.com/guides/claude-code-fire-tv) |
| `com.amazon.ftvads.deeplinking` | `risky` | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://debloattv.com/fire-tv-stick-4k) [src2](https://github.com/wb2024/firestrip) [src3](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.fireos.arcus.proxy` | `risky` | Caution: may affect Settings app access, System OTA updates depending on firmware. | [src1](https://xdaforums.com/t/getting-all-blacklisted-system-user-packages-back-any-fire-os-version-root-only.4579645) [src2](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |

## Never-Touch / Bootloop Risk Packages (7)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.amazon.diode` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-lite-2020/debloat.txt) |
| `com.amazon.minerva.client.api` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-lite-2020/debloat.txt) |
| `com.android.systemui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629/page-2) |
| `com.fireos.usagestats.proxy` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-lite-2020/debloat.txt) |
| `android.ext.services` | 1 | Bootloop or brick risk reported; also impacts Settings app access. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.amazon.adep` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.amazon.prism.android.service` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |

## Structured Procedures (10)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `fire-tv-fire-tv-stick-lite-launcher-replace` | `launcher_replace` | Android 11, Android 16, Fire OS 8 | `safe` | 2 | 2 | 2026-12-23 |
| `fire-tv-fire-tv-stick-lite-adb-uninstall-user0` | `adb_uninstall_user0` | Fire OS 8 | `caution` | 1 | 0 | 2026-12-23 |
| `fire-tv-fire-tv-stick-lite-adb-disable` | `adb_disable` | Android 11, Android 16 | `conflict_flagged` | 107 | 35 | 2026-12-23 |
| `fire-tv-fire-tv-stick-lite-ota-block` | `ota_block` | Android 16, Fire OS 8 | `do_not_touch` | 0 | 3 | 2026-12-23 |
| `fire-tv-all-launcher-replace` | `launcher_replace` | Android 11, Fire OS 5, Fire OS 6 | `safe` | 6 | 6 | 2026-12-23 |
| `fire-tv-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 11, Fire OS 7 | `safe` | 4 | 0 | 2026-12-23 |
| `fire-tv-all-adb-disable` | `adb_disable` | Android 11, Fire OS 5, Fire OS 6 | `conflict_flagged` | 134 | 45 | 2026-12-23 |
| `fire-tv-all-rollback` | `rollback` | Fire OS 6 | `caution` | 0 | 0 | 2026-12-23 |
| `fire-tv-all-ota-block` | `ota_block` | Android 11, Fire OS 6 | `do_not_touch` | 0 | 5 | 2026-12-23 |
| `fire-tv-all-recovery` | `recovery` | Fire OS 5 | `do_not_touch` | 0 | 1 | 2026-12-23 |
