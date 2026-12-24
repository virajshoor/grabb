# Chromecast Google TV

> Back to [index.md](../../index.md) | Platform: `google_tv` | Category: **TV** | Scope: `chromecast_google_tv`

- **Brand:** google
- **Aliases:** Chromecast with Google TV, CCwGTV
- **Firmware families:** Google TV, Android TV
- **Summary counts:** 41 settled-safe · 13 conflict-flagged · 30 do-not-touch · 8 procedures · 2 tested CleanYourTV models
- **Manual & recovery guide:** [Chromecast with Google TV manual](../manuals/google.md) · [Official doc](https://support.google.com/chromecast/answer/10070837?hl=en)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (41)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.android.printspooler` | 5 | `adb shell pm disable-user --user 0 com.android.printspooler` | `adb shell pm enable --user 0 com.android.printspooler` |
| `com.android.tv.feedbackconsent` | 5 | `adb shell pm disable-user --user 0 com.android.tv.feedbackconsent` | `adb shell pm enable --user 0 com.android.tv.feedbackconsent` |
| `com.google.android.adservices.api` | 5 | `adb shell pm disable-user --user 0 com.google.android.adservices.api` | `adb shell pm enable --user 0 com.google.android.adservices.api` |
| `com.google.android.ext.adservices.api` | 5 | `adb shell pm disable-user --user 0 com.google.android.ext.adservices.api` | `adb shell pm enable --user 0 com.google.android.ext.adservices.api` |
| `com.google.android.federatedcompute` | 5 | `adb shell pm disable-user --user 0 com.google.android.federatedcompute` | `adb shell pm enable --user 0 com.google.android.federatedcompute` |
| `com.google.android.feedback` | 5 | `adb shell pm disable-user --user 0 com.google.android.feedback` | `adb shell pm enable --user 0 com.google.android.feedback` |
| `com.google.android.ondevicepersonalization.services` | 5 | `adb shell pm disable-user --user 0 com.google.android.ondevicepersonalization.services` | `adb shell pm enable --user 0 com.google.android.ondevicepersonalization.services` |
| `com.google.android.tv.remotecontrol.logging` | 5 | `adb shell pm disable-user --user 0 com.google.android.tv.remotecontrol.logging` | `adb shell pm enable --user 0 com.google.android.tv.remotecontrol.logging` |
| `com.google.android.apps.tv.netoscope` | 3 | `adb shell pm disable-user --user 0 com.google.android.apps.tv.netoscope` | `adb shell pm enable --user 0 com.google.android.apps.tv.netoscope` |
| `android.autoinstalls.config.google.gtvpai` | 2 | `adb shell pm disable-user --user 0 android.autoinstalls.config.google.gtvpai` | `adb shell pm enable --user 0 android.autoinstalls.config.google.gtvpai` |
| `com.android.ondevicepersonalization.services` | 18 | `adb shell pm disable-user --user 0 com.android.ondevicepersonalization.services` | `adb shell pm enable --user 0 com.android.ondevicepersonalization.services` |
| `tv.anoki.acr.anokiacroptin` | 11 | `adb shell pm disable-user --user 0 tv.anoki.acr.anokiacroptin` | `adb shell pm enable --user 0 tv.anoki.acr.anokiacroptin` |
| `com.android.healthconnect.controller` | 9 | `adb shell pm disable-user --user 0 com.android.healthconnect.controller` | `adb shell pm enable --user 0 com.android.healthconnect.controller` |
| `com.android.health.connect.backuprestore` | 8 | `adb shell pm disable-user --user 0 com.android.health.connect.backuprestore` | `adb shell pm enable --user 0 com.android.health.connect.backuprestore` |
| `com.electronic.manual` | 6 | `adb shell pm disable-user --user 0 com.electronic.manual` | `adb shell pm enable --user 0 com.electronic.manual` |
| `com.android.cameraextensions` | 5 | `adb shell pm disable-user --user 0 com.android.cameraextensions` | `adb shell pm enable --user 0 com.android.cameraextensions` |
| `com.realtek.leanbacklauncher.partnercustomizer` | 5 | `adb shell pm disable-user --user 0 com.realtek.leanbacklauncher.partnercustomizer` | `adb shell pm enable --user 0 com.realtek.leanbacklauncher.partnercustomizer` |
| `mediatek.factorymenu.ui` | 5 | `adb shell pm disable-user --user 0 mediatek.factorymenu.ui` | `adb shell pm enable --user 0 mediatek.factorymenu.ui` |
| `com.android.cts.ctsshim` | 4 | `adb shell pm disable-user --user 0 com.android.cts.ctsshim` | `adb shell pm enable --user 0 com.android.cts.ctsshim` |
| `com.android.dreams.basic` | 4 | `adb shell pm disable-user --user 0 com.android.dreams.basic` | `adb shell pm enable --user 0 com.android.dreams.basic` |
| `com.mediatek.androidbox` | 4 | `adb shell pm disable-user --user 0 com.mediatek.androidbox` | `adb shell pm enable --user 0 com.mediatek.androidbox` |
| `com.mediatek.tv.retaildemo` | 4 | `adb shell pm disable-user --user 0 com.mediatek.tv.retaildemo` | `adb shell pm enable --user 0 com.mediatek.tv.retaildemo` |
| `com.android.cts.priv.ctsshim` | 3 | `adb shell pm disable-user --user 0 com.android.cts.priv.ctsshim` | `adb shell pm enable --user 0 com.android.cts.priv.ctsshim` |
| `com.android.managedprovisioning` | 3 | `adb shell pm disable-user --user 0 com.android.managedprovisioning` | `adb shell pm enable --user 0 com.android.managedprovisioning` |
| `com.android.nearby.halfsheet` | 3 | `adb shell pm disable-user --user 0 com.android.nearby.halfsheet` | `adb shell pm enable --user 0 com.android.nearby.halfsheet` |
| `com.apps.wifihotspot` | 3 | `adb shell pm disable-user --user 0 com.apps.wifihotspot` | `adb shell pm enable --user 0 com.apps.wifihotspot` |
| `com.ktc.serialport` | 3 | `adb shell pm disable-user --user 0 com.ktc.serialport` | `adb shell pm enable --user 0 com.ktc.serialport` |
| `com.ktc.tv.factory` | 3 | `adb shell pm disable-user --user 0 com.ktc.tv.factory` | `adb shell pm enable --user 0 com.ktc.tv.factory` |
| `com.realtek.karaoke.userguide` | 3 | `adb shell pm disable-user --user 0 com.realtek.karaoke.userguide` | `adb shell pm enable --user 0 com.realtek.karaoke.userguide` |
| `com.realtek.storemode` | 3 | `adb shell pm disable-user --user 0 com.realtek.storemode` | `adb shell pm enable --user 0 com.realtek.storemode` |
| `ktc.factorymenu.ui` | 3 | `adb shell pm disable-user --user 0 ktc.factorymenu.ui` | `adb shell pm enable --user 0 ktc.factorymenu.ui` |
| `android.autoinstalls.config.fomovie` | 2 | `adb shell pm disable-user --user 0 android.autoinstalls.config.fomovie` | `adb shell pm enable --user 0 android.autoinstalls.config.fomovie` |
| `com.at.factory.androidtvaidlservice` | 2 | `adb shell pm disable-user --user 0 com.at.factory.androidtvaidlservice` | `adb shell pm enable --user 0 com.at.factory.androidtvaidlservice` |
| `com.at.factory.factorymanager` | 2 | `adb shell pm disable-user --user 0 com.at.factory.factorymanager` | `adb shell pm enable --user 0 com.at.factory.factorymanager` |
| `com.google.android.apps.nbu.smartconnect.tv` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.nbu.smartconnect.tv` | `adb shell pm enable --user 0 com.google.android.apps.nbu.smartconnect.tv` |
| `com.google.android.onetimeinitializer` | 2 | `adb shell pm disable-user --user 0 com.google.android.onetimeinitializer` | `adb shell pm enable --user 0 com.google.android.onetimeinitializer` |
| `com.jmgo.helpcenter` | 2 | `adb shell pm disable-user --user 0 com.jmgo.helpcenter` | `adb shell pm enable --user 0 com.jmgo.helpcenter` |
| `com.jmgo.spider` | 2 | `adb shell pm disable-user --user 0 com.jmgo.spider` | `adb shell pm enable --user 0 com.jmgo.spider` |
| `com.mediatek.tv.launcher.partner` | 2 | `adb shell pm disable-user --user 0 com.mediatek.tv.launcher.partner` | `adb shell pm enable --user 0 com.mediatek.tv.launcher.partner` |
| `com.oem.qa` | 2 | `adb shell pm disable-user --user 0 com.oem.qa` | `adb shell pm enable --user 0 com.oem.qa` |

_Showing top 40 of 41. Query `data/grabb.db` or use MCP tool `get_verified_procedure` for the full list._

## Conflict-Flagged Packages — Sources Disagree (13)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.netflix.ninja` | `do_not_touch` | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/dangbei-atom/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/epson-ef21/debloat.txt) |
| `com.amazon.amazonvideo.livingroom` | `do_not_touch` | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/dangbei-atom/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/kogan-g7/debloat.txt) |
| `com.android.htmlviewer` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://reddit.com/r/bravia/comments/czuo7q) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/dcolor-gd2/debloat.txt) |
| `com.android.dynsystem` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/dcolor-gd2/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/indurama-google-tv-4k-ktc-hongkong/debloat.txt) |
| `com.realtek.kara` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/kogan-g7/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/lumio-vision-7/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/prismplus-q65-ultra-r10g/debloat.txt) |
| `com.wbd.stream` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/element-e450ad65g/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/indurama-google-tv-4k-ktc-hongkong/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/prismplus-q65-ultra-r10g/debloat.txt) |
| `android.autoinstalls.config.RTKSTBAndroid.device` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/next-start-pro-4k/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/rocktek-gx1/debloat.txt) |
| `com.android.providers.downloads` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://dev.to/agentcreations/debloating-an-android-tv-device-over-adb-and-the-four-things-that-waste-an-evening-2n48) [src2](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.apps.usbmediaplayer` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/artel-a55lu8500/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/prismplus-q65-ultra-r10g/debloat.txt) |
| `com.google.android.music` | `do_not_touch` | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.realtek.slices` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/next-start-pro-4k/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/rocktek-gx1/debloat.txt) |
| `com.rtk.mediabrowser` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/kogan-g7/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/rocktek-gb1/debloat.txt) |
| `com.seraphic.media.tv.interactive.app` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/artel-a55lu8500/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/prismplus-q65-ultra-r10g/debloat.txt) |

## Never-Touch / Bootloop Risk Packages (30)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.google.android.tungsten.setupwraith` | 0 | Load-bearing system component affecting Chromecast / casting, System OTA updates; do not disable. | [src1](https://xdaforums.com/t/wip-de-bloating-the-chromecast-with-google-tv-lets-get-rid-of-those-ads.4178723) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/google-chromecast-gtv-4k/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/google-chromecast-gtv-hd/debloat.txt) |
| `com.google.android.katniss` | 0 | Load-bearing system component affecting Chromecast / casting, Remote control / voice assistant; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/google-chromecast-gtv-4k/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/google-chromecast-gtv-hd/debloat.txt) |
| `com.android.hardware.neuralnetworks` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Remote control / voice assistant. | [src1](https://xdaforums.com/t/debloat-google-and-system-apps-and-services.4687014) |
| `com.android.tv.settings` | 0 | Load-bearing system component affecting Settings app access, Chromecast / casting; do not disable. | [src1](https://xdaforums.com/t/wip-de-bloating-the-chromecast-with-google-tv-lets-get-rid-of-those-ads.4178723) |
| `com.google.android.systemui.intelligence` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Remote control / voice assistant. | [src1](https://xdaforums.com/t/debloat-google-and-system-apps-and-services.4687014) |
| `com.qualcomm.qti.hardware.npu` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Remote control / voice assistant. | [src1](https://xdaforums.com/t/debloat-google-and-system-apps-and-services.4687014) |
| `com.google.android.partnersetup` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://reddit.com/r/bravia/comments/czuo7q) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/aurzen-boom-air/debloat.txt) |
| `com.netflix.ninja` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/dangbei-atom/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/epson-ef21/debloat.txt) |
| `com.amazon.amazonvideo.livingroom` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/dangbei-atom/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/kogan-g7/debloat.txt) |
| `com.android.htmlviewer` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://reddit.com/r/bravia/comments/czuo7q) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/dcolor-gd2/debloat.txt) |
| `com.android.dynsystem` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/dcolor-gd2/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/indurama-google-tv-4k-ktc-hongkong/debloat.txt) |
| `com.google.android.inputmethod.latin` | 0 | Load-bearing system component affecting On-screen keyboard input; do not disable. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://reddit.com/r/bravia/comments/czuo7q) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/rocktek-gb1/debloat.txt) |
| `com.google.android.gms` | 0 | Load-bearing system component affecting Settings app access, HDMI-CEC control; do not disable. | [src1](https://debloattv.com/android-tv-debloat) [src2](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.google.android.gsf` | 0 | Load-bearing system component affecting Settings app access, HDMI-CEC control; do not disable. | [src1](https://debloattv.com/android-tv-debloat) [src2](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.google.android.music` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.mediatek.tvinput` | 0 | Load-bearing system component affecting On-screen keyboard input, App store / updates; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/element-e450ad65g/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/indurama-google-tv-4k-ktc-hongkong/debloat.txt) |
| `com.amazon.advertisingidsettings` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) |
| `com.amazon.hedwig` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) |
| `com.android.tv.globalkeyhandler` | 0 | Load-bearing system component affecting Remote control / voice assistant; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/rocktek-gb1/debloat.txt) |
| `com.android.vending` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.dolby.android.audio.service` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/next-start-pro-4k/debloat.txt) |
| `com.google.android.webview` | 0 | Load-bearing system component affecting In-app web views and sign-in screens; do not disable. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.mediatek.autoadjustmentservice` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/wimius-g2/debloat.txt) |
| `com.mediatek.autopair` | 0 | Load-bearing system component affecting Remote control / voice assistant, Bluetooth / accessory pairing; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/indurama-google-tv-4k-ktc-hongkong/debloat.txt) |
| `com.mediatek.trapezoidapp` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/wimius-g2/debloat.txt) |
| `com.mediatek.tv.service` | 0 | Core Android or TV middleware package; never disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/element-e450ad65g/debloat.txt) |
| `com.realtek.dtv` | 0 | Load-bearing system component affecting HDMI-CEC control; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/prismplus-q65-ultra-r10g/debloat.txt) |
| `com.realtek.rtkvirtualkeyboard` | 0 | Load-bearing system component affecting On-screen keyboard input; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/prismplus-q65-ultra-r10g/debloat.txt) |
| `com.realtek.tv.atv` | 0 | Load-bearing system component affecting HDMI-CEC control; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/prismplus-q65-ultra-r10g/debloat.txt) |
| `com.sdmc.projector.MainActivity` | 0 | Load-bearing system component affecting Settings app access; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/dangbei-atom/debloat.txt) |

## Structured Procedures (8)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `google-tv-chromecast-google-tv-adb-disable` | `adb_disable` | Android 13 | `risky` | 42 | 9 | 2026-12-23 |
| `google-tv-chromecast-google-tv-launcher-replace` | `launcher_replace` | unspecified | `safe` | 1 | 3 | 2026-12-23 |
| `google-tv-all-adb-disable` | `adb_disable` | Android 10, Android 11, Android TV 11 | `risky` | 4 | 16 | 2026-12-23 |
| `google-tv-all-adb-uninstall-user0` | `adb_uninstall_user0` | Android 10 | `risky` | 176 | 34 | 2026-12-23 |
| `google-tv-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 10, Android 11 | `safe` | 2 | 1 | 2026-12-23 |
| `google-tv-all-launcher-replace` | `launcher_replace` | Android TV 11, Android TV 14 | `safe` | 1 | 4 | 2026-12-23 |
| `google-tv-all-recovery` | `recovery` | unspecified | `caution` | 0 | 0 | 2026-12-23 |
| `google-tv-all-rollback` | `rollback` | unspecified | `do_not_touch` | 0 | 1 | 2026-12-23 |
