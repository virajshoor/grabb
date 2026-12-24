# Huawei Phone

> Back to [index.md](../../index.md) | Platform: `android_generic` | Category: **Phone** | Scope: `huawei_phone`

- **Brand:** huawei
- **Aliases:** Huawei, EMUI, HarmonyOS
- **Firmware families:** Android
- **Summary counts:** 9 settled-safe · 9 conflict-flagged · 38 do-not-touch · 10 procedures
- **Manual & recovery guide:** [Huawei (EMUI / HarmonyOS) manual](../manuals/huawei.md)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (9)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.huawei.android.hsf` | 2 | `adb shell pm disable-user --user 0 com.huawei.android.hsf` | `adb shell pm enable --user 0 com.huawei.android.hsf` |
| `com.huawei.phoneservice` | 2 | `adb shell pm disable-user --user 0 com.huawei.phoneservice` | `adb shell pm enable --user 0 com.huawei.phoneservice` |
| `com.baidu.input` | 2 | `adb shell pm disable-user --user 0 com.baidu.input` | `adb shell pm enable --user 0 com.baidu.input` |
| `com.coloros.assistantscreen` | 2 | `adb shell pm disable-user --user 0 com.coloros.assistantscreen` | `adb shell pm enable --user 0 com.coloros.assistantscreen` |
| `com.coloros.codebook` | 2 | `adb shell pm disable-user --user 0 com.coloros.codebook` | `adb shell pm enable --user 0 com.coloros.codebook` |
| `com.coloros.video` | 2 | `adb shell pm disable-user --user 0 com.coloros.video` | `adb shell pm enable --user 0 com.coloros.video` |
| `com.heytap.browser` | 2 | `adb shell pm disable-user --user 0 com.heytap.browser` | `adb shell pm enable --user 0 com.heytap.browser` |
| `com.heytap.pictorial` | 2 | `adb shell pm disable-user --user 0 com.heytap.pictorial` | `adb shell pm enable --user 0 com.heytap.pictorial` |
| `com.oplus.appdetail` | 2 | `adb shell pm disable-user --user 0 com.oplus.appdetail` | `adb shell pm enable --user 0 com.oplus.appdetail` |

## Conflict-Flagged Packages — Sources Disagree (9)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.hisi.mapcon` | `risky` | Caution: may affect Wi-Fi / network connectivity, Remote control / voice assistant depending on firmware. | [src1](https://github.com/jayvialv/universally_detox/blob/main/Huawei.sh) [src2](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-12-debloater-debloat-safe-to-remove-crap-system-apps.4567991) |
| `com.huawei.android.internal.app` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://github.com/jayvialv/universally_detox/blob/main/Huawei.sh) [src2](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-12-debloater-debloat-safe-to-remove-crap-system-apps.4567991) |
| `com.huawei.game.kitserver` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://github.com/jayvialv/universally_detox/blob/main/Huawei.sh) [src2](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-12-debloater-debloat-safe-to-remove-crap-system-apps.4567991) |
| `com.huawei.gameassistant` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://github.com/jayvialv/universally_detox/blob/main/Huawei.sh) [src2](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-12-debloater-debloat-safe-to-remove-crap-system-apps.4567991) |
| `com.huawei.hwid` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/jayvialv/universally_detox/blob/main/Huawei.sh) [src2](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-12-debloater-debloat-safe-to-remove-crap-system-apps.4567991) |
| `com.huawei.systemmanager` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://github.com/jayvialv/universally_detox/blob/main/Huawei.sh) [src2](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-12-debloater-debloat-safe-to-remove-crap-system-apps.4567991) |
| `com.huawei.vassistant` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://github.com/jayvialv/universally_detox/blob/main/Huawei.sh) [src2](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-12-debloater-debloat-safe-to-remove-crap-system-apps.4567991) |
| `com.facebook.katana` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/pixelcode01/uibloatwareregistry) [src2](https://xdaforums.com/t/list-of-apks-safe-to-debloat.4457873) |
| `com.tcl.ttvs` | `risky` | Caution: may affect Wi-Fi / network connectivity, Settings app access depending on firmware. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) [src2](https://github.com/gathin23/cleanyourtv/tree/main/examples) |

## Never-Touch / Bootloop Risk Packages (38)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.huawei.android.internal.app` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://github.com/jayvialv/universally_detox/blob/main/Huawei.sh) [src2](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-12-debloater-debloat-safe-to-remove-crap-system-apps.4567991) |
| `com.huawei.systemmanager` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://github.com/jayvialv/universally_detox/blob/main/Huawei.sh) [src2](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-12-debloater-debloat-safe-to-remove-crap-system-apps.4567991) |
| `com.android.settings` | 0 | Load-bearing system component affecting Settings app access; do not disable. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-12-debloater-debloat-safe-to-remove-crap-system-apps.4567991) |
| `com.android.systemui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-12-debloater-debloat-safe-to-remove-crap-system-apps.4567991) |
| `com.android.vending` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-12-debloater-debloat-safe-to-remove-crap-system-apps.4567991) |
| `com.google.android.gms` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-12-debloater-debloat-safe-to-remove-crap-system-apps.4567991) |
| `com.google.android.gsf` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-12-debloater-debloat-safe-to-remove-crap-system-apps.4567991) |
| `com.google.android.partnersetup` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-12-debloater-debloat-safe-to-remove-crap-system-apps.4567991) |
| `com.google.android.webview` | 0 | Load-bearing system component affecting In-app web views and sign-in screens; do not disable. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-12-debloater-debloat-safe-to-remove-crap-system-apps.4567991) |
| `com.google.android.tungsten.setupwraith` | 0 | Load-bearing system component affecting Home screen / launcher navigation; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) [src2](https://github.com/gathin23/cleanyourtv/tree/main/examples) [src3](https://github.com/veronezz/cleanyourtv-) |
| `android.display` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) |
| `com.alira.info` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/gathin23/cleanyourtv/issues/1951) |
| `com.amazon.aria` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.storm.lightning.services` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.storm.lightning.tutorial` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.tcomm` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.tv.launcher` | 0 | Load-bearing system component affecting Home screen / launcher navigation, Remote control / voice assistant; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) |
| `com.carrier.stub` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://byteslip.org/tutorials/android-debloat-quarantine-pm-disable-adb) |
| `com.coloros.athena` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity; do not disable. | [src1](https://github.com/oshekharo/debloater-enhanced) |
| `com.coocaa.sky.ccapi` | 0 | Load-bearing system component affecting Home screen / launcher navigation, Notifications or system gestures; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/tree/main/examples) |
| `com.google.android.apps.tv.launcherx` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) |
| `com.haier.activeuser` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/gathin23/cleanyourtv/issues/1951) |
| `com.heytap.quicksearchbox` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-coloros-16-oneplus-china-rom-safe-debloat-list-alternatives.4794165) |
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
| `com.yunos.advert.service` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/gathin23/cleanyourtv/issues/1951) |

## Structured Procedures (10)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `android-generic-huawei-phone-adb-disable` | `adb_disable` | EMUI 10, EMUI 11, EMUI 12 | `safe` | 201 | 57 | 2026-12-24 |
| `android-generic-huawei-phone-launcher-replace` | `launcher_replace` | EMUI 12 | `safe` | 1 | 0 | 2026-12-24 |
| `android-generic-huawei-phone-rollback` | `rollback` | EMUI 11 | `caution` | 0 | 0 | 2026-12-24 |
| `android-generic-all-adb-disable` | `adb_disable` | Android 12, Android 13, Android 15 | `safe` | 18 | 12 | 2026-12-24 |
| `android-generic-all-ad-telemetry-removal` | `ad_telemetry_removal` | ColorOS 14, ColorOS 16, HyperOS 3 | `safe` | 3 | 0 | 2026-12-24 |
| `android-generic-all-adb-uninstall-user0` | `adb_uninstall_user0` | Android 10, Android 13, Android 14 | `safe` | 50 | 1 | 2026-12-24 |
| `android-generic-all-ota-block` | `ota_block` | Android 10 | `safe` | 1 | 0 | 2026-12-24 |
| `android-generic-all-launcher-replace` | `launcher_replace` | unspecified | `do_not_touch` | 0 | 2 | 2026-12-24 |
| `android-generic-all-recovery` | `recovery` | Fire OS 7, Google TV 12 | `do_not_touch` | 0 | 5 | 2026-12-23 |
| `android-generic-all-rollback` | `rollback` | HyperOS 3 | `do_not_touch` | 0 | 1 | 2026-12-24 |
