# OnePlus Phone

> Back to [index.md](../../index.md) | Platform: `android_generic` | Category: **Phone** | Scope: `oneplus_phone`

- **Brand:** oneplus
- **Aliases:** OnePlus, OxygenOS, OnePlus 12, OnePlus 13, OnePlus Nord, OnePlus 12R
- **Firmware families:** Android, Android 14, Android 15
- **Summary counts:** 52 settled-safe · 10 conflict-flagged · 36 do-not-touch · 11 procedures
- **Manual & recovery guide:** [OnePlus (12 / 13 Series) manual](../manuals/oneplus.md) · [Official doc](https://service.oneplus.com/content/dam/support/user-manuals/common/OnePlus_7T_User_Manual_EN.pdf)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (52)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.google.android.apps.wellbeing` | 4 | `adb shell pm disable-user --user 0 com.google.android.apps.wellbeing` | `adb shell pm enable --user 0 com.google.android.apps.wellbeing` |
| `com.oneplus.membership` | 4 | `adb shell pm disable-user --user 0 com.oneplus.membership` | `adb shell pm enable --user 0 com.oneplus.membership` |
| `com.android.chrome` | 3 | `adb shell pm disable-user --user 0 com.android.chrome` | `adb shell pm enable --user 0 com.android.chrome` |
| `com.facebook.services` | 3 | `adb shell pm disable-user --user 0 com.facebook.services` | `adb shell pm enable --user 0 com.facebook.services` |
| `com.facebook.system` | 3 | `adb shell pm disable-user --user 0 com.facebook.system` | `adb shell pm enable --user 0 com.facebook.system` |
| `com.google.android.apps.subscriptions.red` | 3 | `adb shell pm disable-user --user 0 com.google.android.apps.subscriptions.red` | `adb shell pm enable --user 0 com.google.android.apps.subscriptions.red` |
| `com.google.android.apps.walletnfcrel` | 3 | `adb shell pm disable-user --user 0 com.google.android.apps.walletnfcrel` | `adb shell pm enable --user 0 com.google.android.apps.walletnfcrel` |
| `com.google.android.gms.location.history` | 3 | `adb shell pm disable-user --user 0 com.google.android.gms.location.history` | `adb shell pm enable --user 0 com.google.android.gms.location.history` |
| `com.google.android.marvin.talkback` | 3 | `adb shell pm disable-user --user 0 com.google.android.marvin.talkback` | `adb shell pm enable --user 0 com.google.android.marvin.talkback` |
| `com.heytap.cloud` | 3 | `adb shell pm disable-user --user 0 com.heytap.cloud` | `adb shell pm enable --user 0 com.heytap.cloud` |
| `com.oplus.cosa` | 3 | `adb shell pm disable-user --user 0 com.oplus.cosa` | `adb shell pm enable --user 0 com.oplus.cosa` |
| `com.android.apps.tag` | 2 | `adb shell pm disable-user --user 0 com.android.apps.tag` | `adb shell pm enable --user 0 com.android.apps.tag` |
| `com.android.bluetoothmidiservice` | 2 | `adb shell pm disable-user --user 0 com.android.bluetoothmidiservice` | `adb shell pm enable --user 0 com.android.bluetoothmidiservice` |
| `com.android.bookmarkprovider` | 2 | `adb shell pm disable-user --user 0 com.android.bookmarkprovider` | `adb shell pm enable --user 0 com.android.bookmarkprovider` |
| `com.android.calllogbackup` | 2 | `adb shell pm disable-user --user 0 com.android.calllogbackup` | `adb shell pm enable --user 0 com.android.calllogbackup` |
| `com.android.dreams.basic` | 2 | `adb shell pm disable-user --user 0 com.android.dreams.basic` | `adb shell pm enable --user 0 com.android.dreams.basic` |
| `com.android.dynsystem` | 2 | `adb shell pm disable-user --user 0 com.android.dynsystem` | `adb shell pm enable --user 0 com.android.dynsystem` |
| `com.android.exchange` | 2 | `adb shell pm disable-user --user 0 com.android.exchange` | `adb shell pm enable --user 0 com.android.exchange` |
| `com.android.managedprovisioning` | 2 | `adb shell pm disable-user --user 0 com.android.managedprovisioning` | `adb shell pm enable --user 0 com.android.managedprovisioning` |
| `com.android.soundrecorder` | 2 | `adb shell pm disable-user --user 0 com.android.soundrecorder` | `adb shell pm enable --user 0 com.android.soundrecorder` |
| `com.android.stk` | 2 | `adb shell pm disable-user --user 0 com.android.stk` | `adb shell pm enable --user 0 com.android.stk` |
| `com.google.android.apps.googleassistant` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.googleassistant` | `adb shell pm enable --user 0 com.google.android.apps.googleassistant` |
| `com.google.android.apps.maps` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.maps` | `adb shell pm enable --user 0 com.google.android.apps.maps` |
| `com.google.android.apps.photos` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.photos` | `adb shell pm enable --user 0 com.google.android.apps.photos` |
| `com.google.android.as` | 2 | `adb shell pm disable-user --user 0 com.google.android.as` | `adb shell pm enable --user 0 com.google.android.as` |
| `com.google.android.calendar` | 2 | `adb shell pm disable-user --user 0 com.google.android.calendar` | `adb shell pm enable --user 0 com.google.android.calendar` |
| `com.google.android.printservice.recommendation` | 2 | `adb shell pm disable-user --user 0 com.google.android.printservice.recommendation` | `adb shell pm enable --user 0 com.google.android.printservice.recommendation` |
| `com.google.android.projection.gearhead` | 2 | `adb shell pm disable-user --user 0 com.google.android.projection.gearhead` | `adb shell pm enable --user 0 com.google.android.projection.gearhead` |
| `com.google.android.setupwizard` | 2 | `adb shell pm disable-user --user 0 com.google.android.setupwizard` | `adb shell pm enable --user 0 com.google.android.setupwizard` |
| `com.google.android.youtube` | 2 | `adb shell pm disable-user --user 0 com.google.android.youtube` | `adb shell pm enable --user 0 com.google.android.youtube` |
| `com.google.ar.core` | 2 | `adb shell pm disable-user --user 0 com.google.ar.core` | `adb shell pm enable --user 0 com.google.ar.core` |
| `com.google.ar.lens` | 2 | `adb shell pm disable-user --user 0 com.google.ar.lens` | `adb shell pm enable --user 0 com.google.ar.lens` |
| `com.heytap.accessory` | 2 | `adb shell pm disable-user --user 0 com.heytap.accessory` | `adb shell pm enable --user 0 com.heytap.accessory` |
| `com.oneplus.account` | 2 | `adb shell pm disable-user --user 0 com.oneplus.account` | `adb shell pm enable --user 0 com.oneplus.account` |
| `com.oneplus.filemanager` | 2 | `adb shell pm disable-user --user 0 com.oneplus.filemanager` | `adb shell pm enable --user 0 com.oneplus.filemanager` |
| `com.oneplus.opwlb` | 2 | `adb shell pm disable-user --user 0 com.oneplus.opwlb` | `adb shell pm enable --user 0 com.oneplus.opwlb` |
| `com.oplus.cast` | 2 | `adb shell pm disable-user --user 0 com.oplus.cast` | `adb shell pm enable --user 0 com.oplus.cast` |
| `com.oplus.games` | 2 | `adb shell pm disable-user --user 0 com.oplus.games` | `adb shell pm enable --user 0 com.oplus.games` |
| `com.oplus.healthservice` | 2 | `adb shell pm disable-user --user 0 com.oplus.healthservice` | `adb shell pm enable --user 0 com.oplus.healthservice` |
| `com.oplus.omoji` | 2 | `adb shell pm disable-user --user 0 com.oplus.omoji` | `adb shell pm enable --user 0 com.oplus.omoji` |

_Showing top 40 of 52. Query `data/grabb.db` or use MCP tool `get_verified_procedure` for the full list._

## Conflict-Flagged Packages — Sources Disagree (10)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.oplus.logkit` | `risky` | Caution: may affect System OTA updates depending on firmware. | [src1](https://github.com/amolvbharambe/public-toolkit-op15-revamp) [src2](https://gist.github.com/Gromina/e6e7193b41bd78342973473456c4e5f4) [src3](https://reddit.com/r/oneplus/comments/tv5ehz) |
| `com.oplus.sauhelper` | `risky` | Caution: may affect System OTA updates depending on firmware. | [src1](https://github.com/pikatchu2k3/oneplus-oxygenos-debloat) [src2](https://xdaforums.com/t/adb-debloat-oos-14-0-0-850-2024-09-07-v1-1-extreme-debloat-your-oneplus-12.4676798) [src3](https://reddit.com/r/oneplus/comments/tv5ehz) |
| `com.google.android.apps.restore` | `risky` | Caution: may affect Settings app access depending on firmware. | [src1](https://gist.github.com/Gromina/e6e7193b41bd78342973473456c4e5f4) [src2](https://reddit.com/r/oneplus/comments/tv5ehz) |
| `com.oplus.aod` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://gist.github.com/Gromina/e6e7193b41bd78342973473456c4e5f4) [src2](https://reddit.com/r/oneplus/comments/tv5ehz) |
| `com.oplus.location` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://gist.github.com/Gromina/e6e7193b41bd78342973473456c4e5f4) [src2](https://reddit.com/r/oneplus/comments/tv5ehz) |
| `com.oplus.locationproxy` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://gist.github.com/Gromina/e6e7193b41bd78342973473456c4e5f4) [src2](https://reddit.com/r/oneplus/comments/tv5ehz) |
| `com.oplus.smartengine` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://gist.github.com/Gromina/e6e7193b41bd78342973473456c4e5f4) [src2](https://xdaforums.com/t/safe-debloat-script-for-oneplus-oplus-devices-main-device-friendly.4784138) |
| `com.oplus.statistics.rom` | `risky` | Caution: may affect System OTA updates depending on firmware. | [src1](https://github.com/amolvbharambe/public-toolkit-op15-revamp) [src2](https://gist.github.com/Gromina/e6e7193b41bd78342973473456c4e5f4) |
| `com.qualcomm.qti.modemtestmode` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://gist.github.com/Gromina/e6e7193b41bd78342973473456c4e5f4) [src2](https://reddit.com/r/oneplus/comments/tv5ehz) |
| `com.tcl.ttvs` | `risky` | Caution: may affect Wi-Fi / network connectivity, Settings app access depending on firmware. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) [src2](https://github.com/gathin23/cleanyourtv/tree/main/examples) |

## Never-Touch / Bootloop Risk Packages (36)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.google.android.partnersetup` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/Gromina/e6e7193b41bd78342973473456c4e5f4) |
| `com.google.android.webview` | 0 | Load-bearing system component affecting In-app web views and sign-in screens; do not disable. | [src1](https://reddit.com/r/oneplus/comments/tv5ehz) |
| `com.google.android.tungsten.setupwraith` | 0 | Load-bearing system component affecting Home screen / launcher navigation; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) [src2](https://github.com/gathin23/cleanyourtv/tree/main/examples) [src3](https://github.com/veronezz/cleanyourtv-) |
| `com.android.settings` | 0 | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://byteslip.org/tutorials/android-debloat-quarantine-pm-disable-adb) [src2](https://mysystemapp.com/guides/restore-a-disabled-system-app) |
| `com.android.vending` | 0 | Load-bearing system component affecting Settings app access, Banking apps / Knox / Play Integrity; do not disable. | [src1](https://github.com/osm0sis/playintegrityfork) [src2](https://mysystemapp.com/guides/restore-a-disabled-system-app) |
| `android.display` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) |
| `com.alira.info` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/gathin23/cleanyourtv/issues/1951) |
| `com.amazon.aria` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.storm.lightning.services` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.storm.lightning.tutorial` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.tcomm` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.tv.launcher` | 0 | Load-bearing system component affecting Home screen / launcher navigation, Remote control / voice assistant; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) |
| `com.android.htmlviewer` | 1 | Bootloop or brick risk reported; also impacts On-screen keyboard input. | [src1](https://xda-developers.com/universal-android-debloater-update-debloat-list-new-features) |
| `com.android.systemui` | 0 | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://byteslip.org/tutorials/android-debloat-quarantine-pm-disable-adb) |
| `com.carrier.stub` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://byteslip.org/tutorials/android-debloat-quarantine-pm-disable-adb) |
| `com.coloros.athena` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity; do not disable. | [src1](https://github.com/oshekharo/debloater-enhanced) |
| `com.coocaa.sky.ccapi` | 0 | Load-bearing system component affecting Home screen / launcher navigation, Notifications or system gestures; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/tree/main/examples) |
| `com.google.android.apps.tv.launcherx` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) |
| `com.google.android.gms` | 0 | Load-bearing system component affecting Settings app access, App store / updates; do not disable. | [src1](https://github.com/osm0sis/playintegrityfork) |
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
| `com.yunos.tv.remoteassistant` | 0 | Load-bearing system component affecting Remote control / voice assistant; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/issues/1951) |
| `com.yunos.tvmgr` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/gathin23/cleanyourtv/issues/1951) |

## Structured Procedures (11)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `android-generic-oneplus-phone-adb-disable` | `adb_disable` | Android 12, OxygenOS 15 | `safe` | 5 | 2 | 2026-12-24 |
| `android-generic-oneplus-phone-ad-telemetry-removal` | `ad_telemetry_removal` | Android 14 | `conflict_flagged` | 5 | 0 | 2026-12-24 |
| `android-generic-oneplus-phone-adb-uninstall-user0` | `adb_uninstall_user0` | Android 12, Android 15, Android 16 | `conflict_flagged` | 214 | 27 | 2026-12-24 |
| `android-generic-oneplus-phone-ota-block` | `ota_block` | Android 14, Android 16 | `do_not_touch` | 0 | 1 | 2026-12-24 |
| `android-generic-all-adb-disable` | `adb_disable` | Android 12, Android 13, Android 15 | `safe` | 18 | 12 | 2026-12-24 |
| `android-generic-all-ad-telemetry-removal` | `ad_telemetry_removal` | ColorOS 14, ColorOS 16, HyperOS 3 | `safe` | 3 | 0 | 2026-12-24 |
| `android-generic-all-adb-uninstall-user0` | `adb_uninstall_user0` | Android 10, Android 13, Android 14 | `safe` | 50 | 1 | 2026-12-24 |
| `android-generic-all-ota-block` | `ota_block` | Android 10 | `safe` | 1 | 0 | 2026-12-24 |
| `android-generic-all-launcher-replace` | `launcher_replace` | unspecified | `do_not_touch` | 0 | 2 | 2026-12-24 |
| `android-generic-all-recovery` | `recovery` | Fire OS 7, Google TV 12 | `do_not_touch` | 0 | 5 | 2026-12-23 |
| `android-generic-all-rollback` | `rollback` | HyperOS 3 | `do_not_touch` | 0 | 1 | 2026-12-24 |
