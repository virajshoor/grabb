# OPPO ColorOS

> Back to [index.md](../../index.md) | Platform: `android_generic` | Category: **Phone** | Scope: `oppo_coloros`

- **Brand:** oppo
- **Aliases:** OPPO, ColorOS, OPPO Find, OPPO Reno
- **Firmware families:** Android
- **Summary counts:** 64 settled-safe · 19 conflict-flagged · 39 do-not-touch · 14 procedures
- **Manual & recovery guide:** [OPPO ColorOS (Find / Reno) manual](../manuals/oppo.md) · [Official doc](https://s3.ap-southeast-1.amazonaws.com/sgp-sow-cms-oppo-com/cms/userManual/manual/6c5039c8-9bf0-4dc6-9325-74d3a8a4350c/ColorOS_13_User_Manual_en-US_20221114.pdf)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (64)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.coloros.video` | 5 | `adb shell pm disable-user --user 0 com.coloros.video` | `adb shell pm enable --user 0 com.coloros.video` |
| `com.oppo.quicksearchbox` | 5 | `adb shell pm disable-user --user 0 com.oppo.quicksearchbox` | `adb shell pm enable --user 0 com.oppo.quicksearchbox` |
| `com.android.mms` | 4 | `adb shell pm disable-user --user 0 com.android.mms` | `adb shell pm enable --user 0 com.android.mms` |
| `com.coloros.healthcheck` | 4 | `adb shell pm disable-user --user 0 com.coloros.healthcheck` | `adb shell pm enable --user 0 com.coloros.healthcheck` |
| `com.coloros.ocrscanner` | 4 | `adb shell pm disable-user --user 0 com.coloros.ocrscanner` | `adb shell pm enable --user 0 com.coloros.ocrscanner` |
| `com.coloros.appmanager` | 3 | `adb shell pm disable-user --user 0 com.coloros.appmanager` | `adb shell pm enable --user 0 com.coloros.appmanager` |
| `com.coloros.gamespace` | 3 | `adb shell pm disable-user --user 0 com.coloros.gamespace` | `adb shell pm enable --user 0 com.coloros.gamespace` |
| `com.coloros.sceneservice` | 3 | `adb shell pm disable-user --user 0 com.coloros.sceneservice` | `adb shell pm enable --user 0 com.coloros.sceneservice` |
| `com.coloros.speechassist` | 3 | `adb shell pm disable-user --user 0 com.coloros.speechassist` | `adb shell pm enable --user 0 com.coloros.speechassist` |
| `com.coloros.translate.engine` | 3 | `adb shell pm disable-user --user 0 com.coloros.translate.engine` | `adb shell pm enable --user 0 com.coloros.translate.engine` |
| `com.coloros.widget.smallweather` | 3 | `adb shell pm disable-user --user 0 com.coloros.widget.smallweather` | `adb shell pm enable --user 0 com.coloros.widget.smallweather` |
| `com.heytap.browser` | 3 | `adb shell pm disable-user --user 0 com.heytap.browser` | `adb shell pm enable --user 0 com.heytap.browser` |
| `com.heytap.cloud` | 3 | `adb shell pm disable-user --user 0 com.heytap.cloud` | `adb shell pm enable --user 0 com.heytap.cloud` |
| `com.heytap.market` | 3 | `adb shell pm disable-user --user 0 com.heytap.market` | `adb shell pm enable --user 0 com.heytap.market` |
| `com.heytap.speechassist` | 3 | `adb shell pm disable-user --user 0 com.heytap.speechassist` | `adb shell pm enable --user 0 com.heytap.speechassist` |
| `com.nearme.instant.platform` | 3 | `adb shell pm disable-user --user 0 com.nearme.instant.platform` | `adb shell pm enable --user 0 com.nearme.instant.platform` |
| `com.oppo.logkit` | 3 | `adb shell pm disable-user --user 0 com.oppo.logkit` | `adb shell pm enable --user 0 com.oppo.logkit` |
| `com.oppo.ovoicemanager` | 3 | `adb shell pm disable-user --user 0 com.oppo.ovoicemanager` | `adb shell pm enable --user 0 com.oppo.ovoicemanager` |
| `com.oppo.usercenter` | 3 | `adb shell pm disable-user --user 0 com.oppo.usercenter` | `adb shell pm enable --user 0 com.oppo.usercenter` |
| `com.oppo.webview` | 3 | `adb shell pm disable-user --user 0 com.oppo.webview` | `adb shell pm enable --user 0 com.oppo.webview` |
| `com.android.bookmarkprovider` | 2 | `adb shell pm disable-user --user 0 com.android.bookmarkprovider` | `adb shell pm enable --user 0 com.android.bookmarkprovider` |
| `com.android.calendar` | 2 | `adb shell pm disable-user --user 0 com.android.calendar` | `adb shell pm enable --user 0 com.android.calendar` |
| `com.android.calllogbackup` | 2 | `adb shell pm disable-user --user 0 com.android.calllogbackup` | `adb shell pm enable --user 0 com.android.calllogbackup` |
| `com.android.cellbroadcastreceiver` | 2 | `adb shell pm disable-user --user 0 com.android.cellbroadcastreceiver` | `adb shell pm enable --user 0 com.android.cellbroadcastreceiver` |
| `com.android.contacts` | 2 | `adb shell pm disable-user --user 0 com.android.contacts` | `adb shell pm enable --user 0 com.android.contacts` |
| `com.baidu.input` | 2 | `adb shell pm disable-user --user 0 com.baidu.input` | `adb shell pm enable --user 0 com.baidu.input` |
| `com.coloros.activation` | 2 | `adb shell pm disable-user --user 0 com.coloros.activation` | `adb shell pm enable --user 0 com.coloros.activation` |
| `com.coloros.cloud` | 2 | `adb shell pm disable-user --user 0 com.coloros.cloud` | `adb shell pm enable --user 0 com.coloros.cloud` |
| `com.coloros.colordirectservice` | 2 | `adb shell pm disable-user --user 0 com.coloros.colordirectservice` | `adb shell pm enable --user 0 com.coloros.colordirectservice` |
| `com.coloros.gallery3d` | 2 | `adb shell pm disable-user --user 0 com.coloros.gallery3d` | `adb shell pm enable --user 0 com.coloros.gallery3d` |
| `com.coloros.gamespaceui` | 2 | `adb shell pm disable-user --user 0 com.coloros.gamespaceui` | `adb shell pm enable --user 0 com.coloros.gamespaceui` |
| `com.coloros.oppoguardelf` | 2 | `adb shell pm disable-user --user 0 com.coloros.oppoguardelf` | `adb shell pm enable --user 0 com.coloros.oppoguardelf` |
| `com.coloros.phonenoareainquire` | 2 | `adb shell pm disable-user --user 0 com.coloros.phonenoareainquire` | `adb shell pm enable --user 0 com.coloros.phonenoareainquire` |
| `com.coloros.pictorial` | 2 | `adb shell pm disable-user --user 0 com.coloros.pictorial` | `adb shell pm enable --user 0 com.coloros.pictorial` |
| `com.coloros.securepay` | 2 | `adb shell pm disable-user --user 0 com.coloros.securepay` | `adb shell pm enable --user 0 com.coloros.securepay` |
| `com.coloros.smartsidebar` | 2 | `adb shell pm disable-user --user 0 com.coloros.smartsidebar` | `adb shell pm enable --user 0 com.coloros.smartsidebar` |
| `com.facebook.services` | 2 | `adb shell pm disable-user --user 0 com.facebook.services` | `adb shell pm enable --user 0 com.facebook.services` |
| `com.facebook.system` | 2 | `adb shell pm disable-user --user 0 com.facebook.system` | `adb shell pm enable --user 0 com.facebook.system` |
| `com.heytap.pictorial` | 2 | `adb shell pm disable-user --user 0 com.heytap.pictorial` | `adb shell pm enable --user 0 com.heytap.pictorial` |
| `com.mobiletools.systemhelper` | 2 | `adb shell pm disable-user --user 0 com.mobiletools.systemhelper` | `adb shell pm enable --user 0 com.mobiletools.systemhelper` |

_Showing top 40 of 64. Query `data/grabb.db` or use MCP tool `get_verified_procedure` for the full list._

## Conflict-Flagged Packages — Sources Disagree (19)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.coloros.weather.service` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/androidquestions/comments/n279cm) [src2](https://gist.github.com/eusonlito/adf335aeac5815543e9b9f023f776893) [src3](https://xdaforums.com/t/debloat-colour-os-for-smooth-performance.3985577) |
| `com.coloros.weather2` | `do_not_touch` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/aiy365/oneplus-coloros-debloat) [src2](https://github.com/pixelcode01/uibloatwareregistry/blob/main/Oppo/oppo-bloatware-list.md) [src3](https://reddit.com/r/androidquestions/comments/n279cm) |
| `com.coloros.compass2` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/aiy365/oneplus-coloros-debloat) [src2](https://github.com/pixelcode01/uibloatwareregistry/blob/main/Oppo/oppo-bloatware-list.md) [src3](https://gist.github.com/eusonlito/adf335aeac5815543e9b9f023f776893) |
| `com.coloros.phonemanager` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/aiy365/oneplus-coloros-debloat) [src2](https://github.com/pixelcode01/uibloatwareregistry/blob/main/Oppo/oppo-bloatware-list.md) [src3](https://gist.github.com/eusonlito/adf335aeac5815543e9b9f023f776893) |
| `com.android.mms.service` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xdaforums.com/t/guide-adb-oppo-find-x-system-apps-safe-to-uninstall-disable-without-root.3818165) [src2](https://xdaforums.com/t/guide-adb-oppo-find-x-system-apps-safe-to-uninstall-disable-without-root.3818165/page-2) [src3](https://gist.github.com/tc4dy/f4b3ce93edce7fc1fdf998c269d0999a) |
| `com.coloros.calculator` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/aiy365/oneplus-coloros-debloat) [src2](https://github.com/pixelcode01/uibloatwareregistry/blob/main/Oppo/oppo-bloatware-list.md) [src3](https://gist.github.com/eusonlito/adf335aeac5815543e9b9f023f776893) |
| `com.coloros.filemanager` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/aiy365/oneplus-coloros-debloat) [src2](https://github.com/pixelcode01/uibloatwareregistry/blob/main/Oppo/oppo-bloatware-list.md) [src3](https://gist.github.com/eusonlito/adf335aeac5815543e9b9f023f776893) |
| `com.coloros.oppomultiapp` | `risky` | Reported feature breakage or app crashes after disabling. | [src1](https://xdaforums.com/t/guide-adb-oppo-find-x-system-apps-safe-to-uninstall-disable-without-root.3818165) [src2](https://xdaforums.com/t/guide-adb-oppo-find-x-system-apps-safe-to-uninstall-disable-without-root.3818165/page-2) [src3](https://gist.github.com/eusonlito/adf335aeac5815543e9b9f023f776893) |
| `com.coloros.safecenter` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/tc4dy/f4b3ce93edce7fc1fdf998c269d0999a) [src2](https://xdaforums.com/t/guide-adb-oppo-find-x-system-apps-safe-to-uninstall-disable-without-root.3818165) [src3](https://xdaforums.com/t/guide-adb-oppo-find-x-system-apps-safe-to-uninstall-disable-without-root.3818165/page-2) |
| `com.nearme.statistics.rom` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/pixelcode01/uibloatwareregistry/blob/main/Oppo/oppo-bloatware-list.md) [src2](https://gist.github.com/tc4dy/f4b3ce93edce7fc1fdf998c269d0999a) [src3](https://xdaforums.com/t/debloat-colour-os-for-smooth-performance.3985577) |
| `com.opos.ads` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/aiy365/oneplus-coloros-debloat) [src2](https://gist.github.com/tc4dy/f4b3ce93edce7fc1fdf998c269d0999a) [src3](https://xdaforums.com/t/coloros-15-debloat.4709960) |
| `com.coloros.alarmclock` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/aiy365/oneplus-coloros-debloat) [src2](https://gist.github.com/eusonlito/adf335aeac5815543e9b9f023f776893) |
| `com.coloros.oshare` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/pixelcode01/uibloatwareregistry/blob/main/Oppo/oppo-bloatware-list.md) [src2](https://gist.github.com/eusonlito/adf335aeac5815543e9b9f023f776893) |
| `com.coloros.securitypermission` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-adb-oppo-find-x-system-apps-safe-to-uninstall-disable-without-root.3818165) [src2](https://xdaforums.com/t/guide-adb-oppo-find-x-system-apps-safe-to-uninstall-disable-without-root.3818165/page-2) |
| `com.heytap.mcs` | `risky` | Caution: may affect Notifications or system gestures depending on firmware. | [src1](https://github.com/aiy365/oneplus-coloros-debloat) [src2](https://xdaforums.com/t/coloros-15-debloat.4709960) |
| `com.oplus.metis` | `risky` | Load-bearing system component affecting Banking apps / Knox / Play Integrity; do not disable. | [src1](https://github.com/aiy365/oneplus-coloros-debloat) [src2](https://xdaforums.com/t/coloros-15-debloat.4709960) |
| `com.google.android.videos` | `risky` | Caution: may affect Wi-Fi / network connectivity, Settings app access depending on firmware. | [src1](https://github.com/gathin23/cleanyourtv/tree/main/examples) [src2](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) [src3](https://xdaforums.com/t/list-of-apks-safe-to-debloat.4457873) |
| `com.google.android.gm` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/pixelcode01/uibloatwareregistry) [src2](https://xdaforums.com/t/list-of-apks-safe-to-debloat.4457873) |
| `com.tcl.ttvs` | `risky` | Caution: may affect Wi-Fi / network connectivity, Settings app access depending on firmware. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) [src2](https://github.com/gathin23/cleanyourtv/tree/main/examples) |

## Never-Touch / Bootloop Risk Packages (39)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.coloros.weather.service` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/androidquestions/comments/n279cm) [src2](https://gist.github.com/eusonlito/adf335aeac5815543e9b9f023f776893) [src3](https://xdaforums.com/t/debloat-colour-os-for-smooth-performance.3985577) |
| `com.coloros.weather2` | 1 | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/aiy365/oneplus-coloros-debloat) [src2](https://github.com/pixelcode01/uibloatwareregistry/blob/main/Oppo/oppo-bloatware-list.md) [src3](https://reddit.com/r/androidquestions/comments/n279cm) |
| `com.coloros.safecenter` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/tc4dy/f4b3ce93edce7fc1fdf998c269d0999a) [src2](https://xdaforums.com/t/guide-adb-oppo-find-x-system-apps-safe-to-uninstall-disable-without-root.3818165) [src3](https://xdaforums.com/t/guide-adb-oppo-find-x-system-apps-safe-to-uninstall-disable-without-root.3818165/page-2) |
| `com.android.systemui.oplus.res.overlay` | 0 | Load-bearing system component affecting Notifications or system gestures; do not disable. | [src1](https://github.com/aiy365/oneplus-coloros-debloat) |
| `com.coloros.securitycenter` | 1 | Bootloop or brick risk reported; also impacts Xiaomi Find Device / Security Center bootloop lock. | [src1](https://gist.github.com/tc4dy/f4b3ce93edce7fc1fdf998c269d0999a) |
| `com.google.android.partnersetup` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/debloat-colour-os-for-smooth-performance.3985577) |
| `com.oplus.appplatform` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/coloros-15-debloat.4709960) |
| `com.oplus.smartengine` | 0 | Load-bearing system component affecting Banking apps / Knox / Play Integrity; do not disable. | [src1](https://github.com/aiy365/oneplus-coloros-debloat) |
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
| `com.carrier.stub` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://byteslip.org/tutorials/android-debloat-quarantine-pm-disable-adb) |
| `com.coocaa.sky.ccapi` | 0 | Load-bearing system component affecting Home screen / launcher navigation, Notifications or system gestures; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/tree/main/examples) |
| `com.google.android.apps.tv.launcherx` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) |
| `com.google.android.gms` | 0 | Load-bearing system component affecting Settings app access, App store / updates; do not disable. | [src1](https://github.com/osm0sis/playintegrityfork) |
| `com.haier.activeuser` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/gathin23/cleanyourtv/issues/1951) |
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

## Structured Procedures (14)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `android-generic-oppo-coloros-ad-telemetry-removal` | `ad_telemetry_removal` | ColorOS 15, ColorOS 16 | `safe` | 6 | 3 | 2026-12-24 |
| `android-generic-oppo-coloros-adb-disable` | `adb_disable` | Android 10, Android 15, ColorOS 12 | `caution` | 173 | 25 | 2026-12-24 |
| `android-generic-oppo-coloros-launcher-replace` | `launcher_replace` | Android 10 | `caution` | 0 | 0 | 2026-12-24 |
| `android-generic-oppo-coloros-adb-uninstall-user0` | `adb_uninstall_user0` | Android 10, ColorOS 16 | `conflict_flagged` | 41 | 5 | 2026-12-24 |
| `android-generic-oppo-coloros-ota-block` | `ota_block` | ColorOS 13 | `do_not_touch` | 0 | 1 | 2026-12-24 |
| `android-generic-oppo-coloros-recovery` | `recovery` | unspecified | `do_not_touch` | 0 | 2 | 2026-12-24 |
| `android-generic-oppo-coloros-rollback` | `rollback` | ColorOS 15 | `do_not_touch` | 0 | 1 | 2026-12-24 |
| `android-generic-all-adb-disable` | `adb_disable` | Android 12, Android 13, Android 15 | `safe` | 18 | 12 | 2026-12-24 |
| `android-generic-all-ad-telemetry-removal` | `ad_telemetry_removal` | ColorOS 14, ColorOS 16, HyperOS 3 | `safe` | 3 | 0 | 2026-12-24 |
| `android-generic-all-adb-uninstall-user0` | `adb_uninstall_user0` | Android 10, Android 13, Android 14 | `safe` | 50 | 1 | 2026-12-24 |
| `android-generic-all-ota-block` | `ota_block` | Android 10 | `safe` | 1 | 0 | 2026-12-24 |
| `android-generic-all-launcher-replace` | `launcher_replace` | unspecified | `do_not_touch` | 0 | 2 | 2026-12-24 |
| `android-generic-all-recovery` | `recovery` | Fire OS 7, Google TV 12 | `do_not_touch` | 0 | 5 | 2026-12-23 |
| `android-generic-all-rollback` | `rollback` | HyperOS 3 | `do_not_touch` | 0 | 1 | 2026-12-24 |
