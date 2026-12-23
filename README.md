<img src="assets/icon.svg" width="64" height="64" alt="">

# grabb

**Conflict-checked TV & Phone ADB debloat MCP server and Agent Skill.**

Before you or an AI coding agent runs any ADB debloat list on an Android TV, Google TV, Fire TV, Samsung One UI, or Xiaomi HyperOS/MIUI device, `grabb` cross-checks every package against real community evidence (XDA, GitHub repos/issues, Reddit, and measured debloat DBs), flags source disagreements as **Conflict-Flagged / Risky**, locks bootloop/brick reports as **Never-Touch**, emits reversible-only `pm disable-user` scripts with paired rollback, and captures real-world outcome reports (`worked` / `broke_something` / `bricked`).

## 2-Line Install

```bash
# 1. Add the grabb MCP server (append `-e GRABB_API_KEY=...` to unlock paid tools)
claude mcp add grabb -- node /path/to/grabb/dist/index.js

# 2. Install the thin safety skill
mkdir -p ~/.claude/skills/grabb && cp skill/SKILL.md ~/.claude/skills/grabb/SKILL.md
```

*(Works with Claude Code, Cursor, Codex, and Antigravity — zero accounts, zero dashboards, zero direct ADB execution.)*

## MCP Tools (6 Total)

### Free Tier (No API Key)
- `identify_device` — Resolves model/brand/OS strings to canonical device scope, known pitfalls, and coverage/conflict counts.
- `check_debloat_list` — Audits any package array or raw pasted `adb shell pm ...` / `pm list packages` dump into **Safe**, **Caution**, **Conflict-Flagged** (both sides cited), **Never-Touch**, and **Unknown**.
- `get_safe_basics` — Returns strictly `settled_safe`, reversible-only starter packages plus ADB backup & rollback basics.
- `report_outcome` *(always free)* — Records `worked`, `broke_something`, or `bricked` after a run and immediately recalculates consensus/conflict state in SQLite.

### Paid API Key Tier (`GRABB_API_KEY` or `api_key` param)
- `get_verified_procedure` — Full firmware-scoped procedure record with ordered ADB commands, paired rollback steps, never-touch breakage forensics, and full source conflict citations.
- `generate_safe_script` — Generates a non-executing reversible `pm disable-user` shell script (dry-run by default + pre-flight package backup) and paired `rollback.sh`, hard-blocking all `do_not_touch`, `unresolved_conflict`, and `risky` packages.

## Resources
- `grabb://stats` — Live SQLite counts (devices, sources, procedures, consensus packages, unresolved conflicts, user reports).
- `grabb://safety` — Owner-authorized customization scope and safety invariants.

## Development & Verification

```bash
npm install
npm run build
npm run seed   # Populates data/grabb.db and recomputes conflict consensus
npm test       # Runs unit + end-to-end MCP server test suite
```

See [docs/PRODUCT_SPEC.md](docs/PRODUCT_SPEC.md) for the full conflict state machine, schema, and validation plan, and [docs/VALIDATION_POSTS.md](docs/VALIDATION_POSTS.md) for Reddit validation post drafts.
