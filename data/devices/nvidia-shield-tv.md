# Nvidia Shield TV

> Back to [index.md](../../index.md) | Platform: `android_tv` | Category: **TV** | Scope: `nvidia_shield_tv`

- **Brand:** nvidia
- **Aliases:** Shield TV
- **Firmware families:** Android TV
- **Summary counts:** 40 settled-safe · 9 conflict-flagged · 23 do-not-touch · 9 procedures

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (40)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `android.autoinstalls.config.nvidia` | 2 | `adb shell pm disable-user --user 0 android.autoinstalls.config.nvidia` | `adb shell pm enable --user 0 android.autoinstalls.config.nvidia` |
| `com.android.gallery3d` | 2 | `adb shell pm disable-user --user 0 com.android.gallery3d` | `adb shell pm enable --user 0 com.android.gallery3d` |
| `com.android.printspooler` | 2 | `adb shell pm disable-user --user 0 com.android.printspooler` | `adb shell pm enable --user 0 com.android.printspooler` |
| `com.nvidia.diagtools` | 2 | `adb shell pm disable-user --user 0 com.nvidia.diagtools` | `adb shell pm enable --user 0 com.nvidia.diagtools` |
| `com.nvidia.stats` | 2 | `adb shell pm disable-user --user 0 com.nvidia.stats` | `adb shell pm enable --user 0 com.nvidia.stats` |
| `com.nvidia.tegrazone3` | 2 | `adb shell pm disable-user --user 0 com.nvidia.tegrazone3` | `adb shell pm enable --user 0 com.nvidia.tegrazone3` |
| `com.google.android.syncadapters.calendar` | 4 | `adb shell pm disable-user --user 0 com.google.android.syncadapters.calendar` | `adb shell pm enable --user 0 com.google.android.syncadapters.calendar` |
| `com.android.providers.calendar` | 3 | `adb shell pm disable-user --user 0 com.android.providers.calendar` | `adb shell pm enable --user 0 com.android.providers.calendar` |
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
| `com.google.android.apps.tachyon` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.tachyon` | `adb shell pm enable --user 0 com.google.android.apps.tachyon` |
| `com.google.android.googlequicksearchbox` | 2 | `adb shell pm disable-user --user 0 com.google.android.googlequicksearchbox` | `adb shell pm enable --user 0 com.google.android.googlequicksearchbox` |
| `com.google.android.inputmethod.japanese` | 2 | `adb shell pm disable-user --user 0 com.google.android.inputmethod.japanese` | `adb shell pm enable --user 0 com.google.android.inputmethod.japanese` |
| `com.google.android.leanbacklauncher.recommendations` | 2 | `adb shell pm disable-user --user 0 com.google.android.leanbacklauncher.recommendations` | `adb shell pm enable --user 0 com.google.android.leanbacklauncher.recommendations` |
| `com.google.android.marvin.talkback` | 2 | `adb shell pm disable-user --user 0 com.google.android.marvin.talkback` | `adb shell pm enable --user 0 com.google.android.marvin.talkback` |
| `com.google.android.syncadapters.contacts` | 2 | `adb shell pm disable-user --user 0 com.google.android.syncadapters.contacts` | `adb shell pm enable --user 0 com.google.android.syncadapters.contacts` |
| `com.google.android.youtube` | 2 | `adb shell pm disable-user --user 0 com.google.android.youtube` | `adb shell pm enable --user 0 com.google.android.youtube` |
| `com.microsoft.skydrive` | 2 | `adb shell pm disable-user --user 0 com.microsoft.skydrive` | `adb shell pm enable --user 0 com.microsoft.skydrive` |
| `com.mitv.tvhome.mitvplus` | 2 | `adb shell pm disable-user --user 0 com.mitv.tvhome.mitvplus` | `adb shell pm enable --user 0 com.mitv.tvhome.mitvplus` |
| `com.miui.analytics` | 2 | `adb shell pm disable-user --user 0 com.miui.analytics` | `adb shell pm enable --user 0 com.miui.analytics` |
| `com.miui.player` | 2 | `adb shell pm disable-user --user 0 com.miui.player` | `adb shell pm enable --user 0 com.miui.player` |
| `com.miui.tv.analytics` | 2 | `adb shell pm disable-user --user 0 com.miui.tv.analytics` | `adb shell pm enable --user 0 com.miui.tv.analytics` |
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

## Conflict-Flagged Packages — Sources Disagree (9)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.google.android.feedback` | `risky` | Reported feature breakage or app crashes after disabling. | [src1](https://gist.github.com/bharvey88/c211c6ca1d9e5f1379b204bf75067275) [src2](https://debloattv.com/android-tv-debloat) [src3](https://debloattv.com/nvidia-shield-tv) |
| `com.nvidia.feedback` | `risky` | Reported feature breakage or app crashes after disabling. | [src1](https://debloattv.com/nvidia-shield-tv) [src2](https://gist.github.com/bharvey88/c211c6ca1d9e5f1379b204bf75067275) |
| `com.nvidia.nvgamecast` | `risky` | Caution: may affect Chromecast / casting depending on firmware. | [src1](https://debloattv.com/nvidia-shield-tv) [src2](https://gist.github.com/bharvey88/c211c6ca1d9e5f1379b204bf75067275) |
| `com.google.android.tv.remote.service` | `risky` | Reported breakage: Remote control / voice assistant. | [src1](https://xdaforums.com/t/debloating-your-android-tv-over-adb-the-options-claude-code-codex-scripts-and-a-phone-only-app-tidytv.4805743) [src2](https://tvremotely.com/guides/undo-claude-code-tv-debloat) [src3](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.google.android.youtube.tv` | `do_not_touch` | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Home screen / launcher navigation. | [src1](https://github.com/ansub/tv-detox/issues/14) [src2](https://gist.github.com/ppcamp/fee4c63d18bbb1957674d72c006f36b3) [src3](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.samsung.android.game.gos` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://adbtoolkit.com/tools/bloatware-database) [src2](https://xdaforums.com/t/how-to-debloat-adb-the-ultimate-adb-debloating-thread-for-the-s20-u-series.4089089) |
| `com.samsung.android.samsungpass` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://adbtoolkit.com/tools/bloatware-database) [src2](https://xdaforums.com/t/how-to-debloat-adb-the-ultimate-adb-debloating-thread-for-the-s20-u-series.4089089) |
| `com.sony.dtv.interactivetvutil` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://avsforum.com/threads/sony-a80-90j-google-tv-10-process-debloat-list.3221239) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.sony.dtv.webapi.core` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://avsforum.com/threads/sony-a80-90j-google-tv-10-process-debloat-list.3221239) [src2](https://reddit.com/r/bravia/comments/czuo7q) |

## Never-Touch / Bootloop Risk Packages (23)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.android.location.fused` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/bharvey88/c211c6ca1d9e5f1379b204bf75067275) |
| `com.android.se` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://debloattv.com/nvidia-shield-tv) |
| `com.android.tv.settings` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity, Settings app access; do not disable. | [src1](https://gist.github.com/bharvey88/c211c6ca1d9e5f1379b204bf75067275) |
| `com.android.vending` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://xdaforums.com/t/debloat.4695673) |
| `com.google.android.gms` | 0 | Load-bearing system component affecting Settings app access, HDMI-CEC control; do not disable. | [src1](https://debloattv.com/android-tv-debloat) |
| `com.google.android.gsf` | 0 | Load-bearing system component affecting Settings app access, HDMI-CEC control; do not disable. | [src1](https://debloattv.com/android-tv-debloat) |
| `com.google.android.partnersetup` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/bharvey88/c211c6ca1d9e5f1379b204bf75067275) |
| `com.google.android.tungsten.setupwraith` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/bharvey88/c211c6ca1d9e5f1379b204bf75067275) |
| `com.mediatek.wwtv.tvcenter` | 0 | Load-bearing system component affecting Settings app access, HDMI-CEC control; do not disable. | [src1](https://debloattv.com/android-tv-debloat) |
| `com.google.android.youtube.tv` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Home screen / launcher navigation. | [src1](https://github.com/ansub/tv-detox/issues/14) [src2](https://gist.github.com/ppcamp/fee4c63d18bbb1957674d72c006f36b3) [src3](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.google.android.inputmethod.latin` | 0 | Load-bearing system component affecting On-screen keyboard input; do not disable. | [src1](https://xdaforums.com/t/guide-debloat-remove-stock-miui-apps-without-root-or-bootloader.3875258) [src2](https://avsforum.com/threads/sony-a80-90j-google-tv-10-process-debloat-list.3221239) [src3](https://reddit.com/r/bravia/comments/czuo7q) |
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
| `com.sony.dtv.tvx` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://avsforum.com/threads/sony-a80-90j-google-tv-10-process-debloat-list.3221239) |
| `in.startv.hotstar` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Home screen / launcher navigation. | [src1](https://github.com/ansub/tv-detox/issues/14) |

## Structured Procedures (9)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `android-tv-nvidia-shield-tv-ad-telemetry-removal` | `ad_telemetry_removal` | Android 11 | `safe` | 1 | 0 | 2026-12-23 |
| `android-tv-nvidia-shield-tv-adb-disable` | `adb_disable` | Android 11, Android TV 11 | `risky` | 26 | 15 | 2026-12-23 |
| `android-tv-nvidia-shield-tv-launcher-replace` | `launcher_replace` | Android 11, Android TV 11 | `do_not_touch` | 0 | 4 | 2026-12-23 |
| `android-tv-all-adb-disable` | `adb_disable` | Android 10, Android 11 | `risky` | 44 | 25 | 2026-12-23 |
| `android-tv-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 11 | `safe` | 3 | 3 | 2026-12-23 |
| `android-tv-all-launcher-replace` | `launcher_replace` | Android 10, Fire OS 7, Fire OS 8 | `safe` | 6 | 7 | 2026-12-23 |
| `android-tv-all-adb-uninstall-user0` | `adb_uninstall_user0` | Android 10 | `conflict_flagged` | 318 | 26 | 2026-12-23 |
| `android-tv-all-recovery` | `recovery` | unspecified | `do_not_touch` | 0 | 1 | 2026-12-23 |
| `android-tv-all-rollback` | `rollback` | Android 13 | `do_not_touch` | 0 | 2 | 2026-12-23 |
