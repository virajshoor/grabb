# Samsung Galaxy A55

> Back to [index.md](../../index.md) | Platform: `samsung_oneui` | Category: **Phone** | Scope: `samsung_galaxy_a55`

- **Brand:** samsung
- **Aliases:** Galaxy A55, A55
- **Firmware families:** One UI
- **Summary counts:** 9 settled-safe · 9 conflict-flagged · 24 do-not-touch · 9 procedures
- **Manual & recovery guide:** [Samsung Galaxy A55 5G manual](../manuals/samsung.md) · [Official doc](https://manuals.plus/asin/B0CYHZ11CM.pdf)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (9)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.facebook.katana` | 4 | `adb shell pm disable-user --user 0 com.facebook.katana` | `adb shell pm enable --user 0 com.facebook.katana` |
| `com.samsung.android.bixby.service` | 3 | `adb shell pm disable-user --user 0 com.samsung.android.bixby.service` | `adb shell pm enable --user 0 com.samsung.android.bixby.service` |
| `com.xiaomi.mipicks` | 3 | `adb shell pm disable-user --user 0 com.xiaomi.mipicks` | `adb shell pm enable --user 0 com.xiaomi.mipicks` |
| `com.heytap.cloud` | 2 | `adb shell pm disable-user --user 0 com.heytap.cloud` | `adb shell pm enable --user 0 com.heytap.cloud` |
| `com.heytap.quicksearchbox` | 2 | `adb shell pm disable-user --user 0 com.heytap.quicksearchbox` | `adb shell pm enable --user 0 com.heytap.quicksearchbox` |
| `com.heytap.usercenter` | 2 | `adb shell pm disable-user --user 0 com.heytap.usercenter` | `adb shell pm enable --user 0 com.heytap.usercenter` |
| `com.mi.globalbrowser` | 2 | `adb shell pm disable-user --user 0 com.mi.globalbrowser` | `adb shell pm enable --user 0 com.mi.globalbrowser` |
| `com.miui.miservice` | 2 | `adb shell pm disable-user --user 0 com.miui.miservice` | `adb shell pm enable --user 0 com.miui.miservice` |
| `com.redteamobile.roaming` | 2 | `adb shell pm disable-user --user 0 com.redteamobile.roaming` | `adb shell pm enable --user 0 com.redteamobile.roaming` |

## Conflict-Flagged Packages — Sources Disagree (9)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.miui.analytics` | `risky` | Reported breakage: Notifications or system gestures. | [src1](https://adbtoolkit.com/blog/best-android-debloat-package-list-2026) [src2](https://gist.github.com/itachi-re/6a8751814be39b4cf455dd64efe8d21b) [src3](https://adbtoolkit.com/tools/bloatware-database) |
| `com.miui.msa.global` | `risky` | Reported breakage: Notifications or system gestures. | [src1](https://adbtoolkit.com/blog/best-android-debloat-package-list-2026) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://gist.github.com/itachi-re/6a8751814be39b4cf455dd64efe8d21b) |
| `com.miui.daemon` | `risky` | Reported breakage: Notifications or system gestures. | [src1](https://adbtoolkit.com/blog/best-android-debloat-package-list-2026) [src2](https://adbtoolkit.com/tools/bloatware-database) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.player` | `risky` | Reported breakage: Notifications or system gestures. | [src1](https://adbtoolkit.com/blog/best-android-debloat-package-list-2026) [src2](https://adbtoolkit.com/tools/bloatware-database) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.videoplayer` | `risky` | Reported breakage: Notifications or system gestures. | [src1](https://adbtoolkit.com/blog/best-android-debloat-package-list-2026) [src2](https://adbtoolkit.com/tools/bloatware-database) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.linkedin.android` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://adbtoolkit.com/tutorials/how-to-debloat-samsung-galaxy) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.bugreport` | `risky` | Reported breakage: Notifications or system gestures. | [src1](https://adbtoolkit.com/blog/best-android-debloat-package-list-2026) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.samsung.android.spay` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://gist.github.com/itachi-re/6a8751814be39b4cf455dd64efe8d21b) [src2](https://adbtoolkit.com/tools/bloatware-database) |
| `com.samsung.sdm` | `risky` | Caution: may affect Settings app access depending on firmware. | [src1](https://gist.github.com/jackblk/27ae042363c9ea543cd1f444a3068068) [src2](https://xdaforums.com/t/adb-disable-update-temporarily-to-avoid-more-security-restrictions.4448353) |

## Never-Touch / Bootloop Risk Packages (24)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.android.settings` | 0 | Load-bearing system component affecting Settings app access; do not disable. | [src1](https://xdaforums.com/t/which-default-bloatware-packages-can-be-safely-removed-via-adb-on-a54-5g.4653245) |
| `com.android.systemui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/which-default-bloatware-packages-can-be-safely-removed-via-adb-on-a54-5g.4653245) |
| `com.android.vending` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://xdaforums.com/t/which-default-bloatware-packages-can-be-safely-removed-via-adb-on-a54-5g.4653245) |
| `com.google.android.gms` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/which-default-bloatware-packages-can-be-safely-removed-via-adb-on-a54-5g.4653245) |
| `com.google.android.gsf` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/which-default-bloatware-packages-can-be-safely-removed-via-adb-on-a54-5g.4653245) |
| `com.google.android.partnersetup` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/which-default-bloatware-packages-can-be-safely-removed-via-adb-on-a54-5g.4653245) |
| `com.google.android.webview` | 0 | Load-bearing system component affecting In-app web views and sign-in screens; do not disable. | [src1](https://xdaforums.com/t/which-default-bloatware-packages-can-be-safely-removed-via-adb-on-a54-5g.4653245) |
| `com.android.incallui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://adbtoolkit.com/tools/bloatware-database) |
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

## Structured Procedures (9)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `samsung-oneui-samsung-galaxy-a55-launcher-replace` | `launcher_replace` | unspecified | `safe` | 1 | 1 | 2026-12-23 |
| `samsung-oneui-samsung-galaxy-a55-ad-telemetry-removal` | `ad_telemetry_removal` | unspecified | `safe` | 1 | 0 | 2026-12-23 |
| `samsung-oneui-samsung-galaxy-a55-adb-disable` | `adb_disable` | unspecified | `conflict_flagged` | 367 | 44 | 2026-12-23 |
| `samsung-oneui-all-adb-uninstall-user0` | `adb_uninstall_user0` | One UI 4.0, One UI 6 | `conflict_flagged` | 12 | 0 | 2026-12-23 |
| `samsung-oneui-all-launcher-replace` | `launcher_replace` | Android 11, Android 16 | `conflict_flagged` | 2 | 4 | 2026-12-23 |
| `samsung-oneui-all-recovery` | `recovery` | unspecified | `caution` | 0 | 0 | 2026-12-23 |
| `samsung-oneui-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 11, One UI 4.0 | `conflict_flagged` | 13 | 3 | 2026-12-23 |
| `samsung-oneui-all-adb-disable` | `adb_disable` | Android 11, Android 15, Android 16 | `conflict_flagged` | 69 | 34 | 2026-12-23 |
| `samsung-oneui-all-rollback` | `rollback` | Android 13 | `do_not_touch` | 0 | 3 | 2026-12-23 |
