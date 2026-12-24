# Vivo Funtouch OS

> Back to [index.md](../../index.md) | Platform: `android_generic` | Category: **Phone** | Scope: `vivo_funtouch_os`

- **Brand:** vivo
- **Aliases:** Vivo, iQOO, Funtouch OS, OriginOS
- **Firmware families:** Android
- **Summary counts:** 34 settled-safe · 17 conflict-flagged · 44 do-not-touch · 11 procedures
- **Manual & recovery guide:** [Vivo / iQOO (Funtouch OS) manual](../manuals/vivo.md) · [Official doc](https://www.vivo.com/en/support)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (34)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.android.bbklog` | 3 | `adb shell pm disable-user --user 0 com.android.bbklog` | `adb shell pm enable --user 0 com.android.bbklog` |
| `com.android.bbkmusic` | 3 | `adb shell pm disable-user --user 0 com.android.bbkmusic` | `adb shell pm enable --user 0 com.android.bbkmusic` |
| `com.facebook.system` | 3 | `adb shell pm disable-user --user 0 com.facebook.system` | `adb shell pm enable --user 0 com.facebook.system` |
| `com.google.android.apps.docs` | 3 | `adb shell pm disable-user --user 0 com.google.android.apps.docs` | `adb shell pm enable --user 0 com.google.android.apps.docs` |
| `com.google.android.apps.photos` | 3 | `adb shell pm disable-user --user 0 com.google.android.apps.photos` | `adb shell pm enable --user 0 com.google.android.apps.photos` |
| `com.google.android.youtube` | 3 | `adb shell pm disable-user --user 0 com.google.android.youtube` | `adb shell pm enable --user 0 com.google.android.youtube` |
| `com.vivo.easyshare` | 3 | `adb shell pm disable-user --user 0 com.vivo.easyshare` | `adb shell pm enable --user 0 com.vivo.easyshare` |
| `com.vivo.vivokaraoke` | 3 | `adb shell pm disable-user --user 0 com.vivo.vivokaraoke` | `adb shell pm enable --user 0 com.vivo.vivokaraoke` |
| `com.baidu.map.location` | 2 | `adb shell pm disable-user --user 0 com.baidu.map.location` | `adb shell pm enable --user 0 com.baidu.map.location` |
| `com.bbk.calendar` | 2 | `adb shell pm disable-user --user 0 com.bbk.calendar` | `adb shell pm enable --user 0 com.bbk.calendar` |
| `com.bbk.iqoo.logsystem` | 2 | `adb shell pm disable-user --user 0 com.bbk.iqoo.logsystem` | `adb shell pm enable --user 0 com.bbk.iqoo.logsystem` |
| `com.facebook.services` | 2 | `adb shell pm disable-user --user 0 com.facebook.services` | `adb shell pm enable --user 0 com.facebook.services` |
| `com.google.android.apps.maps` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.maps` | `adb shell pm enable --user 0 com.google.android.apps.maps` |
| `com.google.android.apps.youtube.music` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.youtube.music` | `adb shell pm enable --user 0 com.google.android.apps.youtube.music` |
| `com.google.android.marvin.talkback` | 2 | `adb shell pm disable-user --user 0 com.google.android.marvin.talkback` | `adb shell pm enable --user 0 com.google.android.marvin.talkback` |
| `com.google.android.music` | 2 | `adb shell pm disable-user --user 0 com.google.android.music` | `adb shell pm enable --user 0 com.google.android.music` |
| `com.google.android.printservice.recommendation` | 2 | `adb shell pm disable-user --user 0 com.google.android.printservice.recommendation` | `adb shell pm enable --user 0 com.google.android.printservice.recommendation` |
| `com.google.android.syncadapters.contacts` | 2 | `adb shell pm disable-user --user 0 com.google.android.syncadapters.contacts` | `adb shell pm enable --user 0 com.google.android.syncadapters.contacts` |
| `com.iqoo.secure` | 2 | `adb shell pm disable-user --user 0 com.iqoo.secure` | `adb shell pm enable --user 0 com.iqoo.secure` |
| `com.vivo.appfilter` | 2 | `adb shell pm disable-user --user 0 com.vivo.appfilter` | `adb shell pm enable --user 0 com.vivo.appfilter` |
| `com.vivo.doubleinstance` | 2 | `adb shell pm disable-user --user 0 com.vivo.doubleinstance` | `adb shell pm enable --user 0 com.vivo.doubleinstance` |
| `com.vivo.dream.music` | 2 | `adb shell pm disable-user --user 0 com.vivo.dream.music` | `adb shell pm enable --user 0 com.vivo.dream.music` |
| `com.vivo.globalsearch` | 2 | `adb shell pm disable-user --user 0 com.vivo.globalsearch` | `adb shell pm enable --user 0 com.vivo.globalsearch` |
| `com.vivo.space` | 2 | `adb shell pm disable-user --user 0 com.vivo.space` | `adb shell pm enable --user 0 com.vivo.space` |
| `com.vivo.video.floating` | 2 | `adb shell pm disable-user --user 0 com.vivo.video.floating` | `adb shell pm enable --user 0 com.vivo.video.floating` |
| `com.vivo.widget.calendar` | 2 | `adb shell pm disable-user --user 0 com.vivo.widget.calendar` | `adb shell pm enable --user 0 com.vivo.widget.calendar` |
| `com.vlife.vivo.wallpaper` | 2 | `adb shell pm disable-user --user 0 com.vlife.vivo.wallpaper` | `adb shell pm enable --user 0 com.vlife.vivo.wallpaper` |
| `com.android.dreams.basic` | 2 | `adb shell pm disable-user --user 0 com.android.dreams.basic` | `adb shell pm enable --user 0 com.android.dreams.basic` |
| `com.coloros.assistantscreen` | 2 | `adb shell pm disable-user --user 0 com.coloros.assistantscreen` | `adb shell pm enable --user 0 com.coloros.assistantscreen` |
| `com.coloros.codebook` | 2 | `adb shell pm disable-user --user 0 com.coloros.codebook` | `adb shell pm enable --user 0 com.coloros.codebook` |
| `com.coloros.video` | 2 | `adb shell pm disable-user --user 0 com.coloros.video` | `adb shell pm enable --user 0 com.coloros.video` |
| `com.heytap.browser` | 2 | `adb shell pm disable-user --user 0 com.heytap.browser` | `adb shell pm enable --user 0 com.heytap.browser` |
| `com.heytap.pictorial` | 2 | `adb shell pm disable-user --user 0 com.heytap.pictorial` | `adb shell pm enable --user 0 com.heytap.pictorial` |
| `com.oplus.appdetail` | 2 | `adb shell pm disable-user --user 0 com.oplus.appdetail` | `adb shell pm enable --user 0 com.oplus.appdetail` |

## Conflict-Flagged Packages — Sources Disagree (17)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.vivo.browser` | `risky` | Load-bearing system component affecting Remote control / voice assistant, On-screen keyboard input; do not disable. | [src1](https://github.com/deepanshu-meena/vivo-tweaks/blob/main/debloat-list.txt) [src2](https://gist.github.com/tc4dy/60f6cafb6efb66dea3c005a3bc9af1e4) [src3](https://xdaforums.com/t/safe-to-remove-apps-via-adb-for-vivo-x60-pro.4309647) |
| `com.vivo.appstore` | `risky` | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://github.com/universal-debloater-alliance/universal-android-debloater-next-generation/discussions/693) [src2](https://github.com/deepanshu-meena/vivo-tweaks/blob/main/debloat-list.txt) [src3](https://xdaforums.com/t/uninstall-system-apps-without-root-vivo-bloatware.3817230) |
| `com.bbk.cloud` | `risky` | Load-bearing system component affecting Remote control / voice assistant, On-screen keyboard input; do not disable. | [src1](https://github.com/deepanshu-meena/vivo-tweaks/blob/main/debloat-list.txt) [src2](https://xdaforums.com/t/safe-to-remove-apps-via-adb-for-vivo-x60-pro.4309647) [src3](https://xdaforums.com/t/vivo-bloatware-list.4467515) |
| `com.vivo.assistant` | `risky` | Load-bearing system component affecting Remote control / voice assistant, On-screen keyboard input; do not disable. | [src1](https://github.com/deepanshu-meena/vivo-tweaks/blob/main/debloat-list.txt) [src2](https://xdaforums.com/t/safe-to-remove-apps-via-adb-for-vivo-x60-pro.4309647) [src3](https://xdaforums.com/t/vivo-bloatware-list.4467515) |
| `com.vivo.website` | `risky` | Load-bearing system component affecting Remote control / voice assistant, On-screen keyboard input; do not disable. | [src1](https://github.com/deepanshu-meena/vivo-tweaks/blob/main/debloat-list.txt) [src2](https://xdaforums.com/t/uninstall-system-apps-without-root-vivo-bloatware.3817230) [src3](https://xdaforums.com/t/vivo-bloatware-list.4467515) |
| `com.android.bips` | `risky` | Load-bearing system component affecting Bluetooth / accessory pairing; do not disable. | [src1](https://xdaforums.com/t/debloat-funtouch-os-11-13-iqoo-7.4306269/page-2) [src2](https://xdaforums.com/t/uninstall-bloatwares-no-root.4321387) |
| `com.android.printspooler` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://reddit.com/r/vivo/comments/1b0fkuv) [src2](https://xdaforums.com/t/uninstall-bloatwares-no-root.4321387) |
| `com.bbk.account` | `risky` | Load-bearing system component affecting Remote control / voice assistant, On-screen keyboard input; do not disable. | [src1](https://github.com/deepanshu-meena/vivo-tweaks/blob/main/debloat-list.txt) [src2](https://xdaforums.com/t/vivo-bloatware-list.4467515) |
| `com.bbk.theme` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://android.stackexchange.com/questions/256811/why-cant-i-uninstall-disable-all-bloatware-through-adb-without-root) [src2](https://xdaforums.com/t/vivo-bloatware-list.4467515) |
| `com.vivo.agent` | `risky` | Load-bearing system component affecting Remote control / voice assistant, On-screen keyboard input; do not disable. | [src1](https://github.com/deepanshu-meena/vivo-tweaks/blob/main/debloat-list.txt) [src2](https://xdaforums.com/t/safe-to-remove-apps-via-adb-for-vivo-x60-pro.4309647) |
| `com.vivo.doubletimezoneclock` | `risky` | Caution: may affect On-screen keyboard input depending on firmware. | [src1](https://github.com/mhmd-ra/vivo-debloat/blob/main/README.md) [src2](https://xdaforums.com/t/vivo-bloatware-list.4467515) |
| `com.vivo.email` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xdaforums.com/t/vivo-bloatware-list.4467515) [src2](https://xdaforums.com/t/uninstall-system-apps-without-root-vivo-bloatware.3817230) |
| `com.vivo.game` | `risky` | Load-bearing system component affecting Remote control / voice assistant, On-screen keyboard input; do not disable. | [src1](https://github.com/deepanshu-meena/vivo-tweaks/blob/main/debloat-list.txt) [src2](https://gist.github.com/tc4dy/60f6cafb6efb66dea3c005a3bc9af1e4) |
| `com.vivo.gamewatch` | `risky` | Load-bearing system component affecting Remote control / voice assistant, On-screen keyboard input; do not disable. | [src1](https://github.com/deepanshu-meena/vivo-tweaks/blob/main/debloat-list.txt) [src2](https://xdaforums.com/t/vivo-bloatware-list.4467515) |
| `com.vivo.smartshot` | `risky` | Load-bearing system component affecting Remote control / voice assistant, On-screen keyboard input; do not disable. | [src1](https://github.com/deepanshu-meena/vivo-tweaks/blob/main/debloat-list.txt) [src2](https://xdaforums.com/t/vivo-bloatware-list.4467515) |
| `com.vivo.weather` | `risky` | Load-bearing system component affecting Remote control / voice assistant, On-screen keyboard input; do not disable. | [src1](https://github.com/deepanshu-meena/vivo-tweaks/blob/main/debloat-list.txt) [src2](https://xdaforums.com/t/vivo-bloatware-list.4467515) |
| `com.tcl.ttvs` | `risky` | Caution: may affect Wi-Fi / network connectivity, Settings app access depending on firmware. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) [src2](https://github.com/gathin23/cleanyourtv/tree/main/examples) |

## Never-Touch / Bootloop Risk Packages (44)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.android.phone` | 0 | Load-bearing system component affecting Remote control / voice assistant, On-screen keyboard input; do not disable. | [src1](https://github.com/deepanshu-meena/vivo-tweaks/blob/main/debloat-list.txt) |
| `com.android.systemui` | 0 | Load-bearing system component affecting Remote control / voice assistant, On-screen keyboard input; do not disable. | [src1](https://github.com/deepanshu-meena/vivo-tweaks/blob/main/debloat-list.txt) |
| `com.google.android.inputmethod.latin` | 0 | Load-bearing system component affecting On-screen keyboard input; do not disable. | [src1](https://xdaforums.com/t/uninstall-bloatwares-no-root.4321387) |
| `com.google.android.partnersetup` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/uninstall-bloatwares-no-root.4321387) |
| `com.miui.security` | 1 | Bootloop or brick risk reported; also impacts Xiaomi Find Device / Security Center bootloop lock. | [src1](https://xdaforums.com/t/uninstall-bloatwares-no-root.4321387) |
| `com.miui.securitycenter` | 1 | Bootloop or brick risk reported; also impacts Xiaomi Find Device / Security Center bootloop lock. | [src1](https://xdaforums.com/t/uninstall-bloatwares-no-root.4321387) |
| `com.vivo.magazine` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/vivo-bloatware-list.4467515) |
| `com.vivo.minigamecenter` | 0 | Load-bearing system component affecting Remote control / voice assistant, On-screen keyboard input; do not disable. | [src1](https://github.com/deepanshu-meena/vivo-tweaks/blob/main/debloat-list.txt) |
| `com.vivo.yuetu` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/vivo-bloatware-list.4467515) |
| `com.xiaomi.finddevice` | 1 | Bootloop or brick risk reported; also impacts Xiaomi Find Device / Security Center bootloop lock. | [src1](https://xdaforums.com/t/uninstall-bloatwares-no-root.4321387) |
| `com.google.android.tungsten.setupwraith` | 0 | Load-bearing system component affecting Home screen / launcher navigation; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) [src2](https://github.com/gathin23/cleanyourtv/tree/main/examples) [src3](https://github.com/veronezz/cleanyourtv-) |
| `com.android.settings` | 0 | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://byteslip.org/tutorials/android-debloat-quarantine-pm-disable-adb) [src2](https://mysystemapp.com/guides/restore-a-disabled-system-app) |
| `com.android.vending` | 0 | Load-bearing system component affecting Settings app access, Banking apps / Knox / Play Integrity; do not disable. | [src1](https://github.com/osm0sis/playintegrityfork) [src2](https://mysystemapp.com/guides/restore-a-disabled-system-app) |
| `android.display` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) |
| `com.alira.info` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/gathin23/cleanyourtv/issues/1951) |
| `com.amazon.aria` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.storm.lightning.services` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.storm.lightning.tutorial` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.tcomm` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.tv.launcher` | 0 | Load-bearing system component affecting Home screen / launcher navigation, Remote control / voice assistant; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) |
| `com.android.htmlviewer` | 1 | Bootloop or brick risk reported; also impacts On-screen keyboard input. | [src1](https://xda-developers.com/universal-android-debloater-update-debloat-list-new-features) |
| `com.android.location.fused` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/how-to-get-out-of-a-bootloop.4412875) |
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

## Structured Procedures (11)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `android-generic-vivo-funtouch-os-launcher-replace` | `launcher_replace` | Android 11, OriginOS 3 | `safe` | 1 | 1 | 2026-12-24 |
| `android-generic-vivo-funtouch-os-adb-disable` | `adb_disable` | Android 11, Android 13, Android 14 | `conflict_flagged` | 85 | 24 | 2026-12-24 |
| `android-generic-vivo-funtouch-os-adb-uninstall-user0` | `adb_uninstall_user0` | Android 11 | `conflict_flagged` | 112 | 34 | 2026-12-24 |
| `android-generic-vivo-funtouch-os-ad-telemetry-removal` | `ad_telemetry_removal` | Android 11 | `do_not_touch` | 0 | 1 | 2026-12-24 |
| `android-generic-all-adb-disable` | `adb_disable` | Android 12, Android 13, Android 15 | `safe` | 18 | 12 | 2026-12-24 |
| `android-generic-all-ad-telemetry-removal` | `ad_telemetry_removal` | ColorOS 14, ColorOS 16, HyperOS 3 | `safe` | 3 | 0 | 2026-12-24 |
| `android-generic-all-adb-uninstall-user0` | `adb_uninstall_user0` | Android 10, Android 13, Android 14 | `safe` | 50 | 1 | 2026-12-24 |
| `android-generic-all-ota-block` | `ota_block` | Android 10 | `safe` | 1 | 0 | 2026-12-24 |
| `android-generic-all-launcher-replace` | `launcher_replace` | unspecified | `do_not_touch` | 0 | 2 | 2026-12-24 |
| `android-generic-all-recovery` | `recovery` | Fire OS 7, Google TV 12 | `do_not_touch` | 0 | 5 | 2026-12-23 |
| `android-generic-all-rollback` | `rollback` | HyperOS 3 | `do_not_touch` | 0 | 1 | 2026-12-24 |
