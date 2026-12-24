# Samsung Tizen TV

> Back to [index.md](../../index.md) | Platform: `tizen` | Category: **TV** | Scope: `samsung_tizen_tv`

- **Brand:** samsung
- **Aliases:** Tizen TV, Samsung Smart TV, Samsung QLED, The Frame
- **Firmware families:** Tizen, Tizen 6.5, Tizen 7, Tizen 8
- **Summary counts:** 0 settled-safe · 0 conflict-flagged · 0 do-not-touch · 0 procedures
- **Manual & recovery guide:** [Samsung Tizen TV manual](../manuals/samsung.md) · [Official doc](https://www.samsung.com/us/support/downloads/)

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
