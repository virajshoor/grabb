# Motorola Phone

> Back to [index.md](../../index.md) | Platform: `android_generic` | Category: **Phone** | Scope: `motorola_phone`

- **Brand:** motorola
- **Aliases:** Motorola, Moto G, Motorola Edge, Motorola Razr, Hello UI, MyUX, Moto Edge
- **Firmware families:** Android, Android 14, Android 15
- **Summary counts:** 44 settled-safe · 3 conflict-flagged · 39 do-not-touch · 12 procedures
- **Manual & recovery guide:** [Motorola Edge / Moto G / Razr manual](../manuals/motorola.md) · [Official doc](https://help.motorola.com/hc/3434/14/pdf/help-moto-g-5g-2024-14-na-en-us.pdf)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (44)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.motorola.brapps` | 5 | `adb shell pm disable-user --user 0 com.motorola.brapps` | `adb shell pm enable --user 0 com.motorola.brapps` |
| `com.motorola.ccc.notification` | 5 | `adb shell pm disable-user --user 0 com.motorola.ccc.notification` | `adb shell pm enable --user 0 com.motorola.ccc.notification` |
| `com.facebook.services` | 4 | `adb shell pm disable-user --user 0 com.facebook.services` | `adb shell pm enable --user 0 com.facebook.services` |
| `com.facebook.system` | 4 | `adb shell pm disable-user --user 0 com.facebook.system` | `adb shell pm enable --user 0 com.facebook.system` |
| `com.motorola.motocare` | 4 | `adb shell pm disable-user --user 0 com.motorola.motocare` | `adb shell pm enable --user 0 com.motorola.motocare` |
| `com.android.chrome` | 3 | `adb shell pm disable-user --user 0 com.android.chrome` | `adb shell pm enable --user 0 com.android.chrome` |
| `com.att.iqi` | 3 | `adb shell pm disable-user --user 0 com.att.iqi` | `adb shell pm enable --user 0 com.att.iqi` |
| `com.aura.oobe.motorola` | 3 | `adb shell pm disable-user --user 0 com.aura.oobe.motorola` | `adb shell pm enable --user 0 com.aura.oobe.motorola` |
| `com.google.android.apps.docs` | 3 | `adb shell pm disable-user --user 0 com.google.android.apps.docs` | `adb shell pm enable --user 0 com.google.android.apps.docs` |
| `com.google.android.apps.photos` | 3 | `adb shell pm disable-user --user 0 com.google.android.apps.photos` | `adb shell pm enable --user 0 com.google.android.apps.photos` |
| `com.google.android.youtube` | 3 | `adb shell pm disable-user --user 0 com.google.android.youtube` | `adb shell pm enable --user 0 com.google.android.youtube` |
| `com.motorola.gamemode` | 3 | `adb shell pm disable-user --user 0 com.motorola.gamemode` | `adb shell pm enable --user 0 com.motorola.gamemode` |
| `com.motorola.genie` | 3 | `adb shell pm disable-user --user 0 com.motorola.genie` | `adb shell pm enable --user 0 com.motorola.genie` |
| `com.amazon.appmanager` | 2 | `adb shell pm disable-user --user 0 com.amazon.appmanager` | `adb shell pm enable --user 0 com.amazon.appmanager` |
| `com.android.bookmarkprovider` | 2 | `adb shell pm disable-user --user 0 com.android.bookmarkprovider` | `adb shell pm enable --user 0 com.android.bookmarkprovider` |
| `com.android.stk` | 2 | `adb shell pm disable-user --user 0 com.android.stk` | `adb shell pm enable --user 0 com.android.stk` |
| `com.google.android.apps.fitness` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.fitness` | `adb shell pm enable --user 0 com.google.android.apps.fitness` |
| `com.google.android.apps.googleassistant` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.googleassistant` | `adb shell pm enable --user 0 com.google.android.apps.googleassistant` |
| `com.google.android.apps.maps` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.maps` | `adb shell pm enable --user 0 com.google.android.apps.maps` |
| `com.google.android.apps.subscriptions.red` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.subscriptions.red` | `adb shell pm enable --user 0 com.google.android.apps.subscriptions.red` |
| `com.google.android.apps.walletnfcrel` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.walletnfcrel` | `adb shell pm enable --user 0 com.google.android.apps.walletnfcrel` |
| `com.google.android.apps.youtube.music` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.youtube.music` | `adb shell pm enable --user 0 com.google.android.apps.youtube.music` |
| `com.google.android.music` | 2 | `adb shell pm disable-user --user 0 com.google.android.music` | `adb shell pm enable --user 0 com.google.android.music` |
| `com.inmobi.weather` | 2 | `adb shell pm disable-user --user 0 com.inmobi.weather` | `adb shell pm enable --user 0 com.inmobi.weather` |
| `com.king.candycrushsaga` | 2 | `adb shell pm disable-user --user 0 com.king.candycrushsaga` | `adb shell pm enable --user 0 com.king.candycrushsaga` |
| `com.motorola.android.fmradio` | 2 | `adb shell pm disable-user --user 0 com.motorola.android.fmradio` | `adb shell pm enable --user 0 com.motorola.android.fmradio` |
| `com.motorola.att.phone.extensions` | 2 | `adb shell pm disable-user --user 0 com.motorola.att.phone.extensions` | `adb shell pm enable --user 0 com.motorola.att.phone.extensions` |
| `com.motorola.ccc.devicemanagement` | 2 | `adb shell pm disable-user --user 0 com.motorola.ccc.devicemanagement` | `adb shell pm enable --user 0 com.motorola.ccc.devicemanagement` |
| `com.motorola.ccc.mainplm` | 2 | `adb shell pm disable-user --user 0 com.motorola.ccc.mainplm` | `adb shell pm enable --user 0 com.motorola.ccc.mainplm` |
| `com.motorola.demo` | 2 | `adb shell pm disable-user --user 0 com.motorola.demo` | `adb shell pm enable --user 0 com.motorola.demo` |
| `com.motorola.easyprefix` | 2 | `adb shell pm disable-user --user 0 com.motorola.easyprefix` | `adb shell pm enable --user 0 com.motorola.easyprefix` |
| `com.motorola.fmplayer` | 2 | `adb shell pm disable-user --user 0 com.motorola.fmplayer` | `adb shell pm enable --user 0 com.motorola.fmplayer` |
| `com.motorola.omadm.vzw` | 2 | `adb shell pm disable-user --user 0 com.motorola.omadm.vzw` | `adb shell pm enable --user 0 com.motorola.omadm.vzw` |
| `com.motorola.spectrum.setup.extensions` | 2 | `adb shell pm disable-user --user 0 com.motorola.spectrum.setup.extensions` | `adb shell pm enable --user 0 com.motorola.spectrum.setup.extensions` |
| `com.vcast.mediamanager` | 2 | `adb shell pm disable-user --user 0 com.vcast.mediamanager` | `adb shell pm enable --user 0 com.vcast.mediamanager` |
| `com.vzw.hss.myverizon` | 2 | `adb shell pm disable-user --user 0 com.vzw.hss.myverizon` | `adb shell pm enable --user 0 com.vzw.hss.myverizon` |
| `com.android.dreams.basic` | 2 | `adb shell pm disable-user --user 0 com.android.dreams.basic` | `adb shell pm enable --user 0 com.android.dreams.basic` |
| `com.baidu.input` | 2 | `adb shell pm disable-user --user 0 com.baidu.input` | `adb shell pm enable --user 0 com.baidu.input` |
| `com.coloros.assistantscreen` | 2 | `adb shell pm disable-user --user 0 com.coloros.assistantscreen` | `adb shell pm enable --user 0 com.coloros.assistantscreen` |
| `com.coloros.codebook` | 2 | `adb shell pm disable-user --user 0 com.coloros.codebook` | `adb shell pm enable --user 0 com.coloros.codebook` |

_Showing top 40 of 44. Query `data/grabb.db` or use MCP tool `get_verified_procedure` for the full list._

## Conflict-Flagged Packages — Sources Disagree (3)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.motorola.moto` | `risky` | Reported breakage: Settings app access, Notifications or system gestures. | [src1](https://github.com/universal-debloater-alliance/universal-android-debloater-next-generation/issues/1301) [src2](https://gist.github.com/filipnet/1c7aeda3d4987e0506aef4a3d4df86ff) [src3](https://gist.github.com/heywoodlh/12195025d8bfc4d4dc8cb0a1dfec4df1) |
| `com.motorola.ccc.ota` | `do_not_touch` | Bootloop or brick risk reported; also impacts System OTA updates. | [src1](https://reddit.com/r/motog/comments/zk4m5b) [src2](https://albertlee.org/blog/stop-motorola-android-14-ota-update-popup) [src3](https://xdaforums.com/t/motorola-debloater-2024.4731528) |
| `com.tcl.ttvs` | `risky` | Caution: may affect Wi-Fi / network connectivity, Settings app access depending on firmware. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) [src2](https://github.com/gathin23/cleanyourtv/tree/main/examples) |

## Never-Touch / Bootloop Risk Packages (39)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.motorola.ccc.ota` | 1 | Bootloop or brick risk reported; also impacts System OTA updates. | [src1](https://reddit.com/r/motog/comments/zk4m5b) [src2](https://albertlee.org/blog/stop-motorola-android-14-ota-update-popup) [src3](https://xdaforums.com/t/motorola-debloater-2024.4731528) |
| `com.android.vending` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://gist.github.com/heywoodlh/12195025d8bfc4d4dc8cb0a1dfec4df1) |
| `com.google.android.inputmethod.latin` | 0 | Load-bearing system component affecting On-screen keyboard input; do not disable. | [src1](https://xdaforums.com/t/motorola-debloater-2024.4731528) |
| `com.google.android.partnersetup` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/motorola-debloater-2024.4731528) |
| `com.miui.securitycenter` | 0 | Load-bearing system component affecting Xiaomi Find Device / Security Center bootloop lock; do not disable. | [src1](https://gist.github.com/heywoodlh/12195025d8bfc4d4dc8cb0a1dfec4df1) |
| `com.google.android.tungsten.setupwraith` | 0 | Load-bearing system component affecting Home screen / launcher navigation; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) [src2](https://github.com/gathin23/cleanyourtv/tree/main/examples) [src3](https://github.com/veronezz/cleanyourtv-) |
| `com.android.settings` | 0 | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://byteslip.org/tutorials/android-debloat-quarantine-pm-disable-adb) [src2](https://mysystemapp.com/guides/restore-a-disabled-system-app) |
| `android.display` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) |
| `com.alira.info` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/gathin23/cleanyourtv/issues/1951) |
| `com.amazon.aria` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.storm.lightning.services` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.storm.lightning.tutorial` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.tcomm` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.tv.launcher` | 0 | Load-bearing system component affecting Home screen / launcher navigation, Remote control / voice assistant; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) |
| `com.android.htmlviewer` | 1 | Bootloop or brick risk reported; also impacts On-screen keyboard input. | [src1](https://xda-developers.com/universal-android-debloater-update-debloat-list-new-features) |
| `com.android.location.fused` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/how-to-get-out-of-a-bootloop.4412875) |
| `com.android.systemui` | 0 | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://byteslip.org/tutorials/android-debloat-quarantine-pm-disable-adb) |
| `com.carrier.stub` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://byteslip.org/tutorials/android-debloat-quarantine-pm-disable-adb) |
| `com.coloros.athena` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity; do not disable. | [src1](https://github.com/oshekharo/debloater-enhanced) |
| `com.coocaa.sky.ccapi` | 0 | Load-bearing system component affecting Home screen / launcher navigation, Notifications or system gestures; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/tree/main/examples) |
| `com.google.android.apps.tv.launcherx` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) |
| `com.google.android.gms` | 0 | Load-bearing system component affecting Settings app access, App store / updates; do not disable. | [src1](https://github.com/osm0sis/playintegrityfork) |
| `com.haier.activeuser` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/gathin23/cleanyourtv/issues/1951) |
| `com.heytap.quicksearchbox` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-coloros-16-oneplus-china-rom-safe-debloat-list-alternatives.4794165) |
| `com.ktcp.csvideo` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/gathin23/cleanyourtv/issues/1951) |
| `com.skyworth.device` | 0 | Load-bearing system component affecting Remote control / voice assistant, Notifications or system gestures; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/tree/main/examples) |
| `com.skyworth.officehomepage` | 0 | Load-bearing system component affecting Home screen / launcher navigation; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/tree/main/examples) |
| `com.skyworthdigital.stb.dataprovider` | 0 | Load-bearing system component affecting Home screen / launcher navigation, Notifications or system gestures; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/tree/main/examples) |
| `com.talents.huanclientauth` | 0 | Load-bearing system component affecting Remote control / voice assistant; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/tree/main/examples) |
| `com.tcl.cyberui` | 0 | Load-bearing system component affecting Notifications or system gestures; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/tree/main/examples) |
| `com.tcl.overseasappshow` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity, Home screen / launcher navigation; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/tree/main/examples) |
| `com.tcl.suspension` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://github.com/gathin23/cleanyourtv/tree/main/examples) |
| `com.tianci.movieplatform` | 0 | Load-bearing system component affecting Home screen / launcher navigation, Notifications or system gestures; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/tree/main/examples) |
| `com.vivo.abe` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://stackoverflow.com/questions/72006988/pm-uninstall-k-user-0-failure-delete-failed-user-restricted) |
| `com.vivo.hybrid` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://stackoverflow.com/questions/72006988/pm-uninstall-k-user-0-failure-delete-failed-user-restricted) |

