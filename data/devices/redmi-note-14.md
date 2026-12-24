# Redmi Note 14

> Back to [index.md](../../index.md) | Platform: `xiaomi_hyperos` | Category: **Phone** | Scope: `redmi_note_14`

- **Brand:** xiaomi
- **Aliases:** RN14
- **Firmware families:** HyperOS, MIUI
- **Summary counts:** 32 settled-safe · 30 conflict-flagged · 24 do-not-touch · 10 procedures
- **Manual & recovery guide:** [Redmi Note 14 manual](../manuals/xiaomi.md) · [Official doc](https://manuals.plus/asin/B0FH757XBK.pdf)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (32)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.android.browser` | 4 | `adb shell pm disable-user --user 0 com.android.browser` | `adb shell pm enable --user 0 com.android.browser` |
| `com.android.deskclock` | 3 | `adb shell pm disable-user --user 0 com.android.deskclock` | `adb shell pm enable --user 0 com.android.deskclock` |
| `com.google.android.youtube` | 3 | `adb shell pm disable-user --user 0 com.google.android.youtube` | `adb shell pm enable --user 0 com.google.android.youtube` |
| `com.mi.global.bbs` | 3 | `adb shell pm disable-user --user 0 com.mi.global.bbs` | `adb shell pm enable --user 0 com.mi.global.bbs` |
| `com.miui.screenrecorder` | 3 | `adb shell pm disable-user --user 0 com.miui.screenrecorder` | `adb shell pm enable --user 0 com.miui.screenrecorder` |
| `com.xiaomi.calendar` | 3 | `adb shell pm disable-user --user 0 com.xiaomi.calendar` | `adb shell pm enable --user 0 com.xiaomi.calendar` |
| `com.xiaomi.mircs` | 3 | `adb shell pm disable-user --user 0 com.xiaomi.mircs` | `adb shell pm enable --user 0 com.xiaomi.mircs` |
| `com.amazon.appmanager` | 2 | `adb shell pm disable-user --user 0 com.amazon.appmanager` | `adb shell pm enable --user 0 com.amazon.appmanager` |
| `com.android.dreams.basic` | 2 | `adb shell pm disable-user --user 0 com.android.dreams.basic` | `adb shell pm enable --user 0 com.android.dreams.basic` |
| `com.android.dreams.phototable` | 2 | `adb shell pm disable-user --user 0 com.android.dreams.phototable` | `adb shell pm enable --user 0 com.android.dreams.phototable` |
| `com.android.hotwordenrollment.okgoogle` | 2 | `adb shell pm disable-user --user 0 com.android.hotwordenrollment.okgoogle` | `adb shell pm enable --user 0 com.android.hotwordenrollment.okgoogle` |
| `com.android.hotwordenrollment.xgoogle` | 2 | `adb shell pm disable-user --user 0 com.android.hotwordenrollment.xgoogle` | `adb shell pm enable --user 0 com.android.hotwordenrollment.xgoogle` |
| `com.android.wallpaperbackup` | 2 | `adb shell pm disable-user --user 0 com.android.wallpaperbackup` | `adb shell pm enable --user 0 com.android.wallpaperbackup` |
| `com.android.wallpapercropper` | 2 | `adb shell pm disable-user --user 0 com.android.wallpapercropper` | `adb shell pm enable --user 0 com.android.wallpapercropper` |
| `com.google.android.apps.googleassistant` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.googleassistant` | `adb shell pm enable --user 0 com.google.android.apps.googleassistant` |
| `com.google.android.apps.maps` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.maps` | `adb shell pm enable --user 0 com.google.android.apps.maps` |
| `com.google.android.music` | 2 | `adb shell pm disable-user --user 0 com.google.android.music` | `adb shell pm enable --user 0 com.google.android.music` |
| `com.google.android.tts` | 2 | `adb shell pm disable-user --user 0 com.google.android.tts` | `adb shell pm enable --user 0 com.google.android.tts` |
| `com.mi.global.shop` | 2 | `adb shell pm disable-user --user 0 com.mi.global.shop` | `adb shell pm enable --user 0 com.mi.global.shop` |
| `com.mi.healthglobal` | 2 | `adb shell pm disable-user --user 0 com.mi.healthglobal` | `adb shell pm enable --user 0 com.mi.healthglobal` |
| `com.miui.backup` | 2 | `adb shell pm disable-user --user 0 com.miui.backup` | `adb shell pm enable --user 0 com.miui.backup` |
| `com.miui.calculator` | 2 | `adb shell pm disable-user --user 0 com.miui.calculator` | `adb shell pm enable --user 0 com.miui.calculator` |
| `com.miui.fmservice` | 2 | `adb shell pm disable-user --user 0 com.miui.fmservice` | `adb shell pm enable --user 0 com.miui.fmservice` |
| `com.miui.misound` | 2 | `adb shell pm disable-user --user 0 com.miui.misound` | `adb shell pm enable --user 0 com.miui.misound` |
| `com.miui.miwallpaper.overlay` | 2 | `adb shell pm disable-user --user 0 com.miui.miwallpaper.overlay` | `adb shell pm enable --user 0 com.miui.miwallpaper.overlay` |
| `com.miui.phrase` | 2 | `adb shell pm disable-user --user 0 com.miui.phrase` | `adb shell pm enable --user 0 com.miui.phrase` |
| `com.miui.system` | 2 | `adb shell pm disable-user --user 0 com.miui.system` | `adb shell pm enable --user 0 com.miui.system` |
| `com.xiaomi.gamecenter.sdk.service` | 2 | `adb shell pm disable-user --user 0 com.xiaomi.gamecenter.sdk.service` | `adb shell pm enable --user 0 com.xiaomi.gamecenter.sdk.service` |
| `com.xiaomi.mi` | 2 | `adb shell pm disable-user --user 0 com.xiaomi.mi` | `adb shell pm enable --user 0 com.xiaomi.mi` |
| `com.xiaomi.migameservice` | 2 | `adb shell pm disable-user --user 0 com.xiaomi.migameservice` | `adb shell pm enable --user 0 com.xiaomi.migameservice` |
| `com.xiaomi.xmsfkeeper` | 2 | `adb shell pm disable-user --user 0 com.xiaomi.xmsfkeeper` | `adb shell pm enable --user 0 com.xiaomi.xmsfkeeper` |
| `com.zhiliaoapp.musically` | 2 | `adb shell pm disable-user --user 0 com.zhiliaoapp.musically` | `adb shell pm enable --user 0 com.zhiliaoapp.musically` |

## Conflict-Flagged Packages — Sources Disagree (30)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.miui.analytics` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33/revisions?short_path=ca7c1e8) [src2](https://reddit.com/r/xiaomi/comments/10jtcx1) [src3](https://joy-s-s.github.io/Redmi-Note-14-4G-Custom-ROMs/debloat) |
| `com.miui.msa.global` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33/revisions?short_path=ca7c1e8) [src2](https://reddit.com/r/xiaomi/comments/10jtcx1) [src3](https://joy-s-s.github.io/Redmi-Note-14-4G-Custom-ROMs/debloat) |
| `com.xiaomi.joyose` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33/revisions?short_path=ca7c1e8) [src2](https://reddit.com/r/xiaomi/comments/10jtcx1) [src3](https://joy-s-s.github.io/Redmi-Note-14-4G-Custom-ROMs/debloat) |
| `com.mi.globalbrowser` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33/revisions?short_path=ca7c1e8) [src2](https://joy-s-s.github.io/Redmi-Note-14-4G-Custom-ROMs/debloat) |
| `com.mipay.wallet.id` | `risky` | Load-bearing system component affecting Banking apps / Knox / Play Integrity; do not disable. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33/revisions?short_path=ca7c1e8) [src2](https://joy-s-s.github.io/Redmi-Note-14-4G-Custom-ROMs/debloat) |
| `com.miui.android.fashiongallery` | `risky` | Load-bearing system component affecting Camera or gallery features; do not disable. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33/revisions?short_path=ca7c1e8) [src2](https://joy-s-s.github.io/Redmi-Note-14-4G-Custom-ROMs/debloat) |
| `com.miui.hybrid` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33/revisions?short_path=ca7c1e8) [src2](https://reddit.com/r/xiaomi/comments/10jtcx1) |
| `com.miui.hybrid.accessory` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33/revisions?short_path=ca7c1e8) [src2](https://joy-s-s.github.io/Redmi-Note-14-4G-Custom-ROMs/debloat) |
| `com.miui.player` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33/revisions?short_path=ca7c1e8) [src2](https://joy-s-s.github.io/Redmi-Note-14-4G-Custom-ROMs/debloat) |
| `com.miui.powerkeeper` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33/revisions?short_path=ca7c1e8) [src2](https://xdaforums.com/t/xiaomi-notifications-delay-ultimate-fix-miui-hyperos-whatsapp-gmail-etc.4642153) |
| `com.miui.videoplayer` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33/revisions?short_path=ca7c1e8) [src2](https://joy-s-s.github.io/Redmi-Note-14-4G-Custom-ROMs/debloat) |
| `com.miui.yellowpage` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33/revisions?short_path=ca7c1e8) [src2](https://joy-s-s.github.io/Redmi-Note-14-4G-Custom-ROMs/debloat) |
| `com.xiaomi.mipicks` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33/revisions?short_path=ca7c1e8) [src2](https://joy-s-s.github.io/Redmi-Note-14-4G-Custom-ROMs/debloat) |
| `com.android.thememanager` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/KernelTruth/d2a9bbb2a709598aad18cfa1f51b7e49) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.miui.securityadd` | `do_not_touch` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://gist.github.com/KernelTruth/d2a9bbb2a709598aad18cfa1f51b7e49) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.xiaomi.discover` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://reddit.com/r/xiaomi/comments/m9c6v4) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.android.updater` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.google.android.gms.location.history` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/KernelTruth/d2a9bbb2a709598aad18cfa1f51b7e49) [src2](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src3](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.miui.gallery` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xdaforums.com/t/debloating-miui-without-root-access-manual-method.4149707) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://xdaforums.com/t/how-to-remove-bloatware-without-root-access.4350387) |
| `com.xiaomi.simactivate.service` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://gist.github.com/gabeweb/a126aa204c2c08882ed192e16173457c) [src2](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src3](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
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

