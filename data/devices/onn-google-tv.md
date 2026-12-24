# onn Google TV

> Back to [index.md](../../index.md) | Platform: `google_tv` | Category: **TV** | Scope: `onn_google_tv`

- **Brand:** onn
- **Aliases:** onn 4K
- **Firmware families:** Google TV, Android TV
- **Summary counts:** 43 settled-safe · 18 conflict-flagged · 24 do-not-touch · 9 procedures · 4 tested CleanYourTV models
- **Manual & recovery guide:** [onn Google TV 4K manual](../manuals/onn.md) · [Official doc](https://www.androidtv-guide.com/wp-content/uploads/2023/08/onn4k-gtv-manual-DV6105Z_QSG.pdf)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (43)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.google.android.feedback` | 5 | `adb shell pm disable-user --user 0 com.google.android.feedback` | `adb shell pm enable --user 0 com.google.android.feedback` |
| `com.android.printspooler` | 4 | `adb shell pm disable-user --user 0 com.android.printspooler` | `adb shell pm enable --user 0 com.android.printspooler` |
| `com.android.adservices.api` | 3 | `adb shell pm disable-user --user 0 com.android.adservices.api` | `adb shell pm enable --user 0 com.android.adservices.api` |
| `com.android.federatedcompute.services` | 3 | `adb shell pm disable-user --user 0 com.android.federatedcompute.services` | `adb shell pm enable --user 0 com.android.federatedcompute.services` |
| `com.android.ondevicepersonalization.services` | 3 | `adb shell pm disable-user --user 0 com.android.ondevicepersonalization.services` | `adb shell pm enable --user 0 com.android.ondevicepersonalization.services` |
| `com.android.tv.feedbackconsent` | 3 | `adb shell pm disable-user --user 0 com.android.tv.feedbackconsent` | `adb shell pm enable --user 0 com.android.tv.feedbackconsent` |
| `android.autoinstalls.config.SW` | 2 | `adb shell pm disable-user --user 0 android.autoinstalls.config.SW` | `adb shell pm enable --user 0 android.autoinstalls.config.SW` |
| `com.Smartdevice.emanual` | 2 | `adb shell pm disable-user --user 0 com.Smartdevice.emanual` | `adb shell pm enable --user 0 com.Smartdevice.emanual` |
| `com.google.android.tv.bugreportsender` | 2 | `adb shell pm disable-user --user 0 com.google.android.tv.bugreportsender` | `adb shell pm enable --user 0 com.google.android.tv.bugreportsender` |
| `com.mstar.android.tv.disclaimercustomization` | 2 | `adb shell pm disable-user --user 0 com.mstar.android.tv.disclaimercustomization` | `adb shell pm enable --user 0 com.mstar.android.tv.disclaimercustomization` |
| `com.smartdevice.acr.recommendation` | 2 | `adb shell pm disable-user --user 0 com.smartdevice.acr.recommendation` | `adb shell pm enable --user 0 com.smartdevice.acr.recommendation` |
| `com.smartdevice.epopplayer` | 2 | `adb shell pm disable-user --user 0 com.smartdevice.epopplayer` | `adb shell pm enable --user 0 com.smartdevice.epopplayer` |
| `com.smartdevice.leanbacklauncher.customizer` | 2 | `adb shell pm disable-user --user 0 com.smartdevice.leanbacklauncher.customizer` | `adb shell pm enable --user 0 com.smartdevice.leanbacklauncher.customizer` |
| `com.smartdevice.recommendation` | 2 | `adb shell pm disable-user --user 0 com.smartdevice.recommendation` | `adb shell pm enable --user 0 com.smartdevice.recommendation` |
| `tv.anoki.acr.anokiacroptin` | 11 | `adb shell pm disable-user --user 0 tv.anoki.acr.anokiacroptin` | `adb shell pm enable --user 0 tv.anoki.acr.anokiacroptin` |
| `com.android.healthconnect.controller` | 9 | `adb shell pm disable-user --user 0 com.android.healthconnect.controller` | `adb shell pm enable --user 0 com.android.healthconnect.controller` |
| `com.android.health.connect.backuprestore` | 8 | `adb shell pm disable-user --user 0 com.android.health.connect.backuprestore` | `adb shell pm enable --user 0 com.android.health.connect.backuprestore` |
| `android.autoinstalls.config.google.gtvpai` | 6 | `adb shell pm disable-user --user 0 android.autoinstalls.config.google.gtvpai` | `adb shell pm enable --user 0 android.autoinstalls.config.google.gtvpai` |
| `com.electronic.manual` | 6 | `adb shell pm disable-user --user 0 com.electronic.manual` | `adb shell pm enable --user 0 com.electronic.manual` |
| `com.android.cameraextensions` | 5 | `adb shell pm disable-user --user 0 com.android.cameraextensions` | `adb shell pm enable --user 0 com.android.cameraextensions` |
| `com.realtek.leanbacklauncher.partnercustomizer` | 5 | `adb shell pm disable-user --user 0 com.realtek.leanbacklauncher.partnercustomizer` | `adb shell pm enable --user 0 com.realtek.leanbacklauncher.partnercustomizer` |
| `mediatek.factorymenu.ui` | 5 | `adb shell pm disable-user --user 0 mediatek.factorymenu.ui` | `adb shell pm enable --user 0 mediatek.factorymenu.ui` |
| `com.android.cts.ctsshim` | 4 | `adb shell pm disable-user --user 0 com.android.cts.ctsshim` | `adb shell pm enable --user 0 com.android.cts.ctsshim` |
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
| `com.jmgo.helpcenter` | 2 | `adb shell pm disable-user --user 0 com.jmgo.helpcenter` | `adb shell pm enable --user 0 com.jmgo.helpcenter` |
| `com.jmgo.spider` | 2 | `adb shell pm disable-user --user 0 com.jmgo.spider` | `adb shell pm enable --user 0 com.jmgo.spider` |

_Showing top 40 of 43. Query `data/grabb.db` or use MCP tool `get_verified_procedure` for the full list._

## Conflict-Flagged Packages — Sources Disagree (18)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.google.android.videos` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/karbonn-swtv-20ae/debloat-hyundai-sw4h.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/karbonn-swtv-20ae/debloat.txt) [src3](https://xdaforums.com/t/guides-2023-walmart-onn-google-tv-4k-yoc.4610749) |
| `com.google.android.youtube.tvmusic` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/karbonn-swtv-20ae/debloat-hyundai-sw4h.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/karbonn-swtv-20ae/debloat.txt) [src3](https://xdaforums.com/t/guides-2023-walmart-onn-google-tv-4k-yoc.4610749) |
| `com.netflix.ninja` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/karbonn-swtv-20ae/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/onn-4k-pro-gen2/debloat.txt) [src3](https://xdaforums.com/t/guides-2023-walmart-onn-google-tv-4k-yoc.4610749) |
| `com.amazon.amazonvideo.livingroom` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/karbonn-swtv-20ae/debloat-hyundai-sw4h.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/karbonn-swtv-20ae/debloat.txt) [src3](https://reddit.com/r/androidtv/comments/o4wmw6) |
| `com.google.android.apps.tv.dreamx` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/onn-4k-streaming-box-2023/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/onn-4k-plus-2025/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/onn-4k-pro-gen2/debloat.txt) |
| `com.google.android.apps.mediashell` | `risky` | Caution: may affect Chromecast / casting depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/karbonn-swtv-20ae/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/onn-4k-plus-2025/debloat.txt) |
| `com.netflix.tokenmanager` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/onn-4k-pro-gen2/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/onn-4k-plus-2025/debloat.txt) |
| `fusion.android.tv.demo` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/karbonn-swtv-20ae/debloat-hyundai-sw4h.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/karbonn-swtv-20ae/debloat.txt) |
| `com.android.htmlviewer` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://reddit.com/r/bravia/comments/czuo7q) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/dcolor-gd2/debloat.txt) |
| `com.android.dynsystem` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/dcolor-gd2/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/indurama-google-tv-4k-ktc-hongkong/debloat.txt) |
| `com.realtek.kara` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/kogan-g7/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/lumio-vision-7/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/prismplus-q65-ultra-r10g/debloat.txt) |
| `android.autoinstalls.config.RTKSTBAndroid.device` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/next-start-pro-4k/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/rocktek-gx1/debloat.txt) |
| `com.android.providers.downloads` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://dev.to/agentcreations/debloating-an-android-tv-device-over-adb-and-the-four-things-that-waste-an-evening-2n48) [src2](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.apps.usbmediaplayer` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/artel-a55lu8500/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/prismplus-q65-ultra-r10g/debloat.txt) |
| `com.google.android.music` | `do_not_touch` | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.realtek.slices` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/next-start-pro-4k/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/rocktek-gx1/debloat.txt) |
| `com.rtk.mediabrowser` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/kogan-g7/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/rocktek-gb1/debloat.txt) |
| `com.seraphic.media.tv.interactive.app` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/artel-a55lu8500/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/prismplus-q65-ultra-r10g/debloat.txt) |

## Never-Touch / Bootloop Risk Packages (24)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.google.android.tungsten.setupwraith` | 0 | Reported breakage: Wi-Fi / network connectivity, Settings app access. | [src1](https://github.com/gathin23/cleanyourtv) [src2](https://xdaforums.com/t/guides-2023-walmart-onn-google-tv-4k-yoc.4610749) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/karbonn-swtv-20ae/debloat-hyundai-sw4h.txt) |
| `com.google.android.katniss` | 0 | Load-bearing system component affecting Remote control / voice assistant; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/onn-4k-plus-2025/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/onn-4k-streaming-box-2023/debloat.txt) |
| `com.google.android.partnersetup` | 0 | Core Android or TV middleware package; never disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/karbonn-swtv-20ae/debloat-hyundai-sw4h.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/karbonn-swtv-20ae/debloat.txt) |
| `com.android.vending` | 0 | Core Android or TV middleware package; never disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/karbonn-swtv-20ae/debloat.txt) |
| `com.android.htmlviewer` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://reddit.com/r/bravia/comments/czuo7q) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/dcolor-gd2/debloat.txt) |
| `com.android.dynsystem` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/dcolor-gd2/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/indurama-google-tv-4k-ktc-hongkong/debloat.txt) |
| `com.google.android.inputmethod.latin` | 0 | Load-bearing system component affecting On-screen keyboard input; do not disable. | [src1](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) [src2](https://reddit.com/r/bravia/comments/czuo7q) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/rocktek-gb1/debloat.txt) |
| `com.android.tv.settings` | 0 | Core Android or TV middleware package; never disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/artel-a55lu8500/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/dangbei-atom/debloat.txt) |
| `com.google.android.gms` | 0 | Load-bearing system component affecting Settings app access, HDMI-CEC control; do not disable. | [src1](https://debloattv.com/android-tv-debloat) [src2](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.google.android.gsf` | 0 | Load-bearing system component affecting Settings app access, HDMI-CEC control; do not disable. | [src1](https://debloattv.com/android-tv-debloat) [src2](https://xdaforums.com/t/guide-remove-google-play-services-from-android-without-root-via-adb-shell-more-privacy-for-your-malware-phone.4720085) |
| `com.google.android.music` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.amazon.advertisingidsettings` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Settings app access. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) |
| `com.amazon.hedwig` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://dev.to/kimi_lei_75681971a6fdb01d/building-a-3-tier-reversible-adb-debloat-dataset-for-google-tv-android-tv-and-fire-tv-13ak) |
| `com.android.tv.globalkeyhandler` | 0 | Load-bearing system component affecting Remote control / voice assistant; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/rocktek-gb1/debloat.txt) |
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

## Structured Procedures (9)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `google-tv-onn-google-tv-adb-disable` | `adb_disable` | unspecified | `risky` | 1 | 5 | 2026-12-23 |
| `google-tv-onn-google-tv-adb-uninstall-user0` | `adb_uninstall_user0` | unspecified | `risky` | 4 | 5 | 2026-12-23 |
| `google-tv-onn-google-tv-launcher-replace` | `launcher_replace` | Fire OS 8 | `do_not_touch` | 0 | 3 | 2026-12-23 |
| `google-tv-all-adb-disable` | `adb_disable` | Android 10, Android 11, Android TV 11 | `risky` | 4 | 16 | 2026-12-23 |
| `google-tv-all-adb-uninstall-user0` | `adb_uninstall_user0` | Android 10 | `risky` | 176 | 34 | 2026-12-23 |
| `google-tv-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 10, Android 11 | `safe` | 2 | 1 | 2026-12-23 |
| `google-tv-all-launcher-replace` | `launcher_replace` | Android TV 11, Android TV 14 | `safe` | 1 | 4 | 2026-12-23 |
| `google-tv-all-recovery` | `recovery` | unspecified | `caution` | 0 | 0 | 2026-12-23 |
| `google-tv-all-rollback` | `rollback` | unspecified | `do_not_touch` | 0 | 1 | 2026-12-23 |
