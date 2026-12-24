# Honor MagicOS

> Back to [index.md](../../index.md) | Platform: `android_generic` | Category: **Phone** | Scope: `honor_magicos`

- **Brand:** honor
- **Aliases:** Honor, MagicOS
- **Firmware families:** Android
- **Summary counts:** 13 settled-safe · 4 conflict-flagged · 73 do-not-touch · 11 procedures
- **Manual & recovery guide:** [Honor MagicOS manual](../manuals/honor.md) · [Official doc](https://files.phonecompass.com/2026/03/honor-magic-v2-manual.pdf)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (13)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.facebook.orca` | 2 | `adb shell pm disable-user --user 0 com.facebook.orca` | `adb shell pm enable --user 0 com.facebook.orca` |
| `com.google.android.apps.docs` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.docs` | `adb shell pm enable --user 0 com.google.android.apps.docs` |
| `com.google.android.apps.photos` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.photos` | `adb shell pm enable --user 0 com.google.android.apps.photos` |
| `com.google.android.youtube` | 2 | `adb shell pm disable-user --user 0 com.google.android.youtube` | `adb shell pm enable --user 0 com.google.android.youtube` |
| `com.hihonor.magazine` | 2 | `adb shell pm disable-user --user 0 com.hihonor.magazine` | `adb shell pm enable --user 0 com.hihonor.magazine` |
| `com.instagram.android` | 2 | `adb shell pm disable-user --user 0 com.instagram.android` | `adb shell pm enable --user 0 com.instagram.android` |
| `com.twitter.android` | 2 | `adb shell pm disable-user --user 0 com.twitter.android` | `adb shell pm enable --user 0 com.twitter.android` |
| `com.coloros.assistantscreen` | 2 | `adb shell pm disable-user --user 0 com.coloros.assistantscreen` | `adb shell pm enable --user 0 com.coloros.assistantscreen` |
| `com.coloros.codebook` | 2 | `adb shell pm disable-user --user 0 com.coloros.codebook` | `adb shell pm enable --user 0 com.coloros.codebook` |
| `com.coloros.video` | 2 | `adb shell pm disable-user --user 0 com.coloros.video` | `adb shell pm enable --user 0 com.coloros.video` |
| `com.heytap.browser` | 2 | `adb shell pm disable-user --user 0 com.heytap.browser` | `adb shell pm enable --user 0 com.heytap.browser` |
| `com.heytap.pictorial` | 2 | `adb shell pm disable-user --user 0 com.heytap.pictorial` | `adb shell pm enable --user 0 com.heytap.pictorial` |
| `com.oplus.appdetail` | 2 | `adb shell pm disable-user --user 0 com.oplus.appdetail` | `adb shell pm enable --user 0 com.oplus.appdetail` |

## Conflict-Flagged Packages — Sources Disagree (4)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.touchtype.swiftkey` | `risky` | Caution: may affect Remote control / voice assistant, On-screen keyboard input depending on firmware. | [src1](https://xdaforums.com/t/debloating-the-honor-magic-v2-global-rom.4655079) [src2](https://xdaforums.com/t/debloating-the-honor-magic-v2-global-rom.4655079/page-2) [src3](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.google.android.gm` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/pixelcode01/uibloatwareregistry/blob/main/Honor/honor-bloatware-list.md) [src2](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.google.android.googlequicksearchbox` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/pixelcode01/uibloatwareregistry/blob/main/Honor/honor-bloatware-list.md) [src2](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.tcl.ttvs` | `risky` | Caution: may affect Wi-Fi / network connectivity, Settings app access depending on firmware. | [src1](https://github.com/gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md) [src2](https://github.com/gathin23/cleanyourtv/tree/main/examples) |

## Never-Touch / Bootloop Risk Packages (73)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.hihonor.android.launcher` | 0 | Caution: may affect Home screen / launcher navigation depending on firmware. | [src1](https://github.com/pixelcode01/uibloatwareregistry/blob/main/Honor/honor-bloatware-list.md) [src2](https://xdaforums.com/t/debloating-the-honor-magic-v2-global-rom.4655079) [src3](https://xdaforums.com/t/debloating-the-honor-magic-v2-global-rom.4655079/page-2) |
| `com.google.android.gms` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/pixelcode01/uibloatwareregistry/blob/main/Honor/honor-bloatware-list.md) [src2](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.hihonor.systemappsupdater` | 0 | Load-bearing system component affecting System OTA updates; do not disable. | [src1](https://xdaforums.com/t/debloating-the-honor-magic-v2-global-rom.4655079) [src2](https://xdaforums.com/t/debloating-the-honor-magic-v2-global-rom.4655079/page-2) |
| `android.process.media` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.android.certinstaller` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity; do not disable. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.android.companiondevicemanager` | 0 | Load-bearing system component affecting Bluetooth / accessory pairing; do not disable. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.android.cts.priv.ctsshim` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.android.documentsui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.android.location.fused` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity; do not disable. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.android.providers.downloads` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.android.providers.downloads.ui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.android.providers.telephony` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.android.se` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.android.settings` | 0 | Load-bearing system component affecting Settings app access; do not disable. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.android.settings.intelligence` | 0 | Load-bearing system component affecting Settings app access; do not disable. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.android.shell` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.android.simappdialog` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.android.storagemanger` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.android.systemui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.android.traceur` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.android.vending` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.google.android.apps.turbo` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.google.android.ext.services` | 0 | Load-bearing system component affecting Notifications or system gestures; do not disable. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.google.android.gsf` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.google.android.gsf.login` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.google.android.inputmethod.latin` | 0 | Load-bearing system component affecting On-screen keyboard input; do not disable. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.google.android.partnersetup` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.google.android.webview` | 0 | Load-bearing system component affecting In-app web views and sign-in screens; do not disable. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.hihonor.systemmanager` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/pixelcode01/uibloatwareregistry/blob/main/Honor/honor-bloatware-list.md) |
| `com.hihonor.systemserver` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/pixelcode01/uibloatwareregistry/blob/main/Honor/honor-bloatware-list.md) |
| `com.hisi.mapcon` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity, VoLTE / Wi-Fi Calling / IMS; do not disable. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.huawei.android.dsdscardmanager` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.huawei.android.hwaps` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.huawei.android.hwouc` | 0 | Load-bearing system component affecting System OTA updates; do not disable. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |
| `com.huawei.android.instantshare` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-list-of-bloatware-on-emui-safe-to-remove.3700814) |

