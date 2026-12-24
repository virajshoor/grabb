# Google Pixel

> Back to [index.md](../../index.md) | Platform: `android_generic` | Category: **Phone** | Scope: `google_pixel`

- **Brand:** google
- **Aliases:** Pixel, Pixel 8, Pixel 9, Pixel 9 Pro, Pixel 8a, Pixel 9a, Pixel 8 Pro
- **Firmware families:** Android, Android 14, Android 15, Android 16
- **Summary counts:** 15 settled-safe · 22 conflict-flagged · 46 do-not-touch · 12 procedures
- **Manual & recovery guide:** [Google Pixel (8 / 9 Series) manual](../manuals/google.md) · [Official doc](https://support.google.com/pixelphone/answer/16493042?hl=en)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (15)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.android.bookmarkprovider` | 2 | `adb shell pm disable-user --user 0 com.android.bookmarkprovider` | `adb shell pm enable --user 0 com.android.bookmarkprovider` |
| `com.android.sdm.plugins.diagmon` | 2 | `adb shell pm disable-user --user 0 com.android.sdm.plugins.diagmon` | `adb shell pm enable --user 0 com.android.sdm.plugins.diagmon` |
| `com.customermobile.preload.vzw` | 2 | `adb shell pm disable-user --user 0 com.customermobile.preload.vzw` | `adb shell pm enable --user 0 com.customermobile.preload.vzw` |
| `com.google.android.apps.wearables.maestro.companion` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.wearables.maestro.companion` | `adb shell pm enable --user 0 com.google.android.apps.wearables.maestro.companion` |
| `com.google.android.gms.location.history` | 2 | `adb shell pm disable-user --user 0 com.google.android.gms.location.history` | `adb shell pm enable --user 0 com.google.android.gms.location.history` |
| `com.verizon.llkagent` | 2 | `adb shell pm disable-user --user 0 com.verizon.llkagent` | `adb shell pm enable --user 0 com.verizon.llkagent` |
| `com.verizon.mips.services` | 2 | `adb shell pm disable-user --user 0 com.verizon.mips.services` | `adb shell pm enable --user 0 com.verizon.mips.services` |
| `com.verizon.obdm_permissions` | 2 | `adb shell pm disable-user --user 0 com.verizon.obdm_permissions` | `adb shell pm enable --user 0 com.verizon.obdm_permissions` |
| `com.baidu.input` | 2 | `adb shell pm disable-user --user 0 com.baidu.input` | `adb shell pm enable --user 0 com.baidu.input` |
| `com.coloros.assistantscreen` | 2 | `adb shell pm disable-user --user 0 com.coloros.assistantscreen` | `adb shell pm enable --user 0 com.coloros.assistantscreen` |
| `com.coloros.codebook` | 2 | `adb shell pm disable-user --user 0 com.coloros.codebook` | `adb shell pm enable --user 0 com.coloros.codebook` |
| `com.coloros.video` | 2 | `adb shell pm disable-user --user 0 com.coloros.video` | `adb shell pm enable --user 0 com.coloros.video` |
| `com.heytap.browser` | 2 | `adb shell pm disable-user --user 0 com.heytap.browser` | `adb shell pm enable --user 0 com.heytap.browser` |
| `com.heytap.pictorial` | 2 | `adb shell pm disable-user --user 0 com.heytap.pictorial` | `adb shell pm enable --user 0 com.heytap.pictorial` |
| `com.oplus.appdetail` | 2 | `adb shell pm disable-user --user 0 com.oplus.appdetail` | `adb shell pm enable --user 0 com.oplus.appdetail` |

## Conflict-Flagged Packages — Sources Disagree (22)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.android.chrome` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) [src2](https://xdaforums.com/t/pixel-4a-debloat.4153303) [src3](https://reddit.com/r/degoogle/comments/1d88ilw) |
| `com.google.android.apps.docs` | `risky` | Caution: may affect Settings app access, Home screen / launcher navigation depending on firmware. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) [src2](https://xdaforums.com/t/pixel-4a-debloat.4153303) [src3](https://reddit.com/r/degoogle/comments/1d88ilw) |
| `com.google.android.feedback` | `risky` | Reported breakage: App store / updates, System OTA updates. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) [src2](https://xdaforums.com/t/apks-apps-to-disable-bloatware-non-root-and-root.4357309) [src3](https://xdaforums.com/t/pixel-4a-debloat.4153303) |
| `com.google.android.gm` | `do_not_touch` | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) [src2](https://xdaforums.com/t/pixel-4a-debloat.4153303) [src3](https://reddit.com/r/degoogle/comments/1d88ilw) |
| `com.google.android.youtube` | `risky` | Load-bearing system component affecting Wi-Fi / network connectivity, System OTA updates; do not disable. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) [src2](https://xdaforums.com/t/pixel-4a-debloat.4153303) [src3](https://reddit.com/r/degoogle/comments/1d88ilw) |
| `com.android.systemui.plugin.globalactions.wallet` | `risky` | Caution: may affect Banking apps / Knox / Play Integrity depending on firmware. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) [src2](https://xdaforums.com/t/apks-apps-to-disable-bloatware-non-root-and-root.4357309) |
| `com.google.android.accessibility.soundamplifier` | `risky` | Caution: may affect Wi-Fi / network connectivity, Chromecast / casting depending on firmware. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) [src2](https://xdaforums.com/t/apks-apps-to-disable-bloatware-non-root-and-root.4357309) |
| `com.google.android.apps.photos` | `risky` | Caution: may affect Chromecast / casting, Camera or gallery features depending on firmware. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) [src2](https://xdaforums.com/t/pixel-4a-debloat.4153303) |
| `com.google.android.apps.restore` | `risky` | Load-bearing system component affecting Settings app access; do not disable. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) [src2](https://xdaforums.com/t/apks-apps-to-disable-bloatware-non-root-and-root.4357309) |
| `com.google.android.apps.safetyhub` | `risky` | Load-bearing system component affecting Settings app access, Camera or gallery features; do not disable. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) [src2](https://xdaforums.com/t/apks-apps-to-disable-bloatware-non-root-and-root.4357309) |
| `com.google.android.as` | `risky` | Caution: may affect Home screen / launcher navigation, On-screen keyboard input depending on firmware. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) [src2](https://xdaforums.com/t/pixel-4a-debloat.4153303) |
| `com.google.android.cellbroadcastreceiver` | `risky` | Caution: may affect Home screen / launcher navigation, Chromecast / casting depending on firmware. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) [src2](https://xdaforums.com/t/apks-apps-to-disable-bloatware-non-root-and-root.4357309) |
| `com.google.android.cellbroadcastservice` | `risky` | Caution: may affect Chromecast / casting, System OTA updates depending on firmware. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) [src2](https://xdaforums.com/t/apks-apps-to-disable-bloatware-non-root-and-root.4357309) |
| `com.google.android.googlequicksearchbox` | `risky` | Reported breakage: Home screen / launcher navigation, Android Auto / Quick Share / desktop mode. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) [src2](https://reddit.com/r/degoogle/comments/1d88ilw) |
| `com.google.android.marvin.talkback` | `risky` | Caution: may affect Remote control / voice assistant, Camera or gallery features depending on firmware. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) [src2](https://xdaforums.com/t/apks-apps-to-disable-bloatware-non-root-and-root.4357309) |
| `com.google.android.music` | `risky` | Caution: may affect Wi-Fi / network connectivity, Remote control / voice assistant depending on firmware. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) [src2](https://reddit.com/r/degoogle/comments/1d88ilw) |
| `com.google.android.setupwizard` | `risky` | Caution: may affect Android Auto / Quick Share / desktop mode depending on firmware. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) [src2](https://xdaforums.com/t/pixel-4a-debloat.4153303) |
| `com.google.android.tag` | `risky` | Caution: may affect Android Auto / Quick Share / desktop mode depending on firmware. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) [src2](https://xdaforums.com/t/apks-apps-to-disable-bloatware-non-root-and-root.4357309) |
| `com.google.ar.core` | `risky` | Load-bearing system component affecting Wi-Fi / network connectivity, System OTA updates; do not disable. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) [src2](https://xdaforums.com/t/apks-apps-to-disable-bloatware-non-root-and-root.4357309) |
| `com.google.audio.hearing.visualization.accessibility.scribe` | `risky` | Load-bearing system component affecting Wi-Fi / network connectivity, Remote control / voice assistant; do not disable. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) [src2](https://xdaforums.com/t/apks-apps-to-disable-bloatware-non-root-and-root.4357309) |
| `com.facebook.katana` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/pixelcode01/uibloatwareregistry) [src2](https://xdaforums.com/t/list-of-apks-safe-to-debloat.4457873) |
| `com.tcl.ttvs` | `risky` | Caution: may affect Wi-Fi / network connectivity, Settings app access depending on firmware. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) [src2](https://github.com/gathin23/cleanyourtv/tree/main/examples) |

## Never-Touch / Bootloop Risk Packages (46)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.google.android.gm` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) [src2](https://xdaforums.com/t/pixel-4a-debloat.4153303) [src3](https://reddit.com/r/degoogle/comments/1d88ilw) |
| `com.google.android.partnersetup` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/pixel-4a-debloat.4153303) [src2](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) |
| `com.android.forest` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/do-not-uninstall-digital-wellbeing-app-via-adb.4356493) |
| `com.android.systemui` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://github.com/outrageousstorm/android-debloat-lists) |
| `com.android.vending` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://reddit.com/r/degoogle/comments/1d88ilw) |
| `com.google.android.apps.recorder` | 0 | Load-bearing system component affecting Settings app access; do not disable. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) |
| `com.google.android.apps.santatracker` | 0 | Load-bearing system component affecting Settings app access; do not disable. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) |
| `com.google.android.apps.scone` | 0 | Load-bearing system component affecting Settings app access; do not disable. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) |
| `com.google.android.apps.searchlite` | 0 | Load-bearing system component affecting Settings app access; do not disable. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) |
| `com.google.android.apps.security.securityhub` | 0 | Load-bearing system component affecting Settings app access; do not disable. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) |
| `com.google.android.gsf` | 1 | Bootloop or brick risk reported; also impacts Settings app access, Home screen / launcher navigation. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) |
| `com.google.android.gsf.login` | 1 | Bootloop or brick risk reported; also impacts Settings app access. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) |
| `com.google.android.health.connect.backuprestore` | 1 | Bootloop or brick risk reported; also impacts Settings app access. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) |
| `com.google.android.healthconnect.controller` | 1 | Bootloop or brick risk reported; also impacts Settings app access. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) |
| `com.google.android.inputmethod.latin` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity, Settings app access; do not disable. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) |
| `com.google.android.webview` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity, Remote control / voice assistant; do not disable. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) |
| `com.google.ar.lens` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity, System OTA updates; do not disable. | [src1](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json) |
| `com.google.android.tungsten.setupwraith` | 0 | Load-bearing system component affecting Home screen / launcher navigation; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) [src2](https://github.com/gathin23/cleanyourtv/tree/main/examples) [src3](https://github.com/veronezz/cleanyourtv-) |
| `android.display` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) |
| `com.alira.info` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/gathin23/cleanyourtv/issues/1951) |
| `com.amazon.aria` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.storm.lightning.services` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.storm.lightning.tutorial` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.tcomm` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.tv.launcher` | 0 | Load-bearing system component affecting Home screen / launcher navigation, Remote control / voice assistant; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) |
| `com.carrier.stub` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://byteslip.org/tutorials/android-debloat-quarantine-pm-disable-adb) |
| `com.coloros.athena` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity; do not disable. | [src1](https://github.com/oshekharo/debloater-enhanced) |
| `com.coocaa.sky.ccapi` | 0 | Load-bearing system component affecting Home screen / launcher navigation, Notifications or system gestures; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/tree/main/examples) |
| `com.google.android.apps.tv.launcherx` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) |
| `com.haier.activeuser` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/gathin23/cleanyourtv/issues/1951) |
| `com.heytap.quicksearchbox` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-coloros-16-oneplus-china-rom-safe-debloat-list-alternatives.4794165) |
| `com.ktcp.csvideo` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/gathin23/cleanyourtv/issues/1951) |
| `com.skyworth.device` | 0 | Load-bearing system component affecting Remote control / voice assistant, Notifications or system gestures; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/tree/main/examples) |
| `com.skyworth.officehomepage` | 0 | Load-bearing system component affecting Home screen / launcher navigation; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/tree/main/examples) |
| `com.skyworthdigital.stb.dataprovider` | 0 | Load-bearing system component affecting Home screen / launcher navigation, Notifications or system gestures; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/tree/main/examples) |

