# Samsung Galaxy Tab

> Back to [index.md](../../index.md) | Platform: `samsung_oneui` | Category: **Phone** | Scope: `samsung_galaxy_tab`

- **Brand:** samsung
- **Aliases:** Galaxy Tab, Tab
- **Firmware families:** One UI
- **Summary counts:** 54 settled-safe · 5 conflict-flagged · 24 do-not-touch · 10 procedures
- **Manual & recovery guide:** [Samsung Galaxy Tab manual](../manuals/samsung.md) · [Official doc](https://s7.vzw.com/is/content/VerizonWireless/Catalog%20Assets/Devices/Samsung/Galaxy-Tab-S10-plus/user-manual/samsung-galaxy-tab-s10-plus-smx828uzaa-en-ug-os14-091324-final.pdf)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (54)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.android.bookmarkprovider` | 2 | `adb shell pm disable-user --user 0 com.android.bookmarkprovider` | `adb shell pm enable --user 0 com.android.bookmarkprovider` |
| `com.android.hotwordenrollment.okgoogle` | 2 | `adb shell pm disable-user --user 0 com.android.hotwordenrollment.okgoogle` | `adb shell pm enable --user 0 com.android.hotwordenrollment.okgoogle` |
| `com.android.hotwordenrollment.xgoogle` | 2 | `adb shell pm disable-user --user 0 com.android.hotwordenrollment.xgoogle` | `adb shell pm enable --user 0 com.android.hotwordenrollment.xgoogle` |
| `com.android.wallpaperbackup` | 2 | `adb shell pm disable-user --user 0 com.android.wallpaperbackup` | `adb shell pm enable --user 0 com.android.wallpaperbackup` |
| `com.facebook.appmanager` | 2 | `adb shell pm disable-user --user 0 com.facebook.appmanager` | `adb shell pm enable --user 0 com.facebook.appmanager` |
| `com.facebook.katana` | 2 | `adb shell pm disable-user --user 0 com.facebook.katana` | `adb shell pm enable --user 0 com.facebook.katana` |
| `com.facebook.services` | 2 | `adb shell pm disable-user --user 0 com.facebook.services` | `adb shell pm enable --user 0 com.facebook.services` |
| `com.facebook.system` | 2 | `adb shell pm disable-user --user 0 com.facebook.system` | `adb shell pm enable --user 0 com.facebook.system` |
| `com.google.android.apps.maps` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.maps` | `adb shell pm enable --user 0 com.google.android.apps.maps` |
| `com.google.android.apps.turbo` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.turbo` | `adb shell pm enable --user 0 com.google.android.apps.turbo` |
| `com.google.android.as` | 2 | `adb shell pm disable-user --user 0 com.google.android.as` | `adb shell pm enable --user 0 com.google.android.as` |
| `com.google.android.feedback` | 2 | `adb shell pm disable-user --user 0 com.google.android.feedback` | `adb shell pm enable --user 0 com.google.android.feedback` |
| `com.google.android.googlequicksearchbox` | 2 | `adb shell pm disable-user --user 0 com.google.android.googlequicksearchbox` | `adb shell pm enable --user 0 com.google.android.googlequicksearchbox` |
| `com.google.android.onetimeinitializer` | 2 | `adb shell pm disable-user --user 0 com.google.android.onetimeinitializer` | `adb shell pm enable --user 0 com.google.android.onetimeinitializer` |
| `com.google.android.projection.gearhead` | 2 | `adb shell pm disable-user --user 0 com.google.android.projection.gearhead` | `adb shell pm enable --user 0 com.google.android.projection.gearhead` |
| `com.google.android.syncadapters.calendar` | 2 | `adb shell pm disable-user --user 0 com.google.android.syncadapters.calendar` | `adb shell pm enable --user 0 com.google.android.syncadapters.calendar` |
| `com.google.android.youtube` | 2 | `adb shell pm disable-user --user 0 com.google.android.youtube` | `adb shell pm enable --user 0 com.google.android.youtube` |
| `com.google.ar.core` | 2 | `adb shell pm disable-user --user 0 com.google.ar.core` | `adb shell pm enable --user 0 com.google.ar.core` |
| `com.knox.vpn.proxyhandler` | 2 | `adb shell pm disable-user --user 0 com.knox.vpn.proxyhandler` | `adb shell pm enable --user 0 com.knox.vpn.proxyhandler` |
| `com.netflix.mediaclient` | 2 | `adb shell pm disable-user --user 0 com.netflix.mediaclient` | `adb shell pm enable --user 0 com.netflix.mediaclient` |
| `com.netflix.partner.activation` | 2 | `adb shell pm disable-user --user 0 com.netflix.partner.activation` | `adb shell pm enable --user 0 com.netflix.partner.activation` |
| `com.samsung.android.accessibility.talkback` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.accessibility.talkback` | `adb shell pm enable --user 0 com.samsung.android.accessibility.talkback` |
| `com.samsung.android.app.camera.sticker.facearavatar.preload` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.app.camera.sticker.facearavatar.preload` | `adb shell pm enable --user 0 com.samsung.android.app.camera.sticker.facearavatar.preload` |
| `com.samsung.android.app.routines` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.app.routines` | `adb shell pm enable --user 0 com.samsung.android.app.routines` |
| `com.samsung.android.app.settings.bixby` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.app.settings.bixby` | `adb shell pm enable --user 0 com.samsung.android.app.settings.bixby` |
| `com.samsung.android.app.sharelive` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.app.sharelive` | `adb shell pm enable --user 0 com.samsung.android.app.sharelive` |
| `com.samsung.android.app.tips` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.app.tips` | `adb shell pm enable --user 0 com.samsung.android.app.tips` |
| `com.samsung.android.app.watchmanagerstub` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.app.watchmanagerstub` | `adb shell pm enable --user 0 com.samsung.android.app.watchmanagerstub` |
| `com.samsung.android.bbc.bbcagent` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.bbc.bbcagent` | `adb shell pm enable --user 0 com.samsung.android.bbc.bbcagent` |
| `com.samsung.android.bixby.agent` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.bixby.agent` | `adb shell pm enable --user 0 com.samsung.android.bixby.agent` |
| `com.samsung.android.bixby.wakeup` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.bixby.wakeup` | `adb shell pm enable --user 0 com.samsung.android.bixby.wakeup` |
| `com.samsung.android.game.gametools` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.game.gametools` | `adb shell pm enable --user 0 com.samsung.android.game.gametools` |
| `com.samsung.android.game.gos` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.game.gos` | `adb shell pm enable --user 0 com.samsung.android.game.gos` |
| `com.samsung.android.ipsgeofence` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.ipsgeofence` | `adb shell pm enable --user 0 com.samsung.android.ipsgeofence` |
| `com.samsung.android.kidsinstaller` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.kidsinstaller` | `adb shell pm enable --user 0 com.samsung.android.kidsinstaller` |
| `com.samsung.android.knox.analytics.uploader` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.knox.analytics.uploader` | `adb shell pm enable --user 0 com.samsung.android.knox.analytics.uploader` |
| `com.samsung.android.knox.attestation` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.knox.attestation` | `adb shell pm enable --user 0 com.samsung.android.knox.attestation` |
| `com.samsung.android.knox.containercore` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.knox.containercore` | `adb shell pm enable --user 0 com.samsung.android.knox.containercore` |
| `com.samsung.android.knox.pushmanager` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.knox.pushmanager` | `adb shell pm enable --user 0 com.samsung.android.knox.pushmanager` |
| `com.samsung.android.mateagent` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.mateagent` | `adb shell pm enable --user 0 com.samsung.android.mateagent` |

_Showing top 40 of 54. Query `data/grabb.db` or use MCP tool `get_verified_procedure` for the full list._

## Conflict-Flagged Packages — Sources Disagree (5)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.google.android.gm` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xdaforums.com/t/guide-samsung-galaxy-tab-s6-sm-t860-debloat.4000509) [src2](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src3](https://xdaforums.com/t/how-to-debloat-adb-the-ultimate-adb-debloating-thread-for-the-s20-u-series.4089089) |
| `com.android.dynsystem` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://xdaforums.com/t/how-to-debloat-adb-the-ultimate-adb-debloating-thread-for-the-s20-u-series.4089089) |
| `com.samsung.android.kgclient` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/how-to-debloat-adb-the-ultimate-adb-debloating-thread-for-the-s20-u-series.4089089) [src2](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.samsung.android.spay` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://gist.github.com/itachi-re/6a8751814be39b4cf455dd64efe8d21b) [src2](https://adbtoolkit.com/tools/bloatware-database) |
| `com.samsung.sdm` | `risky` | Caution: may affect Settings app access depending on firmware. | [src1](https://gist.github.com/jackblk/27ae042363c9ea543cd1f444a3068068) [src2](https://xdaforums.com/t/adb-disable-update-temporarily-to-avoid-more-security-restrictions.4448353) |

## Never-Touch / Bootloop Risk Packages (24)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.android.dynsystem` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://xdaforums.com/t/how-to-debloat-adb-the-ultimate-adb-debloating-thread-for-the-s20-u-series.4089089) |
| `com.android.vending` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://xdaforums.com/t/how-to-debloat-adb-the-ultimate-adb-debloating-thread-for-the-s20-u-series.4089089) |
| `com.google.android.gms` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://xdaforums.com/t/how-to-debloat-adb-the-ultimate-adb-debloating-thread-for-the-s20-u-series.4089089) |
| `com.google.android.gsf` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://xdaforums.com/t/how-to-debloat-adb-the-ultimate-adb-debloating-thread-for-the-s20-u-series.4089089) |
| `com.google.android.partnersetup` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://xdaforums.com/t/how-to-debloat-adb-the-ultimate-adb-debloating-thread-for-the-s20-u-series.4089089) |
| `com.android.htmlviewer` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.google.android.inputmethod.latin` | 0 | Load-bearing system component affecting On-screen keyboard input; do not disable. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.google.android.webview` | 0 | Load-bearing system component affecting In-app web views and sign-in screens; do not disable. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.android.settings` | 0 | Reported breakage: Settings app access. | [src1](https://github.com/willie169/samsung-android-debloat-list) [src2](https://adbtoolkit.com/tools/bloatware-database) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.android.systemui` | 1 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://adbtoolkit.com/tools/bloatware-database) [src2](https://adbtoolkit.com/tutorials/how-to-debloat-samsung-galaxy) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.sec.android.app.launcher` | 0 | Load-bearing system component affecting Home screen / launcher navigation; do not disable. | [src1](https://gist.github.com/itachi-re/6a8751814be39b4cf455dd64efe8d21b) [src2](https://github.com/olivierluethy/samsung-debloat-adb) [src3](https://github.com/willie169/samsung-android-debloat-list) |
| `com.samsung.android.incallui` | 1 | Load-bearing system component affecting Home screen / launcher navigation; do not disable. | [src1](https://gist.github.com/itachi-re/6a8751814be39b4cf455dd64efe8d21b) [src2](https://adbtoolkit.com/tutorials/how-to-debloat-samsung-galaxy) |
| `com.android.incallui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://adbtoolkit.com/tools/bloatware-database) |
| `com.android.phone` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity; do not disable. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.android.provision` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.android.updater` | 1 | Bootloop or brick risk reported; also impacts System OTA updates. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.lbe.security.miui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.global.packageinstaller` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.home` | 0 | Load-bearing system component affecting Home screen / launcher navigation, Notifications or system gestures; do not disable. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.powerkeeper` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.securitycenter` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.securitycore` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.package.name` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://stackoverflow.com/questions/63859597/how-do-i-restore-previously-removed-android-system-app-with-adb) |
| `com.xiaomi.xmsf` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |

## Structured Procedures (10)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `samsung-oneui-samsung-galaxy-tab-adb-disable` | `adb_disable` | Android 10, Android 11, Android 12 | `safe` | 1 | 5 | 2026-12-23 |
| `samsung-oneui-samsung-galaxy-tab-ad-telemetry-removal` | `ad_telemetry_removal` | Android 10, Android 11 | `safe` | 2 | 0 | 2026-12-23 |
| `samsung-oneui-samsung-galaxy-tab-launcher-replace` | `launcher_replace` | Android 10 | `safe` | 2 | 0 | 2026-12-23 |
| `samsung-oneui-samsung-galaxy-tab-adb-uninstall-user0` | `adb_uninstall_user0` | Android 10 | `conflict_flagged` | 303 | 29 | 2026-12-23 |
| `samsung-oneui-all-adb-uninstall-user0` | `adb_uninstall_user0` | One UI 4.0, One UI 6 | `conflict_flagged` | 12 | 0 | 2026-12-23 |
| `samsung-oneui-all-launcher-replace` | `launcher_replace` | Android 11, Android 16 | `conflict_flagged` | 2 | 4 | 2026-12-23 |
| `samsung-oneui-all-recovery` | `recovery` | unspecified | `caution` | 0 | 0 | 2026-12-23 |
| `samsung-oneui-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 11, One UI 4.0 | `conflict_flagged` | 13 | 3 | 2026-12-23 |
| `samsung-oneui-all-adb-disable` | `adb_disable` | Android 11, Android 15, Android 16 | `conflict_flagged` | 69 | 34 | 2026-12-23 |
| `samsung-oneui-all-rollback` | `rollback` | Android 13 | `do_not_touch` | 0 | 3 | 2026-12-23 |
