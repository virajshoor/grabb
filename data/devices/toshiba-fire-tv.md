# Toshiba Fire TV

> Back to [index.md](../../index.md) | Platform: `fire_tv` | Category: **TV** | Scope: `toshiba_fire_tv`

- **Brand:** toshiba
- **Aliases:** Toshiba TV
- **Firmware families:** Fire OS
- **Summary counts:** 15 settled-safe · 18 conflict-flagged · 19 do-not-touch · 8 procedures · 1 tested CleanYourTV models
- **Manual & recovery guide:** [Toshiba Fire TV manual](../manuals/toshiba.md) · [Official doc](https://www.amazon.com/gp/help/customer/display.html?nodeId=201348270)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (15)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.amazon.ags.app` | 4 | `adb shell pm disable-user --user 0 com.amazon.ags.app` | `adb shell pm enable --user 0 com.amazon.ags.app` |
| `com.amazon.alexashopping` | 3 | `adb shell pm disable-user --user 0 com.amazon.alexashopping` | `adb shell pm enable --user 0 com.amazon.alexashopping` |
| `com.amazon.device.sale.service` | 3 | `adb shell pm disable-user --user 0 com.amazon.device.sale.service` | `adb shell pm enable --user 0 com.amazon.device.sale.service` |
| `com.amazon.ods.kindleconnect` | 3 | `adb shell pm disable-user --user 0 com.amazon.ods.kindleconnect` | `adb shell pm enable --user 0 com.amazon.ods.kindleconnect` |
| `com.amazon.application.compatibility.enforcer` | 2 | `adb shell pm disable-user --user 0 com.amazon.application.compatibility.enforcer` | `adb shell pm enable --user 0 com.amazon.application.compatibility.enforcer` |
| `com.amazon.application.compatibility.enforcer.sdk.library` | 2 | `adb shell pm disable-user --user 0 com.amazon.application.compatibility.enforcer.sdk.library` | `adb shell pm enable --user 0 com.amazon.application.compatibility.enforcer.sdk.library` |
| `com.amazon.dcp` | 2 | `adb shell pm disable-user --user 0 com.amazon.dcp` | `adb shell pm enable --user 0 com.amazon.dcp` |
| `com.amazon.device.sync` | 2 | `adb shell pm disable-user --user 0 com.amazon.device.sync` | `adb shell pm enable --user 0 com.amazon.device.sync` |
| `com.amazon.device.sync.sdk.internal` | 2 | `adb shell pm disable-user --user 0 com.amazon.device.sync.sdk.internal` | `adb shell pm enable --user 0 com.amazon.device.sync.sdk.internal` |
| `com.amazon.platform.fdrw` | 2 | `adb shell pm disable-user --user 0 com.amazon.platform.fdrw` | `adb shell pm enable --user 0 com.amazon.platform.fdrw` |
| `com.amazon.sharingservice.android.client.proxy` | 2 | `adb shell pm disable-user --user 0 com.amazon.sharingservice.android.client.proxy` | `adb shell pm enable --user 0 com.amazon.sharingservice.android.client.proxy` |
| `com.amazon.shpm` | 2 | `adb shell pm disable-user --user 0 com.amazon.shpm` | `adb shell pm enable --user 0 com.amazon.shpm` |
| `com.amazon.sync.service` | 2 | `adb shell pm disable-user --user 0 com.amazon.sync.service` | `adb shell pm enable --user 0 com.amazon.sync.service` |
| `com.amazon.tv.alexanotifications` | 2 | `adb shell pm disable-user --user 0 com.amazon.tv.alexanotifications` | `adb shell pm enable --user 0 com.amazon.tv.alexanotifications` |
| `com.svox.pico` | 2 | `adb shell pm disable-user --user 0 com.svox.pico` | `adb shell pm enable --user 0 com.svox.pico` |

## Conflict-Flagged Packages — Sources Disagree (18)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.amazon.tv.launcher` | `do_not_touch` | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://debloattv.com/fire-tv-debloat) [src2](https://github.com/jannikloehr/debloatfiretv) [src3](https://github.com/saisarathbb/firetv-clean-root) |
| `com.amazon.device.software.ota` | `risky` | Load-bearing system component affecting System OTA updates; do not disable. | [src1](https://github.com/swyqqecoder/firetv-os6-debloat) [src2](https://xdaforums.com/t/getting-all-blacklisted-system-user-packages-back-any-fire-os-version-root-only.4579645) [src3](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.amazon.tv.ime` | `do_not_touch` | Load-bearing system component affecting Remote control / voice assistant, On-screen keyboard input; do not disable. | [src1](https://debloattv.com/fire-tv-debloat) [src2](https://github.com/roy9611/firetv-safe-debloat) [src3](https://xdaforums.com/t/tool-open-source-firetv-clean-root-true-native-launcher-replacement-debloat-via-in-memory-root-0-ms-home-latency-fire-os-7.4805695) |
| `com.amazon.tv.livetv` | `risky` | Load-bearing system component affecting HDMI-CEC control; do not disable. | [src1](https://debloattv.com/fire-tv-debloat) [src2](https://github.com/wb2024/firestrip) [src3](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.amazon.avod` | `risky` | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://github.com/roy9611/firetv-safe-debloat) [src2](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) [src3](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.amazon.device.messaging` | `risky` | Reported feature breakage or app crashes after disabling. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) [src2](https://xdaforums.com/t/fire-tv-stick-4k-packages-to-disable-and-debloat-on-firmware-6-2-6-8-test-in-progress.4060645) [src3](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.amazon.venezia` | `risky` | Load-bearing system component affecting Remote control / voice assistant, On-screen keyboard input; do not disable. | [src1](https://debloattv.com/fire-tv-debloat) [src2](https://tvremotely.com/guides/claude-code-fire-tv) [src3](https://gist.github.com/FrenchBen/1476e45815504b6dcc33c10ebd1d47dc) |
| `com.amazon.ceviche` | `risky` | Reported breakage: Wi-Fi / network connectivity, Settings app access. | [src1](https://fossfeed.com/noted/i-debloated-my-fire-tv) [src2](https://debloattv.com/fire-tv-stick-4k) [src3](https://debloattv.com/fire-tv-stick-4k-max) |
| `com.amazon.ftvads.deeplinking` | `risky` | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://debloattv.com/fire-tv-stick-4k) [src2](https://github.com/wb2024/firestrip) [src3](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.amazon.tcomm` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) [src2](https://xdaforums.com/t/fire-tv-stick-4k-packages-to-disable-and-debloat-on-firmware-6-2-6-8-test-in-progress.4060645) [src3](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.amazon.tv.forcedotaupdater.v2` | `risky` | Caution: may affect Settings app access, System OTA updates depending on firmware. | [src1](https://xdaforums.com/t/getting-all-blacklisted-system-user-packages-back-any-fire-os-version-root-only.4579645) [src2](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) [src3](https://xdaforums.com/t/how-to-disable-ota-on-new-firestick-being-setup.4405817) |
| `com.amazon.vizzini` | `risky` | Load-bearing system component affecting Remote control / voice assistant; do not disable. | [src1](https://debloattv.com/fire-tv-debloat) [src2](https://xdaforums.com/t/fire-tv-stick-4k-packages-to-disable-and-debloat-on-firmware-6-2-6-8-test-in-progress.4060645) [src3](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.amazon.cardinal` | `risky` | Reported breakage: Remote control / voice assistant. | [src1](https://xdaforums.com/t/fire-tv-stick-4k-packages-to-disable-and-debloat-on-firmware-6-2-6-8-test-in-progress.4060645) [src2](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.amazon.device.settings` | `risky` | Reported breakage: Settings app access, Home screen / launcher navigation. | [src1](https://xdaforums.com/t/fire-tv-stick-4k-packages-to-disable-and-debloat-on-firmware-6-2-6-8-test-in-progress.4060645) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.amazon.ssmsys` | `risky` | Caution: may affect Wi-Fi / network connectivity, Settings app access depending on firmware. | [src1](https://github.com/humblemuzzu/dumbtv/blob/main/docs/TROUBLESHOOTING.md) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.amazon.tcomm.client` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.android.providers.downloads` | `do_not_touch` | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/wb2024/firestrip) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.fireos.arcus.proxy` | `risky` | Caution: may affect Settings app access, System OTA updates depending on firmware. | [src1](https://xdaforums.com/t/getting-all-blacklisted-system-user-packages-back-any-fire-os-version-root-only.4579645) [src2](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |

## Never-Touch / Bootloop Risk Packages (19)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.amazon.advertisingidsettings` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) |
| `com.amazon.amazonvideo.livingroom` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) |
| `com.amazon.device.metrics` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/toshiba-fire-tv-aftha004/debloat.txt) |
| `com.amazon.firehomestarter` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/toshiba-fire-tv-aftha004/debloat.txt) |
| `com.amazon.hedwig` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) |
| `com.android.vending` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://android.stackexchange.com/questions/56620/enable-and-disable-system-apps-via-adb) |
| `com.google.android.music` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) |
| `com.google.android.videos` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) |
| `com.netflix.ninja` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) |
| `com.amazon.tv.launcher` | 1 | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://debloattv.com/fire-tv-debloat) [src2](https://github.com/jannikloehr/debloatfiretv) [src3](https://github.com/saisarathbb/firetv-clean-root) |
| `com.amazon.tv.ime` | 1 | Load-bearing system component affecting Remote control / voice assistant, On-screen keyboard input; do not disable. | [src1](https://debloattv.com/fire-tv-debloat) [src2](https://github.com/roy9611/firetv-safe-debloat) [src3](https://xdaforums.com/t/tool-open-source-firetv-clean-root-true-native-launcher-replacement-debloat-via-in-memory-root-0-ms-home-latency-fire-os-7.4805695) |
| `com.amazon.imp` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://debloattv.com/fire-tv-debloat) [src2](https://github.com/1pointx/firestick-debloat) [src3](https://github.com/victorlpzv22/firetv-debloat) |
| `com.amazon.tv.oobe` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity; do not disable. | [src1](https://debloattv.com/fire-tv-debloat) [src2](https://debloattv.com/fire-tv-stick-4k-max) [src3](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.android.providers.downloads` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/wb2024/firestrip) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.android.systemui` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/wb2024/firestrip) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `android.ext.services` | 1 | Bootloop or brick risk reported; also impacts Settings app access. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.amazon.adep` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.amazon.prism.android.service` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.amazon.tv.settings.v2` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity, Settings app access; do not disable. | [src1](https://github.com/sarg338/homestead) |

## Structured Procedures (8)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `fire-tv-toshiba-fire-tv-adb-disable` | `adb_disable` | unspecified | `do_not_touch` | 0 | 5 | 2026-12-23 |
| `fire-tv-toshiba-fire-tv-rollback` | `rollback` | Android 13 | `do_not_touch` | 0 | 2 | 2026-12-23 |
| `fire-tv-all-launcher-replace` | `launcher_replace` | Android 11, Fire OS 5, Fire OS 6 | `safe` | 6 | 6 | 2026-12-23 |
| `fire-tv-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 11, Fire OS 7 | `safe` | 4 | 0 | 2026-12-23 |
| `fire-tv-all-adb-disable` | `adb_disable` | Android 11, Fire OS 5, Fire OS 6 | `conflict_flagged` | 134 | 45 | 2026-12-23 |
| `fire-tv-all-rollback` | `rollback` | Fire OS 6 | `caution` | 0 | 0 | 2026-12-23 |
| `fire-tv-all-ota-block` | `ota_block` | Android 11, Fire OS 6 | `do_not_touch` | 0 | 5 | 2026-12-23 |
| `fire-tv-all-recovery` | `recovery` | Fire OS 5 | `do_not_touch` | 0 | 1 | 2026-12-23 |
