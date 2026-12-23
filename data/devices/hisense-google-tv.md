# Hisense Google TV

> Back to [index.md](../../index.md) | Platform: `google_tv` | Category: **TV** | Scope: `hisense_google_tv`

- **Brand:** hisense
- **Aliases:** Hisense TV
- **Firmware families:** Google TV, Android TV
- **Summary counts:** 3 settled-safe · 18 conflict-flagged · 48 do-not-touch · 12 procedures

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (3)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.android.printspooler` | 2 | `adb shell pm disable-user --user 0 com.android.printspooler` | `adb shell pm enable --user 0 com.android.printspooler` |
| `com.google.android.syncadapters.calendar` | 2 | `adb shell pm disable-user --user 0 com.google.android.syncadapters.calendar` | `adb shell pm enable --user 0 com.google.android.syncadapters.calendar` |
| `com.google.android.marvin.talkback` | 2 | `adb shell pm disable-user --user 0 com.google.android.marvin.talkback` | `adb shell pm enable --user 0 com.google.android.marvin.talkback` |

## Conflict-Flagged Packages — Sources Disagree (18)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.vidaa.oemtabcontentprovider` | `risky` | Reported breakage: Home screen / launcher navigation. | [src1](https://github.com/rafimatchen/tv) [src2](https://github.com/redux777/hisense-gtv-debloat) |
| `com.vt.fte` | `risky` | Load-bearing system component affecting Wi-Fi / network connectivity, Home screen / launcher navigation; do not disable. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) [src2](https://github.com/redux777/hisense-gtv-debloat) |
| `com.vt.remoteupgrade` | `risky` | Reported breakage: Wi-Fi / network connectivity, Home screen / launcher navigation. | [src1](https://cleanyourtv.tools/tvs/hisense/u7-wutaishan) [src2](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.vt.storemode` | `risky` | Reported feature breakage or app crashes after disabling. | [src1](https://github.com/rafimatchen/tv) [src2](https://github.com/redux777/hisense-gtv-debloat) |
| `com.vt.tv.b2b` | `risky` | Load-bearing system component affecting Wi-Fi / network connectivity, Home screen / launcher navigation; do not disable. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) [src2](https://github.com/redux777/hisense-gtv-debloat) |
| `com.vt.tv.evservice` | `risky` | Reported feature breakage or app crashes after disabling. | [src1](https://github.com/rafimatchen/tv) [src2](https://github.com/redux777/hisense-gtv-debloat) |
| `com.vt.tv.interactive` | `risky` | Load-bearing system component affecting Wi-Fi / network connectivity, Home screen / launcher navigation; do not disable. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) [src2](https://github.com/redux777/hisense-gtv-debloat) |
| `com.vt.tv.ota` | `risky` | Reported breakage: Wi-Fi / network connectivity, Home screen / launcher navigation. | [src1](https://cleanyourtv.tools/tvs/hisense/u7-wutaishan) [src2](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.vt.tv.protector` | `risky` | Reported feature breakage or app crashes after disabling. | [src1](https://github.com/rafimatchen/tv) [src2](https://github.com/redux777/hisense-gtv-debloat) |
| `com.vt.tv.smartsense.ui` | `risky` | Reported breakage: Wi-Fi / network connectivity, Home screen / launcher navigation. | [src1](https://cleanyourtv.tools/tvs/hisense/u7-wutaishan) [src2](https://github.com/redux777/hisense-gtv-debloat) |
| `net.vidaatv.hisense.android.tv` | `risky` | Reported breakage: Home screen / launcher navigation. | [src1](https://github.com/rafimatchen/tv) [src2](https://github.com/redux777/hisense-gtv-debloat) |
| `tv.mopa.ginga` | `risky` | Reported feature breakage or app crashes after disabling. | [src1](https://github.com/rafimatchen/tv) [src2](https://github.com/redux777/hisense-gtv-debloat) |
| `com.google.android.videos` | `do_not_touch` | Caution: optional component with firmware-dependent side effects. | [src1](https://debloattv.com/android-tv-debloat) [src2](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) [src3](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.android.htmlviewer` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.android.providers.downloads` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://dev.to/agentcreations/debloating-an-android-tv-device-over-adb-and-the-four-things-that-waste-an-evening-2n48) [src2](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.google.android.music` | `do_not_touch` | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.google.android.tvrecommendations` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://debloattv.com/android-tv-debloat) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.netflix.ninja` | `do_not_touch` | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) [src2](https://reddit.com/r/bravia/comments/czuo7q) |

## Never-Touch / Bootloop Risk Packages (48)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.vt.tv.input` | 0 | Load-bearing system component affecting HDMI-CEC control; do not disable. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) [src2](https://github.com/redux777/hisense-gtv-debloat) [src3](https://cleanyourtv.tools/tvs/hisense/u7-wutaishan) |
| `com.vt.tv.tvcenter` | 0 | Load-bearing system component affecting HDMI-CEC control; do not disable. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) [src2](https://github.com/redux777/hisense-gtv-debloat) [src3](https://cleanyourtv.tools/tvs/hisense/u7-wutaishan) |
| `com.vt.eula` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity, Home screen / launcher navigation; do not disable. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) [src2](https://github.com/redux777/hisense-gtv-debloat) |
| `com.vt.source.external` | 0 | Load-bearing system component affecting HDMI-CEC control; do not disable. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) [src2](https://github.com/redux777/hisense-gtv-debloat) |
| `com.vt.source.tuner` | 0 | Load-bearing system component affecting HDMI-CEC control; do not disable. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) [src2](https://github.com/redux777/hisense-gtv-debloat) |
| `com.vt.tv.commonui` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity, Home screen / launcher navigation; do not disable. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) [src2](https://github.com/redux777/hisense-gtv-debloat) |
| `com.vt.tvplayer` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) [src2](https://github.com/redux777/hisense-gtv-debloat) |
| `com.android.bluetooth` | 0 | Load-bearing system component affecting Chromecast / casting, Remote control / voice assistant; do not disable. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.android.providers.tv` | 0 | Load-bearing system component affecting HDMI-CEC control; do not disable. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.android.tv.settings` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.android.vending` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.dolby.android.audio.service` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.google.android.apps.mediashell` | 0 | Load-bearing system component affecting Chromecast / casting; do not disable. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.google.android.gms` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.google.android.tv.remote.service` | 0 | Load-bearing system component affecting Chromecast / casting, Remote control / voice assistant; do not disable. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.mediatek.android.tv.globalkeyoverlay` | 0 | Load-bearing system component affecting Chromecast / casting, Remote control / voice assistant; do not disable. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.mediatek.aowtis` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity, Home screen / launcher navigation; do not disable. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.mediatek.autopair` | 0 | Load-bearing system component affecting Chromecast / casting, Remote control / voice assistant; do not disable. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.mediatek.dtv.tvinput.framework.server` | 0 | Load-bearing system component affecting HDMI-CEC control; do not disable. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.mediatek.extservice` | 0 | Load-bearing system component affecting HDMI-CEC control; do not disable. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.mediatek.network` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity, Home screen / launcher navigation; do not disable. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.mediatek.partner.airplay` | 0 | Load-bearing system component affecting Chromecast / casting; do not disable. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.mediatek.system.pqrepository.overlay.config` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.mediatek.tis` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity, Home screen / launcher navigation; do not disable. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.mediatek.tv.agent` | 0 | Load-bearing system component affecting HDMI-CEC control; do not disable. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.netflix.tokenmanager` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity, Home screen / launcher navigation; do not disable. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.vt.avmiddleware` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.vt.edv.drmp` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.vt.roomcalibration` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.vt.tv.aipq` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.vt.tv.calmanconnector` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.vt.tv.mediacenter` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity, Home screen / launcher navigation; do not disable. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.vt.tv.singlelisten` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity, Home screen / launcher navigation; do not disable. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.vt.tv.videocolor` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |
| `com.vt.tvservice` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/jesusrojass/hisense-u8n-google-tv-debloat/blob/main/NOTES.md) |

## Structured Procedures (12)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `google-tv-hisense-google-tv-adb-disable` | `adb_disable` | Android 12, Android TV 12, Google TV 14 | `caution` | 3 | 40 | 2026-12-23 |
| `google-tv-hisense-google-tv-ota-block` | `ota_block` | Google TV 14 | `safe` | 1 | 2 | 2026-12-23 |
| `google-tv-hisense-google-tv-ad-telemetry-removal` | `ad_telemetry_removal` | unspecified | `conflict_flagged` | 18 | 9 | 2026-12-23 |
| `google-tv-hisense-google-tv-launcher-replace` | `launcher_replace` | Android 12, Android TV 12 | `conflict_flagged` | 2 | 21 | 2026-12-23 |
| `google-tv-hisense-google-tv-recovery` | `recovery` | Google TV 14 | `do_not_touch` | 0 | 6 | 2026-12-23 |
| `google-tv-hisense-google-tv-rollback` | `rollback` | Android TV 12 | `do_not_touch` | 0 | 1 | 2026-12-23 |
| `google-tv-all-adb-disable` | `adb_disable` | Android 10, Android 11, Android TV 11 | `risky` | 6 | 14 | 2026-12-23 |
| `google-tv-all-adb-uninstall-user0` | `adb_uninstall_user0` | Android 10 | `risky` | 179 | 31 | 2026-12-23 |
| `google-tv-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 10, Android 11 | `safe` | 2 | 1 | 2026-12-23 |
| `google-tv-all-launcher-replace` | `launcher_replace` | Android TV 11, Android TV 14 | `safe` | 2 | 3 | 2026-12-23 |
| `google-tv-all-recovery` | `recovery` | unspecified | `caution` | 0 | 0 | 2026-12-23 |
| `google-tv-all-rollback` | `rollback` | unspecified | `do_not_touch` | 0 | 1 | 2026-12-23 |
