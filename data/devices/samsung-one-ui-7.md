# Samsung One UI 7

> Back to [index.md](../../index.md) | Platform: `samsung_oneui` | Category: **Phone** | Scope: `samsung_one_ui_7`

- **Brand:** samsung
- **Aliases:** One UI 7, OneUI 7
- **Firmware families:** One UI 7
- **Summary counts:** 41 settled-safe · 33 conflict-flagged · 29 do-not-touch · 11 procedures

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (41)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.android.egg` | 2 | `adb shell pm disable-user --user 0 com.android.egg` | `adb shell pm enable --user 0 com.android.egg` |
| `com.android.emergency` | 2 | `adb shell pm disable-user --user 0 com.android.emergency` | `adb shell pm enable --user 0 com.android.emergency` |
| `com.facebook.services` | 2 | `adb shell pm disable-user --user 0 com.facebook.services` | `adb shell pm enable --user 0 com.facebook.services` |
| `com.facebook.system` | 2 | `adb shell pm disable-user --user 0 com.facebook.system` | `adb shell pm enable --user 0 com.facebook.system` |
| `com.google.android.music` | 2 | `adb shell pm disable-user --user 0 com.google.android.music` | `adb shell pm enable --user 0 com.google.android.music` |
| `com.google.android.printservice.recommendation` | 2 | `adb shell pm disable-user --user 0 com.google.android.printservice.recommendation` | `adb shell pm enable --user 0 com.google.android.printservice.recommendation` |
| `com.google.vr.vrcore` | 2 | `adb shell pm disable-user --user 0 com.google.vr.vrcore` | `adb shell pm enable --user 0 com.google.vr.vrcore` |
| `com.samsung.android.app.camera.sticker.facearavatar.preload` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.app.camera.sticker.facearavatar.preload` | `adb shell pm enable --user 0 com.samsung.android.app.camera.sticker.facearavatar.preload` |
| `com.samsung.android.app.contacts` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.app.contacts` | `adb shell pm enable --user 0 com.samsung.android.app.contacts` |
| `com.samsung.android.app.ledbackcover` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.app.ledbackcover` | `adb shell pm enable --user 0 com.samsung.android.app.ledbackcover` |
| `com.samsung.android.app.social` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.app.social` | `adb shell pm enable --user 0 com.samsung.android.app.social` |
| `com.samsung.android.app.tips` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.app.tips` | `adb shell pm enable --user 0 com.samsung.android.app.tips` |
| `com.samsung.android.app.vrsetupwizardstub` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.app.vrsetupwizardstub` | `adb shell pm enable --user 0 com.samsung.android.app.vrsetupwizardstub` |
| `com.samsung.android.app.watchmanagerstub` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.app.watchmanagerstub` | `adb shell pm enable --user 0 com.samsung.android.app.watchmanagerstub` |
| `com.samsung.android.bixby.agent.dummy` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.bixby.agent.dummy` | `adb shell pm enable --user 0 com.samsung.android.bixby.agent.dummy` |
| `com.samsung.android.bixby.service` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.bixby.service` | `adb shell pm enable --user 0 com.samsung.android.bixby.service` |
| `com.samsung.android.bixby.wakeup` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.bixby.wakeup` | `adb shell pm enable --user 0 com.samsung.android.bixby.wakeup` |
| `com.samsung.android.bixbyvision.framework` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.bixbyvision.framework` | `adb shell pm enable --user 0 com.samsung.android.bixbyvision.framework` |
| `com.samsung.android.drivelink.stub` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.drivelink.stub` | `adb shell pm enable --user 0 com.samsung.android.drivelink.stub` |
| `com.samsung.android.game.gametools` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.game.gametools` | `adb shell pm enable --user 0 com.samsung.android.game.gametools` |
| `com.samsung.android.game.gos` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.game.gos` | `adb shell pm enable --user 0 com.samsung.android.game.gos` |
| `com.samsung.android.hmt.vrshell` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.hmt.vrshell` | `adb shell pm enable --user 0 com.samsung.android.hmt.vrshell` |
| `com.samsung.android.hmt.vrsvc` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.hmt.vrsvc` | `adb shell pm enable --user 0 com.samsung.android.hmt.vrsvc` |
| `com.samsung.android.mateagent` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.mateagent` | `adb shell pm enable --user 0 com.samsung.android.mateagent` |
| `com.samsung.android.messaging` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.messaging` | `adb shell pm enable --user 0 com.samsung.android.messaging` |
| `com.samsung.android.sm.devicesecurity` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.sm.devicesecurity` | `adb shell pm enable --user 0 com.samsung.android.sm.devicesecurity` |
| `com.samsung.android.stickercenter` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.stickercenter` | `adb shell pm enable --user 0 com.samsung.android.stickercenter` |
| `com.samsung.android.visionintelligence` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.visionintelligence` | `adb shell pm enable --user 0 com.samsung.android.visionintelligence` |
| `com.samsung.android.wellbeing` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.wellbeing` | `adb shell pm enable --user 0 com.samsung.android.wellbeing` |
| `com.samsung.android.widgetapp.yahooedge.finance` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.widgetapp.yahooedge.finance` | `adb shell pm enable --user 0 com.samsung.android.widgetapp.yahooedge.finance` |
| `com.samsung.android.widgetapp.yahooedge.sport` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.widgetapp.yahooedge.sport` | `adb shell pm enable --user 0 com.samsung.android.widgetapp.yahooedge.sport` |
| `com.samsung.desktopsystemui` | 2 | `adb shell pm disable-user --user 0 com.samsung.desktopsystemui` | `adb shell pm enable --user 0 com.samsung.desktopsystemui` |
| `com.sec.android.cover.ledcover` | 2 | `adb shell pm disable-user --user 0 com.sec.android.cover.ledcover` | `adb shell pm enable --user 0 com.sec.android.cover.ledcover` |
| `com.sec.android.emergencylauncher` | 2 | `adb shell pm disable-user --user 0 com.sec.android.emergencylauncher` | `adb shell pm enable --user 0 com.sec.android.emergencylauncher` |
| `com.xiaomi.mipicks` | 3 | `adb shell pm disable-user --user 0 com.xiaomi.mipicks` | `adb shell pm enable --user 0 com.xiaomi.mipicks` |
| `com.heytap.cloud` | 2 | `adb shell pm disable-user --user 0 com.heytap.cloud` | `adb shell pm enable --user 0 com.heytap.cloud` |
| `com.heytap.usercenter` | 2 | `adb shell pm disable-user --user 0 com.heytap.usercenter` | `adb shell pm enable --user 0 com.heytap.usercenter` |
| `com.mi.globalbrowser` | 2 | `adb shell pm disable-user --user 0 com.mi.globalbrowser` | `adb shell pm enable --user 0 com.mi.globalbrowser` |
| `com.miui.miservice` | 2 | `adb shell pm disable-user --user 0 com.miui.miservice` | `adb shell pm enable --user 0 com.miui.miservice` |
| `com.redteamobile.roaming` | 2 | `adb shell pm disable-user --user 0 com.redteamobile.roaming` | `adb shell pm enable --user 0 com.redteamobile.roaming` |

_Showing top 40 of 41. Query `data/grabb.db` or use MCP tool `get_verified_procedure` for the full list._

## Conflict-Flagged Packages — Sources Disagree (33)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.android.chrome` | `risky` | Caution: may affect In-app web views and sign-in screens depending on firmware. | [src1](https://gist.github.com/QNimbus/f3682e99b94e8efac179797b207c4fde) [src2](https://reddit.com/r/oneui/comments/rrs0n1) [src3](https://gist.github.com/real-mizuya/fdc7344ca0bb6294a8a4909108a287e1) |
| `com.google.ar.core` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://gist.github.com/QNimbus/f3682e99b94e8efac179797b207c4fde) [src2](https://gist.github.com/real-mizuya/fdc7344ca0bb6294a8a4909108a287e1) [src3](https://xdaforums.com/t/guide-oneui-3-1-complete-debloating-guide-bloatware-list-improve-battery-performance.4348195) |
| `com.samsung.android.bixby.agent` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://gist.github.com/QNimbus/f3682e99b94e8efac179797b207c4fde) [src2](https://gist.github.com/real-mizuya/fdc7344ca0bb6294a8a4909108a287e1) [src3](https://github.com/kriptosamu/samsung-oneui-safe-debloat/blob/main) |
| `com.facebook.katana` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://gist.github.com/QNimbus/f3682e99b94e8efac179797b207c4fde) [src2](https://gist.github.com/real-mizuya/fdc7344ca0bb6294a8a4909108a287e1) |
| `com.google.android.googlequicksearchbox` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://gist.github.com/QNimbus/f3682e99b94e8efac179797b207c4fde) [src2](https://gist.github.com/real-mizuya/fdc7344ca0bb6294a8a4909108a287e1) |
| `com.linkedin.android` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://gist.github.com/QNimbus/f3682e99b94e8efac179797b207c4fde) [src2](https://gist.github.com/real-mizuya/fdc7344ca0bb6294a8a4909108a287e1) |
| `com.microsoft.skydrive` | `risky` | Caution: may affect Remote control / voice assistant, Camera or gallery features depending on firmware. | [src1](https://gist.github.com/QNimbus/f3682e99b94e8efac179797b207c4fde) [src2](https://gist.github.com/real-mizuya/fdc7344ca0bb6294a8a4909108a287e1) |
| `com.samsung.android.fmm` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://gist.github.com/QNimbus/f3682e99b94e8efac179797b207c4fde) [src2](https://gist.github.com/real-mizuya/fdc7344ca0bb6294a8a4909108a287e1) |
| `com.samsung.android.game.gamehome` | `risky` | Caution: may affect Home screen / launcher navigation depending on firmware. | [src1](https://gist.github.com/QNimbus/f3682e99b94e8efac179797b207c4fde) [src2](https://gist.github.com/real-mizuya/fdc7344ca0bb6294a8a4909108a287e1) |
| `com.samsung.android.honeyboard` | `risky` | Reported breakage: Settings app access, On-screen keyboard input. | [src1](https://xdaforums.com/t/guide-oneui-3-1-complete-debloating-guide-bloatware-list-improve-battery-performance.4348195) [src2](https://gist.github.com/real-mizuya/fdc7344ca0bb6294a8a4909108a287e1) |
| `com.samsung.android.kidsinstaller` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://gist.github.com/QNimbus/f3682e99b94e8efac179797b207c4fde) [src2](https://gist.github.com/real-mizuya/fdc7344ca0bb6294a8a4909108a287e1) |
| `com.samsung.android.mdx` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://gist.github.com/QNimbus/f3682e99b94e8efac179797b207c4fde) [src2](https://gist.github.com/real-mizuya/fdc7344ca0bb6294a8a4909108a287e1) |
| `com.samsung.android.mdx.kit` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://gist.github.com/QNimbus/f3682e99b94e8efac179797b207c4fde) [src2](https://gist.github.com/real-mizuya/fdc7344ca0bb6294a8a4909108a287e1) |
| `com.samsung.android.spay` | `risky` | Caution: may affect Banking apps / Knox / Play Integrity depending on firmware. | [src1](https://gist.github.com/QNimbus/f3682e99b94e8efac179797b207c4fde) [src2](https://gist.github.com/real-mizuya/fdc7344ca0bb6294a8a4909108a287e1) |
| `com.samsung.android.spayfw` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://gist.github.com/QNimbus/f3682e99b94e8efac179797b207c4fde) [src2](https://gist.github.com/real-mizuya/fdc7344ca0bb6294a8a4909108a287e1) |
| `com.samsung.android.themecenter` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://gist.github.com/QNimbus/f3682e99b94e8efac179797b207c4fde) [src2](https://gist.github.com/real-mizuya/fdc7344ca0bb6294a8a4909108a287e1) |
| `com.samsung.sree` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://gist.github.com/QNimbus/f3682e99b94e8efac179797b207c4fde) [src2](https://gist.github.com/real-mizuya/fdc7344ca0bb6294a8a4909108a287e1) |
| `com.sec.android.app.desktoplauncher` | `risky` | Caution: may affect Home screen / launcher navigation, Android Auto / Quick Share / desktop mode depending on firmware. | [src1](https://gist.github.com/QNimbus/f3682e99b94e8efac179797b207c4fde) [src2](https://gist.github.com/real-mizuya/fdc7344ca0bb6294a8a4909108a287e1) |
| `com.sec.android.app.kidshome` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://gist.github.com/QNimbus/f3682e99b94e8efac179797b207c4fde) [src2](https://gist.github.com/real-mizuya/fdc7344ca0bb6294a8a4909108a287e1) |
| `com.sec.android.app.shealth` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://gist.github.com/QNimbus/f3682e99b94e8efac179797b207c4fde) [src2](https://gist.github.com/real-mizuya/fdc7344ca0bb6294a8a4909108a287e1) |
| `com.sec.android.desktopmode.uiservice` | `risky` | Caution: may affect Android Auto / Quick Share / desktop mode depending on firmware. | [src1](https://gist.github.com/QNimbus/f3682e99b94e8efac179797b207c4fde) [src2](https://gist.github.com/real-mizuya/fdc7344ca0bb6294a8a4909108a287e1) |
| `com.miui.analytics` | `risky` | Reported breakage: Notifications or system gestures. | [src1](https://adbtoolkit.com/blog/best-android-debloat-package-list-2026) [src2](https://gist.github.com/itachi-re/6a8751814be39b4cf455dd64efe8d21b) [src3](https://adbtoolkit.com/tools/bloatware-database) |
| `com.miui.msa.global` | `risky` | Reported breakage: Notifications or system gestures. | [src1](https://adbtoolkit.com/blog/best-android-debloat-package-list-2026) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://gist.github.com/itachi-re/6a8751814be39b4cf455dd64efe8d21b) |
| `com.miui.daemon` | `risky` | Reported breakage: Notifications or system gestures. | [src1](https://adbtoolkit.com/blog/best-android-debloat-package-list-2026) [src2](https://adbtoolkit.com/tools/bloatware-database) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.player` | `risky` | Reported breakage: Notifications or system gestures. | [src1](https://adbtoolkit.com/blog/best-android-debloat-package-list-2026) [src2](https://adbtoolkit.com/tools/bloatware-database) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.videoplayer` | `risky` | Reported breakage: Notifications or system gestures. | [src1](https://adbtoolkit.com/blog/best-android-debloat-package-list-2026) [src2](https://adbtoolkit.com/tools/bloatware-database) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.samsung.android.app.omcagent` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://reddit.com/r/samsung/comments/rzhz13) [src2](https://xdaforums.com/t/definitive-oneui-guide-tweaks-optimization-privacy.4685716) [src3](https://r2.community.samsung.com/t5/Galaxy-S/Debloat-Your-Samsung-Galaxy-Device-Safely-Using-ADB/td-p/22637215) |
| `com.google.android.apps.restore` | `risky` | Reported feature breakage or app crashes after disabling. | [src1](https://reddit.com/r/samsung/comments/rzhz13) [src2](https://github.com/willie169/samsung-android-debloat-list) |
| `com.google.android.setupwizard` | `do_not_touch` | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://github.com/willie169/samsung-android-debloat-list) |
| `com.google.audio.hearing.visualization.accessibility.scribe` | `risky` | Reported breakage: Notifications or system gestures. | [src1](https://reddit.com/r/samsung/comments/rzhz13) [src2](https://xdaforums.com/t/definitive-oneui-guide-tweaks-optimization-privacy.4685716) |

## Never-Touch / Bootloop Risk Packages (29)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.google.android.inputmethod.latin` | 0 | Load-bearing system component affecting On-screen keyboard input; do not disable. | [src1](https://gist.github.com/QNimbus/f3682e99b94e8efac179797b207c4fde) |
| `com.google.android.partnersetup` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-oneui-3-1-complete-debloating-guide-bloatware-list-improve-battery-performance.4348195) |
| `com.samsung.android.icecone` | 0 | Load-bearing system component affecting HDMI-CEC control; do not disable. | [src1](https://gist.github.com/real-mizuya/fdc7344ca0bb6294a8a4909108a287e1) |
| `com.vivo.abe` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://stackoverflow.com/questions/72006988/pm-uninstall-k-user-0-failure-delete-failed-user-restricted) |
| `com.vivo.hybrid` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://stackoverflow.com/questions/72006988/pm-uninstall-k-user-0-failure-delete-failed-user-restricted) |
| `com.android.settings` | 0 | Reported breakage: Settings app access. | [src1](https://github.com/willie169/samsung-android-debloat-list) [src2](https://adbtoolkit.com/tools/bloatware-database) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.android.systemui` | 1 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://adbtoolkit.com/tools/bloatware-database) [src2](https://adbtoolkit.com/tutorials/how-to-debloat-samsung-galaxy) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.google.android.gms` | 0 | Load-bearing system component affecting Notifications or system gestures; do not disable. | [src1](https://gist.github.com/itachi-re/6a8751814be39b4cf455dd64efe8d21b) [src2](https://adbtoolkit.com/tools/bloatware-database) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.android.vending` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://gist.github.com/itachi-re/6a8751814be39b4cf455dd64efe8d21b) [src2](https://android.stackexchange.com/questions/56620/enable-and-disable-system-apps-via-adb) |
| `com.google.android.setupwizard` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://github.com/willie169/samsung-android-debloat-list) |
| `com.samsung.android.incallui` | 1 | Load-bearing system component affecting Home screen / launcher navigation; do not disable. | [src1](https://gist.github.com/itachi-re/6a8751814be39b4cf455dd64efe8d21b) [src2](https://adbtoolkit.com/tutorials/how-to-debloat-samsung-galaxy) |
| `com.android.incallui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://adbtoolkit.com/tools/bloatware-database) |
| `com.android.provision` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.android.updater` | 1 | Bootloop or brick risk reported; also impacts System OTA updates. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.lbe.security.miui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.global.packageinstaller` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.home` | 0 | Load-bearing system component affecting Home screen / launcher navigation, Notifications or system gestures; do not disable. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.micloudsync` | 0 | Load-bearing system component affecting Remote control / voice assistant; do not disable. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.miwallpaper` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.powerkeeper` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.securityadd` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.securitycenter` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.securitycore` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.samsung.android.intellivoiceservice` | 1 | Bootloop or brick risk reported; also impacts Remote control / voice assistant, Banking apps / Knox / Play Integrity. | [src1](https://github.com/itxjobe/samsungdebloat) |
| `com.samsung.android.kgclient` | 0 | Load-bearing system component affecting Banking apps / Knox / Play Integrity; do not disable. | [src1](https://reddit.com/r/samsung/comments/rzhz13) |
| `com.xiaomi.account` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.xiaomi.discover` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.xiaomi.finddevice` | 0 | Load-bearing system component affecting Settings app access; do not disable. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.xiaomi.xmsf` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |

## Structured Procedures (11)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `samsung-oneui-samsung-one-ui-7-launcher-replace` | `launcher_replace` | One UI 4 | `safe` | 3 | 1 | 2026-12-24 |
| `samsung-oneui-samsung-one-ui-7-recovery` | `recovery` | unspecified | `caution` | 0 | 0 | 2026-12-24 |
| `samsung-oneui-samsung-one-ui-7-rollback` | `rollback` | unspecified | `caution` | 0 | 0 | 2026-12-24 |
| `samsung-oneui-samsung-one-ui-7-adb-uninstall-user0` | `adb_uninstall_user0` | Android 13 | `conflict_flagged` | 113 | 11 | 2026-12-24 |
| `samsung-oneui-samsung-one-ui-7-adb-disable` | `adb_disable` | Android 13, One UI 4 | `conflict_flagged` | 123 | 13 | 2026-12-24 |
| `samsung-oneui-all-launcher-replace` | `launcher_replace` | Android 11, Android 16 | `conflict_flagged` | 2 | 4 | 2026-12-23 |
| `samsung-oneui-all-adb-disable` | `adb_disable` | One UI 8 | `conflict_flagged` | 2 | 3 | 2026-12-24 |
| `samsung-oneui-all-recovery` | `recovery` | unspecified | `caution` | 0 | 0 | 2026-12-23 |
| `samsung-oneui-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 11, One UI 4.0 | `conflict_flagged` | 12 | 4 | 2026-12-23 |
| `samsung-oneui-all-adb-uninstall-user0` | `adb_uninstall_user0` | One UI 8 | `do_not_touch` | 0 | 1 | 2026-12-24 |
| `samsung-oneui-all-rollback` | `rollback` | Android 13 | `do_not_touch` | 0 | 3 | 2026-12-23 |
