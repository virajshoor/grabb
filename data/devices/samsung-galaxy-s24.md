# Samsung Galaxy S24

> Back to [index.md](../../index.md) | Platform: `samsung_oneui` | Category: **Phone** | Scope: `samsung_galaxy_s24`

- **Brand:** samsung
- **Aliases:** Galaxy S24, S24
- **Firmware families:** One UI
- **Summary counts:** 46 settled-safe · 7 conflict-flagged · 25 do-not-touch · 10 procedures
- **Manual & recovery guide:** [Samsung Galaxy S24 manual](../manuals/samsung.md) · [Official doc](https://www.samsung.com/us/support/answer/ANS10001611/)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (46)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.facebook.services` | 3 | `adb shell pm disable-user --user 0 com.facebook.services` | `adb shell pm enable --user 0 com.facebook.services` |
| `com.samsung.android.bixby.wakeup` | 3 | `adb shell pm disable-user --user 0 com.samsung.android.bixby.wakeup` | `adb shell pm enable --user 0 com.samsung.android.bixby.wakeup` |
| `com.samsung.android.samsungpassautofill` | 3 | `adb shell pm disable-user --user 0 com.samsung.android.samsungpassautofill` | `adb shell pm enable --user 0 com.samsung.android.samsungpassautofill` |
| `com.android.apps.tag` | 2 | `adb shell pm disable-user --user 0 com.android.apps.tag` | `adb shell pm enable --user 0 com.android.apps.tag` |
| `com.android.bookmarkprovider` | 2 | `adb shell pm disable-user --user 0 com.android.bookmarkprovider` | `adb shell pm enable --user 0 com.android.bookmarkprovider` |
| `com.android.dreams.basic` | 2 | `adb shell pm disable-user --user 0 com.android.dreams.basic` | `adb shell pm enable --user 0 com.android.dreams.basic` |
| `com.android.dreams.phototable` | 2 | `adb shell pm disable-user --user 0 com.android.dreams.phototable` | `adb shell pm enable --user 0 com.android.dreams.phototable` |
| `com.android.hotwordenrollment.okgoogle` | 2 | `adb shell pm disable-user --user 0 com.android.hotwordenrollment.okgoogle` | `adb shell pm enable --user 0 com.android.hotwordenrollment.okgoogle` |
| `com.android.hotwordenrollment.xgoogle` | 2 | `adb shell pm disable-user --user 0 com.android.hotwordenrollment.xgoogle` | `adb shell pm enable --user 0 com.android.hotwordenrollment.xgoogle` |
| `com.facebook.system` | 2 | `adb shell pm disable-user --user 0 com.facebook.system` | `adb shell pm enable --user 0 com.facebook.system` |
| `com.google.android.adservices.api` | 2 | `adb shell pm disable-user --user 0 com.google.android.adservices.api` | `adb shell pm enable --user 0 com.google.android.adservices.api` |
| `com.google.android.apps.aiwallpapers` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.aiwallpapers` | `adb shell pm enable --user 0 com.google.android.apps.aiwallpapers` |
| `com.google.android.as` | 2 | `adb shell pm disable-user --user 0 com.google.android.as` | `adb shell pm enable --user 0 com.google.android.as` |
| `com.google.android.as.oss` | 2 | `adb shell pm disable-user --user 0 com.google.android.as.oss` | `adb shell pm enable --user 0 com.google.android.as.oss` |
| `com.google.android.health.connect.backuprestore` | 2 | `adb shell pm disable-user --user 0 com.google.android.health.connect.backuprestore` | `adb shell pm enable --user 0 com.google.android.health.connect.backuprestore` |
| `com.google.android.projection.gearhead` | 2 | `adb shell pm disable-user --user 0 com.google.android.projection.gearhead` | `adb shell pm enable --user 0 com.google.android.projection.gearhead` |
| `com.google.android.syncadapters.calendar` | 2 | `adb shell pm disable-user --user 0 com.google.android.syncadapters.calendar` | `adb shell pm enable --user 0 com.google.android.syncadapters.calendar` |
| `com.google.android.youtube` | 2 | `adb shell pm disable-user --user 0 com.google.android.youtube` | `adb shell pm enable --user 0 com.google.android.youtube` |
| `com.samsung.android.app.camera.sticker.facearavatar.preload` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.app.camera.sticker.facearavatar.preload` | `adb shell pm enable --user 0 com.samsung.android.app.camera.sticker.facearavatar.preload` |
| `com.samsung.android.app.interpreter` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.app.interpreter` | `adb shell pm enable --user 0 com.samsung.android.app.interpreter` |
| `com.samsung.android.app.parentalcare` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.app.parentalcare` | `adb shell pm enable --user 0 com.samsung.android.app.parentalcare` |
| `com.samsung.android.app.settings.bixby` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.app.settings.bixby` | `adb shell pm enable --user 0 com.samsung.android.app.settings.bixby` |
| `com.samsung.android.app.taskedge` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.app.taskedge` | `adb shell pm enable --user 0 com.samsung.android.app.taskedge` |
| `com.samsung.android.appseparation` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.appseparation` | `adb shell pm enable --user 0 com.samsung.android.appseparation` |
| `com.samsung.android.bixbyvision.framework` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.bixbyvision.framework` | `adb shell pm enable --user 0 com.samsung.android.bixbyvision.framework` |
| `com.samsung.android.carkey` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.carkey` | `adb shell pm enable --user 0 com.samsung.android.carkey` |
| `com.samsung.android.dkey` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.dkey` | `adb shell pm enable --user 0 com.samsung.android.dkey` |
| `com.samsung.android.game.gametools` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.game.gametools` | `adb shell pm enable --user 0 com.samsung.android.game.gametools` |
| `com.samsung.android.game.gos` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.game.gos` | `adb shell pm enable --user 0 com.samsung.android.game.gos` |
| `com.samsung.android.ipsgeofence` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.ipsgeofence` | `adb shell pm enable --user 0 com.samsung.android.ipsgeofence` |
| `com.samsung.android.mapsagent` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.mapsagent` | `adb shell pm enable --user 0 com.samsung.android.mapsagent` |
| `com.samsung.android.mdecservice` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.mdecservice` | `adb shell pm enable --user 0 com.samsung.android.mdecservice` |
| `com.samsung.android.messaging` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.messaging` | `adb shell pm enable --user 0 com.samsung.android.messaging` |
| `com.samsung.android.rubin.app` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.rubin.app` | `adb shell pm enable --user 0 com.samsung.android.rubin.app` |
| `com.samsung.android.smartface` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.smartface` | `adb shell pm enable --user 0 com.samsung.android.smartface` |
| `com.samsung.android.smartswitchassistant` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.smartswitchassistant` | `adb shell pm enable --user 0 com.samsung.android.smartswitchassistant` |
| `com.samsung.android.visionintelligence` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.visionintelligence` | `adb shell pm enable --user 0 com.samsung.android.visionintelligence` |
| `com.sec.android.app.billing` | 2 | `adb shell pm disable-user --user 0 com.sec.android.app.billing` | `adb shell pm enable --user 0 com.sec.android.app.billing` |
| `com.sec.android.app.quicktool` | 2 | `adb shell pm disable-user --user 0 com.sec.android.app.quicktool` | `adb shell pm enable --user 0 com.sec.android.app.quicktool` |
| `com.sec.android.daemonapp` | 2 | `adb shell pm disable-user --user 0 com.sec.android.daemonapp` | `adb shell pm enable --user 0 com.sec.android.daemonapp` |

_Showing top 40 of 46. Query `data/grabb.db` or use MCP tool `get_verified_procedure` for the full list._

## Conflict-Flagged Packages — Sources Disagree (7)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.miui.analytics` | `risky` | Reported breakage: Notifications or system gestures. | [src1](https://adbtoolkit.com/blog/best-android-debloat-package-list-2026) [src2](https://gist.github.com/itachi-re/6a8751814be39b4cf455dd64efe8d21b) [src3](https://adbtoolkit.com/tools/bloatware-database) |
| `com.miui.msa.global` | `risky` | Reported breakage: Notifications or system gestures. | [src1](https://adbtoolkit.com/blog/best-android-debloat-package-list-2026) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://gist.github.com/itachi-re/6a8751814be39b4cf455dd64efe8d21b) |
| `com.miui.daemon` | `risky` | Reported breakage: Notifications or system gestures. | [src1](https://adbtoolkit.com/blog/best-android-debloat-package-list-2026) [src2](https://adbtoolkit.com/tools/bloatware-database) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.player` | `risky` | Reported breakage: Notifications or system gestures. | [src1](https://adbtoolkit.com/blog/best-android-debloat-package-list-2026) [src2](https://adbtoolkit.com/tools/bloatware-database) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.videoplayer` | `risky` | Reported breakage: Notifications or system gestures. | [src1](https://adbtoolkit.com/blog/best-android-debloat-package-list-2026) [src2](https://adbtoolkit.com/tools/bloatware-database) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.bugreport` | `risky` | Reported breakage: Notifications or system gestures. | [src1](https://adbtoolkit.com/blog/best-android-debloat-package-list-2026) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.samsung.sdm` | `risky` | Caution: may affect Settings app access depending on firmware. | [src1](https://gist.github.com/jackblk/27ae042363c9ea543cd1f444a3068068) [src2](https://xdaforums.com/t/adb-disable-update-temporarily-to-avoid-more-security-restrictions.4448353) |

## Never-Touch / Bootloop Risk Packages (25)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.android.vending` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://xdaforums.com/t/debloating-your-galaxy-s24-ultra-with-simple-adb-commands.4655145) |
| `com.google.android.gms` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://xdaforums.com/t/debloating-your-galaxy-s24-ultra-with-simple-adb-commands.4655145) |
| `com.google.android.inputmethod.latin` | 0 | Load-bearing system component affecting On-screen keyboard input; do not disable. | [src1](https://xdaforums.com/t/debloating-your-galaxy-s24-ultra-with-simple-adb-commands.4655145) |
| `com.google.android.partnersetup` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/debloating-your-galaxy-s24-ultra-with-simple-adb-commands.4655145) |
| `com.android.settings` | 0 | Reported breakage: Settings app access. | [src1](https://github.com/willie169/samsung-android-debloat-list) [src2](https://adbtoolkit.com/tools/bloatware-database) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.android.systemui` | 1 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://adbtoolkit.com/tools/bloatware-database) [src2](https://adbtoolkit.com/tutorials/how-to-debloat-samsung-galaxy) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.sec.android.app.launcher` | 0 | Load-bearing system component affecting Home screen / launcher navigation; do not disable. | [src1](https://gist.github.com/itachi-re/6a8751814be39b4cf455dd64efe8d21b) [src2](https://github.com/olivierluethy/samsung-debloat-adb) [src3](https://github.com/willie169/samsung-android-debloat-list) |
| `com.android.incallui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://adbtoolkit.com/tools/bloatware-database) |
| `com.android.phone` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity; do not disable. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.android.provision` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.android.updater` | 1 | Bootloop or brick risk reported; also impacts System OTA updates. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.lbe.security.miui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.global.packageinstaller` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.home` | 0 | Load-bearing system component affecting Home screen / launcher navigation, Notifications or system gestures; do not disable. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.micloudsync` | 0 | Load-bearing system component affecting Remote control / voice assistant; do not disable. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.miwallpaper` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.powerkeeper` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.securityadd` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.securitycenter` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.securitycore` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.package.name` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://stackoverflow.com/questions/63859597/how-do-i-restore-previously-removed-android-system-app-with-adb) |
| `com.xiaomi.account` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.xiaomi.discover` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.xiaomi.finddevice` | 0 | Load-bearing system component affecting Settings app access; do not disable. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.xiaomi.xmsf` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |

## Structured Procedures (10)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `samsung-oneui-samsung-galaxy-s24-launcher-replace` | `launcher_replace` | Android 14 | `safe` | 3 | 0 | 2026-12-23 |
| `samsung-oneui-samsung-galaxy-s24-adb-disable` | `adb_disable` | Android 14, One UI 7 | `conflict_flagged` | 76 | 5 | 2026-12-23 |
| `samsung-oneui-samsung-galaxy-s24-adb-uninstall-user0` | `adb_uninstall_user0` | Android 14 | `conflict_flagged` | 456 | 30 | 2026-12-23 |
| `samsung-oneui-samsung-galaxy-s24-ota-block` | `ota_block` | Android 14 | `do_not_touch` | 0 | 1 | 2026-12-23 |
| `samsung-oneui-all-launcher-replace` | `launcher_replace` | Android 11, Android 16 | `conflict_flagged` | 2 | 4 | 2026-12-23 |
| `samsung-oneui-all-adb-disable` | `adb_disable` | One UI 8 | `conflict_flagged` | 2 | 3 | 2026-12-24 |
| `samsung-oneui-all-recovery` | `recovery` | unspecified | `caution` | 0 | 0 | 2026-12-23 |
| `samsung-oneui-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 11, One UI 4.0 | `conflict_flagged` | 12 | 4 | 2026-12-23 |
| `samsung-oneui-all-adb-uninstall-user0` | `adb_uninstall_user0` | One UI 8 | `do_not_touch` | 0 | 1 | 2026-12-24 |
| `samsung-oneui-all-rollback` | `rollback` | Android 13 | `do_not_touch` | 0 | 3 | 2026-12-23 |
