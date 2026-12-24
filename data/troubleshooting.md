# Troubleshooting & Recovery Guide

> Back to [index.md](../index.md) | Synthesized from [Gathin23/cleanyourtv](https://github.com/Gathin23/cleanyourtv) (MIT — see [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md)).

Total structured troubleshooting entries: **77**.

## App Crashes

### Apps crash on login screens or Android Auto fails after debloat

- **Brands:** all | **Platforms:** `android_generic, samsung_oneui, xiaomi_hyperos`
- **Cause:** Android System WebView (`com.google.android.webview`), Chrome, or Android Auto (`com.google.android.projection.gearhead`) was disabled.
- **Fix steps:**
  - Re-enable WebView: `adb shell pm enable --user 0 com.google.android.webview`.
  - For Android Auto, re-enable `com.google.android.projection.gearhead` and `com.google.android.tts`.
  - Reboot and verify WebView implementation in Settings > Developer options > WebView implementation.
- **Source:** [source reference](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json)

## Audio Hdmi

### Bluetooth headphones connect, but the sound stays on the soundbar or the speakers (TCL)

- **Brands:** tcl | **Platforms:** `google_tv`
- **Cause:** Documented audio/hdmi issue affecting Settings app access, Bluetooth / accessory pairing.
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
- **Diagnostic / recovery commands:**
```sh
settings get global tcl_device_out_type'
settings put global tcl_device_out_type 4'
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#bluetooth-headphones-connect-but-the-sound-stays-on-the-soundbar-or-the)

### The Inputs list shows the empty HDMI 1 as connected, and a device on HDMI 2 nowhere (TCL UnionTV)

- **Brands:** tcl | **Platforms:** `android_tv`
- **Cause:** Documented audio/hdmi issue affecting Home screen / launcher navigation, HDMI-CEC control.
- **Fix steps:**
  - Check the linked CleanYourTV documentation section for model-specific mitigation steps before modifying system packages.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#the-inputs-list-shows-the-empty-hdmi-1-as-connected-and-a-device-on-hdmi)

## Banking Knox

### Samsung banking apps, Samsung Wallet, Secure Folder, or Play Integrity broken after debloat

- **Brands:** samsung | **Platforms:** `samsung_oneui`
- **Cause:** Knox attestation, KLMS/SKMS agent, or Google Play Services/Play Store helper packages were disabled.
- **Fix steps:**
  - Re-enable Knox/Wallet/Play helpers via `adb shell pm enable --user 0 <pkg>` (or `cmd package install-existing --user 0 <pkg>` if uninstalled).
  - Keep `com.google.android.gms`, `com.google.android.gsf`, `com.android.vending`, and Samsung Knox/Pass packages enabled.
  - Reboot and verify Play Integrity / banking login before making any further changes.
- **Source:** [source reference](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json)

## Bootloop

### Xiaomi / Redmi / POCO bootloop after disabling Find Device or MIUI Security Center

- **Brands:** xiaomi, redmi, poco | **Platforms:** `xiaomi_hyperos`
- **Cause:** `com.xiaomi.finddevice` or `com.miui.securitycenter` (both load-bearing on MIUI/HyperOS) was disabled or uninstalled.
- **Fix steps:**
  - If ADB still responds briefly during boot, run `adb shell cmd package install-existing --user 0 com.xiaomi.finddevice` and `com.miui.securitycenter`, then `pm enable`.
  - If ADB is unreachable, enter Mi Recovery (Power + Volume Up) and restore via Mi Assistant or Factory Data Reset.
  - Never disable `com.xiaomi.finddevice` or `com.miui.securitycenter` on MIUI/HyperOS.
- **Source:** [source reference](https://github.com/leekaomin380/android-debloat-rescue/blob/master/docs/01-finddevice-bootloop.md)

## Messaging Network

### RCS chat / Google Messages stuck connecting or failing after debloat

- **Brands:** all | **Platforms:** `android_generic, samsung_oneui, xiaomi_hyperos`
- **Cause:** Carrier Services (`com.google.android.ims`) or IMS/Play Services helpers were disabled.
- **Fix steps:**
  - Re-enable Carrier Services (`adb shell pm enable --user 0 com.google.android.ims`) and confirm Google Play Services (`com.google.android.gms`) is enabled.
  - Clear cache of Google Messages, toggle RCS off and back on, and reboot.
- **Source:** [source reference](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json)

### VoLTE or Wi-Fi Calling (VoWiFi) disappeared after phone debloat

- **Brands:** all | **Platforms:** `android_generic, samsung_oneui, xiaomi_hyperos`
- **Cause:** OEM IMS, carrier config, or telephony entitlement packages were disabled.
- **Fix steps:**
  - Re-enable IMS and carrier entitlement packages from your `rollback.sh` backup.
  - Check `adb shell pm list packages -d --user 0 | grep -iE 'ims|carrier|epdg|wfc'` and re-enable any disabled telephony helpers.
  - Toggle Airplane Mode on/off or reboot.
- **Source:** [source reference](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json)

## Network Dns

### A VPN app on the TV makes strict Private DNS fail every lookup

- **Brands:** xiaomi | **Platforms:** `android_tv`
- **Cause:** Documented network/dns issue affecting Wi-Fi / network connectivity, Settings app access.
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
  - Check system clock sync, VPN interactions, and router DNS rules when using Private DNS.
- **Diagnostic / recovery commands:**
```sh
settings put global private_dns_mode opportunistic'
settings delete global private_dns_specifier'
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#a-vpn-app-on-the-tv-makes-strict-private-dns-fail-every-lookup)

### After a power cut the clock is wrong and no app connects, with strict Private DNS

- **Brands:** philips | **Platforms:** `android_tv`
- **Cause:** Documented network/dns issue affecting Wi-Fi / network connectivity, Settings app access.
- **Affected packages:** `org.droidtv.icp`
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
  - Check system clock sync, VPN interactions, and router DNS rules when using Private DNS.
- **Diagnostic / recovery commands:**
```sh
settings get global private_dns_mode'
settings put global private_dns_mode opportunistic'
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#after-a-power-cut-the-clock-is-wrong-and-no-app-connects-with-strict-pri)

### Afterwards

- **Brands:** tcl | **Platforms:** `android_tv`
- **Cause:** Documented network/dns issue affecting Wi-Fi / network connectivity, Home screen / launcher navigation.
- **Fix steps:**
  - Cold-reboot the TV after applying the change and re-check the affected feature.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/REMOTE.md#afterwards)

### An app says it can't connect right after the TV wakes from standby

- **Brands:** sony | **Platforms:** `google_tv`
- **Cause:** Documented network/dns issue affecting Wi-Fi / network connectivity, Settings app access.
- **Affected packages:** `com.google.android.youtube.tv`
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
  - Check system clock sync, VPN interactions, and router DNS rules when using Private DNS.
- **Diagnostic / recovery commands:**
```sh
settings get global private_dns_mode'       # hostname = strict
settings put global private_dns_mode opportunistic'
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#an-app-says-it-can-t-connect-right-after-the-tv-wakes-from-standby)

### An app that runs a local VPN is on until the next boot, then gone

- **Brands:** xiaomi | **Platforms:** `android_tv, google_tv`
- **Cause:** Documented network/dns issue affecting Wi-Fi / network connectivity, Settings app access, Chromecast / casting.
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
  - Cold-reboot the TV after applying the change and re-check the affected feature.
  - Check system clock sync, VPN interactions, and router DNS rules when using Private DNS.
- **Diagnostic / recovery commands:**
```sh
settings put secure always_on_vpn_app <package>; settings put secure always_on_vpn_lockdown 0'
settings delete secure always_on_vpn_app; settings delete secure always_on_vpn_lockdown'
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#an-app-that-runs-a-local-vpn-is-on-until-the-next-boot-then-gone)

### Exit codes, and a weekly job

- **Brands:** all | **Platforms:** `android_tv`
- **Cause:** Documented network/dns issue affecting Wi-Fi / network connectivity.
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
- **Diagnostic / recovery commands:**
```sh
cmd package
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/firmware-updates.md#exit-codes-and-a-weekly-job)

### Open ADB again, then check

- **Brands:** all | **Platforms:** `android_tv`
- **Cause:** Documented network/dns issue affecting Wi-Fi / network connectivity.
- **Fix steps:**
  - Cold-reboot the TV after applying the change and re-check the affected feature.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/firmware-updates.md#open-adb-again-then-check)

### Option B: a helper device as a subnet router

- **Brands:** all | **Platforms:** `android_tv`
- **Cause:** Documented network/dns issue affecting Wi-Fi / network connectivity, Settings app access.
- **Fix steps:**
  - Check the linked CleanYourTV documentation section for model-specific mitigation steps before modifying system packages.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/REMOTE.md#option-b-a-helper-device-as-a-subnet-router)

### Putting it back with --fix

- **Brands:** all | **Platforms:** `android_tv`
- **Cause:** Documented network/dns issue affecting Wi-Fi / network connectivity, Settings app access, Home screen / launcher navigation.
- **Fix steps:**
  - Re-enable affected package(s) with `adb shell pm enable --user 0 <pkg>` and reboot.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/firmware-updates.md#putting-it-back-with-fix)

### The Wi-Fi still reads connected after a long standby, and nothing gets through until it is switched off and on

- **Brands:** tcl | **Platforms:** `google_tv`
- **Cause:** Documented network/dns issue affecting Wi-Fi / network connectivity, Settings app access, Home screen / launcher navigation.
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
- **Diagnostic / recovery commands:**
```sh
settings put system tcl_sys_network_standby_enabled 1'
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#the-wi-fi-still-reads-connected-after-a-long-standby-and-nothing-gets-th)

### The router's domain rules stop applying to the TV after Private DNS

- **Brands:** tcl | **Platforms:** `android_tv`
- **Cause:** Documented network/dns issue affecting Settings app access.
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
  - Check system clock sync, VPN interactions, and router DNS rules when using Private DNS.
- **Diagnostic / recovery commands:**
```sh
settings put global private_dns_mode opportunistic'
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#the-router-s-domain-rules-stop-applying-to-the-tv-after-private-dns)

### Things that matter more when you aren't there

- **Brands:** tcl | **Platforms:** `google_tv`
- **Cause:** Documented network/dns issue affecting Wi-Fi / network connectivity, Settings app access, Chromecast / casting.
- **Affected packages:** `com.tailscale.ipn`
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
  - Re-enable affected package(s) with `adb shell pm enable --user 0 <pkg>` and reboot.
  - Cold-reboot the TV after applying the change and re-check the affected feature.
- **Diagnostic / recovery commands:**
```sh
settings put secure always_on_vpn_app com.tailscale.ipn'
settings put secure always_on_vpn_lockdown 0'
settings put secure always_on_vpn_app ""
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/REMOTE.md#things-that-matter-more-when-you-aren-t-there)

### Xiaomi CN firmware: Settings freezes or crashes after the debloat

- **Brands:** xiaomi | **Platforms:** `android_tv`
- **Cause:** Documented network/dns issue affecting Wi-Fi / network connectivity, Settings app access.
- **Affected packages:** `com.xiaomi.mitv.settings`
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
  - Re-enable affected package(s) with `adb shell pm enable --user 0 <pkg>` and reboot.
  - Cold-reboot the TV after applying the change and re-check the affected feature.
- **Diagnostic / recovery commands:**
```sh
pm enable
pm enable mitv.service"
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#xiaomi-cn-firmware-settings-freezes-or-crashes-after-the-debloat)

## Notifications Gestures

### Xiaomi / POCO HyperOS delayed notifications or broken full-screen gestures

- **Brands:** xiaomi, redmi, poco | **Platforms:** `xiaomi_hyperos`
- **Cause:** System launcher (`com.miui.home` / `com.mi.android.globallauncher`) or battery/push helper services were disabled.
- **Fix steps:**
  - Re-enable the stock launcher (`adb shell pm enable --user 0 com.miui.home` or `com.mi.android.globallauncher`) to restore HyperOS navigation gestures.
  - Do not disable `com.miui.powerkeeper` without checking notification delivery; set messaging apps to No Restrictions in Battery settings.
  - Reboot after re-enabling stock launcher or notification services.
- **Source:** [source reference](https://github.com/h3nc4/hypergesture)

## Oem Features

### Google Pixel Call Screening, Now Playing, or Live Caption stopped working

- **Brands:** google | **Platforms:** `android_generic`
- **Cause:** Android System Intelligence (`com.google.android.as`) or Private Compute Services (`com.google.android.as.oss`) was disabled.
- **Fix steps:**
  - Run `adb shell pm enable --user 0 com.google.android.as` and `adb shell pm enable --user 0 com.google.android.as.oss`.
  - Reboot and re-verify Call Screening / Live Caption toggles inside Phone and Sound settings.
- **Source:** [source reference](https://github.com/emylfy/pixel-debloat)

### Motorola Moto Actions, Smart Connect (Ready For), or lock screen broken after debloat

- **Brands:** motorola | **Platforms:** `android_generic`
- **Cause:** `com.motorola.actions`, `com.motorola.moto`, or Smart Connect helper packages were disabled.
- **Fix steps:**
  - Re-enable `com.motorola.actions` and `com.motorola.moto` via `adb shell pm enable --user 0 <pkg>`.
  - Only disable carrier/ad packages such as Live Lock Screen / Glance / AppBox rather than core `com.motorola.*` UX services.
- **Source:** [source reference](https://github.com/muntashirakon/android-debloat-list/blob/master/google.json)

### Nothing OS Glyph Interface, Essential Notifications, or widgets broken after debloat

- **Brands:** nothing | **Platforms:** `android_generic`
- **Cause:** Core `com.nothing.*` Glyph or Nothing Launcher packages were disabled.
- **Fix steps:**
  - Run `adb shell pm list packages -d --user 0 | grep -i nothing` and re-enable affected `com.nothing.*` packages with `pm enable --user 0`.
  - Reboot the phone to re-initialize the Glyph service.
- **Source:** [source reference](https://github.com/nothing-developer-programme/glyph-developer-kit/issues/14)

### OnePlus / OPPO / Realme ADB permission errors, broken gestures, or delayed notifications

- **Brands:** oneplus, oppo, realme | **Platforms:** `android_generic`
- **Cause:** Disable Permission Monitoring was not toggled in Developer options, or core `com.oplus.*` system/launcher packages were disabled.
- **Fix steps:**
  - In Settings > Developer options, enable 'Disable permission monitoring' (or 'USB debugging (Security settings)') before running ADB commands.
  - Re-enable stock launcher/system OPlus packages via `adb shell pm enable --user 0 <pkg>` if gestures or Settings crash.
  - Keep `com.oplus.battery` / core telephony services enabled to avoid notification failures.
- **Source:** [source reference](https://gist.github.com/eusonlito/adf335aeac5815543e9b9f023f776893)

### Sony Xperia Photography/Video Pro, Side Sense, or audio enhancements broken

- **Brands:** sony | **Platforms:** `android_generic`
- **Cause:** Sony camera/audio framework or Side Sense system packages were disabled.
- **Fix steps:**
  - Re-enable disabled `com.sonymobile.*` packages from your `rollback.sh` script.
  - If bootlooped, use Sony Xperia Companion Software Repair on a computer.
- **Source:** [source reference](https://github.com/0x192/universal-android-debloater/issues/816)

### Vivo / iQOO, Honor MagicOS, or ASUS Zenfone/ROG Phone feature breakage after debloat

- **Brands:** vivo, honor, asus | **Platforms:** `android_generic`
- **Cause:** OEM-specific middleware (`com.vivo.*`, `com.hihonor.*`, `com.asus.*`) was disabled alongside ad bloat.
- **Fix steps:**
  - Re-enable the affected OEM package via `adb shell pm enable --user 0 <pkg>` and reboot.
  - On Vivo/Honor, leave core security/system launcher services enabled and disable only ad stores (V-Appstore/Hot Apps/App Market).
- **Source:** [source reference](https://xdaforums.com/t/debloat-with-adb-without-root.4316471)

## Ota

### Lists that disable the updater

- **Brands:** all | **Platforms:** `android_tv`
- **Cause:** Hardware or firmware-specific ota behavior reported on CleanYourTV devices.
- **Fix steps:**
  - Check the linked CleanYourTV documentation section for model-specific mitigation steps before modifying system packages.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/firmware-updates.md#lists-that-disable-the-updater)

### When the updater says the system is up to date

- **Brands:** xiaomi | **Platforms:** `android_tv`
- **Cause:** Hardware or firmware-specific ota behavior reported on CleanYourTV devices.
- **Fix steps:**
  - Check the linked CleanYourTV documentation section for model-specific mitigation steps before modifying system packages.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/firmware-updates.md#when-the-updater-says-the-system-is-up-to-date)

## Performance

### A newer Android version

- **Brands:** all | **Platforms:** `android_tv`
- **Cause:** Documented performance issue affecting Home screen / launcher navigation.
- **Fix steps:**
  - Check the linked CleanYourTV documentation section for model-specific mitigation steps before modifying system packages.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/firmware-updates.md#a-newer-android-version)

### Streaming apps take 10–20 seconds to open from a cold start (cmd package compile -m speed)

- **Brands:** philips | **Platforms:** `android_tv`
- **Cause:** Documented performance issue affecting App store / updates, System OTA updates.
- **Affected packages:** `com.netflix.ninja`, `com.google.android.youtube.tv`
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
- **Diagnostic / recovery commands:**
```sh
cmd package compile -m speed -f com.netflix.ninja'
cmd package compile -m speed -f com.google.android.youtube.tv'
cmd package compile --reset com.netflix.ninja'
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#streaming-apps-take-10-20-seconds-to-open-from-a-cold-start-cmd-package)

### svc power stayon true wakes the physical TV screen from standby

- **Brands:** philips | **Platforms:** `android_tv`
- **Cause:** Documented performance issue affecting Settings app access.
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
- **Diagnostic / recovery commands:**
```sh
svc power stayon true
settings put global stay_on_while_plugged_in 1
cmd package compile -m speed
svc power stayon false
settings put global stay_on_while_plugged_in 0'
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#svc-power-stayon-true-wakes-the-physical-tv-screen-from-standby)

## Recovery

### A list applied with pm hide

- **Brands:** all | **Platforms:** `android_tv`
- **Cause:** Hardware or firmware-specific recovery behavior reported on CleanYourTV devices.
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
  - Re-enable affected package(s) with `adb shell pm enable --user 0 <pkg>` and reboot.
- **Diagnostic / recovery commands:**
```sh
pm hide
pm disable-user
pm enable
pm list packages -d --user 0
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/restore.md#a-list-applied-with-pm-hide)

### A toast at every power-on, and the system will not let you block it

- **Brands:** philips | **Platforms:** `google_tv`
- **Cause:** Documented recovery issue affecting Home screen / launcher navigation, HDMI-CEC control, Notifications or system gestures.
- **Affected packages:** `org.droidtv.tv.tpvaudiomanager`
- **Fix steps:**
  - Cold-reboot the TV after applying the change and re-check the affected feature.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#a-toast-at-every-power-on-and-the-system-will-not-let-you-block-it)

### Seeing the plan before it is sent

- **Brands:** all | **Platforms:** `android_tv`
- **Cause:** Hardware or firmware-specific recovery behavior reported on CleanYourTV devices.
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
  - Re-enable affected package(s) with `adb shell pm enable --user 0 <pkg>` and reboot.
- **Diagnostic / recovery commands:**
```sh
pm enable
cmd package set-home-activity
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/restore.md#seeing-the-plan-before-it-is-sent)

### The home screen reads about 40 ms and every tuning change lands inside the noise

- **Brands:** skyworth | **Platforms:** `google_tv`
- **Cause:** Documented recovery issue affecting Home screen / launcher navigation, System OTA updates.
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
  - Cold-reboot the TV after applying the change and re-check the affected feature.
- **Diagnostic / recovery commands:**
```sh
adb shell dumpsys gfxinfo <pkg> reset; sleep 3; adb shell dumpsys gfxinfo <pkg> | grep "Total frames"
adb shell dumpsys SurfaceFlinger | grep -E "HWC missed|GPU missed"
adb shell dumpsys display | grep mUserPreferredMode
adb shell setprop debug.hwui.renderer skiavk
adb shell am force-stop <pkg>      # then press Home
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#the-home-screen-reads-about-40-ms-and-every-tuning-change-lands-inside-t)

### The stock launcher argument

- **Brands:** all | **Platforms:** `android_tv`
- **Cause:** Documented recovery issue affecting Home screen / launcher navigation.
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
  - Re-enable affected package(s) with `adb shell pm enable --user 0 <pkg>` and reboot.
- **Diagnostic / recovery commands:**
```sh
pm enable <package>'
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/restore.md#the-stock-launcher-argument)

### What restore leaves alone

- **Brands:** all | **Platforms:** `android_tv`
- **Cause:** Documented recovery issue affecting Settings app access, Home screen / launcher navigation.
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
  - Re-enable affected package(s) with `adb shell pm enable --user 0 <pkg>` and reboot.
- **Diagnostic / recovery commands:**
```sh
settings put secure screensaver_components <component>
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/restore.md#what-restore-leaves-alone)

### What the record holds

- **Brands:** all | **Platforms:** `android_tv`
- **Cause:** Hardware or firmware-specific recovery behavior reported on CleanYourTV devices.
- **Fix steps:**
  - Re-enable affected package(s) with `adb shell pm enable --user 0 <pkg>` and reboot.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/restore.md#what-the-record-holds)

### What the run checks afterwards

- **Brands:** all | **Platforms:** `android_tv`
- **Cause:** Documented recovery issue affecting Home screen / launcher navigation.
- **Fix steps:**
  - Re-enable affected package(s) with `adb shell pm enable --user 0 <pkg>` and reboot.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/restore.md#what-the-run-checks-afterwards)

### When the update does not boot

- **Brands:** xiaomi | **Platforms:** `android_tv`
- **Cause:** Documented recovery issue affecting Home screen / launcher navigation, System OTA updates.
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
  - Re-enable affected package(s) with `adb shell pm enable --user 0 <pkg>` and reboot.
  - Cold-reboot the TV after applying the change and re-check the affected feature.
- **Diagnostic / recovery commands:**
```sh
pm list packages
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/firmware-updates.md#when-the-update-does-not-boot)

### Without a record

- **Brands:** all | **Platforms:** `android_tv`
- **Cause:** Hardware or firmware-specific recovery behavior reported on CleanYourTV devices.
- **Fix steps:**
  - Check the linked CleanYourTV documentation section for model-specific mitigation steps before modifying system packages.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/restore.md#without-a-record)

## Remote

### Option A: Tailscale on the TV

- **Brands:** fire_tv | **Platforms:** `android_tv, fire_tv, google_tv`
- **Cause:** Documented remote issue affecting App store / updates.
- **Fix steps:**
  - Check the linked CleanYourTV documentation section for model-specific mitigation steps before modifying system packages.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/REMOTE.md#option-a-tailscale-on-the-tv)

## Remote Keys

### A held key keeps going after release, every few minutes, while a key helper is bound (TCL)

- **Brands:** tcl | **Platforms:** `google_tv`
- **Cause:** Documented remote/keys issue affecting Home screen / launcher navigation.
- **Affected packages:** `android.os.Handler`, `android.app.AlarmManager`, `com.google.android.youtube.tvkids`
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
- **Diagnostic / recovery commands:**
```sh
pm disable-user --user 0
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#a-held-key-keeps-going-after-release-every-few-minutes-while-a-key-helpe)

### A key helper is bound and a held remote button stopped repeating

- **Brands:** haier, hisense, philips, sony, tcl, xiaomi | **Platforms:** `android_tv, google_tv`
- **Cause:** Documented remote/keys issue affecting Settings app access, Home screen / launcher navigation, Remote control / voice assistant.
- **Affected packages:** `com.realtek.advancesetting`, `com.xiaomi.tvqs.overseas.y24`
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
  - Review accessibility key helper filtering (`key_filter`) if held remote buttons or Bluetooth pairing lose input.
- **Diagnostic / recovery commands:**
```sh
settings put secure
settings get secure enabled_accessibility_services'
settings get secure accessibility_enabled'
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#a-key-helper-is-bound-and-a-held-remote-button-stopped-repeating)

### A power press that does nothing and a long press opens the shutdown dialog

- **Brands:** tcl | **Platforms:** `android_tv`
- **Cause:** Documented remote/keys issue affecting Settings app access, Home screen / launcher navigation, Remote control / voice assistant.
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
  - Re-enable affected package(s) with `adb shell pm enable --user 0 <pkg>` and reboot.
- **Diagnostic / recovery commands:**
```sh
settings put secure enabled_accessibility_services
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#a-power-press-that-does-nothing-and-a-long-press-opens-the-shutdown-dial)

### Accessibility helper enabled but the remote button does nothing

- **Brands:** hisense, philips, shield, skyworth, sony, tcl, xiaomi | **Platforms:** `android_tv, google_tv`
- **Cause:** Documented remote/keys issue affecting Wi-Fi / network connectivity, Settings app access, Home screen / launcher navigation.
- **Affected packages:** `com.gathin.tvhome`, `com.hisense.tv.protector`, `com.xgimi.xrmservice`, `com.tcl.settings`, `com.google.android.tv`, `org.smarttube.stable`, `com.gretzky.GlobalKey`, `com.mediatek.tv.service`, `com.google.android.tvlauncher`
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
  - Re-enable affected package(s) with `adb shell pm enable --user 0 <pkg>` and reboot.
  - Cold-reboot the TV after applying the change and re-check the affected feature.
- **Diagnostic / recovery commands:**
```sh
settings put secure enabled_accessibility_services com.gathin.tvhome/.HomeKeyService:com.gathin.tvhome/.InputKeyService'
settings put secure accessibility_enabled 1'
settings put secure enabled_accessibility_services com.gathin.tvhome/.InputKeyService; sleep 1; settings put secure enabled_accessibility_services ''; sleep 1; settings put
pm disable-user
settings get secure accessibility_enabled'
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#accessibility-helper-enabled-but-the-remote-button-does-nothing)

### App buttons crash the TV's own key service on a set with a second user (Skyworth/Coocaa)

- **Brands:** coocaa, skyworth | **Platforms:** `google_tv`
- **Cause:** Documented remote/keys issue affecting Settings app access, Home screen / launcher navigation, Remote control / voice assistant.
- **Affected packages:** `com.smartdevice.global.service`, `android.database.Cursor`, `android.content.ContentProviderClient.query`, `com.smartdevice.global.service.receiver.SkwGlobalKeyReceiver`, `com.google.android.apps.tv.launcherx`
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
  - Re-enable affected package(s) with `adb shell pm enable --user 0 <pkg>` and reboot.
  - Cold-reboot the TV after applying the change and re-check the affected feature.
- **Diagnostic / recovery commands:**
```sh
pm enable --user 0 com.google.android.apps.tv.launcherx
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#app-buttons-crash-the-tv-s-own-key-service-on-a-set-with-a-second-user-s)

### App buttons stopped working after launcherx was re-enabled for the redirect

- **Brands:** philips | **Platforms:** `google_tv`
- **Cause:** Documented remote/keys issue affecting Home screen / launcher navigation.
- **Affected packages:** `org.droidtv.GlobalKey`, `com.netflix.ninja`, `com.google.android.apps.tv.launcherx`
- **Fix steps:**
  - Cold-reboot the TV after applying the change and re-check the affected feature.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#app-buttons-stopped-working-after-launcherx-was-re-enabled-for-the-redir)

### Connecting

- **Brands:** fire_tv, hisense, insignia, philips, skyworth, tcl, xiaomi | **Platforms:** `android_tv, fire_tv, google_tv`
- **Cause:** Documented remote/keys issue affecting Wi-Fi / network connectivity, Settings app access, Home screen / launcher navigation.
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
  - Cold-reboot the TV after applying the change and re-check the affected feature.
- **Diagnostic / recovery commands:**
```sh
settings put global adb_enabled 0
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#connecting)

### Connecting

- **Brands:** all | **Platforms:** `google_tv`
- **Cause:** Documented remote/keys issue affecting Wi-Fi / network connectivity, Remote control / voice assistant, Bluetooth / accessory pairing.
- **Fix steps:**
  - Cold-reboot the TV after applying the change and re-check the affected feature.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/REMOTE.md#connecting)

### Every clock stops after the power button, until a reboot (TCL UnionTV)

- **Brands:** tcl | **Platforms:** `android_tv`
- **Cause:** Documented remote/keys issue affecting Home screen / launcher navigation.
- **Fix steps:**
  - Cold-reboot the TV after applying the change and re-check the affected feature.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#every-clock-stops-after-the-power-button-until-a-reboot-tcl-uniontv)

### Every key dies on the remote every few days, and only power still works (TCL RTD2851)

- **Brands:** tcl | **Platforms:** `android_tv`
- **Cause:** Documented remote/keys issue affecting Settings app access, Home screen / launcher navigation, Remote control / voice assistant.
- **Affected packages:** `com.tcl.guard`, `com.tcl.tv.tclchannel`, `android.autoinstalls.config.google.gtvpai`, `com.android.bluetooth`, `com.tcl.tcl_bt_rcu_service`
- **Fix steps:**
  - Cold-reboot the TV after applying the change and re-check the affected feature.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#every-key-dies-on-the-remote-every-few-days-and-only-power-still-works-t)

### Fire TV (Fire OS): debloat works, the launcher cannot take Home

- **Brands:** fire_tv | **Platforms:** `fire_tv, google_tv`
- **Cause:** Documented remote/keys issue affecting Settings app access, Home screen / launcher navigation, Remote control / voice assistant.
- **Affected packages:** `com.amazon.firehomestarter`, `com.amazon.tv.launcher`
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
  - Re-enable affected package(s) with `adb shell pm enable --user 0 <pkg>` and reboot.
- **Diagnostic / recovery commands:**
```sh
cmd package query-activities
cmd package set-home-activity com.gathin.tvhome/.MainActivity
pm disable-user --user 0
pm enable com.amazon.tv.launcher
settings get secure user_setup_complete
settings put secure user_setup_complete 1
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#fire-tv-fire-os-debloat-works-the-launcher-cannot-take-home)

### Home is smooth after a reboot and stutters a few hours later, with nothing else changed

- **Brands:** xiaomi | **Platforms:** `google_tv`
- **Cause:** Documented remote/keys issue affecting Home screen / launcher navigation.
- **Fix steps:**
  - Cold-reboot the TV after applying the change and re-check the affected feature.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#home-is-smooth-after-a-reboot-and-stutters-a-few-hours-later-with-nothin)

### Moonlight: two controllers both drive player 1, or a DualSense button opens the exit prompt

- **Brands:** tcl | **Platforms:** `android_tv`
- **Cause:** Documented remote/keys issue affecting Remote control / voice assistant, Bluetooth / accessory pairing.
- **Fix steps:**
  - Check the linked CleanYourTV documentation section for model-specific mitigation steps before modifying system packages.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#moonlight-two-controllers-both-drive-player-1-or-a-dualsense-button-open)

### One app refuses to play while the rest of the TV is online

- **Brands:** xiaomi | **Platforms:** `android_tv, google_tv`
- **Cause:** Documented remote/keys issue affecting Wi-Fi / network connectivity, Settings app access, Chromecast / casting.
- **Affected packages:** `com.wbd.stream`, `tv.pluto.android`
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
  - Check system clock sync, VPN interactions, and router DNS rules when using Private DNS.
- **Diagnostic / recovery commands:**
```sh
settings put global private_dns_mode opportunistic'
settings put global auto_time 1
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#one-app-refuses-to-play-while-the-rest-of-the-tv-is-online)

### Remapping the remote's app buttons without a key helper

- **Brands:** all | **Platforms:** `google_tv`
- **Cause:** Documented remote/keys issue affecting Wi-Fi / network connectivity, Home screen / launcher navigation, Remote control / voice assistant.
- **Fix steps:**
  - Cold-reboot the TV after applying the change and re-check the affected feature.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#remapping-the-remote-s-app-buttons-without-a-key-helper)

### SHIELD TV phone app connects, but no key does anything

- **Brands:** nvidia, shield | **Platforms:** `android_tv`
- **Cause:** Documented remote/keys issue affecting Remote control / voice assistant.
- **Affected packages:** `com.nvidia.shield.remote.server`, `com.google.android.tvrecommendations`
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
  - Re-enable affected package(s) with `adb shell pm enable --user 0 <pkg>` and reboot.
  - Cold-reboot the TV after applying the change and re-check the affected feature.
- **Diagnostic / recovery commands:**
```sh
pm enable com.google.android.tvrecommendations"
pm enable
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#shield-tv-phone-app-connects-but-no-key-does-anything)

### Starting a Shield or a console does not turn the TV on (TCL)

- **Brands:** nvidia, shield, tcl | **Platforms:** `google_tv`
- **Cause:** Documented remote/keys issue affecting Settings app access, Remote control / voice assistant, HDMI-CEC control.
- **Fix steps:**
  - Check the linked CleanYourTV documentation section for model-specific mitigation steps before modifying system packages.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#starting-a-shield-or-a-console-does-not-turn-the-tv-on-tcl)

### The Back button stops responding in overlays, or the remote lags, while a third-party launcher's accessibility service is bound

- **Brands:** philips | **Platforms:** `android_tv`
- **Cause:** Documented remote/keys issue affecting Settings app access, Home screen / launcher navigation, Remote control / voice assistant.
- **Affected packages:** `com.spocky.projengmenu`, `org.droidtv.settings`, `org.droidtv.channels`
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
- **Diagnostic / recovery commands:**
```sh
settings get secure enabled_accessibility_services'
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#the-back-button-stops-responding-in-overlays-or-the-remote-lags-while-a)

### The Bluetooth Pair screen ignores OK while a key helper is bound

- **Brands:** all | **Platforms:** `android_tv`
- **Cause:** Documented remote/keys issue affecting Settings app access, Remote control / voice assistant, Bluetooth / accessory pairing.
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
- **Diagnostic / recovery commands:**
```sh
settings put secure enabled_accessibility_services ''
settings get secure enabled_accessibility_services'
settings put
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#the-bluetooth-pair-screen-ignores-ok-while-a-key-helper-is-bound)

### The Netflix button still opens Netflix, and a key helper never sees it (TCL UnionTV)

- **Brands:** tcl | **Platforms:** `android_tv`
- **Cause:** Documented remote/keys issue affecting Home screen / launcher navigation, Remote control / voice assistant.
- **Affected packages:** `com.netflix.ninja`
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
  - Re-enable affected package(s) with `adb shell pm enable --user 0 <pkg>` and reboot.
- **Diagnostic / recovery commands:**
```sh
pm disable-user --user 0 com.netflix.ninja
pm enable com.netflix.ninja
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#the-netflix-button-still-opens-netflix-and-a-key-helper-never-sees-it-tc)

### The TV boots to a blank Home: no launcher answers, and FallbackHome draws nothing

- **Brands:** all | **Platforms:** `android_tv`
- **Cause:** Documented remote/keys issue affecting Settings app access, Home screen / launcher navigation.
- **Affected packages:** `com.google.android.leanbacklauncher`
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
  - Re-enable affected package(s) with `adb shell pm enable --user 0 <pkg>` and reboot.
  - Cold-reboot the TV after applying the change and re-check the affected feature.
- **Diagnostic / recovery commands:**
```sh
cmd package query-activities -a android.intent.action.MAIN -c android.intent.category.HOME'
pm enable
pm enable --user 0 <launcher package>'
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#the-tv-boots-to-a-blank-home-no-launcher-answers-and-fallbackhome-draws)

### The TV button does nothing and no app ever sees the key (TCL Google TV)

- **Brands:** tcl | **Platforms:** `google_tv`
- **Cause:** Documented remote/keys issue affecting Home screen / launcher navigation, Remote control / voice assistant.
- **Affected packages:** `com.google.android.apps.tv.launcherx`, `android.app.ContextImpl.startForegroundService`, `com.android.server.policy.TclShortCutKeyManager.handleKeyBehavior`, `com.android.server.policy.TclShortCutKeyManager.handleShortCutKeyProto`, `com.tcl.tv`
- **Fix steps:**
  - Check the linked CleanYourTV documentation section for model-specific mitigation steps before modifying system packages.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#the-tv-button-does-nothing-and-no-app-ever-sees-the-key-tcl-google-tv)

### The TV key does nothing, and TCL's own EPG service answers it (TCL Android TV 11)

- **Brands:** tcl | **Platforms:** `android_tv, google_tv`
- **Cause:** Documented remote/keys issue affecting Home screen / launcher navigation, Remote control / voice assistant.
- **Affected packages:** `com.google.android.tvlauncher`, `com.gathin.tvhome.MainActivity`, `com.tcl.tv`
- **Fix steps:**
  - Check the linked CleanYourTV documentation section for model-specific mitigation steps before modifying system packages.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#the-tv-key-does-nothing-and-tcl-s-own-epg-service-answers-it-tcl-android)

### The power key does not wake the TV while the key helper is bound

- **Brands:** tcl | **Platforms:** `android_tv`
- **Cause:** Documented remote/keys issue affecting Settings app access, Home screen / launcher navigation, Chromecast / casting.
- **Affected packages:** `com.gathin.tvhome`
- **Fix steps:**
  - Re-enable affected package(s) with `adb shell pm enable --user 0 <pkg>` and reboot.
  - Cold-reboot the TV after applying the change and re-check the affected feature.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#the-power-key-does-not-wake-the-tv-while-the-key-helper-is-bound)

### The soundbar on ARC/eARC falls asleep and the TV does not wake it

- **Brands:** sony | **Platforms:** `google_tv`
- **Cause:** Documented remote/keys issue affecting Wi-Fi / network connectivity, Settings app access, Home screen / launcher navigation.
- **Affected packages:** `com.sony.dtv.HomeTheatreControl`
- **Fix steps:**
  - Check the linked CleanYourTV documentation section for model-specific mitigation steps before modifying system packages.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#the-soundbar-on-arc-earc-falls-asleep-and-the-tv-does-not-wake-it)

### The soundbar stays silent after a console wakes the TV, and only unplugging the bar fixes it

- **Brands:** philips | **Platforms:** `android_tv`
- **Cause:** Documented remote/keys issue affecting Settings app access, Remote control / voice assistant, HDMI-CEC control.
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
- **Diagnostic / recovery commands:**
```sh
settings put global hdmi_control_enabled 0
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#the-soundbar-stays-silent-after-a-console-wakes-the-tv-and-only-unpluggi)

### What you need

- **Brands:** all | **Platforms:** `android_tv`
- **Cause:** Documented remote/keys issue affecting Remote control / voice assistant.
- **Fix steps:**
  - Check the linked CleanYourTV documentation section for model-specific mitigation steps before modifying system packages.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/REMOTE.md#what-you-need)

### When the stock launcher stays Home on purpose

- **Brands:** acer | **Platforms:** `google_tv`
- **Cause:** Documented remote/keys issue affecting Home screen / launcher navigation, Chromecast / casting.
- **Affected packages:** `com.gathin.tvhome`, `com.google.android.apps.tv.launcherx`, `com.google.android.tvlauncher`
- **Fix steps:**
  - Check the linked CleanYourTV documentation section for model-specific mitigation steps before modifying system packages.
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/firmware-updates.md#when-the-stock-launcher-stays-home-on-purpose)

### Working on the TV

- **Brands:** acer, coocaa, fire_tv, haier, hisense, lg, nvidia, philips, shield, skyworth, sony, tcl, toshiba, xiaomi | **Platforms:** `android_tv, fire_tv, google_tv`
- **Cause:** Documented remote/keys issue affecting Wi-Fi / network connectivity, Settings app access, Home screen / launcher navigation.
- **Affected packages:** `com.sony.dtv.tvx`, `com.google.android.youtube.tvkids`, `com.tcl.xian.StartandroidService`, `com.google.android.apps.tv.dreamx`, `com.google.android.apps.tv.launcherx`, `com.google.android.apps.tv.launcherx.coreservices.account.AccountModeContentProvider`, `com.gathin.tvhome`, `com.google.android.tungsten.setupwraith`, `com.sony.dtv.sonysystemservice`, `com.vendor.recommendations`, `com.hisense.business.ad`, `com.android.tv.profile`
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
  - Re-enable affected package(s) with `adb shell pm enable --user 0 <pkg>` and reboot.
  - Cold-reboot the TV after applying the change and re-check the affected feature.
  - Check system clock sync, VPN interactions, and router DNS rules when using Private DNS.
- **Diagnostic / recovery commands:**
```sh
settings get global debug_view_attributes'
settings delete global debug_view_attributes'
cmd package set-home-activity --user 0 com.gathin.tvhome/.MainActivity
pm disable-user --user 0 com.google.android.apps.tv.launcherx
cmd package clear-package-preferred-activities
pm enable com.google.android.apps.tv.launcherx
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#working-on-the-tv)

### Xiaomi HyperOS 3: the power key does nothing, and music stops when the screen goes off

- **Brands:** xiaomi | **Platforms:** `android_tv`
- **Cause:** Documented remote/keys issue affecting Settings app access, Home screen / launcher navigation, Chromecast / casting.
- **Affected packages:** `com.mitv.tvhome`, `com.xiaomi.mitv.aod.screensaver`, `com.xiaomi.mitv.hyper.screensaver`, `com.lxmusic.tv`
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
  - Cold-reboot the TV after applying the change and re-check the affected feature.
- **Diagnostic / recovery commands:**
```sh
settings put global disable_back_home_whitelist disable'
settings delete global
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#xiaomi-hyperos-3-the-power-key-does-nothing-and-music-stops-when-the-scr)

## Tablet Fireos

### Amazon Fire Tablet Fire OS 7/8 bootloop, OTA re-enabling ads, or launcher reset

- **Brands:** amazon | **Platforms:** `fire_tablet`
- **Cause:** Fire OS 7.3.2.2+ and Fire OS 8 restrict disabling `com.amazon.firelauncher` and OTA updater packages without root; disabling core WebView/account services breaks setup.
- **Fix steps:**
  - Use `adb shell pm enable --user 0 <pkg>` to restore any broken Fire OS system component.
  - On Fire OS 7.3.2.2+ / Fire OS 8, use a launcher reroute workaround rather than force-disabling `com.amazon.firelauncher`.
  - Back up enabled packages before applying Fire Toolbox presets.
- **Source:** [source reference](https://github.com/vapork/fire-tablet-cleaner)

## Troubleshooting

### Settings freezes, then closes, in Accessibility

- **Brands:** hisense | **Platforms:** `google_tv`
- **Cause:** Documented troubleshooting issue affecting Settings app access, Remote control / voice assistant, App store / updates.
- **Affected packages:** `com.google.android.tts`, `android.speech.tts.TextToSpeech.shutdown`, `com.android.tv.settings.system.TextToSpeechFragment.onDestroy`
- **Fix steps:**
  - Inspect and run the listed diagnostic or restore ADB command only after confirming your model and build.
- **Diagnostic / recovery commands:**
```sh
pm clear com.google.android.tts'
```
- **Source:** [CleanYourTV docs](https://github.com/Gathin23/cleanyourtv/blob/main/docs/TROUBLESHOOTING.md#settings-freezes-then-closes-in-accessibility)

## Wearable Wearos

### Wear OS smartwatch battery drain, broken Samsung Health, Google Wallet, or pairing after ADB debloat

- **Brands:** samsung, google, wearos | **Platforms:** `wear_os`
- **Cause:** Wearable companion services, Play Services wear bridge, or Samsung Health/Pay packages were disabled over wireless ADB.
- **Fix steps:**
  - Reconnect over Wi-Fi ADB (`adb connect <watch-ip>:<port>`) and re-enable disabled watch packages with `adb shell pm enable --user 0 <pkg>`.
  - Never disable `com.google.android.gms`, `com.google.android.wearable.app`, or system UI/watchface host packages.
  - Turn off ADB & Wireless Debugging immediately after finishing so the watch battery does not drain.
- **Source:** [source reference](https://gist.github.com/okineadev/d7ad51168fd3b604566dc9dd65338d41)

## Xr Quest

### Meta Quest 2/3 Horizon OS store, Guardian, or system menu broken after ADB debloat

- **Brands:** meta | **Platforms:** `quest_os`
- **Cause:** Core Oculus/Meta Horizon shell, Guardian, or entitlement services were disabled via ADB.
- **Fix steps:**
  - Reconnect USB ADB and run `adb shell pm enable --user 0 <pkg>` on disabled `com.oculus.*` / `com.meta.*` packages.
  - If stuck in a black screen, hold Power + Volume Down to open the USB Update / Bootloader menu and reboot or factory reset.
- **Source:** [source reference](https://github.com/hemiize/quest-tools)
