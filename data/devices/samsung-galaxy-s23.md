# Samsung Galaxy S23

> Back to [index.md](../../index.md) | Platform: `samsung_oneui` | Category: **Phone** | Scope: `samsung_galaxy_s23`

- **Brand:** samsung
- **Aliases:** Galaxy S23, S23
- **Firmware families:** One UI
- **Summary counts:** 12 settled-safe · 26 conflict-flagged · 31 do-not-touch · 8 procedures
- **Manual & recovery guide:** [Samsung Galaxy S23 manual](../manuals/samsung.md) · [Official doc](https://images.samsung.com/is/content/samsung/assets/fr/support/warranty/refurbished-devices-information-warranty/s23-series-sm-s91x-um-eu-uu-eng-rev-1-1-240417.pdf)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (12)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.facebook.services` | 6 | `adb shell pm disable-user --user 0 com.facebook.services` | `adb shell pm enable --user 0 com.facebook.services` |
| `com.facebook.system` | 4 | `adb shell pm disable-user --user 0 com.facebook.system` | `adb shell pm enable --user 0 com.facebook.system` |
| `com.google.android.youtube` | 3 | `adb shell pm disable-user --user 0 com.google.android.youtube` | `adb shell pm enable --user 0 com.google.android.youtube` |
| `com.samsung.android.bixby.service` | 3 | `adb shell pm disable-user --user 0 com.samsung.android.bixby.service` | `adb shell pm enable --user 0 com.samsung.android.bixby.service` |
| `com.xiaomi.mipicks` | 3 | `adb shell pm disable-user --user 0 com.xiaomi.mipicks` | `adb shell pm enable --user 0 com.xiaomi.mipicks` |
| `com.heytap.cloud` | 2 | `adb shell pm disable-user --user 0 com.heytap.cloud` | `adb shell pm enable --user 0 com.heytap.cloud` |
| `com.heytap.usercenter` | 2 | `adb shell pm disable-user --user 0 com.heytap.usercenter` | `adb shell pm enable --user 0 com.heytap.usercenter` |
| `com.mi.globalbrowser` | 2 | `adb shell pm disable-user --user 0 com.mi.globalbrowser` | `adb shell pm enable --user 0 com.mi.globalbrowser` |
| `com.miui.miservice` | 2 | `adb shell pm disable-user --user 0 com.miui.miservice` | `adb shell pm enable --user 0 com.miui.miservice` |
| `com.redteamobile.roaming` | 2 | `adb shell pm disable-user --user 0 com.redteamobile.roaming` | `adb shell pm enable --user 0 com.redteamobile.roaming` |
| `com.sec.android.soagent` | 2 | `adb shell pm disable-user --user 0 com.sec.android.soagent` | `adb shell pm enable --user 0 com.sec.android.soagent` |
| `com.sec.spp.push` | 2 | `adb shell pm disable-user --user 0 com.sec.spp.push` | `adb shell pm enable --user 0 com.sec.spp.push` |

## Conflict-Flagged Packages — Sources Disagree (26)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.microsoft.skydrive` | `risky` | Reported breakage: Remote control / voice assistant. | [src1](https://reddit.com/r/samsung/comments/rzhz13) [src2](https://adbtoolkit.com/tutorials/how-to-debloat-samsung-galaxy) [src3](https://xdaforums.com/t/definitive-oneui-guide-tweaks-optimization-privacy.4685716) |
| `com.miui.analytics` | `risky` | Reported breakage: Notifications or system gestures. | [src1](https://adbtoolkit.com/blog/best-android-debloat-package-list-2026) [src2](https://gist.github.com/itachi-re/6a8751814be39b4cf455dd64efe8d21b) [src3](https://adbtoolkit.com/tools/bloatware-database) |
| `com.miui.msa.global` | `risky` | Reported breakage: Notifications or system gestures. | [src1](https://adbtoolkit.com/blog/best-android-debloat-package-list-2026) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://gist.github.com/itachi-re/6a8751814be39b4cf455dd64efe8d21b) |
| `com.google.android.apps.tachyon` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://gist.github.com/itachi-re/6a8751814be39b4cf455dd64efe8d21b) [src2](https://reddit.com/r/samsung/comments/rzhz13) [src3](https://xdaforums.com/t/definitive-oneui-guide-tweaks-optimization-privacy.4685716) |
| `com.miui.daemon` | `risky` | Reported breakage: Notifications or system gestures. | [src1](https://adbtoolkit.com/blog/best-android-debloat-package-list-2026) [src2](https://adbtoolkit.com/tools/bloatware-database) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.player` | `risky` | Reported breakage: Notifications or system gestures. | [src1](https://adbtoolkit.com/blog/best-android-debloat-package-list-2026) [src2](https://adbtoolkit.com/tools/bloatware-database) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.videoplayer` | `risky` | Reported breakage: Notifications or system gestures. | [src1](https://adbtoolkit.com/blog/best-android-debloat-package-list-2026) [src2](https://adbtoolkit.com/tools/bloatware-database) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.samsung.android.app.omcagent` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://reddit.com/r/samsung/comments/rzhz13) [src2](https://xdaforums.com/t/definitive-oneui-guide-tweaks-optimization-privacy.4685716) [src3](https://r2.community.samsung.com/t5/Galaxy-S/Debloat-Your-Samsung-Galaxy-Device-Safely-Using-ADB/td-p/22637215) |
| `com.sec.android.app.sbrowser` | `risky` | Reported breakage: Wi-Fi / network connectivity. | [src1](https://reddit.com/r/samsung/comments/rzhz13) [src2](https://adbtoolkit.com/blog/best-android-debloat-package-list-2026) [src3](https://adbtoolkit.com/tools/bloatware-database) |
| `com.android.chrome` | `risky` | Reported feature breakage or app crashes after disabling. | [src1](https://reddit.com/r/samsung/comments/rzhz13) [src2](https://xdaforums.com/t/definitive-oneui-guide-tweaks-optimization-privacy.4685716) |
| `com.google.android.apps.restore` | `risky` | Reported feature breakage or app crashes after disabling. | [src1](https://reddit.com/r/samsung/comments/rzhz13) [src2](https://github.com/willie169/samsung-android-debloat-list) |
| `com.google.android.setupwizard` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://github.com/willie169/samsung-android-debloat-list) |
| `com.google.audio.hearing.visualization.accessibility.scribe` | `risky` | Reported breakage: Notifications or system gestures. | [src1](https://reddit.com/r/samsung/comments/rzhz13) [src2](https://xdaforums.com/t/definitive-oneui-guide-tweaks-optimization-privacy.4685716) |
| `com.linkedin.android` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://adbtoolkit.com/tutorials/how-to-debloat-samsung-galaxy) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.bugreport` | `risky` | Reported breakage: Notifications or system gestures. | [src1](https://adbtoolkit.com/blog/best-android-debloat-package-list-2026) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.samsung.android.app.reminder` | `risky` | Reported feature breakage or app crashes after disabling. | [src1](https://reddit.com/r/samsung/comments/rzhz13) [src2](https://xdaforums.com/t/definitive-oneui-guide-tweaks-optimization-privacy.4685716) |
| `com.samsung.android.aremoji` | `risky` | Reported feature breakage or app crashes after disabling. | [src1](https://reddit.com/r/samsung/comments/rzhz13) [src2](https://xdaforums.com/t/definitive-oneui-guide-tweaks-optimization-privacy.4685716) |
| `com.samsung.android.coldwalletservice` | `risky` | Load-bearing system component affecting Banking apps / Knox / Play Integrity; do not disable. | [src1](https://reddit.com/r/samsung/comments/rzhz13) [src2](https://xdaforums.com/t/definitive-oneui-guide-tweaks-optimization-privacy.4685716) |
| `com.samsung.android.fmm` | `risky` | Reported feature breakage or app crashes after disabling. | [src1](https://github.com/willie169/samsung-android-debloat-list) [src2](https://xdaforums.com/t/definitive-oneui-guide-tweaks-optimization-privacy.4685716) |
| `com.samsung.android.samsungpass` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://adbtoolkit.com/tools/bloatware-database) [src2](https://xdaforums.com/t/definitive-oneui-guide-tweaks-optimization-privacy.4685716) |
| `com.samsung.android.spay` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://gist.github.com/itachi-re/6a8751814be39b4cf455dd64efe8d21b) [src2](https://adbtoolkit.com/tools/bloatware-database) |
| `com.samsung.android.themestore` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://gist.github.com/itachi-re/6a8751814be39b4cf455dd64efe8d21b) [src2](https://xdaforums.com/t/definitive-oneui-guide-tweaks-optimization-privacy.4685716) |
| `com.samsung.sdm` | `risky` | Caution: may affect Settings app access depending on firmware. | [src1](https://gist.github.com/jackblk/27ae042363c9ea543cd1f444a3068068) [src2](https://xdaforums.com/t/adb-disable-update-temporarily-to-avoid-more-security-restrictions.4448353) |
| `com.sec.android.app.chromecustomizations` | `risky` | Reported feature breakage or app crashes after disabling. | [src1](https://reddit.com/r/samsung/comments/rzhz13) [src2](https://xdaforums.com/t/definitive-oneui-guide-tweaks-optimization-privacy.4685716) |
| `com.sec.android.app.myfiles` | `risky` | Reported breakage: Settings app access. | [src1](https://github.com/willie169/samsung-android-debloat-list) [src2](https://github.com/olivierluethy/samsung-debloat-adb) |
| `com.sec.android.app.samsungapps` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://reddit.com/r/samsung/comments/rzhz13) [src2](https://xdaforums.com/t/definitive-oneui-guide-tweaks-optimization-privacy.4685716) |

## Never-Touch / Bootloop Risk Packages (31)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.osp.app.signin` | 0 | Load-bearing system component affecting On-screen keyboard input; do not disable. | [src1](https://xdaforums.com/t/just-another-debloating-script-for-s23-family.4708165) |
| `com.swiftkey.swiftkeyconfigurator` | 0 | Load-bearing system component affecting On-screen keyboard input; do not disable. | [src1](https://xdaforums.com/t/just-another-debloating-script-for-s23-family.4708165) |
| `com.touchtype.swiftkey` | 0 | Load-bearing system component affecting On-screen keyboard input; do not disable. | [src1](https://xdaforums.com/t/just-another-debloating-script-for-s23-family.4708165) |
| `com.android.settings` | 0 | Reported breakage: Settings app access. | [src1](https://github.com/willie169/samsung-android-debloat-list) [src2](https://adbtoolkit.com/tools/bloatware-database) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.android.systemui` | 1 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://adbtoolkit.com/tools/bloatware-database) [src2](https://adbtoolkit.com/tutorials/how-to-debloat-samsung-galaxy) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.google.android.gms` | 0 | Load-bearing system component affecting Notifications or system gestures; do not disable. | [src1](https://gist.github.com/itachi-re/6a8751814be39b4cf455dd64efe8d21b) [src2](https://adbtoolkit.com/tools/bloatware-database) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.sec.android.app.launcher` | 0 | Load-bearing system component affecting Home screen / launcher navigation; do not disable. | [src1](https://gist.github.com/itachi-re/6a8751814be39b4cf455dd64efe8d21b) [src2](https://github.com/olivierluethy/samsung-debloat-adb) [src3](https://github.com/willie169/samsung-android-debloat-list) |
| `com.android.vending` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://gist.github.com/itachi-re/6a8751814be39b4cf455dd64efe8d21b) [src2](https://android.stackexchange.com/questions/56620/enable-and-disable-system-apps-via-adb) |
| `com.google.android.setupwizard` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://github.com/willie169/samsung-android-debloat-list) |
| `com.samsung.android.incallui` | 1 | Load-bearing system component affecting Home screen / launcher navigation; do not disable. | [src1](https://gist.github.com/itachi-re/6a8751814be39b4cf455dd64efe8d21b) [src2](https://adbtoolkit.com/tutorials/how-to-debloat-samsung-galaxy) |
| `com.android.incallui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://adbtoolkit.com/tools/bloatware-database) |
| `com.android.phone` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity; do not disable. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.android.provision` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.android.updater` | 1 | Bootloop or brick risk reported; also impacts System OTA updates. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.google.android.partnersetup` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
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
| `com.samsung.android.intellivoiceservice` | 1 | Bootloop or brick risk reported; also impacts Remote control / voice assistant, Banking apps / Knox / Play Integrity. | [src1](https://github.com/itxjobe/samsungdebloat) |
| `com.samsung.android.kgclient` | 0 | Load-bearing system component affecting Banking apps / Knox / Play Integrity; do not disable. | [src1](https://reddit.com/r/samsung/comments/rzhz13) |
| `com.xiaomi.account` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.xiaomi.discover` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.xiaomi.finddevice` | 0 | Load-bearing system component affecting Settings app access; do not disable. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.xiaomi.xmsf` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |

## Structured Procedures (8)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `samsung-oneui-samsung-galaxy-s23-adb-uninstall-user0` | `adb_uninstall_user0` | One UI 8.5 | `risky` | 3 | 0 | 2026-12-24 |
| `samsung-oneui-samsung-galaxy-s23-adb-disable` | `adb_disable` | Android 15, One UI 8.5 | `conflict_flagged` | 6 | 3 | 2026-12-24 |
| `samsung-oneui-all-launcher-replace` | `launcher_replace` | Android 11, Android 16 | `conflict_flagged` | 2 | 4 | 2026-12-23 |
| `samsung-oneui-all-adb-disable` | `adb_disable` | One UI 8 | `conflict_flagged` | 2 | 3 | 2026-12-24 |
| `samsung-oneui-all-recovery` | `recovery` | unspecified | `caution` | 0 | 0 | 2026-12-23 |
| `samsung-oneui-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 11, One UI 4.0 | `conflict_flagged` | 12 | 4 | 2026-12-23 |
| `samsung-oneui-all-adb-uninstall-user0` | `adb_uninstall_user0` | One UI 8 | `do_not_touch` | 0 | 1 | 2026-12-24 |
| `samsung-oneui-all-rollback` | `rollback` | Android 13 | `do_not_touch` | 0 | 3 | 2026-12-23 |