## Never-Touch / Bootloop Risk Packages (24)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.android.systemui` | 0 | Load-bearing system component affecting Fingerprint / lock screen; do not disable. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33/revisions?short_path=ca7c1e8) [src2](https://joy-s-s.github.io/Redmi-Note-14-4G-Custom-ROMs/debloat) |
| `com.miui.securitycenter` | 2 | Bootloop or brick risk reported; also impacts Xiaomi Find Device / Security Center bootloop lock. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33/revisions?short_path=ca7c1e8) [src2](https://github.com/5ivatej/xiaomi-bloatware-removal) |
| `com.android.contacts` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://joy-s-s.github.io/Redmi-Note-14-4G-Custom-ROMs/debloat) |
| `com.android.mms` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://joy-s-s.github.io/Redmi-Note-14-4G-Custom-ROMs/debloat) |
| `com.android.phone` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://joy-s-s.github.io/Redmi-Note-14-4G-Custom-ROMs/debloat) |
| `com.android.settings` | 0 | Load-bearing system component affecting Settings app access; do not disable. | [src1](https://joy-s-s.github.io/Redmi-Note-14-4G-Custom-ROMs/debloat) |
| `com.lbe.security.miui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33/revisions?short_path=ca7c1e8) |
| `com.miui.fm` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33/revisions?short_path=ca7c1e8) |
| `com.miui.guardprovider` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33/revisions?short_path=ca7c1e8) |
| `com.miui.home` | 0 | Load-bearing system component affecting Home screen / launcher navigation; do not disable. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33/revisions?short_path=ca7c1e8) |
| `com.miui.securityadd` | 1 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://gist.github.com/KernelTruth/d2a9bbb2a709598aad18cfa1f51b7e49) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.android.updater` | 2 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.google.android.gms` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/KernelTruth/d2a9bbb2a709598aad18cfa1f51b7e49) [src2](https://github.com/bellowname/hyperos-debloater) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.google.android.inputmethod.latin` | 0 | Load-bearing system component affecting On-screen keyboard input; do not disable. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://xdaforums.com/t/guide-debloat-remove-stock-miui-apps-without-root-or-bootloader.3875258) [src3](https://xdaforums.com/t/updated-01-15-2026-guide-remove-xiaomi-bloatware-without-root-free-up-storage-boost-performance-privacy.4775646) |
| `com.xiaomi.finddevice` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://gist.github.com/KernelTruth/d2a9bbb2a709598aad18cfa1f51b7e49) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.android.provision` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.android.vending` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) [src2](https://android.stackexchange.com/questions/56620/enable-and-disable-system-apps-via-adb) |
| `com.google.android.partnersetup` | 1 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.google.android.setupwizard` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.miui.global.packageinstaller` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.miui.securitycore` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575) |
| `com.miui.packageinstaller` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) |
| `com.package.name` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://stackoverflow.com/questions/63859597/how-do-i-restore-previously-removed-android-system-app-with-adb) |
| `com.xiaomi.market` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) |

## Structured Procedures (10)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `xiaomi-hyperos-redmi-note-14-adb-disable` | `adb_disable` | Android 11, Android 14, HyperOS 3.0 | `risky` | 5 | 13 | 2026-12-24 |
| `xiaomi-hyperos-redmi-note-14-adb-uninstall-user0` | `adb_uninstall_user0` | unspecified | `conflict_flagged` | 44 | 19 | 2026-12-24 |
| `xiaomi-hyperos-redmi-note-14-ad-telemetry-removal` | `ad_telemetry_removal` | Android 11 | `safe` | 1 | 2 | 2026-12-24 |
| `xiaomi-hyperos-redmi-note-14-launcher-replace` | `launcher_replace` | unspecified | `do_not_touch` | 0 | 1 | 2026-12-24 |
| `xiaomi-hyperos-all-ad-telemetry-removal` | `ad_telemetry_removal` | HyperOS 2 | `caution` | 6 | 6 | 2026-12-23 |
| `xiaomi-hyperos-all-adb-uninstall-user0` | `adb_uninstall_user0` | MIUI 12 | `conflict_flagged` | 29 | 17 | 2026-12-23 |
| `xiaomi-hyperos-all-adb-disable` | `adb_disable` | Android 11, Android 13, Android 15 | `conflict_flagged` | 212 | 58 | 2026-12-23 |
| `xiaomi-hyperos-all-recovery` | `recovery` | unspecified | `caution` | 0 | 0 | 2026-12-23 |
| `xiaomi-hyperos-all-launcher-replace` | `launcher_replace` | HyperOS 2, MIUI 12 | `do_not_touch` | 0 | 2 | 2026-12-23 |
| `xiaomi-hyperos-all-rollback` | `rollback` | Android 13 | `do_not_touch` | 0 | 4 | 2026-12-23 |
