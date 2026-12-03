# Handoff: Overnight Runner skill + generic job runner

## Goal
Kendall wants to hand whatever task he's working on to an unattended overnight Claude run. The skill should answer its own setup questions (scope, repo, permissions, budget, stop conditions) from the current session, ask him only the gaps, and queue the job so it runs with the permissions it needs while he sleeps.

## Status
- **Done:** skill `overnight-runner` published in this repo (`skills/overnight-runner/SKILL.md`, commit `55f16b9`, kreid-skills plugin 1.1.21, installed via `claude plugin update kreid-skills@kreidprod`; needs a Claude Code restart to load).
- **Done:** generic runner built at `~/dev/overnight-runner/` (not a git repo). Gate result: DONE (gate_score 0.87).
- **Done (by Kendall):** launchd `com.kreid.overnight-runner` installed; `sudo pmset -c sleep 0` set.
- **Not done:** no real model call yet (no `--smoke`, no live job). No job queued, so nightly fires log "no queued jobs" at $0.
- Separate, untouched: the Siloh Linear-queue runner `~/dev/siloh-runner` (`com.kreid.siloh-overnight`) is live but has fired 13+ times with "no work" because no SIL Linear issues are labeled `agent-ready`/`agent-candidate`.

## Decisions
- Keep launchd + Agent SDK on Console API credits rather than `claude -p`, cloud routines or Desktop scheduled tasks. The SDK is already Claude Code's engine; the alternatives bill Max or lack swiftlint (cloud).
- Job starts from a `git stash create` sha, so WIP is captured without committing or touching the working tree.
- Each job gets its own worktree `work/<id>` on branch `overnight/<id>`; at most a draft PR, with `--base <pr_base>` and `--head` required.
- The skill infers the intake from the session and asks at most 3 questions; it writes `"status": "queued"` only after Kendall says yes.
- Published by staging only the skill and `.claude-plugin/plugin.json`, NOT via `bin/publish`, because that runs `git add -A` and would have committed Kendall's unrelated design-scientist edits.

## Dead ends
- The Codex `gpt` seat (rerouted from `coder` because Claude quota was at `defer`) writes only inside the session cwd. The first dispatch failed with `Operation not permitted` while the cwd was `siloh-runner`. Fix: `cd` into the target dir before dispatching.
- `ruff` isn't on the Codex PATH. Use `uvx ruff`.

## Files
- `skills/overnight-runner/SKILL.md`: the skill (the session answers the intake, asks the gaps, writes the task prompt, then `--check`).
- `~/dev/overnight-runner/run.py`: the runner (no args = launchd fire; `--check <job.json>`, `--demo`, `--status`).
- `~/dev/overnight-runner/com.kreid.overnight-runner.plist`: fires 23:00, 01:00 and 03:00 local, wrapped in `/usr/bin/caffeinate -i`.
- `~/dev/overnight-runner/jobs/example.json.sample`: the job schema (`id, status, created, repo, start, branch, pr_base, open_pr, protected, deny_extra, secrets{ENV:keychain-svc}, cap_usd, max_turns, tier, task`).
- `~/dev/siloh-runner/`: the original Siloh runner the generic one was adapted from (do not modify).
- `~/.claude/hooks/api_exec.py`: shared key, environment and ledger helpers both runners import.

## Verification
From `~/dev/overnight-runner`, last results:
- `python3 run.py --demo` → `run.py demo: ok`
- `python3 run.py --check jobs/example.json.sample` → per-check lines, `check: FAILED` (expected: fake start sha), no traceback
- `python3 run.py --status` → exit 0
- `uvx ruff check --select C901,E,F run.py` → no C901; 2 E501 (lines 290, 360)
- `plutil -lint com.kreid.overnight-runner.plist` → OK

## Next steps
1. Run the first real job: in a working session, say "run this overnight", let the skill write `~/dev/overnight-runner/jobs/<id>.json`, and confirm `python3 run.py --check` prints `check: ok`.
2. The morning after, read `~/dev/overnight-runner/logs/<date>.md`, the job file's `status`/`cost_usd`, and the draft PR; fix whatever broke in the first live run.
3. Optional: make `~/dev/overnight-runner` a git repo so changes are tracked.
4. For the Siloh runner: label 1–3 small SIL issues `agent-ready` in Linear.

## Standing instructions
- Never commit, push, merge or run launchctl without Kendall's explicit OK; he installs launchd himself.
- Dispatch a Haiku auditor security pass on the staged diff before every commit.
- Don't touch Kendall's uncommitted `api_exec.py`/`settings.json` edits or the design-scientist work in this repo.
- Kendall merges PRs; Claude never does.
