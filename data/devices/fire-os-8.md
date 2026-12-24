# Fire OS 8

> Back to [index.md](../../index.md) | Platform: `fire_tv` | Category: **TV** | Scope: `fire_os_8`

- **Brand:** amazon
- **Aliases:** FireOS 8
- **Firmware families:** Fire OS 8
- **Summary counts:** 32 settled-safe · 16 conflict-flagged · 13 do-not-touch · 10 procedures · 5 tested CleanYourTV models

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (32)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.amazon.device.telemetry.emitter` | 7 | `adb shell pm disable-user --user 0 com.amazon.device.telemetry.emitter` | `adb shell pm enable --user 0 com.amazon.device.telemetry.emitter` |
| `com.amazon.media.recommendations` | 7 | `adb shell pm disable-user --user 0 com.amazon.media.recommendations` | `adb shell pm enable --user 0 com.amazon.media.recommendations` |
| `com.amazon.tv.democontent.provider` | 7 | `adb shell pm disable-user --user 0 com.amazon.tv.democontent.provider` | `adb shell pm enable --user 0 com.amazon.tv.democontent.provider` |
| `com.amazon.naatyam` | 5 | `adb shell pm disable-user --user 0 com.amazon.naatyam` | `adb shell pm enable --user 0 com.amazon.naatyam` |
| `com.amazon.ods.kindleconnect` | 5 | `adb shell pm disable-user --user 0 com.amazon.ods.kindleconnect` | `adb shell pm enable --user 0 com.amazon.ods.kindleconnect` |
| `com.amazon.tv.ffsprovisioneeclient` | 5 | `adb shell pm disable-user --user 0 com.amazon.tv.ffsprovisioneeclient` | `adb shell pm enable --user 0 com.amazon.tv.ffsprovisioneeclient` |
| `com.amazon.alexa.externalmediaplayer.fireos` | 4 | `adb shell pm disable-user --user 0 com.amazon.alexa.externalmediaplayer.fireos` | `adb shell pm enable --user 0 com.amazon.alexa.externalmediaplayer.fireos` |
| `com.amazon.alexamediaplayer.runtime.ftv` | 4 | `adb shell pm disable-user --user 0 com.amazon.alexamediaplayer.runtime.ftv` | `adb shell pm enable --user 0 com.amazon.alexamediaplayer.runtime.ftv` |
| `com.amazon.smarthomemapviewapp` | 4 | `adb shell pm disable-user --user 0 com.amazon.smarthomemapviewapp` | `adb shell pm enable --user 0 com.amazon.smarthomemapviewapp` |
| `com.amazon.tv.alexaalerts` | 4 | `adb shell pm disable-user --user 0 com.amazon.tv.alexaalerts` | `adb shell pm enable --user 0 com.amazon.tv.alexaalerts` |
| `com.amazon.tv.alexanotifications` | 4 | `adb shell pm disable-user --user 0 com.amazon.tv.alexanotifications` | `adb shell pm enable --user 0 com.amazon.tv.alexanotifications` |
| `com.amazon.tv.localgallery` | 4 | `adb shell pm disable-user --user 0 com.amazon.tv.localgallery` | `adb shell pm enable --user 0 com.amazon.tv.localgallery` |
| `com.amazon.whisperjoin.middleware.v2.np` | 4 | `adb shell pm disable-user --user 0 com.amazon.whisperjoin.middleware.v2.np` | `adb shell pm enable --user 0 com.amazon.whisperjoin.middleware.v2.np` |
| `com.amazon.cloud9` | 3 | `adb shell pm disable-user --user 0 com.amazon.cloud9` | `adb shell pm enable --user 0 com.amazon.cloud9` |
| `com.amazon.kindle.kso` | 3 | `adb shell pm disable-user --user 0 com.amazon.kindle.kso` | `adb shell pm enable --user 0 com.amazon.kindle.kso` |
| `com.amazon.tv.mattercohost` | 3 | `adb shell pm disable-user --user 0 com.amazon.tv.mattercohost` | `adb shell pm enable --user 0 com.amazon.tv.mattercohost` |
| `com.amazon.whisperjoin.middleware.np` | 3 | `adb shell pm disable-user --user 0 com.amazon.whisperjoin.middleware.np` | `adb shell pm enable --user 0 com.amazon.whisperjoin.middleware.np` |
| `com.amazon.neo.minerva.logcat` | 2 | `adb shell pm disable-user --user 0 com.amazon.neo.minerva.logcat` | `adb shell pm enable --user 0 com.amazon.neo.minerva.logcat` |
| `com.amazon.tv.earlyaccess` | 2 | `adb shell pm disable-user --user 0 com.amazon.tv.earlyaccess` | `adb shell pm enable --user 0 com.amazon.tv.earlyaccess` |
| `com.tubitv.ott` | 2 | `adb shell pm disable-user --user 0 com.tubitv.ott` | `adb shell pm enable --user 0 com.tubitv.ott` |
| `com.amazon.alexashopping` | 3 | `adb shell pm disable-user --user 0 com.amazon.alexashopping` | `adb shell pm enable --user 0 com.amazon.alexashopping` |
| `com.amazon.device.sale.service` | 3 | `adb shell pm disable-user --user 0 com.amazon.device.sale.service` | `adb shell pm enable --user 0 com.amazon.device.sale.service` |
| `com.amazon.application.compatibility.enforcer` | 2 | `adb shell pm disable-user --user 0 com.amazon.application.compatibility.enforcer` | `adb shell pm enable --user 0 com.amazon.application.compatibility.enforcer` |
| `com.amazon.application.compatibility.enforcer.sdk.library` | 2 | `adb shell pm disable-user --user 0 com.amazon.application.compatibility.enforcer.sdk.library` | `adb shell pm enable --user 0 com.amazon.application.compatibility.enforcer.sdk.library` |
| `com.amazon.dcp` | 2 | `adb shell pm disable-user --user 0 com.amazon.dcp` | `adb shell pm enable --user 0 com.amazon.dcp` |
| `com.amazon.device.sync` | 2 | `adb shell pm disable-user --user 0 com.amazon.device.sync` | `adb shell pm enable --user 0 com.amazon.device.sync` |
| `com.amazon.device.sync.sdk.internal` | 2 | `adb shell pm disable-user --user 0 com.amazon.device.sync.sdk.internal` | `adb shell pm enable --user 0 com.amazon.device.sync.sdk.internal` |
| `com.amazon.platform.fdrw` | 2 | `adb shell pm disable-user --user 0 com.amazon.platform.fdrw` | `adb shell pm enable --user 0 com.amazon.platform.fdrw` |
| `com.amazon.sharingservice.android.client.proxy` | 2 | `adb shell pm disable-user --user 0 com.amazon.sharingservice.android.client.proxy` | `adb shell pm enable --user 0 com.amazon.sharingservice.android.client.proxy` |
| `com.amazon.shpm` | 2 | `adb shell pm disable-user --user 0 com.amazon.shpm` | `adb shell pm enable --user 0 com.amazon.shpm` |
| `com.amazon.sync.service` | 2 | `adb shell pm disable-user --user 0 com.amazon.sync.service` | `adb shell pm enable --user 0 com.amazon.sync.service` |
| `com.svox.pico` | 2 | `adb shell pm disable-user --user 0 com.svox.pico` | `adb shell pm enable --user 0 com.svox.pico` |

## Conflict-Flagged Packages — Sources Disagree (16)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.amazon.tahoe` | `risky` | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hisense-fire-tv-aftcibfbd1/debloat.txt) [src2](https://xdaforums.com/t/guide-no-root-remove-bloatware-lockscreen-ads-on-amazon-fire-hd-8-fire-os-5-6-0-1.3757549) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hisense-fire-tv-55qd6qf/debloat-43qd65qfc.txt) |
| `com.amazon.cast.sink` | `risky` | Load-bearing system component affecting Chromecast / casting, Remote control / voice assistant; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-fire-tv-aftne4e43f/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hisense-fire-tv-55qd6qf/debloat-43qd65qfc.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hisense-fire-tv-55qd6qf/debloat.txt) |
| `com.amazon.providers.contentsupport` | `risky` | Load-bearing system component affecting Remote control / voice assistant, On-screen keyboard input; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hisense-fire-tv-55qd6qf/debloat-43qd65qfc.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hisense-fire-tv-55qd6qf/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hisense-fire-tv-aftcibfbd1/debloat.txt) |
| `com.amazon.firebat` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/tcl-43s450f-ca/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/tcl-58s571f-fire-tv/debloat.txt) |
| `com.amazon.tv.ime` | `do_not_touch` | Load-bearing system component affecting Remote control / voice assistant, On-screen keyboard input; do not disable. | [src1](https://debloattv.com/fire-tv-debloat) [src2](https://github.com/roy9611/firetv-safe-debloat) [src3](https://xdaforums.com/t/tool-open-source-firetv-clean-root-true-native-launcher-replacement-debloat-via-in-memory-root-0-ms-home-latency-fire-os-7.4805695) |
| `com.amazon.avod` | `risky` | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://github.com/roy9611/firetv-safe-debloat) [src2](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) [src3](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.amazon.device.messaging` | `risky` | Reported feature breakage or app crashes after disabling. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) [src2](https://xdaforums.com/t/fire-tv-stick-4k-packages-to-disable-and-debloat-on-firmware-6-2-6-8-test-in-progress.4060645) [src3](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.amazon.venezia` | `risky` | Load-bearing system component affecting Remote control / voice assistant, On-screen keyboard input; do not disable. | [src1](https://debloattv.com/fire-tv-debloat) [src2](https://tvremotely.com/guides/claude-code-fire-tv) [src3](https://gist.github.com/FrenchBen/1476e45815504b6dcc33c10ebd1d47dc) |
| `com.amazon.tcomm` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) [src2](https://xdaforums.com/t/fire-tv-stick-4k-packages-to-disable-and-debloat-on-firmware-6-2-6-8-test-in-progress.4060645) [src3](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.amazon.tv.forcedotaupdater.v2` | `risky` | Caution: may affect Settings app access, System OTA updates depending on firmware. | [src1](https://xdaforums.com/t/getting-all-blacklisted-system-user-packages-back-any-fire-os-version-root-only.4579645) [src2](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) [src3](https://xdaforums.com/t/how-to-disable-ota-on-new-firestick-being-setup.4405817) |
| `com.amazon.cardinal` | `risky` | Reported breakage: Remote control / voice assistant. | [src1](https://xdaforums.com/t/fire-tv-stick-4k-packages-to-disable-and-debloat-on-firmware-6-2-6-8-test-in-progress.4060645) [src2](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.amazon.device.settings` | `risky` | Reported breakage: Settings app access, Home screen / launcher navigation. | [src1](https://xdaforums.com/t/fire-tv-stick-4k-packages-to-disable-and-debloat-on-firmware-6-2-6-8-test-in-progress.4060645) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.amazon.ssmsys` | `risky` | Caution: may affect Wi-Fi / network connectivity, Settings app access depending on firmware. | [src1](https://github.com/humblemuzzu/dumbtv/blob/main/docs/TROUBLESHOOTING.md) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.amazon.tcomm.client` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.android.providers.downloads` | `do_not_touch` | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/wb2024/firestrip) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.fireos.arcus.proxy` | `risky` | Caution: may affect Settings app access, System OTA updates depending on firmware. | [src1](https://xdaforums.com/t/getting-all-blacklisted-system-user-packages-back-any-fire-os-version-root-only.4579645) [src2](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |

## Never-Touch / Bootloop Risk Packages (13)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.amazon.ftvads.deeplinking` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/yeutterg/fire-tv-debloat) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hisense-fire-tv-aftcibfbd1/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/tcl-43s450f-ca/debloat.txt) |
| `com.amazon.tv.launcher` | 0 | Reported breakage: Home screen / launcher navigation. | [src1](https://debloattv.com/remove-ads-fire-tv-home-screen) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hisense-fire-tv-55qd6qf/debloat-43qd65qfc.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hisense-fire-tv-aftcibfbd1/debloat.txt) |
| `com.amazon.device.crashmanager` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hisense-fire-tv-aftcibfbd1/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/tcl-43s450f-ca/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/tcl-58s571f-fire-tv/debloat.txt) |
| `com.amazon.firehomestarter` | 0 | Load-bearing system component affecting Home screen / launcher navigation; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hisense-fire-tv-55qd6qf/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hisense-fire-tv-aftcibfbd1/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/tcl-43s450f-ca/debloat.txt) |
| `com.amazon.tv.oobe` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hisense-fire-tv-55qd6qf/debloat-43qd65qfc.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hisense-fire-tv-55qd6qf/debloat.txt) [src3](https://debloattv.com/remove-ads-fire-tv-home-screen) |
| `com.amazon.tv.livetv` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hisense-fire-tv-aftcibfbd1/debloat.txt) |
| `com.amazon.tv.ime` | 1 | Load-bearing system component affecting Remote control / voice assistant, On-screen keyboard input; do not disable. | [src1](https://debloattv.com/fire-tv-debloat) [src2](https://github.com/roy9611/firetv-safe-debloat) [src3](https://xdaforums.com/t/tool-open-source-firetv-clean-root-true-native-launcher-replacement-debloat-via-in-memory-root-0-ms-home-latency-fire-os-7.4805695) |
| `com.android.providers.downloads` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/wb2024/firestrip) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.android.systemui` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/wb2024/firestrip) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `android.ext.services` | 1 | Bootloop or brick risk reported; also impacts Settings app access. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.amazon.adep` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.amazon.prism.android.service` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.amazon.tv.settings.v2` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity, Settings app access; do not disable. | [src1](https://github.com/sarg338/homestead) |

## Structured Procedures (10)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `fire-tv-fire-os-8-ad-telemetry-removal` | `ad_telemetry_removal` | Fire OS 8 | `safe` | 4 | 0 | 2026-12-23 |
| `fire-tv-fire-os-8-ota-block` | `ota_block` | Android 16 | `safe` | 2 | 1 | 2026-12-23 |
| `fire-tv-fire-os-8-adb-disable` | `adb_disable` | Android 11, Fire OS 8 | `caution` | 30 | 4 | 2026-12-23 |
| `fire-tv-fire-os-8-launcher-replace` | `launcher_replace` | Fire OS 8 | `do_not_touch` | 0 | 3 | 2026-12-23 |
| `fire-tv-all-launcher-replace` | `launcher_replace` | Android 11, Fire OS 5, Fire OS 6 | `safe` | 6 | 6 | 2026-12-23 |
| `fire-tv-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 11, Fire OS 7 | `safe` | 4 | 0 | 2026-12-23 |
| `fire-tv-all-adb-disable` | `adb_disable` | Android 11, Fire OS 5, Fire OS 6 | `conflict_flagged` | 134 | 45 | 2026-12-23 |
| `fire-tv-all-rollback` | `rollback` | Fire OS 6 | `caution` | 0 | 0 | 2026-12-23 |
| `fire-tv-all-ota-block` | `ota_block` | Android 11, Fire OS 6 | `do_not_touch` | 0 | 5 | 2026-12-23 |
| `fire-tv-all-recovery` | `recovery` | Fire OS 5 | `do_not_touch` | 0 | 1 | 2026-12-23 |
