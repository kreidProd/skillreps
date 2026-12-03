---
name: agentic-mutation-testing
description: Add agentic (LLM-written) mutation testing to a repo, run locally with Claude Code — an advisory `mutation` entry in `.claude/tests.json` that the auditor runs before every PR (survivors listed in the PR body, never blocking), plus a weekly local run on the week's hot-spot files that adds tests killing the survivors. Use when asked to add mutation testing, measure test strength, find test gaps on PRs, or harden hot spots.
version: 2.0.0
---

# agentic-mutation-testing

Claude writes realistic bug mutants, applies them one at a time, runs the tests, restores the file. Mutants
that survive = gaps in the tests. Runs locally through `claude -p` on the Max plan: no CI, no API key, no
mutation framework.

## When to use this

- "Add mutation testing to <repo>", "are our tests actually catching bugs", "find test gaps on PRs".
- Not for: repos with no fast unit tests, or code covered only by e2e.

## Why advisory, not a fourth test level

`tests_gate.py` gates PRs on unit/integration/system only. Mutants are LLM-written, so two runs on one commit
can differ; a flaky receipt would block PRs at random. A survivor is a missing test, not a broken one. So the
auditor runs the `mutation` command after the three levels and prints its report under `## Mutants` in the PR
body; it never changes `tests_pass` (rule lives in `~/.claude/agents/auditor.md`).

## Steps

1. **Pick the scope from the repo, don't guess.** Read `package.json` scripts, `.claude/tests.json`, CI.
   - `TEST_CMD`: full unit suite (no DB/browser). Runs only to confirm a survivor.
   - `TEST_ONE`: prefix that runs ONE test file (`npx vitest run`, `npx tsx`, `pytest`). Runs per mutant.
   - `SRC_DIRS`: only dirs `TEST_CMD` covers. Mutating e2e-only UI code just produces noise survivors.
   - `TEST_FILE_RE`: regex for that repo's test files (never mutated; the only files weekly mode edits).
2. **Copy `mutants.sh`** (next to this file) to `scripts/mutants.sh`, `chmod +x`, edit the four `EDIT` lines.
   Add `mutants-report.md` to `.gitignore`.
3. **Register it:** add `"mutation": "bash scripts/mutants.sh"` to `.claude/tests.json`.
4. **Verify:** `shellcheck scripts/mutants.sh`; run `scripts/mutants.sh` on a branch with no source changes
   (prints "no mutants", exits 0); then a real run on a one-file change and check `git status` is clean in
   `SRC_DIRS` afterwards (the EXIT trap restores every non-test file).
5. **Weekly hot spots:** a local scheduled task (scheduled-tasks MCP), e.g. Mondays 9:00, whose prompt is:
   fresh worktree of the repo off origin/main on branch `test/mutants-<date>` → `scripts/mutants.sh weekly` →
   if it added tests, the normal commit/auditor/PR flow with the report as the PR summary; else remove the
   worktree and stop.
6. Ship the script + tests.json change through the repo's normal PR flow.

## Knobs

- 3 mutants per changed file (pr), 10 per hot-spot file and 5 hot spots (weekly), `--max-turns 80`.
- Hot spot = git churn in 7 days. Add complexity weighting only if churn picks bad targets.

## Gotchas

- Refuses to run with uncommitted changes in `SRC_DIRS` (mutants are undone with `git checkout`).
- Exits 0 whatever survives; non-zero only on usage/setup errors.
- Skipped on purpose: a persisted mutant corpus replayed on later PRs, and a mutation-score gate.
