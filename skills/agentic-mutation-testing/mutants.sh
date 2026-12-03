#!/usr/bin/env bash
# Agentic mutation testing, run locally with Claude Code (Max plan, no CI or API key).
# Claude writes realistic bug mutants, applies them one at a time, runs the tests, and restores the file.
# Mutants that survive = gaps in the tests. Advisory: exits 0 whatever survives; non-zero only on setup errors.
#
#   scripts/mutants.sh                 # pr mode: files changed vs origin/main, 3 mutants each, report only
#   scripts/mutants.sh pr <base-ref>   # pr mode against another base
#   scripts/mutants.sh weekly          # 5 most-changed files of the last 7 days, 10 mutants each,
#                                      # then adds tests that kill the survivors (left uncommitted)
# Report: mutants-report.md (git-ignored), also printed.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"

MODE=${1:-pr}
BASE=${2:-origin/main}
SRC_DIRS=(src)                                # EDIT: only dirs TEST_CMD covers (skip e2e-only UI code)
TEST_FILE_RE='\.(test|spec)\.[jt]sx?$'          # EDIT: never mutated; the only files weekly mode may edit
TEST_CMD='npm test'                            # EDIT: full unit suite, confirms survivors only
TEST_ONE='npx vitest run'                      # EDIT: runs one test file per mutant (npx tsx, pytest, ...)
REPORT=mutants-report.md

case "$MODE" in
  pr)
    git rev-parse --verify --quiet --end-of-options "$BASE^{commit}" >/dev/null \
      || { echo "unknown base ref: $BASE" >&2; exit 2; }
    N=3
    files=$(git -c core.quotePath=false diff --name-only --diff-filter=AM --end-of-options "$BASE...HEAD" -- "${SRC_DIRS[@]}" | grep -Ev "$TEST_FILE_RE" || true) ;;
  weekly)
    N=10
    files=$(git -c core.quotePath=false log --since='7 days' --format= --name-only -- "${SRC_DIRS[@]}" | grep -Ev "$TEST_FILE_RE" \
      | sort | uniq -c | sort -rn | awk '{print $2}' | while read -r f; do [ -f "$f" ] && echo "$f"; done | head -n 5 || true) ;;
  *) echo "usage: $0 [pr [base-ref] | weekly]" >&2; exit 2 ;;
esac

if [ -z "$files" ]; then
  echo "No source files in scope (${SRC_DIRS[*]}): no mutants." | tee "$REPORT"
  exit 0
fi
if [ -n "$(git status --porcelain -- "${SRC_DIRS[@]}")" ]; then
  echo "Uncommitted changes in ${SRC_DIRS[*]}: commit or stash first (mutants are undone with git checkout)." >&2
  exit 2
fi

# Safety net: whatever happens, SRC_DIRS end as they started (clean, checked above). Weekly mode keeps only the
# new/edited test files; pr mode keeps nothing. Covers staged, unstaged and untracked changes.
keep_re='^$'
[ "$MODE" = weekly ] && keep_re=$TEST_FILE_RE
restore() {
  git diff -z --name-only HEAD -- "${SRC_DIRS[@]}" | grep -zEv "$keep_re" | xargs -0 -r git checkout HEAD -- || true
  git ls-files -z --others --exclude-standard -- "${SRC_DIRS[@]}" | grep -zEv "$keep_re" | xargs -0 -r rm -f -- || true
}
trap restore EXIT

# Tools are scoped to SRC_DIRS: run one test file there, restore a file there, read git state. No free-form shell.
tools="Read,Glob,Grep,Bash($TEST_CMD),Bash(git status:*)"
for d in "${SRC_DIRS[@]}"; do tools+=",Edit(./$d/**),Bash($TEST_ONE $d/:*),Bash(git checkout -- $d/:*)"; done

weekly_step=""
if [ "$MODE" = weekly ]; then
  weekly_step="Then add or extend tests (only files matching /$TEST_FILE_RE/) so each survivor is killed: re-apply
each survivor to confirm the new test fails, restore it, and confirm \`$TEST_CMD\` passes on the clean code.
Note in the report which survivors you could not kill. Do not commit."
fi

rm -f "$REPORT"
echo "mutants: $MODE mode, $N per file:"; echo "$files" | sed 's/^/  /'
claude -p --model sonnet --max-turns 80 \
  --allowedTools "$tools" \
  -- "You are doing mutation testing in this repo. Files to mutate:
$files

For each file, write up to $N realistic bug mutants aimed at the code most likely to hide a bug: off-by-one,
flipped or dropped condition, removed guard or early return, wrong default, swapped arguments, wrong operator.
Skip equivalent mutants (no observable behavior change) and files with no runtime logic (types only).
Apply ONE mutant at a time and run the narrowest test: \`$TEST_ONE <test file>\` for the test file(s) that cover
it (find them with Grep), or \`$TEST_CMD\` if none. Fail = KILLED. If it passes, re-run \`$TEST_CMD\` with the
mutant still applied: fail = KILLED, pass = SURVIVED. Restore the file with \`git checkout -- <file>\` before the
next mutant. Never leave a mutant applied.
Write $REPORT: first line \`Mutation score: <killed>/<total> killed\`, then a table of SURVIVED mutants only
(file:line | change as a one-line diff | the missing test in one sentence). If none survived, say so.
$weekly_step" >&2 # progress + errors (e.g. expired login) on stderr

[ -f "$REPORT" ] || echo "Mutation run produced no report." > "$REPORT"
cat "$REPORT"
