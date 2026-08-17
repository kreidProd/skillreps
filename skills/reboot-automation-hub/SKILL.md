---
name: reboot-automation-hub
description: Use for reboot-automation-hub repo edits/verification.
version: 1.0.0
---

# reboot-automation-hub

Repo: `~/dev/reboot-automation-hub` (GitHub `kreidProd/reboot-automation-hub`).
Source of truth for architecture, schemas, and current build status:
- `README.md` — full system spec (§12 has the ordered build plan with acceptance criteria, §14 has known bugs)
- `automations/task-tracker.html` — live status board (DONE/IN PROGRESS/REMAINING/KILLED), `ITEMS` array near the bottom of the file is hand-authored JS, ids like `r1`/`d3`/`k2`
- Always read BOTH before claiming something is fixed or still open — the README build plan (§12/§14) and the tracker's `ITEMS` array must agree; if they don't, the tracker is usually more current (updated same-day as rulings/pivots).
- **Git state beats both docs when they disagree.** README §14/§12 describe the COMMITTED state; uncommitted working-tree fixes are common, so before declaring anything fixed/open run `git status` + `git diff <file>` and read the actual module code — the working tree can be ahead of the README. Verified 2026-08-14: README §14 listed bugs 1–4 as open while the working tree already carried fixes 1–3 and the tracker marked them done (`d14`, `r8`/`r9` with "(fixed)" notes) — README was stale, tracker + code agreed. Since commit `fcfb26a`: §14 is restructured into "Resolved (verified in code)" (1–4) vs "Still open (cosmetic / by design)" (5–6), §12 items 1/8/9 carry DONE markers with the remaining scope, and bug 4 (storm_runner docstring citing pre-move `/Users/kendallreid/reboot/automations/` paths) is fixed to repo-relative paths. When README and tracker conflict, trust the tracker + the code, not §14.

## Module contract (every automation module follows this)

Every module (`monitor.py`, `negatives_runner.py`, `storm_runner.py`, `provision.py`, `gtm_clone.py`) implements the same mutation ladder:
- `--dry-run` (**default**, no flag needed): runs against local sample data, zero network calls, zero `google.ads` import. This is what CI / quick verification should always exercise.
- `--live`: hits the real Google Ads API. `validate_only=True` on every mutation UNLESS `--apply-for-real` is also passed. The `google.ads` package is imported *lazily inside* the live-only functions specifically so `--dry-run` and `py_compile` never require it installed.
- `--apply-for-real`: only meaningful combined with `--live`; turns off `validate_only` so mutations actually commit. Never implied by anything else.

**Non-negotiable:** a module must never report a mutation as applied when it wasn't. An unimplemented live-mutation path must `raise NotImplementedError` (or otherwise fail loud) — never return a fake success list. This bit `storm_runner.apply_actions_live()` once (README §14 bug 2 / tracker r9): it returned `list(action_set)` unconditionally instead of calling the Ads API, and the caller logged `action_applied` as if it had actually mutated something. Fixed by raising; the real CampaignService/CampaignBudgetService mutate implementation is still open (tracker r9, 4-6h effort) — check the tracker before assuming any storm apply is real.

## Registry shape — recurring bug class

`automations/registry/clients.yaml` has `clients:` as a **LIST** of dicts (`- key: adc, name: ..., customer_id: ...`), not a dict keyed by client id. `monitor.py` and `provision.py` get this right (`data.get("clients") or []`, iterate as a list, compare `c.get("key")`). `negatives_runner.py`'s `run_live()` got it wrong — did `registry.get("clients", {}).items()` — which crashes with `AttributeError: 'list' object has no attribute 'items'` on the very first `--live` invocation. Fixed by matching the list-iteration pattern used elsewhere.

**When touching any module that loads the registry: grep for `.items()` right after a `load_registry`/`registry.get("clients"...)` call — if you see it, the list-vs-dict bug is back.**

## Verifying changes — no pytest suite exists

This repo has no `pytest.ini`/`conftest.py` for the Python automations (only `automations/gtm_cloner/test_gtm_clone.py` is a real pytest file). `npm run typecheck` (`tsc --noEmit`) only covers the legacy/stale TypeScript scaffold (`cli/`, `workers/`) — it does NOT exercise the Python modules and passing it proves nothing about a Python change.

For Python changes, the working verification recipe (used successfully to confirm 3 fixes in one session) is:
1. `python3 -m py_compile <changed files>` — catches syntax errors, and confirms `google.ads` imports stayed lazy (compiles fine without the SDK installed).
2. Run the module's own `--dry-run` (zero args) and check exit code 0 + output looks sane — this is always safe, no network, no credentials needed.
3. For a `--live`-only code path you can't actually run against real Google Ads (no SDK / no creds in the sandbox), invoke the function directly via a one-off `python3 -c` script (`sys.path.insert(0, 'automations/<module>')`, import, call with fixture args) to prove the specific fix (e.g. that a registry-list is now iterated correctly, or that a stub now raises instead of faking success). A `No module named 'google.ads'` failure at the SDK-import point is expected and fine — it proves you got PAST the bug you were fixing.
4. Diff-check with `git diff <files>` before wrapping up, especially if another agent/subagent may have touched the same file earlier the same day (concurrent-edit risk flagged by the patch tool as "modified by sibling subagent") — confirm your patch applied cleanly on top and didn't clobber unrelated changes.

See `references/verification-session-2026-08-14.md` for the exact commands used to verify the registry-parse, YESTERDAY-query, and NotImplementedError fixes end to end.

## Non-negotiables (system-wide, from README)

Never auto-pause campaigns, never auto-edit ad copy, no PII leakage, idempotent everything, nothing client-facing ships without a human-approval row until a decision-kind is "graduated" (≥25 decisions, ≥90% approval, ≥0.7 quality score — `budget_change`/`bidding_change`/`campaign_pause` are permanently excluded from auto-approval, no exceptions). Keep these in mind before writing any code that could auto-apply anything.

## Known-stale, don't touch

`crons/`, `cli/`, `lib/`, `configs/`, `workflows/RB-*.json`, `docs/` (June-generation n8n plan), `HANDOFF-claude-code.md` — retained for history only per README §14. Don't "fix" these; they're dead by design.
