# Nothing Phone

> Back to [index.md](../../index.md) | Platform: `android_generic` | Category: **Phone** | Scope: `nothing_phone`

- **Brand:** nothing
- **Aliases:** Nothing, Nothing OS, CMF Phone, Nothing Phone 2, Nothing Phone 2a, Nothing Phone 3a
- **Firmware families:** Android, Android 14, Android 15
- **Summary counts:** 45 settled-safe · 1 conflict-flagged · 36 do-not-touch · 10 procedures
- **Manual & recovery guide:** [Nothing Phone (2 / 2a / 3a) manual](../manuals/nothing.md) · [Official doc](http://nothing.wiki/download/phone_2a_user_guide.pdf)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (45)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.android.chrome` | 4 | `adb shell pm disable-user --user 0 com.android.chrome` | `adb shell pm enable --user 0 com.android.chrome` |
| `com.android.wallpaper.livepicker` | 3 | `adb shell pm disable-user --user 0 com.android.wallpaper.livepicker` | `adb shell pm enable --user 0 com.android.wallpaper.livepicker` |
| `com.google.android.apps.maps` | 3 | `adb shell pm disable-user --user 0 com.google.android.apps.maps` | `adb shell pm enable --user 0 com.google.android.apps.maps` |
| `com.google.android.music` | 3 | `adb shell pm disable-user --user 0 com.google.android.music` | `adb shell pm enable --user 0 com.google.android.music` |
| `com.google.android.printservice.recommendation` | 3 | `adb shell pm disable-user --user 0 com.google.android.printservice.recommendation` | `adb shell pm enable --user 0 com.google.android.printservice.recommendation` |
| `com.google.android.setupwizard` | 3 | `adb shell pm disable-user --user 0 com.google.android.setupwizard` | `adb shell pm enable --user 0 com.google.android.setupwizard` |
| `com.google.android.tts` | 3 | `adb shell pm disable-user --user 0 com.google.android.tts` | `adb shell pm enable --user 0 com.google.android.tts` |
| `com.google.android.youtube` | 3 | `adb shell pm disable-user --user 0 com.google.android.youtube` | `adb shell pm enable --user 0 com.google.android.youtube` |
| `cn.oneplus.oem` | 2 | `adb shell pm disable-user --user 0 cn.oneplus.oem` | `adb shell pm enable --user 0 cn.oneplus.oem` |
| `com.android.bookmarkprovider` | 2 | `adb shell pm disable-user --user 0 com.android.bookmarkprovider` | `adb shell pm enable --user 0 com.android.bookmarkprovider` |
| `com.android.dreams.basic` | 2 | `adb shell pm disable-user --user 0 com.android.dreams.basic` | `adb shell pm enable --user 0 com.android.dreams.basic` |
| `com.android.stk` | 2 | `adb shell pm disable-user --user 0 com.android.stk` | `adb shell pm enable --user 0 com.android.stk` |
| `com.android.wallpaperbackup` | 2 | `adb shell pm disable-user --user 0 com.android.wallpaperbackup` | `adb shell pm enable --user 0 com.android.wallpaperbackup` |
| `com.dsl.ant.server` | 2 | `adb shell pm disable-user --user 0 com.dsl.ant.server` | `adb shell pm enable --user 0 com.dsl.ant.server` |
| `com.example.rftuner` | 2 | `adb shell pm disable-user --user 0 com.example.rftuner` | `adb shell pm enable --user 0 com.example.rftuner` |
| `com.example.wifirftest` | 2 | `adb shell pm disable-user --user 0 com.example.wifirftest` | `adb shell pm enable --user 0 com.example.wifirftest` |
| `com.facebook.services` | 2 | `adb shell pm disable-user --user 0 com.facebook.services` | `adb shell pm enable --user 0 com.facebook.services` |
| `com.facebook.system` | 2 | `adb shell pm disable-user --user 0 com.facebook.system` | `adb shell pm enable --user 0 com.facebook.system` |
| `com.fingerprints.fingerprintsensortest` | 2 | `adb shell pm disable-user --user 0 com.fingerprints.fingerprintsensortest` | `adb shell pm enable --user 0 com.fingerprints.fingerprintsensortest` |
| `com.google.android.apps.docs` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.docs` | `adb shell pm enable --user 0 com.google.android.apps.docs` |
| `com.google.android.apps.photos` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.photos` | `adb shell pm enable --user 0 com.google.android.apps.photos` |
| `com.google.android.calendar` | 2 | `adb shell pm disable-user --user 0 com.google.android.calendar` | `adb shell pm enable --user 0 com.google.android.calendar` |
| `com.google.android.marvin.talkback` | 2 | `adb shell pm disable-user --user 0 com.google.android.marvin.talkback` | `adb shell pm enable --user 0 com.google.android.marvin.talkback` |
| `com.google.android.projection.gearhead` | 2 | `adb shell pm disable-user --user 0 com.google.android.projection.gearhead` | `adb shell pm enable --user 0 com.google.android.projection.gearhead` |
| `com.oem.autotest` | 2 | `adb shell pm disable-user --user 0 com.oem.autotest` | `adb shell pm enable --user 0 com.oem.autotest` |
| `com.oem.logkitsdservice` | 2 | `adb shell pm disable-user --user 0 com.oem.logkitsdservice` | `adb shell pm enable --user 0 com.oem.logkitsdservice` |
| `com.oneplus.bttestmode` | 2 | `adb shell pm disable-user --user 0 com.oneplus.bttestmode` | `adb shell pm enable --user 0 com.oneplus.bttestmode` |
| `com.oneplus.card` | 2 | `adb shell pm disable-user --user 0 com.oneplus.card` | `adb shell pm enable --user 0 com.oneplus.card` |
| `com.oneplus.opbugreportlite` | 2 | `adb shell pm disable-user --user 0 com.oneplus.opbugreportlite` | `adb shell pm enable --user 0 com.oneplus.opbugreportlite` |
| `com.qualcomm.uimremoteclient` | 2 | `adb shell pm disable-user --user 0 com.qualcomm.uimremoteclient` | `adb shell pm enable --user 0 com.qualcomm.uimremoteclient` |
| `com.samsung.android.game.gamehome` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.game.gamehome` | `adb shell pm enable --user 0 com.samsung.android.game.gamehome` |
| `com.samsung.android.game.gametools` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.game.gametools` | `adb shell pm enable --user 0 com.samsung.android.game.gametools` |
| `com.samsung.android.stickercenter` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.stickercenter` | `adb shell pm enable --user 0 com.samsung.android.stickercenter` |
| `com.samsung.android.themestore` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.themestore` | `adb shell pm enable --user 0 com.samsung.android.themestore` |
| `com.sec.android.app.chromecustomizations` | 2 | `adb shell pm disable-user --user 0 com.sec.android.app.chromecustomizations` | `adb shell pm enable --user 0 com.sec.android.app.chromecustomizations` |
| `com.wapi.wapicertmanage` | 2 | `adb shell pm disable-user --user 0 com.wapi.wapicertmanage` | `adb shell pm enable --user 0 com.wapi.wapicertmanage` |
| `de.axelspringer.yana.zeropage` | 2 | `adb shell pm disable-user --user 0 de.axelspringer.yana.zeropage` | `adb shell pm enable --user 0 de.axelspringer.yana.zeropage` |
| `net.oneplus.commonlogtool` | 2 | `adb shell pm disable-user --user 0 net.oneplus.commonlogtool` | `adb shell pm enable --user 0 net.oneplus.commonlogtool` |
| `com.baidu.input` | 2 | `adb shell pm disable-user --user 0 com.baidu.input` | `adb shell pm enable --user 0 com.baidu.input` |
| `com.coloros.assistantscreen` | 2 | `adb shell pm disable-user --user 0 com.coloros.assistantscreen` | `adb shell pm enable --user 0 com.coloros.assistantscreen` |

_Showing top 40 of 45. Query `data/grabb.db` or use MCP tool `get_verified_procedure` for the full list._

## Conflict-Flagged Packages — Sources Disagree (1)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.tcl.ttvs` | `risky` | Caution: may affect Wi-Fi / network connectivity, Settings app access depending on firmware. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) [src2](https://github.com/gathin23/cleanyourtv/tree/main/examples) |

## Never-Touch / Bootloop Risk Packages (36)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.android.vending` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://gist.github.com/StoneLabs/965105bd07f2f2f5a3ac658e6f0f61f8) [src2](https://xdaforums.com/t/non-root-debloat-samsung-a40-disable-uninstall-180-packages.4566977) |
| `com.google.android.gms` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/non-root-debloat-samsung-a40-disable-uninstall-180-packages.4566977) |
| `com.google.android.gsf` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/non-root-debloat-samsung-a40-disable-uninstall-180-packages.4566977) |
| `com.google.android.partnersetup` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/non-root-debloat-samsung-a40-disable-uninstall-180-packages.4566977) |
| `com.google.android.tungsten.setupwraith` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity, Home screen / launcher navigation; do not disable. | [src1](https://reddit.com/r/androidtv/comments/12rya0t) |
| `com.android.settings` | 0 | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://byteslip.org/tutorials/android-debloat-quarantine-pm-disable-adb) [src2](https://mysystemapp.com/guides/restore-a-disabled-system-app) |
| `android.display` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) |
| `com.alira.info` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/gathin23/cleanyourtv/issues/1951) |
| `com.amazon.aria` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.storm.lightning.services` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.storm.lightning.tutorial` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.tcomm` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.tv.launcher` | 0 | Load-bearing system component affecting Home screen / launcher navigation, Remote control / voice assistant; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) |
| `com.android.htmlviewer` | 1 | Bootloop or brick risk reported; also impacts On-screen keyboard input. | [src1](https://xda-developers.com/universal-android-debloater-update-debloat-list-new-features) |
| `com.android.location.fused` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/how-to-get-out-of-a-bootloop.4412875) |
| `com.android.systemui` | 0 | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://byteslip.org/tutorials/android-debloat-quarantine-pm-disable-adb) |
| `com.carrier.stub` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://byteslip.org/tutorials/android-debloat-quarantine-pm-disable-adb) |
| `com.coloros.athena` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity; do not disable. | [src1](https://github.com/oshekharo/debloater-enhanced) |
| `com.coocaa.sky.ccapi` | 0 | Load-bearing system component affecting Home screen / launcher navigation, Notifications or system gestures; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/tree/main/examples) |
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

