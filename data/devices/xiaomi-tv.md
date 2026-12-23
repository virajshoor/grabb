# Xiaomi TV

> Back to [index.md](../../index.md) | Platform: `android_tv` | Category: **TV** | Scope: `xiaomi_tv`

- **Brand:** xiaomi
- **Aliases:** Mi TV
- **Firmware families:** Android TV
- **Summary counts:** 33 settled-safe · 8 conflict-flagged · 37 do-not-touch · 10 procedures

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (33)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.google.android.leanbacklauncher.recommendations` | 3 | `adb shell pm disable-user --user 0 com.google.android.leanbacklauncher.recommendations` | `adb shell pm enable --user 0 com.google.android.leanbacklauncher.recommendations` |
| `com.mitv.tvhome.mitvplus` | 3 | `adb shell pm disable-user --user 0 com.mitv.tvhome.mitvplus` | `adb shell pm enable --user 0 com.mitv.tvhome.mitvplus` |
| `com.google.android.backdrop` | 2 | `adb shell pm disable-user --user 0 com.google.android.backdrop` | `adb shell pm enable --user 0 com.google.android.backdrop` |
| `com.xiaomi.mimusic2` | 2 | `adb shell pm disable-user --user 0 com.xiaomi.mimusic2` | `adb shell pm enable --user 0 com.xiaomi.mimusic2` |
| `com.google.android.syncadapters.calendar` | 4 | `adb shell pm disable-user --user 0 com.google.android.syncadapters.calendar` | `adb shell pm enable --user 0 com.google.android.syncadapters.calendar` |
| `com.android.providers.contacts` | 3 | `adb shell pm disable-user --user 0 com.android.providers.contacts` | `adb shell pm enable --user 0 com.android.providers.contacts` |
| `com.facebook.appmanager` | 3 | `adb shell pm disable-user --user 0 com.facebook.appmanager` | `adb shell pm enable --user 0 com.facebook.appmanager` |
| `com.facebook.services` | 3 | `adb shell pm disable-user --user 0 com.facebook.services` | `adb shell pm enable --user 0 com.facebook.services` |
| `com.facebook.system` | 3 | `adb shell pm disable-user --user 0 com.facebook.system` | `adb shell pm enable --user 0 com.facebook.system` |
| `com.android.cts.priv.ctsshim` | 2 | `adb shell pm disable-user --user 0 com.android.cts.priv.ctsshim` | `adb shell pm enable --user 0 com.android.cts.priv.ctsshim` |
| `com.android.providers.userdictionary` | 2 | `adb shell pm disable-user --user 0 com.android.providers.userdictionary` | `adb shell pm enable --user 0 com.android.providers.userdictionary` |
| `com.facebook.katana` | 2 | `adb shell pm disable-user --user 0 com.facebook.katana` | `adb shell pm enable --user 0 com.facebook.katana` |
| `com.google.android.apps.docs` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.docs` | `adb shell pm enable --user 0 com.google.android.apps.docs` |
| `com.google.android.apps.maps` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.maps` | `adb shell pm enable --user 0 com.google.android.apps.maps` |
| `com.google.android.apps.photos` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.photos` | `adb shell pm enable --user 0 com.google.android.apps.photos` |
| `com.google.android.googlequicksearchbox` | 2 | `adb shell pm disable-user --user 0 com.google.android.googlequicksearchbox` | `adb shell pm enable --user 0 com.google.android.googlequicksearchbox` |
| `com.google.android.inputmethod.japanese` | 2 | `adb shell pm disable-user --user 0 com.google.android.inputmethod.japanese` | `adb shell pm enable --user 0 com.google.android.inputmethod.japanese` |
| `com.google.android.marvin.talkback` | 2 | `adb shell pm disable-user --user 0 com.google.android.marvin.talkback` | `adb shell pm enable --user 0 com.google.android.marvin.talkback` |
| `com.google.android.syncadapters.contacts` | 2 | `adb shell pm disable-user --user 0 com.google.android.syncadapters.contacts` | `adb shell pm enable --user 0 com.google.android.syncadapters.contacts` |
| `com.google.android.youtube` | 2 | `adb shell pm disable-user --user 0 com.google.android.youtube` | `adb shell pm enable --user 0 com.google.android.youtube` |
| `com.microsoft.skydrive` | 2 | `adb shell pm disable-user --user 0 com.microsoft.skydrive` | `adb shell pm enable --user 0 com.microsoft.skydrive` |
| `com.miui.analytics` | 2 | `adb shell pm disable-user --user 0 com.miui.analytics` | `adb shell pm enable --user 0 com.miui.analytics` |
| `com.miui.player` | 2 | `adb shell pm disable-user --user 0 com.miui.player` | `adb shell pm enable --user 0 com.miui.player` |
| `com.miui.videoplayer` | 2 | `adb shell pm disable-user --user 0 com.miui.videoplayer` | `adb shell pm enable --user 0 com.miui.videoplayer` |
| `com.samsung.android.bixby.agent` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.bixby.agent` | `adb shell pm enable --user 0 com.samsung.android.bixby.agent` |
| `com.samsung.android.bixby.service` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.bixby.service` | `adb shell pm enable --user 0 com.samsung.android.bixby.service` |
| `com.samsung.android.bixby.wakeup` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.bixby.wakeup` | `adb shell pm enable --user 0 com.samsung.android.bixby.wakeup` |
| `com.samsung.android.game.gamehome` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.game.gamehome` | `adb shell pm enable --user 0 com.samsung.android.game.gamehome` |
| `com.samsung.android.knox.analytics.uploader` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.knox.analytics.uploader` | `adb shell pm enable --user 0 com.samsung.android.knox.analytics.uploader` |
| `com.sec.android.app.sbrowser` | 2 | `adb shell pm disable-user --user 0 com.sec.android.app.sbrowser` | `adb shell pm enable --user 0 com.sec.android.app.sbrowser` |
| `com.sony.dtv.osat.music` | 2 | `adb shell pm disable-user --user 0 com.sony.dtv.osat.music` | `adb shell pm enable --user 0 com.sony.dtv.osat.music` |
| `com.tcl.exhibit` | 2 | `adb shell pm disable-user --user 0 com.tcl.exhibit` | `adb shell pm enable --user 0 com.tcl.exhibit` |
| `com.tcl.ocean.instructions` | 2 | `adb shell pm disable-user --user 0 com.tcl.ocean.instructions` | `adb shell pm enable --user 0 com.tcl.ocean.instructions` |

## Conflict-Flagged Packages — Sources Disagree (8)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.xiaomi.mitv.tvmanager` | `risky` | Load-bearing system component affecting Home screen / launcher navigation, App store / updates; do not disable. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) [src2](https://debloattv.com/xiaomi-tv-debloat) [src3](https://bhupixb.github.io/blog/11-minimal-mitv-launcher) |
| `com.google.android.katniss` | `risky` | Load-bearing system component affecting Remote control / voice assistant; do not disable. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) [src2](https://debloattv.com/xiaomi-tv-debloat) |
| `com.mitv.gallery` | `risky` | Load-bearing system component affecting Home screen / launcher navigation, Chromecast / casting; do not disable. | [src1](https://debloattv.com/xiaomi-tv-debloat) [src2](https://bhupixb.github.io/blog/11-minimal-mitv-launcher) |
| `com.xiaomi.mitv.updateservice` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) [src2](https://debloattv.com/xiaomi-tv-debloat) |
| `com.samsung.android.game.gos` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://adbtoolkit.com/tools/bloatware-database) [src2](https://xdaforums.com/t/how-to-debloat-adb-the-ultimate-adb-debloating-thread-for-the-s20-u-series.4089089) |
| `com.samsung.android.samsungpass` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://adbtoolkit.com/tools/bloatware-database) [src2](https://xdaforums.com/t/how-to-debloat-adb-the-ultimate-adb-debloating-thread-for-the-s20-u-series.4089089) |
| `com.sony.dtv.interactivetvutil` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://avsforum.com/threads/sony-a80-90j-google-tv-10-process-debloat-list.3221239) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.sony.dtv.webapi.core` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://avsforum.com/threads/sony-a80-90j-google-tv-10-process-debloat-list.3221239) [src2](https://reddit.com/r/bravia/comments/czuo7q) |

## Never-Touch / Bootloop Risk Packages (37)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.android.vending` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) [src2](https://bhupixb.github.io/blog/11-minimal-mitv-launcher) |
| `com.google.android.apps.mediashell` | 0 | Load-bearing system component affecting Home screen / launcher navigation, Chromecast / casting; do not disable. | [src1](https://debloattv.com/xiaomi-tv-debloat) [src2](https://github.com/alpefe/xiaomi-tv-debloat) |
| `com.google.android.tungsten.setupwraith` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://debloattv.com/xiaomi-tv-debloat) [src2](https://iamzaychik.github.io/android/manage-xiaomi-tv-packages-with-adb.html) |
| `com.mediatek.wwtv.tvcenter` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://debloattv.com/xiaomi-tv-debloat) [src2](https://github.com/alpefe/xiaomi-tv-debloat) |
| `com.android.bluetooth` | 0 | Load-bearing system component affecting Remote control / voice assistant, Bluetooth / accessory pairing; do not disable. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) |
| `com.android.inputmethod.latin` | 0 | Load-bearing system component affecting Settings app access, On-screen keyboard input; do not disable. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) |
| `com.android.location.fused` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) |
| `com.android.tv.settings` | 0 | Load-bearing system component affecting Settings app access, On-screen keyboard input; do not disable. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) |
| `com.google.android.gms` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) |
| `com.google.android.gsf` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) |
| `com.google.android.speech.pumpkin` | 0 | Load-bearing system component affecting Remote control / voice assistant; do not disable. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) |
| `com.google.android.tts` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) |
| `com.google.android.tv.remote.service` | 0 | Load-bearing system component affecting Remote control / voice assistant, Bluetooth / accessory pairing; do not disable. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) |
| `com.mediatek.hotkey.dispatcher` | 0 | Load-bearing system component affecting Remote control / voice assistant; do not disable. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) |
| `com.mediatek.tvinput` | 0 | Load-bearing system component affecting HDMI-CEC control; do not disable. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) |
| `com.mediatek.tvinputservice.arbitratorservice` | 0 | Load-bearing system component affecting HDMI-CEC control; do not disable. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) |
| `com.mi.bluetooth` | 0 | Load-bearing system component affecting Remote control / voice assistant, Bluetooth / accessory pairing; do not disable. | [src1](https://debloattv.com/xiaomi-tv-debloat) |
| `com.mitv.livetv` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://debloattv.com/xiaomi-tv-debloat) |
| `com.mitv.overseaservice` | 0 | Load-bearing system component affecting Remote control / voice assistant, Bluetooth / accessory pairing; do not disable. | [src1](https://debloattv.com/xiaomi-tv-debloat) |
| `com.mitv.setup` | 0 | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://debloattv.com/xiaomi-tv-debloat) |
| `com.package.name` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://stackoverflow.com/questions/63859597/how-do-i-restore-previously-removed-android-system-app-with-adb) |
| `com.xiaomi.android.tvsetup.partnercustomizer` | 0 | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://debloattv.com/xiaomi-tv-debloat) |
| `tv.agent` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://debloattv.com/xiaomi-tv-debloat) |
| `com.google.android.inputmethod.latin` | 0 | Load-bearing system component affecting On-screen keyboard input; do not disable. | [src1](https://xdaforums.com/t/guide-debloat-remove-stock-miui-apps-without-root-or-bootloader.3875258) [src2](https://avsforum.com/threads/sony-a80-90j-google-tv-10-process-debloat-list.3221239) [src3](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.google.android.partnersetup` | 0 | Load-bearing system component affecting Remote control / voice assistant; do not disable. | [src1](https://gist.github.com/alexander-danilenko/f0643eb1180912fa6243892bf7a1ca0b) [src2](https://xdaforums.com/t/how-to-debloat-adb-the-ultimate-adb-debloating-thread-for-the-s20-u-series.4089089) [src3](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.advert.tv` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity, Home screen / launcher navigation; do not disable. | [src1](https://github.com/bhagyarajbheesetty/tvdebloat) |
| `com.amazon.tv.launcher` | 0 | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://github.com/jannikloehr/debloatfiretv) |
| `com.android.incallui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://adbtoolkit.com/tools/bloatware-database) |
| `com.android.providers.downloads` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://dev.to/agentcreations/debloating-an-android-tv-device-over-adb-and-the-four-things-that-waste-an-evening-2n48) |
| `com.android.settings` | 0 | Load-bearing system component affecting Settings app access; do not disable. | [src1](https://adbtoolkit.com/tools/bloatware-database) |
| `com.android.systemui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://adbtoolkit.com/tools/bloatware-database) |
| `com.ansub.tvhome` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://github.com/ansub/tv-detox/issues/14) |
| `com.samsung.android.kgclient` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/how-to-debloat-adb-the-ultimate-adb-debloating-thread-for-the-s20-u-series.4089089) |
| `com.sony.dtv.irbservice` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://avsforum.com/threads/sony-a80-90j-google-tv-10-process-debloat-list.3221239) |
| `com.sony.dtv.privacypolicy` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://avsforum.com/threads/sony-a80-90j-google-tv-10-process-debloat-list.3221239) |

## Structured Procedures (10)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `android-tv-xiaomi-tv-launcher-replace` | `launcher_replace` | Android 14 | `safe` | 1 | 3 | 2026-12-23 |
| `android-tv-xiaomi-tv-adb-uninstall-user0` | `adb_uninstall_user0` | unspecified | `risky` | 18 | 4 | 2026-12-23 |
| `android-tv-xiaomi-tv-adb-disable` | `adb_disable` | Android 13, Android 14, HyperOS 2.0 | `risky` | 46 | 32 | 2026-12-23 |
| `android-tv-xiaomi-tv-rollback` | `rollback` | unspecified | `do_not_touch` | 0 | 1 | 2026-12-23 |
| `android-tv-all-adb-disable` | `adb_disable` | Android 10, Android 11 | `risky` | 44 | 25 | 2026-12-23 |
| `android-tv-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 11 | `safe` | 3 | 3 | 2026-12-23 |
| `android-tv-all-launcher-replace` | `launcher_replace` | Android 10, Fire OS 7, Fire OS 8 | `safe` | 6 | 7 | 2026-12-23 |
| `android-tv-all-adb-uninstall-user0` | `adb_uninstall_user0` | Android 10 | `conflict_flagged` | 318 | 26 | 2026-12-23 |
| `android-tv-all-recovery` | `recovery` | unspecified | `do_not_touch` | 0 | 1 | 2026-12-23 |
| `android-tv-all-rollback` | `rollback` | Android 13 | `do_not_touch` | 0 | 2 | 2026-12-23 |
