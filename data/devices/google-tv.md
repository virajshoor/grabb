# Google TV

> Back to [index.md](../../index.md) | Platform: `google_tv` | Category: **TV** | Scope: `google_tv`

- **Brand:** google
- **Aliases:** GTV
- **Firmware families:** Google TV, Android TV
- **Summary counts:** 3 settled-safe · 8 conflict-flagged · 15 do-not-touch · 6 procedures

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (3)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.android.printspooler` | 2 | `adb shell pm disable-user --user 0 com.android.printspooler` | `adb shell pm enable --user 0 com.android.printspooler` |
| `com.google.android.marvin.talkback` | 2 | `adb shell pm disable-user --user 0 com.google.android.marvin.talkback` | `adb shell pm enable --user 0 com.google.android.marvin.talkback` |
| `com.google.android.syncadapters.calendar` | 2 | `adb shell pm disable-user --user 0 com.google.android.syncadapters.calendar` | `adb shell pm enable --user 0 com.google.android.syncadapters.calendar` |

## Conflict-Flagged Packages — Sources Disagree (8)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.google.android.tv.remote.service` | `risky` | Reported breakage: Remote control / voice assistant. | [src1](https://xdaforums.com/t/debloating-your-android-tv-over-adb-the-options-claude-code-codex-scripts-and-a-phone-only-app-tidytv.4805743) [src2](https://debloattv.com) [src3](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.google.android.videos` | `do_not_touch` | Caution: optional component with firmware-dependent side effects. | [src1](https://debloattv.com/android-tv-debloat) [src2](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) [src3](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.amazon.amazonvideo.livingroom` | `do_not_touch` | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.android.htmlviewer` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.android.providers.downloads` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://dev.to/agentcreations/debloating-an-android-tv-device-over-adb-and-the-four-things-that-waste-an-evening-2n48) [src2](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.google.android.music` | `do_not_touch` | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.google.android.tvrecommendations` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://debloattv.com/android-tv-debloat) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.netflix.ninja` | `do_not_touch` | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) [src2](https://reddit.com/r/bravia/comments/czuo7q) |

## Never-Touch / Bootloop Risk Packages (15)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.google.android.videos` | 1 | Caution: optional component with firmware-dependent side effects. | [src1](https://debloattv.com/android-tv-debloat) [src2](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) [src3](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.amazon.amazonvideo.livingroom` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.android.htmlviewer` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.google.android.gms` | 0 | Load-bearing system component affecting Settings app access, HDMI-CEC control; do not disable. | [src1](https://debloattv.com/android-tv-debloat) [src2](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.google.android.gsf` | 0 | Load-bearing system component affecting Settings app access, HDMI-CEC control; do not disable. | [src1](https://debloattv.com/android-tv-debloat) [src2](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.google.android.inputmethod.latin` | 0 | Load-bearing system component affecting On-screen keyboard input; do not disable. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.google.android.music` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.google.android.partnersetup` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.netflix.ninja` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.amazon.advertisingidsettings` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) |
| `com.amazon.hedwig` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) |
| `com.android.dynsystem` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.android.vending` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.google.android.webview` | 0 | Load-bearing system component affecting In-app web views and sign-in screens; do not disable. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.mediatek.wwtv.tvcenter` | 0 | Load-bearing system component affecting Settings app access, HDMI-CEC control; do not disable. | [src1](https://debloattv.com/android-tv-debloat) |

## Structured Procedures (6)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `google-tv-all-adb-disable` | `adb_disable` | Android 10, Android 11, Android TV 11 | `risky` | 6 | 14 | 2026-12-23 |
| `google-tv-all-adb-uninstall-user0` | `adb_uninstall_user0` | Android 10 | `risky` | 179 | 31 | 2026-12-23 |
| `google-tv-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 10, Android 11 | `safe` | 2 | 1 | 2026-12-23 |
| `google-tv-all-launcher-replace` | `launcher_replace` | Android TV 11, Android TV 14 | `safe` | 2 | 3 | 2026-12-23 |
| `google-tv-all-recovery` | `recovery` | unspecified | `caution` | 0 | 0 | 2026-12-23 |
| `google-tv-all-rollback` | `rollback` | unspecified | `do_not_touch` | 0 | 1 | 2026-12-23 |
