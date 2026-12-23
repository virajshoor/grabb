# MIUI 14

> Back to [index.md](../../index.md) | Platform: `xiaomi_hyperos` | Category: **Phone** | Scope: `miui_14`

- **Brand:** xiaomi
- **Aliases:** MIUI14
- **Firmware families:** MIUI 14
- **Summary counts:** 22 settled-safe · 8 conflict-flagged · 18 do-not-touch · 8 procedures

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (22)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.miui.analytics` | 2 | `adb shell pm disable-user --user 0 com.miui.analytics` | `adb shell pm enable --user 0 com.miui.analytics` |
| `com.android.browser` | 4 | `adb shell pm disable-user --user 0 com.android.browser` | `adb shell pm enable --user 0 com.android.browser` |
| `com.android.deskclock` | 3 | `adb shell pm disable-user --user 0 com.android.deskclock` | `adb shell pm enable --user 0 com.android.deskclock` |
| `com.mipay.wallet.id` | 3 | `adb shell pm disable-user --user 0 com.mipay.wallet.id` | `adb shell pm enable --user 0 com.mipay.wallet.id` |
| `com.miui.screenrecorder` | 3 | `adb shell pm disable-user --user 0 com.miui.screenrecorder` | `adb shell pm enable --user 0 com.miui.screenrecorder` |
| `com.xiaomi.calendar` | 3 | `adb shell pm disable-user --user 0 com.xiaomi.calendar` | `adb shell pm enable --user 0 com.xiaomi.calendar` |
| `com.xiaomi.scanner` | 3 | `adb shell pm disable-user --user 0 com.xiaomi.scanner` | `adb shell pm enable --user 0 com.xiaomi.scanner` |
| `com.android.cellbroadcastreceiver` | 2 | `adb shell pm disable-user --user 0 com.android.cellbroadcastreceiver` | `adb shell pm enable --user 0 com.android.cellbroadcastreceiver` |
| `com.android.cellbroadcastreceiver.overlay.common` | 2 | `adb shell pm disable-user --user 0 com.android.cellbroadcastreceiver.overlay.common` | `adb shell pm enable --user 0 com.android.cellbroadcastreceiver.overlay.common` |
| `com.android.providers.downloads.ui` | 2 | `adb shell pm disable-user --user 0 com.android.providers.downloads.ui` | `adb shell pm enable --user 0 com.android.providers.downloads.ui` |
| `com.android.statementservice` | 2 | `adb shell pm disable-user --user 0 com.android.statementservice` | `adb shell pm enable --user 0 com.android.statementservice` |
| `com.google.android.music` | 2 | `adb shell pm disable-user --user 0 com.google.android.music` | `adb shell pm enable --user 0 com.google.android.music` |
| `com.google.ar.lens` | 2 | `adb shell pm disable-user --user 0 com.google.ar.lens` | `adb shell pm enable --user 0 com.google.ar.lens` |
| `com.mi.global.shop` | 2 | `adb shell pm disable-user --user 0 com.mi.global.shop` | `adb shell pm enable --user 0 com.mi.global.shop` |
| `com.mi.health` | 2 | `adb shell pm disable-user --user 0 com.mi.health` | `adb shell pm enable --user 0 com.mi.health` |
| `com.mi.webkit.core` | 2 | `adb shell pm disable-user --user 0 com.mi.webkit.core` | `adb shell pm enable --user 0 com.mi.webkit.core` |
| `com.miui.calculator` | 2 | `adb shell pm disable-user --user 0 com.miui.calculator` | `adb shell pm enable --user 0 com.miui.calculator` |
| `com.miui.userguide` | 2 | `adb shell pm disable-user --user 0 com.miui.userguide` | `adb shell pm enable --user 0 com.miui.userguide` |
| `com.sohu.inputmethod.sogou.xiaomi` | 2 | `adb shell pm disable-user --user 0 com.sohu.inputmethod.sogou.xiaomi` | `adb shell pm enable --user 0 com.sohu.inputmethod.sogou.xiaomi` |
| `com.xiaomi.gamecenter.sdk.service` | 2 | `adb shell pm disable-user --user 0 com.xiaomi.gamecenter.sdk.service` | `adb shell pm enable --user 0 com.xiaomi.gamecenter.sdk.service` |
| `com.xiaomi.micloud.sdk` | 2 | `adb shell pm disable-user --user 0 com.xiaomi.micloud.sdk` | `adb shell pm enable --user 0 com.xiaomi.micloud.sdk` |
| `com.xiaomi.migameservice` | 2 | `adb shell pm disable-user --user 0 com.xiaomi.migameservice` | `adb shell pm enable --user 0 com.xiaomi.migameservice` |

## Conflict-Flagged Packages — Sources Disagree (8)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.miui.securitycenter` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://gist.github.com/KernelTruth/d2a9bbb2a709598aad18cfa1f51b7e49) [src3](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33) |
| `com.miui.gallery` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xdaforums.com/t/debloating-miui-without-root-access-manual-method.4149707) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://xdaforums.com/t/how-to-remove-bloatware-without-root-access.4350387) |
| `com.xiaomi.xmsf` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://github.com/ghostersk/android-debloat-poco) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) |
| `com.mi.android.globallauncher` | `risky` | Caution: may affect Home screen / launcher navigation depending on firmware. | [src1](https://xdaforums.com/t/how-to-remove-bloatware-without-root-access.4350387) [src2](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) |
| `com.mi.android.globalminusscreen` | `risky` | Reported breakage: Settings app access, Home screen / launcher navigation. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://xdaforums.com/t/how-to-remove-bloatware-without-root-access.4350387) |
| `com.miui.audiomonitor` | `risky` | Caution: may affect Banking apps / Knox / Play Integrity depending on firmware. | [src1](https://xdaforums.com/t/how-to-remove-bloatware-without-root-access.4350387) [src2](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) |
| `com.miui.voicetrigger` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://github.com/finas/hyperos-telemetry-audit/blob/main/docs/mitigation-and-debloat.md) [src2](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) |
| `com.netflix.partner.activation` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xdaforums.com/t/updated-01-15-2026-guide-remove-xiaomi-bloatware-without-root-free-up-storage-boost-performance-privacy.4775646) |

## Never-Touch / Bootloop Risk Packages (18)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.android.vending` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575/page-3) |
| `com.google.android.partnersetup` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/tutorial-miui-14-bloatware-removal-list.4584575/page-3) |
| `com.miui.securitycenter` | 5 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://gist.github.com/KernelTruth/d2a9bbb2a709598aad18cfa1f51b7e49) [src3](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33) |
| `com.google.android.gms` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/KernelTruth/d2a9bbb2a709598aad18cfa1f51b7e49) [src2](https://github.com/bellowname/hyperos-debloater) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.google.android.inputmethod.latin` | 0 | Load-bearing system component affecting On-screen keyboard input; do not disable. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://xdaforums.com/t/guide-debloat-remove-stock-miui-apps-without-root-or-bootloader.3875258) [src3](https://xdaforums.com/t/updated-01-15-2026-guide-remove-xiaomi-bloatware-without-root-free-up-storage-boost-performance-privacy.4775646) |
| `com.lbe.security.miui` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.home` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.xiaomi.finddevice` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://gist.github.com/KernelTruth/d2a9bbb2a709598aad18cfa1f51b7e49) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.xiaomi.xmsf` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://github.com/ghostersk/android-debloat-poco) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) |
| `com.android.systemui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.guardprovider` | 2 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) [src2](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33) |
| `com.miui.powerkeeper` | 1 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.android.contacts` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) |
| `com.android.phone` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity; do not disable. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.android.settings` | 0 | Load-bearing system component affecting Settings app access; do not disable. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.packageinstaller` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) |
| `com.package.name` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://stackoverflow.com/questions/63859597/how-do-i-restore-previously-removed-android-system-app-with-adb) |
| `com.xiaomi.market` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/KernelTruth/739cc34245be9654d0a654cf2d93e6ff) |

## Structured Procedures (8)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `xiaomi-hyperos-miui-14-ad-telemetry-removal` | `ad_telemetry_removal` | unspecified | `safe` | 1 | 0 | 2026-12-23 |
| `xiaomi-hyperos-miui-14-adb-disable` | `adb_disable` | MIUI 14 | `conflict_flagged` | 167 | 22 | 2026-12-23 |
| `xiaomi-hyperos-all-ad-telemetry-removal` | `ad_telemetry_removal` | HyperOS 2 | `caution` | 8 | 4 | 2026-12-23 |
| `xiaomi-hyperos-all-adb-disable` | `adb_disable` | Android 11, Android 13, Android 15 | `conflict_flagged` | 231 | 39 | 2026-12-23 |
| `xiaomi-hyperos-all-adb-uninstall-user0` | `adb_uninstall_user0` | MIUI 12 | `conflict_flagged` | 40 | 6 | 2026-12-23 |
| `xiaomi-hyperos-all-recovery` | `recovery` | unspecified | `caution` | 0 | 0 | 2026-12-23 |
| `xiaomi-hyperos-all-launcher-replace` | `launcher_replace` | HyperOS 2, MIUI 12 | `do_not_touch` | 0 | 2 | 2026-12-23 |
| `xiaomi-hyperos-all-rollback` | `rollback` | Android 13 | `do_not_touch` | 0 | 4 | 2026-12-23 |
