# Fire TV Cube

> Back to [index.md](../../index.md) | Platform: `fire_tv` | Category: **TV** | Scope: `fire_tv_cube`

- **Brand:** amazon
- **Aliases:** Fire Cube
- **Firmware families:** Fire OS
- **Summary counts:** 29 settled-safe · 10 conflict-flagged · 9 do-not-touch · 9 procedures

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (29)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.amazon.ags.app` | 2 | `adb shell pm disable-user --user 0 com.amazon.ags.app` | `adb shell pm enable --user 0 com.amazon.ags.app` |
| `com.amazon.bueller.music` | 2 | `adb shell pm disable-user --user 0 com.amazon.bueller.music` | `adb shell pm enable --user 0 com.amazon.bueller.music` |
| `com.amazon.bueller.photos` | 2 | `adb shell pm disable-user --user 0 com.amazon.bueller.photos` | `adb shell pm enable --user 0 com.amazon.bueller.photos` |
| `com.amazon.device.software.ota.override` | 2 | `adb shell pm disable-user --user 0 com.amazon.device.software.ota.override` | `adb shell pm enable --user 0 com.amazon.device.software.ota.override` |
| `com.amazon.firehomestarter` | 2 | `adb shell pm disable-user --user 0 com.amazon.firehomestarter` | `adb shell pm enable --user 0 com.amazon.firehomestarter` |
| `com.amazon.dp.logger` | 5 | `adb shell pm disable-user --user 0 com.amazon.dp.logger` | `adb shell pm enable --user 0 com.amazon.dp.logger` |
| `com.amazon.hybridadidservice` | 4 | `adb shell pm disable-user --user 0 com.amazon.hybridadidservice` | `adb shell pm enable --user 0 com.amazon.hybridadidservice` |
| `com.amazon.wirelessmetrics.service` | 4 | `adb shell pm disable-user --user 0 com.amazon.wirelessmetrics.service` | `adb shell pm enable --user 0 com.amazon.wirelessmetrics.service` |
| `com.amazon.client.metrics.api` | 3 | `adb shell pm disable-user --user 0 com.amazon.client.metrics.api` | `adb shell pm enable --user 0 com.amazon.client.metrics.api` |
| `com.amazon.perfcollection` | 3 | `adb shell pm disable-user --user 0 com.amazon.perfcollection` | `adb shell pm enable --user 0 com.amazon.perfcollection` |
| `com.amazon.providers.contentsupport` | 3 | `adb shell pm disable-user --user 0 com.amazon.providers.contentsupport` | `adb shell pm enable --user 0 com.amazon.providers.contentsupport` |
| `com.amazon.sneakpeek` | 3 | `adb shell pm disable-user --user 0 com.amazon.sneakpeek` | `adb shell pm enable --user 0 com.amazon.sneakpeek` |
| `com.amazon.tv.fw.metrics` | 3 | `adb shell pm disable-user --user 0 com.amazon.tv.fw.metrics` | `adb shell pm enable --user 0 com.amazon.tv.fw.metrics` |
| `com.amazon.client.metrics` | 2 | `adb shell pm disable-user --user 0 com.amazon.client.metrics` | `adb shell pm enable --user 0 com.amazon.client.metrics` |
| `com.amazon.dcp` | 2 | `adb shell pm disable-user --user 0 com.amazon.dcp` | `adb shell pm enable --user 0 com.amazon.dcp` |
| `com.amazon.franktvinput` | 2 | `adb shell pm disable-user --user 0 com.amazon.franktvinput` | `adb shell pm enable --user 0 com.amazon.franktvinput` |
| `com.amazon.livedeviceservice` | 2 | `adb shell pm disable-user --user 0 com.amazon.livedeviceservice` | `adb shell pm enable --user 0 com.amazon.livedeviceservice` |
| `com.amazon.neo.minerva` | 2 | `adb shell pm disable-user --user 0 com.amazon.neo.minerva` | `adb shell pm enable --user 0 com.amazon.neo.minerva` |
| `com.amazon.perfc` | 2 | `adb shell pm disable-user --user 0 com.amazon.perfc` | `adb shell pm enable --user 0 com.amazon.perfc` |
| `com.amazon.privacypassservice` | 2 | `adb shell pm disable-user --user 0 com.amazon.privacypassservice` | `adb shell pm enable --user 0 com.amazon.privacypassservice` |
| `com.amazon.shpm` | 2 | `adb shell pm disable-user --user 0 com.amazon.shpm` | `adb shell pm enable --user 0 com.amazon.shpm` |
| `com.amazon.systemnotices` | 2 | `adb shell pm disable-user --user 0 com.amazon.systemnotices` | `adb shell pm enable --user 0 com.amazon.systemnotices` |
| `com.amazon.tv.developer.dataservice` | 2 | `adb shell pm disable-user --user 0 com.amazon.tv.developer.dataservice` | `adb shell pm enable --user 0 com.amazon.tv.developer.dataservice` |
| `com.amazon.tv.releasenotes` | 2 | `adb shell pm disable-user --user 0 com.amazon.tv.releasenotes` | `adb shell pm enable --user 0 com.amazon.tv.releasenotes` |
| `com.amazon.uxnotification` | 2 | `adb shell pm disable-user --user 0 com.amazon.uxnotification` | `adb shell pm enable --user 0 com.amazon.uxnotification` |
| `com.amazon.whisperlink.core.android` | 2 | `adb shell pm disable-user --user 0 com.amazon.whisperlink.core.android` | `adb shell pm enable --user 0 com.amazon.whisperlink.core.android` |
| `com.ivona.orchestrator` | 2 | `adb shell pm disable-user --user 0 com.ivona.orchestrator` | `adb shell pm enable --user 0 com.ivona.orchestrator` |
| `com.ivona.tts.oem` | 2 | `adb shell pm disable-user --user 0 com.ivona.tts.oem` | `adb shell pm enable --user 0 com.ivona.tts.oem` |
| `com.svox.pico` | 2 | `adb shell pm disable-user --user 0 com.svox.pico` | `adb shell pm enable --user 0 com.svox.pico` |

## Conflict-Flagged Packages — Sources Disagree (10)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.amazon.adep` | `do_not_touch` | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371/preview) [src2](https://xdaforums.com/t/temp-root-firetv-3rd-gen-cube-gazelle-ps7652.4596733) |
| `com.amazon.device.software.ota` | `risky` | Caution: may affect Wi-Fi / network connectivity, Remote control / voice assistant depending on firmware. | [src1](https://xdaforums.com/t/temp-root-firetv-3rd-gen-cube-gazelle-ps7652.4596733) [src2](https://xdaforums.com/t/fire-tv-cube-3-gazelle-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371/preview) |
| `com.amazon.tv.livetv` | `risky` | Reported breakage: HDMI-CEC control. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371/preview) [src2](https://xdaforums.com/t/temp-root-firetv-3rd-gen-cube-gazelle-ps7652.4596733) |
| `com.amazon.tv.ime` | `do_not_touch` | Load-bearing system component affecting Remote control / voice assistant, On-screen keyboard input; do not disable. | [src1](https://debloattv.com/fire-tv-debloat) [src2](https://github.com/roy9611/firetv-safe-debloat) [src3](https://xdaforums.com/t/tool-open-source-firetv-clean-root-true-native-launcher-replacement-debloat-via-in-memory-root-0-ms-home-latency-fire-os-7.4805695) |
| `com.amazon.ceviche` | `risky` | Reported breakage: Wi-Fi / network connectivity, Settings app access. | [src1](https://fossfeed.com/noted/i-debloated-my-fire-tv) [src2](https://debloattv.com/fire-tv-stick-4k) [src3](https://debloattv.com/fire-tv-stick-4k-max) |
| `com.amazon.device.metrics` | `risky` | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://debloattv.com/fire-tv-stick-4k) [src2](https://github.com/wb2024/firestrip) [src3](https://tvremotely.com/guides/claude-code-fire-tv) |
| `com.amazon.vizzini` | `risky` | Load-bearing system component affecting Remote control / voice assistant; do not disable. | [src1](https://debloattv.com/fire-tv-debloat) [src2](https://xdaforums.com/t/fire-tv-stick-4k-packages-to-disable-and-debloat-on-firmware-6-2-6-8-test-in-progress.4060645) [src3](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.amazon.device.settings` | `risky` | Reported breakage: Settings app access, Home screen / launcher navigation. | [src1](https://xdaforums.com/t/fire-tv-stick-4k-packages-to-disable-and-debloat-on-firmware-6-2-6-8-test-in-progress.4060645) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.amazon.ssmsys` | `risky` | Caution: may affect Wi-Fi / network connectivity, Settings app access depending on firmware. | [src1](https://github.com/humblemuzzu/dumbtv/blob/main/docs/TROUBLESHOOTING.md) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.android.providers.downloads` | `do_not_touch` | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/wb2024/firestrip) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |

## Never-Touch / Bootloop Risk Packages (9)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.amazon.adep` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371/preview) [src2](https://xdaforums.com/t/temp-root-firetv-3rd-gen-cube-gazelle-ps7652.4596733) |
| `android.ext.services` | 1 | Bootloop or brick risk reported; also impacts Settings app access. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371/preview) |
| `com.amazon.prism.android.service` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371/preview) |
| `com.amazon.tv.ime` | 1 | Load-bearing system component affecting Remote control / voice assistant, On-screen keyboard input; do not disable. | [src1](https://debloattv.com/fire-tv-debloat) [src2](https://github.com/roy9611/firetv-safe-debloat) [src3](https://xdaforums.com/t/tool-open-source-firetv-clean-root-true-native-launcher-replacement-debloat-via-in-memory-root-0-ms-home-latency-fire-os-7.4805695) |
| `com.amazon.imp` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://debloattv.com/fire-tv-debloat) [src2](https://github.com/1pointx/firestick-debloat) [src3](https://github.com/victorlpzv22/firetv-debloat) |
| `com.amazon.tv.oobe` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity; do not disable. | [src1](https://debloattv.com/fire-tv-debloat) [src2](https://debloattv.com/fire-tv-stick-4k-max) [src3](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.android.providers.downloads` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/wb2024/firestrip) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.android.systemui` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/wb2024/firestrip) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.amazon.tv.settings.v2` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity, Settings app access; do not disable. | [src1](https://github.com/sarg338/homestead) |

## Structured Procedures (9)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `fire-tv-fire-tv-cube-ota-block` | `ota_block` | unspecified | `caution` | 1 | 1 | 2026-12-23 |
| `fire-tv-fire-tv-cube-launcher-replace` | `launcher_replace` | unspecified | `safe` | 2 | 2 | 2026-12-23 |
| `fire-tv-fire-tv-cube-adb-disable` | `adb_disable` | unspecified | `conflict_flagged` | 45 | 12 | 2026-12-23 |
| `fire-tv-all-ota-block` | `ota_block` | Android 11, Fire OS 6 | `safe` | 1 | 4 | 2026-12-23 |
| `fire-tv-all-launcher-replace` | `launcher_replace` | Android 11, Fire OS 5, Fire OS 6 | `safe` | 7 | 5 | 2026-12-23 |
| `fire-tv-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 11, Fire OS 7 | `safe` | 4 | 0 | 2026-12-23 |
| `fire-tv-all-adb-disable` | `adb_disable` | Android 11, Fire OS 5, Fire OS 6 | `conflict_flagged` | 153 | 26 | 2026-12-23 |
| `fire-tv-all-rollback` | `rollback` | Fire OS 6 | `caution` | 0 | 0 | 2026-12-23 |
| `fire-tv-all-recovery` | `recovery` | Fire OS 5 | `do_not_touch` | 0 | 1 | 2026-12-23 |
