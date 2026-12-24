# LG webOS TV

> Back to [index.md](../../index.md) | Platform: `webos` | Category: **TV** | Scope: `lg_webos_tv`

- **Brand:** lg
- **Aliases:** LG TV, webOS, LG OLED, LG C3, LG C4, LG G4
- **Firmware families:** webOS, webOS 22, webOS 23, webOS 24, webOS 25
- **Summary counts:** 0 settled-safe · 0 conflict-flagged · 0 do-not-touch · 0 procedures
- **Manual & recovery guide:** [LG webOS TV manual](../manuals/lg.md) · [Official doc](https://developer.lge.com/main/Intro.dev)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (0)

_No multi-source settled-safe packages recorded for this specific scope yet._

## Conflict-Flagged Packages — Sources Disagree (0)

_No unresolved source conflicts recorded for this scope._

## Never-Touch / Bootloop Risk Packages (0)

_No do-not-touch packages recorded for this scope yet._

## Structured Procedures (0)

_No structured procedures recorded for this scope yet._