## Structured Procedures (12)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `android-generic-motorola-phone-ota-block` | `ota_block` | Android 11, Android 13, Android 14 | `safe` | 5 | 1 | 2026-12-24 |
| `android-generic-motorola-phone-adb-disable` | `adb_disable` | Android 11, Android 12, Android 13 | `safe` | 41 | 2 | 2026-12-24 |
| `android-generic-motorola-phone-launcher-replace` | `launcher_replace` | Android 13, Android 16 | `safe` | 23 | 0 | 2026-12-24 |
| `android-generic-motorola-phone-adb-uninstall-user0` | `adb_uninstall_user0` | Android 12, Android 13 | `conflict_flagged` | 192 | 19 | 2026-12-24 |
| `android-generic-motorola-phone-rollback` | `rollback` | Android 15 | `caution` | 0 | 0 | 2026-12-24 |
| `android-generic-all-adb-disable` | `adb_disable` | Android 12, Android 13, Android 15 | `safe` | 18 | 12 | 2026-12-24 |
| `android-generic-all-ad-telemetry-removal` | `ad_telemetry_removal` | ColorOS 14, ColorOS 16, HyperOS 3 | `safe` | 3 | 0 | 2026-12-24 |
| `android-generic-all-adb-uninstall-user0` | `adb_uninstall_user0` | Android 10, Android 13, Android 14 | `safe` | 50 | 1 | 2026-12-24 |
| `android-generic-all-ota-block` | `ota_block` | Android 10 | `safe` | 1 | 0 | 2026-12-24 |
| `android-generic-all-launcher-replace` | `launcher_replace` | unspecified | `do_not_touch` | 0 | 2 | 2026-12-24 |
| `android-generic-all-recovery` | `recovery` | Fire OS 7, Google TV 12 | `do_not_touch` | 0 | 5 | 2026-12-23 |
| `android-generic-all-rollback` | `rollback` | HyperOS 3 | `do_not_touch` | 0 | 1 | 2026-12-24 |
