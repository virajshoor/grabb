# TCL Google TV

> Back to [index.md](../../index.md) | Platform: `google_tv` | Category: **TV** | Scope: `tcl_google_tv`

- **Brand:** tcl
- **Aliases:** TCL TV
- **Firmware families:** Google TV, Android TV
- **Summary counts:** 8 settled-safe · 5 conflict-flagged · 15 do-not-touch · 10 procedures

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (8)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.tcl.exhibit` | 2 | `adb shell pm disable-user --user 0 com.tcl.exhibit` | `adb shell pm enable --user 0 com.tcl.exhibit` |
| `com.tcl.interactive` | 2 | `adb shell pm disable-user --user 0 com.tcl.interactive` | `adb shell pm enable --user 0 com.tcl.interactive` |
| `com.tcl.ocean.instructions` | 2 | `adb shell pm disable-user --user 0 com.tcl.ocean.instructions` | `adb shell pm enable --user 0 com.tcl.ocean.instructions` |
| `com.tcl.smartalexa` | 2 | `adb shell pm disable-user --user 0 com.tcl.smartalexa` | `adb shell pm enable --user 0 com.tcl.smartalexa` |
| `com.tcl.tv.tclhome_passive` | 2 | `adb shell pm disable-user --user 0 com.tcl.tv.tclhome_passive` | `adb shell pm enable --user 0 com.tcl.tv.tclhome_passive` |
| `com.tcl.usercenter` | 2 | `adb shell pm disable-user --user 0 com.tcl.usercenter` | `adb shell pm enable --user 0 com.tcl.usercenter` |
| `com.android.printspooler` | 2 | `adb shell pm disable-user --user 0 com.android.printspooler` | `adb shell pm enable --user 0 com.android.printspooler` |
| `com.google.android.syncadapters.calendar` | 2 | `adb shell pm disable-user --user 0 com.google.android.syncadapters.calendar` | `adb shell pm enable --user 0 com.google.android.syncadapters.calendar` |

## Conflict-Flagged Packages — Sources Disagree (5)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.tcl.waterfall.overseas` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/0x4f53/27bee9a0069f7bd6a2aa9eb60bb10d1e) [src2](https://debloattv.com/tcl-google-tv) [src3](https://gist.github.com/llaumgui/e39fdbafc920edacf42fdff6d8ab3a0a) |
| `com.amazon.amazonvideo.livingroom` | `do_not_touch` | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.android.htmlviewer` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.android.providers.downloads` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://dev.to/agentcreations/debloating-an-android-tv-device-over-adb-and-the-four-things-that-waste-an-evening-2n48) [src2](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.google.android.music` | `do_not_touch` | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) [src2](https://reddit.com/r/bravia/comments/czuo7q) |

## Never-Touch / Bootloop Risk Packages (15)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.tcl.waterfall.overseas` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/0x4f53/27bee9a0069f7bd6a2aa9eb60bb10d1e) [src2](https://debloattv.com/tcl-google-tv) [src3](https://gist.github.com/llaumgui/e39fdbafc920edacf42fdff6d8ab3a0a) |
| `com.android.location.fused` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/0x4f53/27bee9a0069f7bd6a2aa9eb60bb10d1e) |
| `com.android.vending` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://android.stackexchange.com/questions/56620/enable-and-disable-system-apps-via-adb) |
| `com.amazon.amazonvideo.livingroom` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.android.htmlviewer` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.google.android.gms` | 0 | Load-bearing system component affecting Settings app access, HDMI-CEC control; do not disable. | [src1](https://debloattv.com/android-tv-debloat) [src2](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.google.android.gsf` | 0 | Load-bearing system component affecting Settings app access, HDMI-CEC control; do not disable. | [src1](https://debloattv.com/android-tv-debloat) [src2](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.google.android.inputmethod.latin` | 0 | Load-bearing system component affecting On-screen keyboard input; do not disable. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.google.android.music` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.google.android.partnersetup` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.amazon.advertisingidsettings` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) |
| `com.amazon.hedwig` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) |
| `com.android.dynsystem` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.google.android.webview` | 0 | Load-bearing system component affecting In-app web views and sign-in screens; do not disable. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.mediatek.wwtv.tvcenter` | 0 | Load-bearing system component affecting Settings app access, HDMI-CEC control; do not disable. | [src1](https://debloattv.com/android-tv-debloat) |

## Structured Procedures (10)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `google-tv-tcl-google-tv-launcher-replace` | `launcher_replace` | unspecified | `safe` | 2 | 4 | 2026-12-23 |
| `google-tv-tcl-google-tv-adb-disable` | `adb_disable` | Android TV 11 | `risky` | 29 | 7 | 2026-12-23 |
| `google-tv-tcl-google-tv-ad-telemetry-removal` | `ad_telemetry_removal` | unspecified | `safe` | 1 | 0 | 2026-12-23 |
| `google-tv-tcl-google-tv-rollback` | `rollback` | Android 13 | `do_not_touch` | 0 | 1 | 2026-12-23 |
| `google-tv-all-adb-disable` | `adb_disable` | Android 10, Android 11, Android TV 11 | `risky` | 6 | 14 | 2026-12-23 |
| `google-tv-all-adb-uninstall-user0` | `adb_uninstall_user0` | Android 10 | `risky` | 179 | 31 | 2026-12-23 |
| `google-tv-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 10, Android 11 | `safe` | 2 | 1 | 2026-12-23 |
| `google-tv-all-launcher-replace` | `launcher_replace` | Android TV 11, Android TV 14 | `safe` | 2 | 3 | 2026-12-23 |
| `google-tv-all-recovery` | `recovery` | unspecified | `caution` | 0 | 0 | 2026-12-23 |
| `google-tv-all-rollback` | `rollback` | unspecified | `do_not_touch` | 0 | 1 | 2026-12-23 |
