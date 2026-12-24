# Xiaomi 14

> Back to [index.md](../../index.md) | Platform: `xiaomi_hyperos` | Category: **Phone** | Scope: `xiaomi_14`

- **Brand:** xiaomi
- **Aliases:** Mi 14
- **Firmware families:** HyperOS, MIUI
- **Summary counts:** 71 settled-safe · 12 conflict-flagged · 23 do-not-touch · 10 procedures
- **Manual & recovery guide:** [Xiaomi 14 manual](../manuals/xiaomi.md) · [Official doc](https://www.mi.com/global/support/article/KA-06515/)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (71)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.miui.android.fashiongallery` | 2 | `adb shell pm disable-user --user 0 com.miui.android.fashiongallery` | `adb shell pm enable --user 0 com.miui.android.fashiongallery` |
| `com.android.stk` | 5 | `adb shell pm disable-user --user 0 com.android.stk` | `adb shell pm enable --user 0 com.android.stk` |
| `com.android.browser` | 4 | `adb shell pm disable-user --user 0 com.android.browser` | `adb shell pm enable --user 0 com.android.browser` |
| `com.google.android.apps.docs` | 4 | `adb shell pm disable-user --user 0 com.google.android.apps.docs` | `adb shell pm enable --user 0 com.google.android.apps.docs` |
| `com.google.android.apps.photos` | 4 | `adb shell pm disable-user --user 0 com.google.android.apps.photos` | `adb shell pm enable --user 0 com.google.android.apps.photos` |
| `com.google.android.apps.tachyon` | 4 | `adb shell pm disable-user --user 0 com.google.android.apps.tachyon` | `adb shell pm enable --user 0 com.google.android.apps.tachyon` |
| `com.miui.compass` | 4 | `adb shell pm disable-user --user 0 com.miui.compass` | `adb shell pm enable --user 0 com.miui.compass` |
| `com.miui.hybrid.accessory` | 4 | `adb shell pm disable-user --user 0 com.miui.hybrid.accessory` | `adb shell pm enable --user 0 com.miui.hybrid.accessory` |
| `com.xiaomi.glgm` | 4 | `adb shell pm disable-user --user 0 com.xiaomi.glgm` | `adb shell pm enable --user 0 com.xiaomi.glgm` |
| `com.android.bips` | 3 | `adb shell pm disable-user --user 0 com.android.bips` | `adb shell pm enable --user 0 com.android.bips` |
| `com.android.bookmarkprovider` | 3 | `adb shell pm disable-user --user 0 com.android.bookmarkprovider` | `adb shell pm enable --user 0 com.android.bookmarkprovider` |
| `com.android.deskclock` | 3 | `adb shell pm disable-user --user 0 com.android.deskclock` | `adb shell pm enable --user 0 com.android.deskclock` |
| `com.android.egg` | 3 | `adb shell pm disable-user --user 0 com.android.egg` | `adb shell pm enable --user 0 com.android.egg` |
| `com.android.emergency` | 3 | `adb shell pm disable-user --user 0 com.android.emergency` | `adb shell pm enable --user 0 com.android.emergency` |
| `com.android.printspooler` | 3 | `adb shell pm disable-user --user 0 com.android.printspooler` | `adb shell pm enable --user 0 com.android.printspooler` |
| `com.android.wallpaper.livepicker` | 3 | `adb shell pm disable-user --user 0 com.android.wallpaper.livepicker` | `adb shell pm enable --user 0 com.android.wallpaper.livepicker` |
| `com.google.android.apps.subscriptions.red` | 3 | `adb shell pm disable-user --user 0 com.google.android.apps.subscriptions.red` | `adb shell pm enable --user 0 com.google.android.apps.subscriptions.red` |
| `com.google.android.apps.wellbeing` | 3 | `adb shell pm disable-user --user 0 com.google.android.apps.wellbeing` | `adb shell pm enable --user 0 com.google.android.apps.wellbeing` |
| `com.google.android.feedback` | 3 | `adb shell pm disable-user --user 0 com.google.android.feedback` | `adb shell pm enable --user 0 com.google.android.feedback` |
| `com.google.android.googlequicksearchbox` | 3 | `adb shell pm disable-user --user 0 com.google.android.googlequicksearchbox` | `adb shell pm enable --user 0 com.google.android.googlequicksearchbox` |
| `com.google.android.printservice.recommendation` | 3 | `adb shell pm disable-user --user 0 com.google.android.printservice.recommendation` | `adb shell pm enable --user 0 com.google.android.printservice.recommendation` |
| `com.google.android.youtube` | 3 | `adb shell pm disable-user --user 0 com.google.android.youtube` | `adb shell pm enable --user 0 com.google.android.youtube` |
| `com.mi.global.bbs` | 3 | `adb shell pm disable-user --user 0 com.mi.global.bbs` | `adb shell pm enable --user 0 com.mi.global.bbs` |
| `com.mipay.wallet.id` | 3 | `adb shell pm disable-user --user 0 com.mipay.wallet.id` | `adb shell pm enable --user 0 com.mipay.wallet.id` |
| `com.miui.fm` | 3 | `adb shell pm disable-user --user 0 com.miui.fm` | `adb shell pm enable --user 0 com.miui.fm` |
| `com.miui.mishare.connectivity` | 3 | `adb shell pm disable-user --user 0 com.miui.mishare.connectivity` | `adb shell pm enable --user 0 com.miui.mishare.connectivity` |
| `com.miui.screenrecorder` | 3 | `adb shell pm disable-user --user 0 com.miui.screenrecorder` | `adb shell pm enable --user 0 com.miui.screenrecorder` |
| `com.miui.touchassistant` | 3 | `adb shell pm disable-user --user 0 com.miui.touchassistant` | `adb shell pm enable --user 0 com.miui.touchassistant` |
| `com.netflix.mediaclient` | 3 | `adb shell pm disable-user --user 0 com.netflix.mediaclient` | `adb shell pm enable --user 0 com.netflix.mediaclient` |
| `com.xiaomi.calendar` | 3 | `adb shell pm disable-user --user 0 com.xiaomi.calendar` | `adb shell pm enable --user 0 com.xiaomi.calendar` |
| `com.xiaomi.mircs` | 3 | `adb shell pm disable-user --user 0 com.xiaomi.mircs` | `adb shell pm enable --user 0 com.xiaomi.mircs` |
| `com.xiaomi.scanner` | 3 | `adb shell pm disable-user --user 0 com.xiaomi.scanner` | `adb shell pm enable --user 0 com.xiaomi.scanner` |
| `cn.wps.xiaomi.abroad.lite` | 2 | `adb shell pm disable-user --user 0 cn.wps.xiaomi.abroad.lite` | `adb shell pm enable --user 0 cn.wps.xiaomi.abroad.lite` |
| `com.amazon.appmanager` | 2 | `adb shell pm disable-user --user 0 com.amazon.appmanager` | `adb shell pm enable --user 0 com.amazon.appmanager` |
| `com.android.cellbroadcastreceiver` | 2 | `adb shell pm disable-user --user 0 com.android.cellbroadcastreceiver` | `adb shell pm enable --user 0 com.android.cellbroadcastreceiver` |
| `com.android.cellbroadcastreceiver.overlay.common` | 2 | `adb shell pm disable-user --user 0 com.android.cellbroadcastreceiver.overlay.common` | `adb shell pm enable --user 0 com.android.cellbroadcastreceiver.overlay.common` |
| `com.android.dreams.basic` | 2 | `adb shell pm disable-user --user 0 com.android.dreams.basic` | `adb shell pm enable --user 0 com.android.dreams.basic` |
| `com.android.dreams.phototable` | 2 | `adb shell pm disable-user --user 0 com.android.dreams.phototable` | `adb shell pm enable --user 0 com.android.dreams.phototable` |
| `com.android.hotwordenrollment.okgoogle` | 2 | `adb shell pm disable-user --user 0 com.android.hotwordenrollment.okgoogle` | `adb shell pm enable --user 0 com.android.hotwordenrollment.okgoogle` |
| `com.android.hotwordenrollment.xgoogle` | 2 | `adb shell pm disable-user --user 0 com.android.hotwordenrollment.xgoogle` | `adb shell pm enable --user 0 com.android.hotwordenrollment.xgoogle` |

_Showing top 40 of 71. Query `data/grabb.db` or use MCP tool `get_verified_procedure` for the full list._

## Conflict-Flagged Packages — Sources Disagree (12)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.xiaomi.powerchecker` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) [src2](https://reddit.com/r/xiaomi/comments/rc94r7) |
| `com.android.thememanager` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/KernelTruth/d2a9bbb2a709598aad18cfa1f51b7e49) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.android.chrome` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://gist.github.com/gabeweb/a126aa204c2c08882ed192e16173457c) [src2](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) [src3](https://xdaforums.com/t/updated-01-15-2026-guide-remove-xiaomi-bloatware-without-root-free-up-storage-boost-performance-privacy.4775646) |
| `com.google.android.gms.location.history` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/KernelTruth/d2a9bbb2a709598aad18cfa1f51b7e49) [src2](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src3](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.android.provision` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.android.systemui.gesture.line.overlay` | `risky` | Load-bearing system component affecting On-screen keyboard input, Notifications or system gestures; do not disable. | [src1](https://xiaomifirmware.com/guides-and-tips/hyperos-hidden-settings-gesture-bar-control-center) [src2](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.google.android.setupwizard` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.mi.android.globallauncher` | `risky` | Caution: may affect Home screen / launcher navigation depending on firmware. | [src1](https://xdaforums.com/t/how-to-remove-bloatware-without-root-access.4350387) [src2](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) |
| `com.mi.android.globalminusscreen` | `risky` | Reported breakage: Settings app access, Home screen / launcher navigation. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://xdaforums.com/t/how-to-remove-bloatware-without-root-access.4350387) |
| `com.miui.audiomonitor` | `risky` | Caution: may affect Banking apps / Knox / Play Integrity depending on firmware. | [src1](https://xdaforums.com/t/how-to-remove-bloatware-without-root-access.4350387) [src2](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) |
| `com.miui.voicetrigger` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://github.com/finas/hyperos-telemetry-audit/blob/main/docs/mitigation-and-debloat.md) [src2](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) |
| `com.netflix.partner.activation` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xdaforums.com/t/updated-01-15-2026-guide-remove-xiaomi-bloatware-without-root-free-up-storage-boost-performance-privacy.4775646) |

## Never-Touch / Bootloop Risk Packages (23)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.android.updater` | 1 | Bootloop or brick risk reported; also impacts System OTA updates. | [src1](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) |
| `com.lbe.security.miui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) |
| `com.miui.global.packageinstaller` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) |
| `com.miui.msa.global` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) |
| `com.miui.powerkeeper` | 1 | Bootloop or brick risk reported; also impacts Settings app access. | [src1](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) |
| `com.miui.securityadd` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) |
| `com.miui.securitycenter` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) |
| `com.miui.securitycore` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) |
| `com.miui.wmsvc` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity. | [src1](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) |
| `com.xiaomi.mipicks` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) |
| `com.xiaomi.xmsf` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) |
| `com.google.android.gms` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/KernelTruth/d2a9bbb2a709598aad18cfa1f51b7e49) [src2](https://github.com/bellowname/hyperos-debloater) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.google.android.inputmethod.latin` | 0 | Load-bearing system component affecting On-screen keyboard input; do not disable. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://xdaforums.com/t/guide-debloat-remove-stock-miui-apps-without-root-or-bootloader.3875258) [src3](https://xdaforums.com/t/updated-01-15-2026-guide-remove-xiaomi-bloatware-without-root-free-up-storage-boost-performance-privacy.4775646) |
| `com.android.provision` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.android.systemui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.android.vending` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) [src2](https://android.stackexchange.com/questions/56620/enable-and-disable-system-apps-via-adb) |
| `com.google.android.partnersetup` | 1 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.google.android.setupwizard` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.android.contacts` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) |
| `com.android.phone` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity; do not disable. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.android.settings` | 0 | Load-bearing system component affecting Settings app access; do not disable. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.packageinstaller` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) |
| `com.package.name` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://stackoverflow.com/questions/63859597/how-do-i-restore-previously-removed-android-system-app-with-adb) |

## Structured Procedures (10)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `xiaomi-hyperos-xiaomi-14-ad-telemetry-removal` | `ad_telemetry_removal` | HyperOS 2 | `safe` | 1 | 2 | 2026-12-23 |
| `xiaomi-hyperos-xiaomi-14-adb-uninstall-user0` | `adb_uninstall_user0` | unspecified | `safe` | 2 | 0 | 2026-12-23 |
| `xiaomi-hyperos-xiaomi-14-adb-disable` | `adb_disable` | HyperOS 2 | `conflict_flagged` | 11 | 16 | 2026-12-23 |
| `xiaomi-hyperos-xiaomi-14-launcher-replace` | `launcher_replace` | HyperOS 2 | `do_not_touch` | 0 | 2 | 2026-12-23 |
| `xiaomi-hyperos-all-ad-telemetry-removal` | `ad_telemetry_removal` | HyperOS 2 | `caution` | 8 | 4 | 2026-12-23 |
| `xiaomi-hyperos-all-adb-disable` | `adb_disable` | Android 11, Android 13, Android 15 | `conflict_flagged` | 224 | 46 | 2026-12-23 |
| `xiaomi-hyperos-all-adb-uninstall-user0` | `adb_uninstall_user0` | MIUI 12 | `conflict_flagged` | 40 | 6 | 2026-12-23 |
| `xiaomi-hyperos-all-recovery` | `recovery` | unspecified | `caution` | 0 | 0 | 2026-12-23 |
| `xiaomi-hyperos-all-launcher-replace` | `launcher_replace` | HyperOS 2, MIUI 12 | `do_not_touch` | 0 | 2 | 2026-12-23 |
| `xiaomi-hyperos-all-rollback` | `rollback` | Android 13 | `do_not_touch` | 0 | 4 | 2026-12-23 |
