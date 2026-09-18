---
name: linear-sprint-cleanup
description: Clean up Siloh Linear sprint milestones — slot Done issues into the sprint their GitHub PR merged in, and move open issues out of past sprints. Use when Kendall asks for "linear cleanup", "move issues forward", "match PRs to sprints/milestones", "fix the sprint board", or similar. Sprints are Phase 2 project milestones, not Linear cycles.
version: 1.0.0
---

# linear-sprint-cleanup

"Sprint N" = a milestone in the Linear project **Phase 2 — Q3 2026: Retention & First
Revenue**, not a cycle. The multi-linear MCP can't read or set milestones, so everything
runs through `scripts/sprint_cleanup.py`, which calls Linear GraphQL. It takes the key
from `~/.claude.json` (`mcpServers.multi-linear.env.LINEAR_WORKSPACE_SILOH`) or from `$LINEAR_API_KEY`. Never print the key.

## Rules

- A Done issue belongs to the sprint containing its latest linked PR's `mergedAt`
  (US Central). With no merged PR, `completedAt` is used. Done issues before the first
  sprint's week are left alone.
- An open issue (backlog, unstarted or started) whose milestone is past, or undated like
  Carryover, is moved forward per `--open-dest`:
  `current` | `next` | `split` (active → current, backlog → next) | `active-only`.
- Issues that are canceled or duplicate, or open with no milestone, are never touched.

## Who does what (don't use top-level models to move issues)

The main loop only relays and asks Kendall. The work goes to **Sonnet** workers, and the
open-destination judgment call goes to **Jev**.

`SCRIPT=${CLAUDE_PLUGIN_ROOT}/skills/linear-sprint-cleanup/scripts/sprint_cleanup.py`. If that
variable is unset, find the script with `ls ~/.claude/plugins/marketplaces/*/skills/linear-sprint-cleanup/scripts/sprint_cleanup.py`
or use `~/dev/skillreps/skills/linear-sprint-cleanup/scripts/sprint_cleanup.py`. Pass the resolved absolute path in each brief.

1. **Plan: `executor` with `model: "sonnet"`, read-only.** Brief it to run two commands:
   - `python3 $SCRIPT plan --open-dest current`, which prints a JSON summary.
   - `python3 ~/.claude/hooks/jev.py decide "<situation from the summary: open_by_state counts, current sprint, days left in it>" "current: all to current sprint" "next: all to next sprint" "split: active to current, backlog to next" "active-only: move active, leave backlog"`.
     Jev's first word is the policy. If it's `UNDECIDED`, use `split`.
   - If the policy isn't `current`, re-run `plan --open-dest <policy>`.
   - Report back in ≤150 words: the final summary JSON, Jev's pick with its confidence,
     and a Verdict. It must not run `apply`.
2. **Confirm with Kendall.** This step is required: the moves write to Linear. Show a short table with Done
   moves (by source, from → to), open moves (by state → target), and what's left alone. Include
   Jev's pick, and offer the other policies as options. Don't write anything without a clear yes.
   If Kendall picks a different policy, have the step 3 worker re-run `plan --open-dest <choice>` first.
3. **Apply: `executor` with `model: "sonnet"`.** Brief it to run
   `python3 $SCRIPT apply`, then `python3 $SCRIPT verify`. The report
   is ≤150 words: applied/planned/failed, verify `pending` (must be 0), and the log path
   (`~/.cache/linear-sprint-cleanup/apply.log`).
4. **Gate.** Before reporting success, the main loop runs `verify` itself. This is an external write, so
   it has to be checked directly, not from the worker's report. Exit code 0 with `pending: 0` means done.

The whole run takes about 3 minutes and needs no code reading. Other projects work with
`--project <uuid>`; list their ids with `mcp__multi-linear__linear_list_projects` (workspace `siloh`).