## Structured Procedures (10)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `android-generic-nothing-phone-adb-uninstall-user0` | `adb_uninstall_user0` | Android 10, Android 11, Android TV 10 | `conflict_flagged` | 223 | 24 | 2026-12-24 |
| `android-generic-nothing-phone-launcher-replace` | `launcher_replace` | Android 11, Android TV 10 | `risky` | 7 | 5 | 2026-12-24 |
| `android-generic-nothing-phone-ad-telemetry-removal` | `ad_telemetry_removal` | Android 11 | `safe` | 1 | 0 | 2026-12-24 |
| `android-generic-all-adb-disable` | `adb_disable` | Android 12, Android 13, Android 15 | `safe` | 18 | 12 | 2026-12-24 |
| `android-generic-all-ad-telemetry-removal` | `ad_telemetry_removal` | ColorOS 14, ColorOS 16, HyperOS 3 | `safe` | 3 | 0 | 2026-12-24 |
| `android-generic-all-adb-uninstall-user0` | `adb_uninstall_user0` | Android 10, Android 13, Android 14 | `safe` | 50 | 1 | 2026-12-24 |
| `android-generic-all-ota-block` | `ota_block` | Android 10 | `safe` | 1 | 0 | 2026-12-24 |
| `android-generic-all-launcher-replace` | `launcher_replace` | unspecified | `do_not_touch` | 0 | 2 | 2026-12-24 |
| `android-generic-all-recovery` | `recovery` | Fire OS 7, Google TV 12 | `do_not_touch` | 0 | 5 | 2026-12-23 |
| `android-generic-all-rollback` | `rollback` | HyperOS 3 | `do_not_touch` | 0 | 1 | 2026-12-24 |
