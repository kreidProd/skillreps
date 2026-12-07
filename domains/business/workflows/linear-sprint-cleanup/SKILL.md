---
name: linear-sprint-cleanup
description: Clean up Siloh Linear sprint milestones — slot Done issues into the sprint their GitHub PR merged in, move open issues out of past sprints, and close open issues whose PRs are all merged. Use when Kendall asks for "linear cleanup", "move issues forward", "match PRs to sprints/milestones", "fix the sprint board", "close merged PRs → Done", "which issues have no sprint", "move issues to done by PR merge date", or similar. Sprints are Phase N project milestones (all quarters), not Linear cycles.
version: 1.3.0
---

# linear-sprint-cleanup

"Sprint N" = a milestone in a Linear project named "Phase N — Q… 20XX: …", not a cycle.
The default project is the one containing today's sprint (auto-detected; `--project` overrides). The multi-linear MCP can't read or set milestones, so everything
runs through `scripts/sprint_cleanup.py`, which calls Linear GraphQL. It takes the key
from `~/.claude.json` (`mcpServers.multi-linear.env.LINEAR_WORKSPACE_SILOH`) or from `$LINEAR_API_KEY`. Never print the key.

## Rules

- **Stories and tasks:** a sprint holds a few **stories** (umbrella issues carrying the sprint
  milestone). The real work is **tasks**: sub-issues with NO milestone under a story; a task
  counts as in its story's sprint and is never given a milestone. Legacy sub-issues whose
  parent has no milestone (old epics) behave as plain issues.
- `tasks_closed`: a task whose PRs all merged is set Done, milestone left null (not moved).
- `stories_closed`: an open story whose children are ALL completed/canceled (>=1 completed) is set
  Done and moved to the sprint of its latest child completion. 0-child stories are ignored.
- `story_progress` (report only): `{id, title, done, total}` task counts for open stories in the current sprint.
- `done_unplaced`: completed issues with no milestone, outside the current project (incl. no project),
  non-task, are moved to the sprint containing their latest merged PR / completedAt; pre-calendar ones are left alone.
- Open carry-forward moves stories only; tasks follow. `no_milestone` excludes tasks.
- **Calendar:** dated milestones from ALL "Phase " projects form one calendar (Mon–Sat
  windows, targetDate = Saturday; undated ones like Carryover are excluded). A date resolves
  to (project, milestone) across it, so quarter rollover works (Oct 7 -> Phase 3 Sprint 1).
  Sundays/gaps map to the NEXT sprint; None only before the first or after the last.
  Times are US Central (`America/Chicago`, DST-aware).
- A Done issue belongs to the sprint containing its latest linked PR's `mergedAt`
  (`completedAt` if no merged PR); moves also set the target's project. Done issues before the
  first sprint's week are left alone.
- An open issue (backlog, unstarted or started) whose milestone is past, or undated like
  Carryover, is moved forward per `--open-dest`:
  `current` | `next` | `split` (active → current, backlog → next) | `active-only`.
  "current"/"next" may be in another Phase project; projectId is set too.
- **close_merged runs every time** (catches last week's merges nobody closed): an open SIL
  issue (any project) with at least one GitHub PR attachment where **every** PR has
  `mergedAt` is set to Done and moved into the project+sprint containing its latest
  `mergedAt`. If no sprint contains it, it falls back to the current sprint and is listed as
  `fallback_current`. Linear has no `completedAt` input, so `completedAt` = apply time.
- Open issues with merged PRs plus a still-open/draft PR are `partial_merged`, never touched.
- `merged_with_abandoned` (report only): ≥1 merged PR, the rest closed-unmerged, none open.
  Never auto-closed; list them in the confirmation so Kendall can say "close these too".
- `stale_closed_prs` (report only): "In Progress" (started) issues whose only PRs are all
  closed-unmerged.
- Open issues with no PR and no milestone are never touched; `plan` reports their count by
  project and which also have no cycle.
- Canceled or duplicate issues are never touched.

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
   moves (by source, from → to), close-merged moves (`close_merged`: count, → sprint, ids,
   fallback_current, partial_merged, merged_with_abandoned), `tasks_closed` (count, ids; milestone stays null),
   `stories_closed` (ids → sprint), `done_unplaced` (count, by project, → sprint), `story_progress` (done/total per story), stale_closed_prs, open moves (by state → target), the no-milestone counts
   (`no_milestone`: total, by project, no-cycle ids), and what's left alone. Include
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
