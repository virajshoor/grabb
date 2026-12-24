# Realme UI

> Back to [index.md](../../index.md) | Platform: `android_generic` | Category: **Phone** | Scope: `realme_ui`

- **Brand:** realme
- **Aliases:** Realme, Realme GT, Narzo
- **Firmware families:** Android
- **Summary counts:** 104 settled-safe · 22 conflict-flagged · 39 do-not-touch · 12 procedures
- **Manual & recovery guide:** [Realme UI (GT / Narzo) manual](../manuals/realme.md) · [Official doc](https://image05.realme.net/general/20220112/1641976929466.pdf)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (104)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.android.chrome` | 6 | `adb shell pm disable-user --user 0 com.android.chrome` | `adb shell pm enable --user 0 com.android.chrome` |
| `com.coloros.gamespaceui` | 6 | `adb shell pm disable-user --user 0 com.coloros.gamespaceui` | `adb shell pm enable --user 0 com.coloros.gamespaceui` |
| `com.oppo.market` | 6 | `adb shell pm disable-user --user 0 com.oppo.market` | `adb shell pm enable --user 0 com.oppo.market` |
| `com.coloros.soundrecorder` | 5 | `adb shell pm disable-user --user 0 com.coloros.soundrecorder` | `adb shell pm enable --user 0 com.coloros.soundrecorder` |
| `com.google.android.apps.wellbeing` | 5 | `adb shell pm disable-user --user 0 com.google.android.apps.wellbeing` | `adb shell pm enable --user 0 com.google.android.apps.wellbeing` |
| `com.heytap.music` | 5 | `adb shell pm disable-user --user 0 com.heytap.music` | `adb shell pm enable --user 0 com.heytap.music` |
| `com.android.calllogbackup` | 4 | `adb shell pm disable-user --user 0 com.android.calllogbackup` | `adb shell pm enable --user 0 com.android.calllogbackup` |
| `com.android.cellbroadcastreceiver` | 4 | `adb shell pm disable-user --user 0 com.android.cellbroadcastreceiver` | `adb shell pm enable --user 0 com.android.cellbroadcastreceiver` |
| `com.android.hotwordenrollment.okgoogle` | 4 | `adb shell pm disable-user --user 0 com.android.hotwordenrollment.okgoogle` | `adb shell pm enable --user 0 com.android.hotwordenrollment.okgoogle` |
| `com.android.stk` | 4 | `adb shell pm disable-user --user 0 com.android.stk` | `adb shell pm enable --user 0 com.android.stk` |
| `com.android.wallpaperbackup` | 4 | `adb shell pm disable-user --user 0 com.android.wallpaperbackup` | `adb shell pm enable --user 0 com.android.wallpaperbackup` |
| `com.coloros.assistantscreen` | 4 | `adb shell pm disable-user --user 0 com.coloros.assistantscreen` | `adb shell pm enable --user 0 com.coloros.assistantscreen` |
| `com.coloros.childrenspace` | 4 | `adb shell pm disable-user --user 0 com.coloros.childrenspace` | `adb shell pm enable --user 0 com.coloros.childrenspace` |
| `com.coloros.gamespace` | 4 | `adb shell pm disable-user --user 0 com.coloros.gamespace` | `adb shell pm enable --user 0 com.coloros.gamespace` |
| `com.coloros.healthcheck` | 4 | `adb shell pm disable-user --user 0 com.coloros.healthcheck` | `adb shell pm enable --user 0 com.coloros.healthcheck` |
| `com.coloros.securepay` | 4 | `adb shell pm disable-user --user 0 com.coloros.securepay` | `adb shell pm enable --user 0 com.coloros.securepay` |
| `com.google.android.apps.photos` | 4 | `adb shell pm disable-user --user 0 com.google.android.apps.photos` | `adb shell pm enable --user 0 com.google.android.apps.photos` |
| `com.google.android.calendar` | 4 | `adb shell pm disable-user --user 0 com.google.android.calendar` | `adb shell pm enable --user 0 com.google.android.calendar` |
| `com.google.android.printservice.recommendation` | 4 | `adb shell pm disable-user --user 0 com.google.android.printservice.recommendation` | `adb shell pm enable --user 0 com.google.android.printservice.recommendation` |
| `com.google.android.projection.gearhead` | 4 | `adb shell pm disable-user --user 0 com.google.android.projection.gearhead` | `adb shell pm enable --user 0 com.google.android.projection.gearhead` |
| `com.google.android.tts` | 4 | `adb shell pm disable-user --user 0 com.google.android.tts` | `adb shell pm enable --user 0 com.google.android.tts` |
| `com.google.ar.core` | 4 | `adb shell pm disable-user --user 0 com.google.ar.core` | `adb shell pm enable --user 0 com.google.ar.core` |
| `com.nearme.browser` | 4 | `adb shell pm disable-user --user 0 com.nearme.browser` | `adb shell pm enable --user 0 com.nearme.browser` |
| `com.android.backupconfirm` | 3 | `adb shell pm disable-user --user 0 com.android.backupconfirm` | `adb shell pm enable --user 0 com.android.backupconfirm` |
| `com.android.bluetoothmidiservice` | 3 | `adb shell pm disable-user --user 0 com.android.bluetoothmidiservice` | `adb shell pm enable --user 0 com.android.bluetoothmidiservice` |
| `com.android.cellbroadcastreceiver.overlay.common` | 3 | `adb shell pm disable-user --user 0 com.android.cellbroadcastreceiver.overlay.common` | `adb shell pm enable --user 0 com.android.cellbroadcastreceiver.overlay.common` |
| `com.android.managedprovisioning` | 3 | `adb shell pm disable-user --user 0 com.android.managedprovisioning` | `adb shell pm enable --user 0 com.android.managedprovisioning` |
| `com.android.sharedstoragebackup` | 3 | `adb shell pm disable-user --user 0 com.android.sharedstoragebackup` | `adb shell pm enable --user 0 com.android.sharedstoragebackup` |
| `com.android.statementservice` | 3 | `adb shell pm disable-user --user 0 com.android.statementservice` | `adb shell pm enable --user 0 com.android.statementservice` |
| `com.coloros.bootreg` | 3 | `adb shell pm disable-user --user 0 com.coloros.bootreg` | `adb shell pm enable --user 0 com.coloros.bootreg` |
| `com.coloros.floatassistant` | 3 | `adb shell pm disable-user --user 0 com.coloros.floatassistant` | `adb shell pm enable --user 0 com.coloros.floatassistant` |
| `com.coloros.gallery3d` | 3 | `adb shell pm disable-user --user 0 com.coloros.gallery3d` | `adb shell pm enable --user 0 com.coloros.gallery3d` |
| `com.coloros.ocrscanner` | 3 | `adb shell pm disable-user --user 0 com.coloros.ocrscanner` | `adb shell pm enable --user 0 com.coloros.ocrscanner` |
| `com.coloros.ocrservice` | 3 | `adb shell pm disable-user --user 0 com.coloros.ocrservice` | `adb shell pm enable --user 0 com.coloros.ocrservice` |
| `com.coloros.phonenoareainquire` | 3 | `adb shell pm disable-user --user 0 com.coloros.phonenoareainquire` | `adb shell pm enable --user 0 com.coloros.phonenoareainquire` |
| `com.coloros.pictorial` | 3 | `adb shell pm disable-user --user 0 com.coloros.pictorial` | `adb shell pm enable --user 0 com.coloros.pictorial` |
| `com.coloros.translate.engine` | 3 | `adb shell pm disable-user --user 0 com.coloros.translate.engine` | `adb shell pm enable --user 0 com.coloros.translate.engine` |
| `com.coloros.widget.smallweather` | 3 | `adb shell pm disable-user --user 0 com.coloros.widget.smallweather` | `adb shell pm enable --user 0 com.coloros.widget.smallweather` |
| `com.google.android.marvin.talkback` | 3 | `adb shell pm disable-user --user 0 com.google.android.marvin.talkback` | `adb shell pm enable --user 0 com.google.android.marvin.talkback` |
| `com.google.android.music` | 3 | `adb shell pm disable-user --user 0 com.google.android.music` | `adb shell pm enable --user 0 com.google.android.music` |

_Showing top 40 of 104. Query `data/grabb.db` or use MCP tool `get_verified_procedure` for the full list._

## Conflict-Flagged Packages — Sources Disagree (22)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.coloros.weather2` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/2023-11-20-remove-system-apps-using-adb.4115531) [src2](https://xdaforums.com/t/2023-11-20-remove-system-apps-using-adb.4115531/page-3) [src3](https://reddit.com/r/realme/comments/re0o2y) |
| `com.coloros.weather.service` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/nehar-shinz/realmeuidebloatlist) [src2](https://xdaforums.com/t/2023-11-20-remove-system-apps-using-adb.4115531) [src3](https://xdaforums.com/t/2023-11-20-remove-system-apps-using-adb.4115531/page-3) |
| `com.heytap.themestore` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/nehar-shinz/realmeuidebloatlist) [src2](https://xdaforums.com/t/2023-11-20-remove-system-apps-using-adb.4115531/page-3) [src3](https://xdaforums.com/t/debloat-disable-system-apps.4169163) |
| `com.coloros.onekeylockscreen` | `risky` | Caution: may affect Wi-Fi / network connectivity, Chromecast / casting depending on firmware. | [src1](https://github.com/abhis699/realmeui-debloater/blob/main/debloat.bat) [src2](https://xdaforums.com/t/guide-eu-in-rom-realme-ui-debloat-list.4084795) [src3](https://xdaforums.com/t/guide-eu-in-rom-realme-ui-debloat-list.4084795/page-2) |
| `com.facebook.katana` | `risky` | Caution: may affect Wi-Fi / network connectivity, Chromecast / casting depending on firmware. | [src1](https://github.com/abhis699/realmeui-debloater/blob/main/debloat.bat) [src2](https://xdaforums.com/t/guide-eu-in-rom-realme-ui-debloat-list.4084795) [src3](https://xdaforums.com/t/guide-eu-in-rom-realme-ui-debloat-list.4084795/page-2) |
| `com.google.android.apps.magazines` | `risky` | Caution: may affect Wi-Fi / network connectivity, Chromecast / casting depending on firmware. | [src1](https://github.com/abhis699/realmeui-debloater/blob/main/debloat.bat) [src2](https://xdaforums.com/t/guide-eu-in-rom-realme-ui-debloat-list.4084795) [src3](https://xdaforums.com/t/guide-eu-in-rom-realme-ui-debloat-list.4084795/page-2) |
| `com.google.android.apps.nbu.files` | `risky` | Caution: may affect Wi-Fi / network connectivity, Chromecast / casting depending on firmware. | [src1](https://github.com/abhis699/realmeui-debloater/blob/main/debloat.bat) [src2](https://xdaforums.com/t/debloat-disable-system-apps.4169163) [src3](https://reddit.com/r/realme/comments/q9b0r4) |
| `com.android.inputdevices` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/realme/comments/12cgfbt) [src2](https://xdaforums.com/t/debloat-disable-system-apps.4169163) |
| `com.coloros.logkit` | `risky` | Caution: may affect Wi-Fi / network connectivity, Chromecast / casting depending on firmware. | [src1](https://github.com/abhis699/realmeui-debloater/blob/main/debloat.bat) [src2](https://xdaforums.com/t/debloat-disable-system-apps.4169163) |
| `com.coloros.oppomultiapp` | `risky` | Reported breakage: Home screen / launcher navigation. | [src1](https://xdaforums.com/t/guide-eu-in-rom-realme-ui-debloat-list.4084795/page-2) [src2](https://xdaforums.com/t/guide-eu-in-rom-realme-ui-debloat-list.4084795) |
| `com.glance.internet` | `risky` | Caution: may affect Wi-Fi / network connectivity, Chromecast / casting depending on firmware. | [src1](https://github.com/abhis699/realmeui-debloater/blob/main/debloat.bat) [src2](https://github.com/nehar-shinz/realmeuidebloatlist) |
| `com.google.android.apps.podcasts` | `risky` | Caution: may affect Wi-Fi / network connectivity, Chromecast / casting depending on firmware. | [src1](https://github.com/abhis699/realmeui-debloater/blob/main/debloat.bat) [src2](https://xdaforums.com/t/debloat-disable-system-apps.4169163) |
| `com.google.android.apps.tachyon` | `risky` | Caution: may affect Wi-Fi / network connectivity, Chromecast / casting depending on firmware. | [src1](https://github.com/abhis699/realmeui-debloater/blob/main/debloat.bat) [src2](https://xdaforums.com/t/guide-eu-in-rom-realme-ui-debloat-list.4084795) |
| `com.heytap.synergy` | `risky` | Caution: may affect Wi-Fi / network connectivity, Chromecast / casting depending on firmware. | [src1](https://github.com/abhis699/realmeui-debloater/blob/main/debloat.bat) [src2](https://reddit.com/r/realme/comments/q9b0r4) |
| `com.netflix.mediaclient` | `risky` | Caution: may affect Wi-Fi / network connectivity, Chromecast / casting depending on firmware. | [src1](https://github.com/abhis699/realmeui-debloater/blob/main/debloat.bat) [src2](https://xdaforums.com/t/2023-11-20-remove-system-apps-using-adb.4115531/page-3) |
| `com.netflix.partner.activation` | `risky` | Caution: may affect Wi-Fi / network connectivity, Chromecast / casting depending on firmware. | [src1](https://github.com/abhis699/realmeui-debloater/blob/main/debloat.bat) [src2](https://xdaforums.com/t/2023-11-20-remove-system-apps-using-adb.4115531/page-3) |
| `com.oplus.crashbox` | `risky` | Caution: may affect Wi-Fi / network connectivity, Chromecast / casting depending on firmware. | [src1](https://github.com/abhis699/realmeui-debloater/blob/main/debloat.bat) [src2](https://xdaforums.com/t/debloat-disable-system-apps.4169163) |
| `com.oplus.onetrace` | `risky` | Caution: may affect Wi-Fi / network connectivity, Chromecast / casting depending on firmware. | [src1](https://github.com/abhis699/realmeui-debloater/blob/main/debloat.bat) [src2](https://xdaforums.com/t/debloat-disable-system-apps.4169163) |
| `com.realme.wellbeing` | `risky` | Caution: may affect Wi-Fi / network connectivity, Chromecast / casting depending on firmware. | [src1](https://github.com/abhis699/realmeui-debloater/blob/main/debloat.bat) [src2](https://xdaforums.com/t/debloat-disable-system-apps.4169163) |
| `com.realmecomm.app` | `risky` | Caution: may affect Wi-Fi / network connectivity, Chromecast / casting depending on firmware. | [src1](https://github.com/abhis699/realmeui-debloater/blob/main/debloat.bat) [src2](https://github.com/nehar-shinz/realmeuidebloatlist) |
| `com.realmestore.app` | `risky` | Caution: may affect Wi-Fi / network connectivity, Chromecast / casting depending on firmware. | [src1](https://github.com/abhis699/realmeui-debloater/blob/main/debloat.bat) [src2](https://github.com/nehar-shinz/realmeuidebloatlist) |
| `com.tcl.ttvs` | `risky` | Caution: may affect Wi-Fi / network connectivity, Settings app access depending on firmware. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) [src2](https://github.com/gathin23/cleanyourtv/tree/main/examples) |

## Never-Touch / Bootloop Risk Packages (39)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.google.android.partnersetup` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/adb-list-realme-debloat-applications-disabling-no-root.3991565) [src2](https://xdaforums.com/t/debloat-disable-system-apps.4169163) [src3](https://xdaforums.com/t/guide-eu-in-rom-realme-ui-debloat-list.4084795) |
| `com.android.inputdevices` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/realme/comments/12cgfbt) [src2](https://xdaforums.com/t/debloat-disable-system-apps.4169163) |
| `com.coloros.safecenter` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/2023-11-20-remove-system-apps-using-adb.4115531) [src2](https://xdaforums.com/t/2023-11-20-remove-system-apps-using-adb.4115531/page-3) |
| `com.coloros.weatheros.service` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/2023-11-20-remove-system-apps-using-adb.4115531) [src2](https://xdaforums.com/t/2023-11-20-remove-system-apps-using-adb.4115531/page-3) |
| `com.heytap.appplatform` | 1 | Bootloop or brick risk reported; also impacts System OTA updates. | [src1](https://reddit.com/r/realme/comments/w12bbk) |
| `com.oplus.appplatform` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/realme/comments/w12bbk) |
| `com.oplus.deepthinker` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/realme/comments/w12bbk) |
| `com.google.android.tungsten.setupwraith` | 0 | Load-bearing system component affecting Home screen / launcher navigation; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) [src2](https://github.com/gathin23/cleanyourtv/tree/main/examples) [src3](https://github.com/veronezz/cleanyourtv-) |
| `com.android.vending` | 0 | Load-bearing system component affecting Settings app access, Banking apps / Knox / Play Integrity; do not disable. | [src1](https://github.com/osm0sis/playintegrityfork) [src2](https://mysystemapp.com/guides/restore-a-disabled-system-app) |
| `android.display` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) |
| `com.alira.info` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/gathin23/cleanyourtv/issues/1951) |
| `com.amazon.aria` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.storm.lightning.services` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.storm.lightning.tutorial` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.tcomm` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://reddit.com/r/firetv/comments/16xkiy2) |
| `com.amazon.tv.launcher` | 0 | Load-bearing system component affecting Home screen / launcher navigation, Remote control / voice assistant; do not disable. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) |
| `com.android.location.fused` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/how-to-get-out-of-a-bootloop.4412875) |
| `com.android.systemui` | 0 | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://byteslip.org/tutorials/android-debloat-quarantine-pm-disable-adb) |
| `com.carrier.stub` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://byteslip.org/tutorials/android-debloat-quarantine-pm-disable-adb) |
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

## Structured Procedures (12)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `android-generic-realme-ui-adb-disable` | `adb_disable` | Android 11, OriginOS 3, Realme UI 4.0 | `caution` | 53 | 21 | 2026-12-24 |
| `android-generic-realme-ui-ad-telemetry-removal` | `ad_telemetry_removal` | unspecified | `caution` | 1 | 0 | 2026-12-24 |
| `android-generic-realme-ui-ota-block` | `ota_block` | Android 11, Realme UI 4.0 | `safe` | 1 | 2 | 2026-12-24 |
| `android-generic-realme-ui-rollback` | `rollback` | Android 11 | `caution` | 0 | 0 | 2026-12-24 |
| `android-generic-realme-ui-adb-uninstall-user0` | `adb_uninstall_user0` | Android 11 | `conflict_flagged` | 204 | 25 | 2026-12-24 |
| `android-generic-all-adb-disable` | `adb_disable` | Android 12, Android 13, Android 15 | `safe` | 18 | 12 | 2026-12-24 |
| `android-generic-all-ad-telemetry-removal` | `ad_telemetry_removal` | ColorOS 14, ColorOS 16, HyperOS 3 | `safe` | 3 | 0 | 2026-12-24 |
| `android-generic-all-adb-uninstall-user0` | `adb_uninstall_user0` | Android 10, Android 13, Android 14 | `safe` | 50 | 1 | 2026-12-24 |
| `android-generic-all-ota-block` | `ota_block` | Android 10 | `safe` | 1 | 0 | 2026-12-24 |
| `android-generic-all-launcher-replace` | `launcher_replace` | unspecified | `do_not_touch` | 0 | 2 | 2026-12-24 |
| `android-generic-all-recovery` | `recovery` | Fire OS 7, Google TV 12 | `do_not_touch` | 0 | 5 | 2026-12-23 |
| `android-generic-all-rollback` | `rollback` | HyperOS 3 | `do_not_touch` | 0 | 1 | 2026-12-24 |
