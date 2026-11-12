---
name: five-step-algorithm
description: "Runs a process, system, test suite, pipeline or workflow through five ordered steps: question each requirement and name its owner, delete, simplify, speed up, and only then automate. Use when someone asks to speed something up, optimize it, automate it, cut steps, or says 'this process is slow', 'should we automate this', 'why do we do X', or 'how do we make this faster'. NOT for one-off bug fixes, for choosing between options that are already given (use highest-positive-sum), or for processes nobody can change."
version: 1.0.0
---

# Five-step algorithm

The order matters more than any single step. The usual mistake is speeding up or automating a process that should have been cut. Do not start a step until the one before it is done.

## Steps

### 0. Question each requirement and name its owner
- List every requirement, rule, limit and step the process obeys.
- For each one, write down the **person** who set it and when. A team name or "the config says so" does not count. Use `git log -S`, `git blame`, docs and tickets.
- Write down the reason they gave. If nobody owns it or the reason no longer holds, mark it suspect.
- Requirements from smart people are the most dangerous, because nobody questions them.

### 1. Delete
- List every part or step you could remove, with evidence: time spent, what it catches, when it last caught something.
- Delete aggressively. If roughly 1 in 10 deletions doesn't come back later, you did not delete enough.
- Anything kept "just in case" needs a named case.

### 2. Simplify
- Only for what survived step 1. Make it smaller, plainer and with fewer moving parts.
- Do not optimise something you have not tried to delete.

### 3. Speed up
- Measure cycle time before you change anything, and again after.
- Speed up only the simplified process. Speeding up a broken process makes it fail faster.

### 4. Automate
- Automate the stable remainder last: CI, hooks, scripts, schedules.
- Automating before steps 0-3 locks the waste in.

## Output

| Requirement or part | Owner (person, date) | Decision | Evidence |
|---|---|---|---|
| ... | ... | keep / delete / simplify | numbers, logs, who confirmed |

After the table: cycle time before and after (or the estimate, labelled as an estimate), the open questions with the named person to ask, and what to automate once the rest is stable.

Deletions that need someone else's OK are proposals until that person agrees. Name them and wait.

## Worked example: a slow Playwright e2e suite

Measured run: 584 tests, 6.7 min wall time, 786 test-seconds, 2 workers.

| Requirement or part | Owner | Decision | Evidence |
|---|---|---|---|
| `workers: 2` in `playwright.config.ts` | the engineer who set it in commit "C2: command palette…" (2026-11-07) | question | Set because one Vite dev server timed out under load. Ask them whether it still holds. |
| 11 screenshot specs (`*.shots.spec.ts`, `shots.spec.ts`) | whoever reviews `test-results/shots/` | delete from the default run | 251 s = 32% of test time; no `toHaveScreenshot`, so they assert nothing and only write PNGs. Move them to a separate `test:shots` script. |
| Tests run against the Vite dev server | config default | simplify | Run against `vite build && vite preview`, so pages load pre-built. |
| 2 workers, one job | config | speed up after the above | Raise to 6-8 workers, or shard in CI. Measure before and after. |
| e2e in `tests.json` / CI | repo owner | automate last | Wire in the split only once it is stable. |

Order applied: the screenshot specs are deleted first (32% saved with no loss of checks), the server is simplified second, and workers are raised only after the server can take the load.
