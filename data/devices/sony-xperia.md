# Sony Xperia

> Back to [index.md](../../index.md) | Platform: `android_generic` | Category: **Phone** | Scope: `sony_xperia`

- **Brand:** sony
- **Aliases:** Xperia, Xperia 1, Xperia 5, Xperia 10, Xperia 1 VI, Xperia 5 V, Xperia 10 VI
- **Firmware families:** Android, Android 14, Android 15
- **Summary counts:** 18 settled-safe · 7 conflict-flagged · 38 do-not-touch · 10 procedures
- **Manual & recovery guide:** [Sony Xperia manual](../manuals/sony.md) · [Official doc](https://www.sony.com/electronics/support/res/manuals/F132/45366d0a12548be88ac539270872b6ad/F1321001M.pdf)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (18)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.sonymobile.support` | 4 | `adb shell pm disable-user --user 0 com.sonymobile.support` | `adb shell pm enable --user 0 com.sonymobile.support` |
| `com.activision.callofduty.shooter` | 2 | `adb shell pm disable-user --user 0 com.activision.callofduty.shooter` | `adb shell pm enable --user 0 com.activision.callofduty.shooter` |
| `com.android.tidal.campaigninstaller` | 2 | `adb shell pm disable-user --user 0 com.android.tidal.campaigninstaller` | `adb shell pm enable --user 0 com.android.tidal.campaigninstaller` |
| `com.facebook.system` | 2 | `adb shell pm disable-user --user 0 com.facebook.system` | `adb shell pm enable --user 0 com.facebook.system` |
| `com.google.android.apps.googleassistant` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.googleassistant` | `adb shell pm enable --user 0 com.google.android.apps.googleassistant` |
| `com.google.android.apps.wellbeing` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.wellbeing` | `adb shell pm enable --user 0 com.google.android.apps.wellbeing` |
| `com.google.android.youtube` | 2 | `adb shell pm disable-user --user 0 com.google.android.youtube` | `adb shell pm enable --user 0 com.google.android.youtube` |
| `com.google.ar.core` | 2 | `adb shell pm disable-user --user 0 com.google.ar.core` | `adb shell pm enable --user 0 com.google.ar.core` |
| `com.linkedin.android` | 2 | `adb shell pm disable-user --user 0 com.linkedin.android` | `adb shell pm enable --user 0 com.linkedin.android` |
| `com.android.dreams.basic` | 2 | `adb shell pm disable-user --user 0 com.android.dreams.basic` | `adb shell pm enable --user 0 com.android.dreams.basic` |
| `com.baidu.input` | 2 | `adb shell pm disable-user --user 0 com.baidu.input` | `adb shell pm enable --user 0 com.baidu.input` |
| `com.coloros.assistantscreen` | 2 | `adb shell pm disable-user --user 0 com.coloros.assistantscreen` | `adb shell pm enable --user 0 com.coloros.assistantscreen` |
| `com.coloros.codebook` | 2 | `adb shell pm disable-user --user 0 com.coloros.codebook` | `adb shell pm enable --user 0 com.coloros.codebook` |
| `com.coloros.video` | 2 | `adb shell pm disable-user --user 0 com.coloros.video` | `adb shell pm enable --user 0 com.coloros.video` |
| `com.google.android.apps.docs` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.docs` | `adb shell pm enable --user 0 com.google.android.apps.docs` |
| `com.heytap.browser` | 2 | `adb shell pm disable-user --user 0 com.heytap.browser` | `adb shell pm enable --user 0 com.heytap.browser` |
| `com.heytap.pictorial` | 2 | `adb shell pm disable-user --user 0 com.heytap.pictorial` | `adb shell pm enable --user 0 com.heytap.pictorial` |
| `com.oplus.appdetail` | 2 | `adb shell pm disable-user --user 0 com.oplus.appdetail` | `adb shell pm enable --user 0 com.oplus.appdetail` |

## Conflict-Flagged Packages — Sources Disagree (7)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.facebook.appmanager` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xdaforums.com/t/huge-bloatware-list-xperia-xz-with-full-detailes.3578758) [src2](https://xdaforums.com/t/how-to-remove-bloatware.4378863) |
| `com.facebook.katana` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xdaforums.com/t/huge-bloatware-list-xperia-xz-with-full-detailes.3578758) [src2](https://xdaforums.com/t/how-to-remove-bloatware.4378863) |
| `com.netflix.mediaclient` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xdaforums.com/t/how-to-remove-bloatware.4378863) [src2](https://reddit.com/r/sonyxperia/comments/128mhss) |
| `com.sonyericsson.xhs` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xdaforums.com/t/huge-bloatware-list-xperia-xz-with-full-detailes.3578758) [src2](https://xdaforums.com/t/uninstall-bloatware-method-and-which-application-remove.3693917) |
| `com.sonymobile.deqp` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xdaforums.com/t/huge-bloatware-list-xperia-xz-with-full-detailes.3578758) [src2](https://xdaforums.com/t/uninstall-bloatware-method-and-which-application-remove.3693917) |
| `com.sonymobile.retaildemo` | `risky` | Reported feature breakage or app crashes after disabling. | [src1](https://xdaforums.com/t/huge-bloatware-list-xperia-xz-with-full-detailes.3578758) [src2](https://xdaforums.com/t/how-to-remove-bloatware.4378863) |
| `com.tcl.ttvs` | `risky` | Caution: may affect Wi-Fi / network connectivity, Settings app access depending on firmware. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) [src2](https://github.com/gathin23/cleanyourtv/tree/main/examples) |

## Never-Touch / Bootloop Risk Packages (38)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.android.systemui` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/boot-loop-issue-xperia-1-viii-android-17.4803376) |
| `com.google.android.partnersetup` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/how-to-remove-bloatware.4378863) |
| `com.google.android.webview` | 0 | Load-bearing system component affecting In-app web views and sign-in screens; do not disable. | [src1](https://xdaforums.com/t/uninstall-bloatware-method-and-which-application-remove.3693917) |
| `com.sonymobile.superstamina` | 1 | Bootloop or brick risk reported; also impacts App store / updates. | [src1](https://xdaforums.com/t/guide-debloat-xz1-with-adb-oreo-8-0-0-47-1-a-12-205-non-rooted.3802448) |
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
| `com.android.location.fused` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/how-to-get-out-of-a-bootloop.4412875) |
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

## Structured Procedures (10)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `android-generic-sony-xperia-adb-disable` | `adb_disable` | Android 11, Android 13, Android 15 | `conflict_flagged` | 35 | 30 | 2026-12-24 |
| `android-generic-sony-xperia-adb-uninstall-user0` | `adb_uninstall_user0` | Android 13 | `conflict_flagged` | 16 | 1 | 2026-12-24 |
| `android-generic-sony-xperia-ad-telemetry-removal` | `ad_telemetry_removal` | Android 13 | `safe` | 1 | 0 | 2026-12-24 |
| `android-generic-all-adb-disable` | `adb_disable` | Android 12, Android 13, Android 15 | `safe` | 18 | 12 | 2026-12-24 |
| `android-generic-all-ad-telemetry-removal` | `ad_telemetry_removal` | ColorOS 14, ColorOS 16, HyperOS 3 | `safe` | 3 | 0 | 2026-12-24 |
| `android-generic-all-adb-uninstall-user0` | `adb_uninstall_user0` | Android 10, Android 13, Android 14 | `safe` | 50 | 1 | 2026-12-24 |
| `android-generic-all-ota-block` | `ota_block` | Android 10 | `safe` | 1 | 0 | 2026-12-24 |
| `android-generic-all-launcher-replace` | `launcher_replace` | unspecified | `do_not_touch` | 0 | 2 | 2026-12-24 |
| `android-generic-all-recovery` | `recovery` | Fire OS 7, Google TV 12 | `do_not_touch` | 0 | 5 | 2026-12-23 |
| `android-generic-all-rollback` | `rollback` | HyperOS 3 | `do_not_touch` | 0 | 1 | 2026-12-24 |
