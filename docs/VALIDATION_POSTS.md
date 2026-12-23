# grabb — Human Validation Posts (`r/AndroidTV`, `r/firetv`, `r/degoogle`)

> Core hook: **"I built a checker that tells you if a debloat list is safe for your exact model. Free to try."**
> Space posts 24–48 hours apart, audit pasted lists in comments for free within hours, and do not hard-pitch the paid tier in the post body.

---

## 1. `r/AndroidTV`

**Title:** I built a free checker that tells you if a debloat list is safe for your exact Android TV / Google TV model

> People keep pasting ADB debloat lists from Reddit, GitHub, and Claude Code prompts onto their TCL, Sony, Hisense, onn, or Shield TVs — and half the time two guides flat-out disagree on whether a package is safe or causes a bootloop/broken home button (especially `setupwraith` and launcher packages across Android TV 12 vs 14).
>
> I compiled cross-checked debloat lists, GitHub issue threads, XDA posts, and real failure reports into a local MCP server called **grabb**. No account, no dashboard, no web tracking.
>
> The safety checker is free to try:
> - Pass your TV model + any raw `adb shell pm disable-user` list (or `pm list packages` dump)
> - It flags each package as **Safe**, **Caution**, **Conflict-Flagged** (showing both sources and why they disagree), **Never-Touch** (what breaks / bootloop reports), or **Unknown**
> - It never executes ADB itself — it just audits lists and lets you report back if something worked, broke a feature, or bootlooped (which immediately updates the flag for everyone else)
>
> Drop a debloat list you've been thinking of running + your TV model/OS version in the comments if you want me to run it through and paste back the exact safety audit. Also genuinely want to hear which packages actually broke things on your model so I can log them.

---

## 2. `r/firetv`

**Title:** Built a free checker to flag conflicting/broken Fire TV ADB debloat lists before you disable anything

> Fire TV debloat guides age horribly — a `com.amazon.*` package that was "totally safe" on Fire OS 6 or early 7 either silently breaks voice/Appstore/updates or won't even disable on Fire OS 7.6+/8. Worse, a lot of copied blog lists still recommend nuking things that cause headaches.
>
> I built a small local tool (**grabb**) that cross-checks Fire TV Stick / 4K Max / Cube / Insignia / Toshiba package lists against XDA, GitHub issues, r/firetv, and measured debloat DBs — and explicitly highlights when sources contradict each other instead of pretending one list is universal.
>
> Free, no signup, runs locally as an MCP tool (never touches your Stick directly):
> - Paste any debloat list or raw ADB commands + your Fire OS version
> - Get back Safe / Caution / Conflict-Flagged (with the disagreeing links) / Never-Touch / Unknown
> - Includes a free outcome reporter (`worked` / `broke_something` / `bricked`) so new Fire OS updates flag regressions right away
>
> Happy to audit anyone's Fire TV list right here in the comments — tell me your model + Fire OS version and paste the package names.

---

## 3. `r/degoogle`

**Title:** I built a local, no-account checker that audits ADB debloat lists for breakage & conflicting sources (free to try)

> Most "debloat your phone/TV" lists treat every package as a clean yes/no. In practice, one list marks a Samsung, Xiaomi/HyperOS, or Android TV package safe while a GitHub issue on the next firmware shows it breaks notifications, Wi-Fi, NFC, or causes a bootloop.
>
> I built **grabb** — a local SQLite + MCP checker (no accounts, no cloud dashboard, never runs ADB on your device) that cross-checks every package in a pasted ADB list against real community & issue-tracker evidence:
> - **Safe** (corroborated) vs **Single-source unverified** (explicitly separated)
> - **Conflict-Flagged** when 2+ distinct sources disagree, linking both sides
> - **Never-Touch** when breakage or bootloop reports exist
> - Free **outcome reporting** (`worked` / `broke_something` / `bricked`) so real regressions escalate risk automatically instead of waiting for someone to update a blog post
>
> Right now it covers Android TV/Google TV, Fire TV, Samsung One UI, and Xiaomi HyperOS/MIUI. If you want to test it without installing anything, reply with your device + OS version + the list you're considering and I'll post the audit.

---

## 14-Day GO / PIVOT / KILL Scorecard

- **GO** (`>= 3/4`): `>= 30` lists pasted/audited, `>= 10` real outcome reports, `>= 15` model/firmware requests, `>= 5` paid key asks/purchases → ship thin hosted HTTP MCP + Stripe Payment Link.
- **PIVOT**: Heavy comment pastes but zero MCP installs → wrap `grabb.db` in a 1-command CLI (`npx grabb check`) or thin paste page before paid API infra.
- **KILL / PARK**: `< 8` lists audited and `0` paid interest → keep open-source and stop further infra spend.
