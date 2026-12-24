# Xiaomi 15

> Back to [index.md](../../index.md) | Platform: `xiaomi_hyperos` | Category: **Phone** | Scope: `xiaomi_15`

- **Brand:** xiaomi
- **Aliases:** Mi 15
- **Firmware families:** HyperOS, MIUI
- **Summary counts:** 59 settled-safe · 23 conflict-flagged · 25 do-not-touch · 6 procedures
- **Manual & recovery guide:** [Xiaomi 15 manual](../manuals/xiaomi.md) · [Official doc](https://alsgp0.fds.api.xiaomi.com/xiaomi-b2c-i18n-upload/user-guides/2de69adddfef30f44e31076d02776aa8.pdf)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (59)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.android.stk` | 5 | `adb shell pm disable-user --user 0 com.android.stk` | `adb shell pm enable --user 0 com.android.stk` |
| `com.miui.weather2` | 5 | `adb shell pm disable-user --user 0 com.miui.weather2` | `adb shell pm enable --user 0 com.miui.weather2` |
| `com.android.browser` | 4 | `adb shell pm disable-user --user 0 com.android.browser` | `adb shell pm enable --user 0 com.android.browser` |
| `com.google.android.apps.docs` | 4 | `adb shell pm disable-user --user 0 com.google.android.apps.docs` | `adb shell pm enable --user 0 com.google.android.apps.docs` |
| `com.google.android.apps.photos` | 4 | `adb shell pm disable-user --user 0 com.google.android.apps.photos` | `adb shell pm enable --user 0 com.google.android.apps.photos` |
| `com.miui.compass` | 4 | `adb shell pm disable-user --user 0 com.miui.compass` | `adb shell pm enable --user 0 com.miui.compass` |
| `com.android.bookmarkprovider` | 3 | `adb shell pm disable-user --user 0 com.android.bookmarkprovider` | `adb shell pm enable --user 0 com.android.bookmarkprovider` |
| `com.android.deskclock` | 3 | `adb shell pm disable-user --user 0 com.android.deskclock` | `adb shell pm enable --user 0 com.android.deskclock` |
| `com.android.egg` | 3 | `adb shell pm disable-user --user 0 com.android.egg` | `adb shell pm enable --user 0 com.android.egg` |
| `com.android.emergency` | 3 | `adb shell pm disable-user --user 0 com.android.emergency` | `adb shell pm enable --user 0 com.android.emergency` |
| `com.android.wallpaper.livepicker` | 3 | `adb shell pm disable-user --user 0 com.android.wallpaper.livepicker` | `adb shell pm enable --user 0 com.android.wallpaper.livepicker` |
| `com.google.android.apps.subscriptions.red` | 3 | `adb shell pm disable-user --user 0 com.google.android.apps.subscriptions.red` | `adb shell pm enable --user 0 com.google.android.apps.subscriptions.red` |
| `com.google.android.apps.wellbeing` | 3 | `adb shell pm disable-user --user 0 com.google.android.apps.wellbeing` | `adb shell pm enable --user 0 com.google.android.apps.wellbeing` |
| `com.google.android.printservice.recommendation` | 3 | `adb shell pm disable-user --user 0 com.google.android.printservice.recommendation` | `adb shell pm enable --user 0 com.google.android.printservice.recommendation` |
| `com.google.android.youtube` | 3 | `adb shell pm disable-user --user 0 com.google.android.youtube` | `adb shell pm enable --user 0 com.google.android.youtube` |
| `com.mi.global.bbs` | 3 | `adb shell pm disable-user --user 0 com.mi.global.bbs` | `adb shell pm enable --user 0 com.mi.global.bbs` |
| `com.miui.mishare.connectivity` | 3 | `adb shell pm disable-user --user 0 com.miui.mishare.connectivity` | `adb shell pm enable --user 0 com.miui.mishare.connectivity` |
| `com.miui.screenrecorder` | 3 | `adb shell pm disable-user --user 0 com.miui.screenrecorder` | `adb shell pm enable --user 0 com.miui.screenrecorder` |
| `com.miui.touchassistant` | 3 | `adb shell pm disable-user --user 0 com.miui.touchassistant` | `adb shell pm enable --user 0 com.miui.touchassistant` |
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
| `com.android.statementservice` | 2 | `adb shell pm disable-user --user 0 com.android.statementservice` | `adb shell pm enable --user 0 com.android.statementservice` |
| `com.android.wallpaperbackup` | 2 | `adb shell pm disable-user --user 0 com.android.wallpaperbackup` | `adb shell pm enable --user 0 com.android.wallpaperbackup` |
| `com.android.wallpapercropper` | 2 | `adb shell pm disable-user --user 0 com.android.wallpapercropper` | `adb shell pm enable --user 0 com.android.wallpapercropper` |
| `com.google.android.apps.googleassistant` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.googleassistant` | `adb shell pm enable --user 0 com.google.android.apps.googleassistant` |
| `com.google.android.apps.maps` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.maps` | `adb shell pm enable --user 0 com.google.android.apps.maps` |
| `com.google.android.marvin.talkback` | 2 | `adb shell pm disable-user --user 0 com.google.android.marvin.talkback` | `adb shell pm enable --user 0 com.google.android.marvin.talkback` |
| `com.google.android.music` | 2 | `adb shell pm disable-user --user 0 com.google.android.music` | `adb shell pm enable --user 0 com.google.android.music` |
| `com.google.android.tts` | 2 | `adb shell pm disable-user --user 0 com.google.android.tts` | `adb shell pm enable --user 0 com.google.android.tts` |
| `com.google.ar.lens` | 2 | `adb shell pm disable-user --user 0 com.google.ar.lens` | `adb shell pm enable --user 0 com.google.ar.lens` |
| `com.mi.global.shop` | 2 | `adb shell pm disable-user --user 0 com.mi.global.shop` | `adb shell pm enable --user 0 com.mi.global.shop` |

_Showing top 40 of 59. Query `data/grabb.db` or use MCP tool `get_verified_procedure` for the full list._

## Conflict-Flagged Packages — Sources Disagree (23)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.xiaomi.joyose` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33) [src2](https://gist.github.com/siamkreative/3a839942c7a62f31fdaf57e53118c44d) [src3](https://github.com/finas/hyperos-telemetry-audit/blob/main/docs/mitigation-and-debloat.md) |
| `com.miui.securitycenter` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://gist.github.com/KernelTruth/d2a9bbb2a709598aad18cfa1f51b7e49) [src3](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33) |
| `com.miui.micloudsync` | `risky` | Load-bearing system component affecting Remote control / voice assistant; do not disable. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src3](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.android.thememanager` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/KernelTruth/d2a9bbb2a709598aad18cfa1f51b7e49) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.miui.securityadd` | `do_not_touch` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://gist.github.com/KernelTruth/d2a9bbb2a709598aad18cfa1f51b7e49) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.xiaomi.account` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.xiaomi.discover` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://reddit.com/r/xiaomi/comments/m9c6v4) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.android.chrome` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://gist.github.com/gabeweb/a126aa204c2c08882ed192e16173457c) [src2](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) [src3](https://xdaforums.com/t/updated-01-15-2026-guide-remove-xiaomi-bloatware-without-root-free-up-storage-boost-performance-privacy.4775646) |
| `com.android.updater` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.google.android.gms.location.history` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/KernelTruth/d2a9bbb2a709598aad18cfa1f51b7e49) [src2](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src3](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.miui.gallery` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xdaforums.com/t/debloating-miui-without-root-access-manual-method.4149707) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://xdaforums.com/t/how-to-remove-bloatware-without-root-access.4350387) |
| `com.xiaomi.simactivate.service` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://gist.github.com/gabeweb/a126aa204c2c08882ed192e16173457c) [src2](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src3](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.xiaomi.xmsf` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://github.com/ghostersk/android-debloat-poco) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) |
| `com.android.provision` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.android.systemui.gesture.line.overlay` | `risky` | Load-bearing system component affecting On-screen keyboard input, Notifications or system gestures; do not disable. | [src1](https://xiaomifirmware.com/guides-and-tips/hyperos-hidden-settings-gesture-bar-control-center) [src2](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.google.android.setupwizard` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.mi.android.globallauncher` | `risky` | Caution: may affect Home screen / launcher navigation depending on firmware. | [src1](https://xdaforums.com/t/how-to-remove-bloatware-without-root-access.4350387) [src2](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) |
| `com.mi.android.globalminusscreen` | `risky` | Reported breakage: Settings app access, Home screen / launcher navigation. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://xdaforums.com/t/how-to-remove-bloatware-without-root-access.4350387) |
| `com.miui.audiomonitor` | `risky` | Caution: may affect Banking apps / Knox / Play Integrity depending on firmware. | [src1](https://xdaforums.com/t/how-to-remove-bloatware-without-root-access.4350387) [src2](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) |
| `com.miui.global.packageinstaller` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.miui.securitycore` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.miui.voicetrigger` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://github.com/finas/hyperos-telemetry-audit/blob/main/docs/mitigation-and-debloat.md) [src2](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) |
| `com.netflix.partner.activation` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xdaforums.com/t/updated-01-15-2026-guide-remove-xiaomi-bloatware-without-root-free-up-storage-boost-performance-privacy.4775646) |

## Never-Touch / Bootloop Risk Packages (25)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.miui.securitycenter` | 5 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://gist.github.com/KernelTruth/d2a9bbb2a709598aad18cfa1f51b7e49) [src3](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33) |
| `com.miui.securityadd` | 1 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://gist.github.com/KernelTruth/d2a9bbb2a709598aad18cfa1f51b7e49) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.xiaomi.account` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.android.updater` | 2 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.google.android.gms` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/KernelTruth/d2a9bbb2a709598aad18cfa1f51b7e49) [src2](https://github.com/bellowname/hyperos-debloater) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.google.android.inputmethod.latin` | 0 | Load-bearing system component affecting On-screen keyboard input; do not disable. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://xdaforums.com/t/guide-debloat-remove-stock-miui-apps-without-root-or-bootloader.3875258) [src3](https://xdaforums.com/t/updated-01-15-2026-guide-remove-xiaomi-bloatware-without-root-free-up-storage-boost-performance-privacy.4775646) |
| `com.lbe.security.miui` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.home` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.xiaomi.finddevice` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://gist.github.com/KernelTruth/d2a9bbb2a709598aad18cfa1f51b7e49) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.xiaomi.xmsf` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://github.com/ghostersk/android-debloat-poco) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) |
| `com.android.provision` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.android.systemui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.android.vending` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) [src2](https://android.stackexchange.com/questions/56620/enable-and-disable-system-apps-via-adb) |
| `com.google.android.partnersetup` | 1 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.google.android.setupwizard` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.miui.global.packageinstaller` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.miui.guardprovider` | 2 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33) |
| `com.miui.powerkeeper` | 1 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.securitycore` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.android.contacts` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) |
| `com.android.phone` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity; do not disable. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.android.settings` | 0 | Load-bearing system component affecting Settings app access; do not disable. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.packageinstaller` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) |
| `com.package.name` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://stackoverflow.com/questions/63859597/how-do-i-restore-previously-removed-android-system-app-with-adb) |
| `com.xiaomi.market` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) |

## Structured Procedures (6)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `xiaomi-hyperos-all-ad-telemetry-removal` | `ad_telemetry_removal` | HyperOS 2 | `caution` | 6 | 6 | 2026-12-23 |
| `xiaomi-hyperos-all-adb-uninstall-user0` | `adb_uninstall_user0` | MIUI 12 | `conflict_flagged` | 29 | 17 | 2026-12-23 |
| `xiaomi-hyperos-all-adb-disable` | `adb_disable` | Android 11, Android 13, Android 15 | `conflict_flagged` | 212 | 58 | 2026-12-23 |
| `xiaomi-hyperos-all-recovery` | `recovery` | unspecified | `caution` | 0 | 0 | 2026-12-23 |
| `xiaomi-hyperos-all-launcher-replace` | `launcher_replace` | HyperOS 2, MIUI 12 | `do_not_touch` | 0 | 2 | 2026-12-23 |
| `xiaomi-hyperos-all-rollback` | `rollback` | Android 13 | `do_not_touch` | 0 | 4 | 2026-12-23 |
