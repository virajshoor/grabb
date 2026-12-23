# Sony Bravia Google TV

> Back to [index.md](../../index.md) | Platform: `google_tv` | Category: **TV** | Scope: `sony_bravia_google_tv`

- **Brand:** sony
- **Aliases:** Sony Bravia
- **Firmware families:** Google TV, Android TV
- **Summary counts:** 30 settled-safe · 10 conflict-flagged · 13 do-not-touch · 9 procedures

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (30)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.sony.dtv.homenetwork` | 3 | `adb shell pm disable-user --user 0 com.sony.dtv.homenetwork` | `adb shell pm enable --user 0 com.sony.dtv.homenetwork` |
| `com.sony.dtv.imanual` | 3 | `adb shell pm disable-user --user 0 com.sony.dtv.imanual` | `adb shell pm enable --user 0 com.sony.dtv.imanual` |
| `com.sony.dtv.osat.music` | 3 | `adb shell pm disable-user --user 0 com.sony.dtv.osat.music` | `adb shell pm enable --user 0 com.sony.dtv.osat.music` |
| `com.sony.dtv.smarthelp` | 3 | `adb shell pm disable-user --user 0 com.sony.dtv.smarthelp` | `adb shell pm enable --user 0 com.sony.dtv.smarthelp` |
| `tv.samba.ssm` | 3 | `adb shell pm disable-user --user 0 tv.samba.ssm` | `adb shell pm enable --user 0 tv.samba.ssm` |
| `com.android.dreams.basic` | 2 | `adb shell pm disable-user --user 0 com.android.dreams.basic` | `adb shell pm enable --user 0 com.android.dreams.basic` |
| `com.android.printspooler` | 2 | `adb shell pm disable-user --user 0 com.android.printspooler` | `adb shell pm enable --user 0 com.android.printspooler` |
| `com.android.wallpaperbackup` | 2 | `adb shell pm disable-user --user 0 com.android.wallpaperbackup` | `adb shell pm enable --user 0 com.android.wallpaperbackup` |
| `com.google.android.backdrop` | 2 | `adb shell pm disable-user --user 0 com.google.android.backdrop` | `adb shell pm enable --user 0 com.google.android.backdrop` |
| `com.google.android.backuptransport` | 2 | `adb shell pm disable-user --user 0 com.google.android.backuptransport` | `adb shell pm enable --user 0 com.google.android.backuptransport` |
| `com.google.android.marvin.talkback` | 2 | `adb shell pm disable-user --user 0 com.google.android.marvin.talkback` | `adb shell pm enable --user 0 com.google.android.marvin.talkback` |
| `com.google.android.syncadapters.calendar` | 2 | `adb shell pm disable-user --user 0 com.google.android.syncadapters.calendar` | `adb shell pm enable --user 0 com.google.android.syncadapters.calendar` |
| `com.google.android.syncadapters.contacts` | 2 | `adb shell pm disable-user --user 0 com.google.android.syncadapters.contacts` | `adb shell pm enable --user 0 com.google.android.syncadapters.contacts` |
| `com.google.android.tv.bugreportsender` | 2 | `adb shell pm disable-user --user 0 com.google.android.tv.bugreportsender` | `adb shell pm enable --user 0 com.google.android.tv.bugreportsender` |
| `com.sony.dtv.b2b.prosettings` | 2 | `adb shell pm disable-user --user 0 com.sony.dtv.b2b.prosettings` | `adb shell pm enable --user 0 com.sony.dtv.b2b.prosettings` |
| `com.sony.dtv.b2b.rs232csupport` | 2 | `adb shell pm disable-user --user 0 com.sony.dtv.b2b.rs232csupport` | `adb shell pm enable --user 0 com.sony.dtv.b2b.rs232csupport` |
| `com.sony.dtv.b2b.vendorprotocol` | 2 | `adb shell pm disable-user --user 0 com.sony.dtv.b2b.vendorprotocol` | `adb shell pm enable --user 0 com.sony.dtv.b2b.vendorprotocol` |
| `com.sony.dtv.customersupport` | 2 | `adb shell pm disable-user --user 0 com.sony.dtv.customersupport` | `adb shell pm enable --user 0 com.sony.dtv.customersupport` |
| `com.sony.dtv.demomode` | 2 | `adb shell pm disable-user --user 0 com.sony.dtv.demomode` | `adb shell pm enable --user 0 com.sony.dtv.demomode` |
| `com.sony.dtv.demosupport` | 2 | `adb shell pm disable-user --user 0 com.sony.dtv.demosupport` | `adb shell pm enable --user 0 com.sony.dtv.demosupport` |
| `com.sony.dtv.discovery` | 2 | `adb shell pm disable-user --user 0 com.sony.dtv.discovery` | `adb shell pm enable --user 0 com.sony.dtv.discovery` |
| `com.sony.dtv.hbbtvlauncher` | 2 | `adb shell pm disable-user --user 0 com.sony.dtv.hbbtvlauncher` | `adb shell pm enable --user 0 com.sony.dtv.hbbtvlauncher` |
| `com.sony.dtv.multiscreendemo` | 2 | `adb shell pm disable-user --user 0 com.sony.dtv.multiscreendemo` | `adb shell pm enable --user 0 com.sony.dtv.multiscreendemo` |
| `com.sony.dtv.reminderservice` | 2 | `adb shell pm disable-user --user 0 com.sony.dtv.reminderservice` | `adb shell pm enable --user 0 com.sony.dtv.reminderservice` |
| `com.sony.dtv.seconddispsetting` | 2 | `adb shell pm disable-user --user 0 com.sony.dtv.seconddispsetting` | `adb shell pm enable --user 0 com.sony.dtv.seconddispsetting` |
| `com.sony.dtv.sonyselect` | 2 | `adb shell pm disable-user --user 0 com.sony.dtv.sonyselect` | `adb shell pm enable --user 0 com.sony.dtv.sonyselect` |
| `com.sony.dtv.sonyselect.overlay` | 2 | `adb shell pm disable-user --user 0 com.sony.dtv.sonyselect.overlay` | `adb shell pm enable --user 0 com.sony.dtv.sonyselect.overlay` |
| `com.sony.dtv.tvxlauncher.programguide` | 2 | `adb shell pm disable-user --user 0 com.sony.dtv.tvxlauncher.programguide` | `adb shell pm enable --user 0 com.sony.dtv.tvxlauncher.programguide` |
| `com.sony.dtv.youview` | 2 | `adb shell pm disable-user --user 0 com.sony.dtv.youview` | `adb shell pm enable --user 0 com.sony.dtv.youview` |
| `com.youview.tv.servicehost` | 2 | `adb shell pm disable-user --user 0 com.youview.tv.servicehost` | `adb shell pm enable --user 0 com.youview.tv.servicehost` |

## Conflict-Flagged Packages — Sources Disagree (10)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.sony.dtv.interactivetvutil` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://avsforum.com/threads/sony-a80-90j-google-tv-10-process-debloat-list.3221239) [src2](https://gist.github.com/sarabveer/f5dd6c1a443549d708603cc85cadb009) [src3](https://github.com/ironshadow786786-boop/sony-google-tv-debloat) |
| `com.google.android.katniss` | `risky` | Load-bearing system component affecting Home screen / launcher navigation, Remote control / voice assistant; do not disable. | [src1](https://github.com/ironshadow786786-boop/sony-google-tv-debloat) [src2](https://gist.github.com/sarabveer/f5dd6c1a443549d708603cc85cadb009) |
| `com.google.android.tts` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/ironshadow786786-boop/sony-google-tv-debloat) [src2](https://gist.github.com/sarabveer/f5dd6c1a443549d708603cc85cadb009) |
| `com.google.android.tvrecommendations` | `risky` | Load-bearing system component affecting Home screen / launcher navigation; do not disable. | [src1](https://github.com/ironshadow786786-boop/sony-google-tv-debloat) [src2](https://gist.github.com/sarabveer/f5dd6c1a443549d708603cc85cadb009) |
| `com.sony.dtv.irbservice` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://avsforum.com/threads/sony-a80-90j-google-tv-10-process-debloat-list.3221239) [src2](https://gist.github.com/sarabveer/f5dd6c1a443549d708603cc85cadb009) |
| `com.sony.dtv.privacypolicy` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://avsforum.com/threads/sony-a80-90j-google-tv-10-process-debloat-list.3221239) [src2](https://gist.github.com/sarabveer/f5dd6c1a443549d708603cc85cadb009) |
| `com.sony.dtv.system.crashlog` | `risky` | Reported feature breakage or app crashes after disabling. | [src1](https://github.com/therealhoodboy/skinny-bravia) [src2](https://github.com/ironshadow786786-boop/sony-google-tv-debloat) |
| `com.sony.dtv.webapi.core` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://avsforum.com/threads/sony-a80-90j-google-tv-10-process-debloat-list.3221239) [src2](https://gist.github.com/sarabveer/f5dd6c1a443549d708603cc85cadb009) |
| `com.android.htmlviewer` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.android.providers.downloads` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://dev.to/agentcreations/debloating-an-android-tv-device-over-adb-and-the-four-things-that-waste-an-evening-2n48) [src2](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |

## Never-Touch / Bootloop Risk Packages (13)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.sony.dtv.tvx` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/ironshadow786786-boop/sony-google-tv-debloat) [src2](https://github.com/therealhoodboy/skinny-bravia) [src3](https://avsforum.com/threads/sony-a80-90j-google-tv-10-process-debloat-list.3221239) |
| `com.android.vending` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://gist.github.com/sarabveer/f5dd6c1a443549d708603cc85cadb009) [src2](https://github.com/therealhoodboy/skinny-bravia) |
| `com.google.android.partnersetup` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/sarabveer/f5dd6c1a443549d708603cc85cadb009) [src2](https://github.com/ironshadow786786-boop/sony-google-tv-debloat) |
| `com.android.location.fused` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://github.com/ironshadow786786-boop/sony-google-tv-debloat) |
| `com.google.android.gms` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/therealhoodboy/skinny-bravia) |
| `com.google.android.inputmethod.latin` | 0 | Load-bearing system component affecting On-screen keyboard input; do not disable. | [src1](https://avsforum.com/threads/sony-a80-90j-google-tv-10-process-debloat-list.3221239) |
| `com.google.android.webview` | 0 | Load-bearing system component affecting In-app web views and sign-in screens; do not disable. | [src1](https://github.com/ironshadow786786-boop/sony-google-tv-debloat) |
| `com.android.htmlviewer` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.google.android.gsf` | 0 | Load-bearing system component affecting Settings app access, HDMI-CEC control; do not disable. | [src1](https://debloattv.com/android-tv-debloat) [src2](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.amazon.advertisingidsettings` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) |
| `com.amazon.hedwig` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) |
| `com.android.dynsystem` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.mediatek.wwtv.tvcenter` | 0 | Load-bearing system component affecting Settings app access, HDMI-CEC control; do not disable. | [src1](https://debloattv.com/android-tv-debloat) |

## Structured Procedures (9)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `google-tv-sony-bravia-google-tv-adb-disable` | `adb_disable` | Android 14, Android TV 12 | `risky` | 70 | 23 | 2026-12-23 |
| `google-tv-sony-bravia-google-tv-launcher-replace` | `launcher_replace` | Android 14 | `conflict_flagged` | 43 | 6 | 2026-12-23 |
| `google-tv-sony-bravia-google-tv-rollback` | `rollback` | Android TV 12 | `caution` | 0 | 0 | 2026-12-23 |
| `google-tv-all-adb-disable` | `adb_disable` | Android 10, Android 11, Android TV 11 | `risky` | 6 | 14 | 2026-12-23 |
| `google-tv-all-adb-uninstall-user0` | `adb_uninstall_user0` | Android 10 | `risky` | 179 | 31 | 2026-12-23 |
| `google-tv-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 10, Android 11 | `safe` | 2 | 1 | 2026-12-23 |
| `google-tv-all-launcher-replace` | `launcher_replace` | Android TV 11, Android TV 14 | `safe` | 2 | 3 | 2026-12-23 |
| `google-tv-all-recovery` | `recovery` | unspecified | `caution` | 0 | 0 | 2026-12-23 |
| `google-tv-all-rollback` | `rollback` | unspecified | `do_not_touch` | 0 | 1 | 2026-12-23 |