## Structured Procedures (11)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `android-generic-honor-magicos-launcher-replace` | `launcher_replace` | Android 16, MagicOS 8 | `safe` | 2 | 1 | 2026-12-24 |
| `android-generic-honor-magicos-adb-disable` | `adb_disable` | Android 16, MagicOS 8 | `risky` | 135 | 63 | 2026-12-24 |
| `android-generic-honor-magicos-ota-block` | `ota_block` | Android 16, MagicOS 8 | `safe` | 1 | 1 | 2026-12-24 |
| `android-generic-honor-magicos-adb-uninstall-user0` | `adb_uninstall_user0` | Android 15 | `safe` | 1 | 0 | 2026-12-24 |
| `android-generic-all-adb-disable` | `adb_disable` | Android 12, Android 13, Android 15 | `safe` | 18 | 12 | 2026-12-24 |
| `android-generic-all-ad-telemetry-removal` | `ad_telemetry_removal` | ColorOS 14, ColorOS 16, HyperOS 3 | `safe` | 3 | 0 | 2026-12-24 |
| `android-generic-all-adb-uninstall-user0` | `adb_uninstall_user0` | Android 10, Android 13, Android 14 | `safe` | 50 | 1 | 2026-12-24 |
| `android-generic-all-ota-block` | `ota_block` | Android 10 | `safe` | 1 | 0 | 2026-12-24 |
| `android-generic-all-launcher-replace` | `launcher_replace` | unspecified | `do_not_touch` | 0 | 2 | 2026-12-24 |
| `android-generic-all-recovery` | `recovery` | Fire OS 7, Google TV 12 | `do_not_touch` | 0 | 5 | 2026-12-23 |
| `android-generic-all-rollback` | `rollback` | HyperOS 3 | `do_not_touch` | 0 | 1 | 2026-12-24 |
