# Insignia Fire TV

> Back to [index.md](../../index.md) | Platform: `fire_tv` | Category: **TV** | Scope: `insignia_fire_tv`

- **Brand:** insignia
- **Aliases:** Insignia TV
- **Firmware families:** Fire OS
- **Summary counts:** 22 settled-safe · 6 conflict-flagged · 6 do-not-touch · 10 procedures

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (22)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.amazon.client.metrics` | 2 | `adb shell pm disable-user --user 0 com.amazon.client.metrics` | `adb shell pm enable --user 0 com.amazon.client.metrics` |
| `com.amazon.device.crashmanager` | 2 | `adb shell pm disable-user --user 0 com.amazon.device.crashmanager` | `adb shell pm enable --user 0 com.amazon.device.crashmanager` |
| `com.amazon.bueller.photos` | 4 | `adb shell pm disable-user --user 0 com.amazon.bueller.photos` | `adb shell pm enable --user 0 com.amazon.bueller.photos` |
| `com.amazon.hybridadidservice` | 4 | `adb shell pm disable-user --user 0 com.amazon.hybridadidservice` | `adb shell pm enable --user 0 com.amazon.hybridadidservice` |
| `com.amazon.shoptv.firetv.client` | 4 | `adb shell pm disable-user --user 0 com.amazon.shoptv.firetv.client` | `adb shell pm enable --user 0 com.amazon.shoptv.firetv.client` |
| `com.amazon.wirelessmetrics.service` | 4 | `adb shell pm disable-user --user 0 com.amazon.wirelessmetrics.service` | `adb shell pm enable --user 0 com.amazon.wirelessmetrics.service` |
| `com.amazon.alexashopping` | 3 | `adb shell pm disable-user --user 0 com.amazon.alexashopping` | `adb shell pm enable --user 0 com.amazon.alexashopping` |
| `com.amazon.perfcollection` | 3 | `adb shell pm disable-user --user 0 com.amazon.perfcollection` | `adb shell pm enable --user 0 com.amazon.perfcollection` |
| `com.amazon.sneakpeek` | 3 | `adb shell pm disable-user --user 0 com.amazon.sneakpeek` | `adb shell pm enable --user 0 com.amazon.sneakpeek` |
| `com.amazon.tahoe` | 3 | `adb shell pm disable-user --user 0 com.amazon.tahoe` | `adb shell pm enable --user 0 com.amazon.tahoe` |
| `com.amazon.tv.easyupgrade` | 3 | `adb shell pm disable-user --user 0 com.amazon.tv.easyupgrade` | `adb shell pm enable --user 0 com.amazon.tv.easyupgrade` |
| `com.amazon.firehomestarter` | 2 | `adb shell pm disable-user --user 0 com.amazon.firehomestarter` | `adb shell pm enable --user 0 com.amazon.firehomestarter` |
| `com.amazon.franktvinput` | 2 | `adb shell pm disable-user --user 0 com.amazon.franktvinput` | `adb shell pm enable --user 0 com.amazon.franktvinput` |
| `com.amazon.livedeviceservice` | 2 | `adb shell pm disable-user --user 0 com.amazon.livedeviceservice` | `adb shell pm enable --user 0 com.amazon.livedeviceservice` |
| `com.amazon.neo.minerva` | 2 | `adb shell pm disable-user --user 0 com.amazon.neo.minerva` | `adb shell pm enable --user 0 com.amazon.neo.minerva` |
| `com.amazon.perfc` | 2 | `adb shell pm disable-user --user 0 com.amazon.perfc` | `adb shell pm enable --user 0 com.amazon.perfc` |
| `com.amazon.privacypassservice` | 2 | `adb shell pm disable-user --user 0 com.amazon.privacypassservice` | `adb shell pm enable --user 0 com.amazon.privacypassservice` |
| `com.amazon.systemnotices` | 2 | `adb shell pm disable-user --user 0 com.amazon.systemnotices` | `adb shell pm enable --user 0 com.amazon.systemnotices` |
| `com.amazon.tv.alexanotifications` | 2 | `adb shell pm disable-user --user 0 com.amazon.tv.alexanotifications` | `adb shell pm enable --user 0 com.amazon.tv.alexanotifications` |
| `com.amazon.tv.developer.dataservice` | 2 | `adb shell pm disable-user --user 0 com.amazon.tv.developer.dataservice` | `adb shell pm enable --user 0 com.amazon.tv.developer.dataservice` |
| `com.amazon.tv.releasenotes` | 2 | `adb shell pm disable-user --user 0 com.amazon.tv.releasenotes` | `adb shell pm enable --user 0 com.amazon.tv.releasenotes` |
| `com.amazon.uxnotification` | 2 | `adb shell pm disable-user --user 0 com.amazon.uxnotification` | `adb shell pm enable --user 0 com.amazon.uxnotification` |

## Conflict-Flagged Packages — Sources Disagree (6)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.amazon.avod` | `risky` | Reported breakage: Remote control / voice assistant. | [src1](https://github.com/pulgagr/tv-vibehack-firetv) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629/page-6) |
| `com.amazon.ceviche` | `risky` | Reported breakage: Wi-Fi / network connectivity, Settings app access. | [src1](https://fossfeed.com/noted/i-debloated-my-fire-tv) [src2](https://debloattv.com/fire-tv-stick-4k) [src3](https://debloattv.com/fire-tv-stick-4k-max) |
| `com.amazon.tv.forcedotaupdater.v2` | `risky` | Caution: may affect Settings app access, System OTA updates depending on firmware. | [src1](https://xdaforums.com/t/getting-all-blacklisted-system-user-packages-back-any-fire-os-version-root-only.4579645) [src2](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) [src3](https://xdaforums.com/t/how-to-disable-ota-on-new-firestick-being-setup.4405817) |
| `com.amazon.cardinal` | `risky` | Reported breakage: Remote control / voice assistant. | [src1](https://xdaforums.com/t/fire-tv-stick-4k-packages-to-disable-and-debloat-on-firmware-6-2-6-8-test-in-progress.4060645) [src2](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.amazon.gamehub` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) [src2](https://debloattv.com/fire-tv-stick-4k-max) |
| `com.fireos.arcus.proxy` | `risky` | Caution: may affect Settings app access, System OTA updates depending on firmware. | [src1](https://xdaforums.com/t/getting-all-blacklisted-system-user-packages-back-any-fire-os-version-root-only.4579645) [src2](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |

## Never-Touch / Bootloop Risk Packages (6)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.amazon.adep` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/pulgagr/tv-vibehack-firetv) |
| `com.amazon.ftvads.deeplinking` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/pulgagr/tv-vibehack-firetv) |
| `com.amazon.tv.settings.v2` | 0 | Load-bearing system component affecting Settings app access, App store / updates; do not disable. | [src1](https://github.com/pulgagr/tv-vibehack-firetv) |
| `com.android.systemui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629/page-6) |
| `android.ext.services` | 1 | Bootloop or brick risk reported; also impacts Settings app access. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.amazon.prism.android.service` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |

## Structured Procedures (10)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `fire-tv-insignia-fire-tv-ad-telemetry-removal` | `ad_telemetry_removal` | Fire OS 6 | `safe` | 3 | 3 | 2026-12-23 |
| `fire-tv-insignia-fire-tv-ota-block` | `ota_block` | Android 16 | `caution` | 1 | 1 | 2026-12-23 |
| `fire-tv-insignia-fire-tv-launcher-replace` | `launcher_replace` | Android 16 | `safe` | 2 | 1 | 2026-12-23 |
| `fire-tv-insignia-fire-tv-adb-disable` | `adb_disable` | Android 16, Fire OS 6, Fire OS 7 | `conflict_flagged` | 104 | 20 | 2026-12-23 |
| `fire-tv-all-ota-block` | `ota_block` | Android 11, Fire OS 6 | `safe` | 1 | 4 | 2026-12-23 |
| `fire-tv-all-launcher-replace` | `launcher_replace` | Android 11, Fire OS 5, Fire OS 6 | `safe` | 7 | 5 | 2026-12-23 |
| `fire-tv-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 11, Fire OS 7 | `safe` | 4 | 0 | 2026-12-23 |
| `fire-tv-all-adb-disable` | `adb_disable` | Android 11, Fire OS 5, Fire OS 6 | `conflict_flagged` | 153 | 26 | 2026-12-23 |
| `fire-tv-all-rollback` | `rollback` | Fire OS 6 | `caution` | 0 | 0 | 2026-12-23 |
| `fire-tv-all-recovery` | `recovery` | Fire OS 5 | `do_not_touch` | 0 | 1 | 2026-12-23 |