## Structured Procedures (12)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `android-generic-google-pixel-adb-disable` | `adb_disable` | Android 10 | `safe` | 1 | 14 | 2026-12-24 |
| `android-generic-google-pixel-ad-telemetry-removal` | `ad_telemetry_removal` | Android 10 | `safe` | 1 | 0 | 2026-12-24 |
| `android-generic-google-pixel-adb-uninstall-user0` | `adb_uninstall_user0` | Android 11, Android 13 | `conflict_flagged` | 5 | 8 | 2026-12-24 |
| `android-generic-google-pixel-ota-block` | `ota_block` | Android 10 | `do_not_touch` | 0 | 4 | 2026-12-24 |
| `android-generic-google-pixel-launcher-replace` | `launcher_replace` | Android 10 | `do_not_touch` | 0 | 2 | 2026-12-24 |
| `android-generic-all-adb-disable` | `adb_disable` | Android 12, Android 13, Android 15 | `safe` | 18 | 12 | 2026-12-24 |
| `android-generic-all-ad-telemetry-removal` | `ad_telemetry_removal` | ColorOS 14, ColorOS 16, HyperOS 3 | `safe` | 3 | 0 | 2026-12-24 |
| `android-generic-all-adb-uninstall-user0` | `adb_uninstall_user0` | Android 10, Android 13, Android 14 | `safe` | 50 | 1 | 2026-12-24 |
| `android-generic-all-ota-block` | `ota_block` | Android 10 | `safe` | 1 | 0 | 2026-12-24 |
| `android-generic-all-launcher-replace` | `launcher_replace` | unspecified | `do_not_touch` | 0 | 2 | 2026-12-24 |
| `android-generic-all-recovery` | `recovery` | Fire OS 7, Google TV 12 | `do_not_touch` | 0 | 5 | 2026-12-23 |
| `android-generic-all-rollback` | `rollback` | HyperOS 3 | `do_not_touch` | 0 | 1 | 2026-12-24 |
