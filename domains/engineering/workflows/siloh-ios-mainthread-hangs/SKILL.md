---
name: siloh-ios-mainthread-hangs
description: Use for Siloh iOS App Hang / main-thread-blocked reports.
version: 1.0.0
---

# Siloh iOS Main-Thread Hang Diagnosis

Siloh's iOS codebase (`~/dev/siloh-app`, worktrees under `~/dev/siloh-worktrees/`)
has a recurring class of bug: SwiftUI view `body` evaluation blocking the main
thread for hundreds of ms to seconds, caught by the watchdog or Sentry Seer as
an "App Hang". Several have already been fixed as point patches — treat every
new report as possibly overlapping one of them, not as a fresh mystery.

## Step 1 — Check for prior/in-flight fixes first

Before diagnosing, grep the worktree list and branch history — this codebase
names hang-fix worktrees predictably (`fix-mainthread-hang`,
`fix-splash-launch-hang`, `fix-post-composer-hang`, `chat-a11y-and-hang-safety-net`):

```
ls ~/dev/siloh-worktrees | grep -i hang
cd ~/dev/siloh-app && git log --all --oneline | grep -i "hang\|bridg\|nsstring"
```

If a sibling worktree/branch already touches the same *screen*, read its diff
before writing anything — you may be looking at a duplicate, or a related-but-
distinct hang in the same view (see pitfall below).

## Step 2 — Read the crash/hang report literally, map frames to source

Watchdog/Seer reports typically name the offending native frames
(`_bridgeCocoaString`, `_CFStringGetCStringPtrInternal`, `CADisplayLink`
render callback, `objc_msgSend` chains). Unresolved frames "in Siloh.debug.dylib"
usually just mean your own view-body code inlined/stripped in the symbol table
— don't treat them as opaque; trace forward from the SwiftUI view named in the
stack to its `body` and the model types it reads.

Locate the data model + fetch path:
- Models live in `ios/Siloh/Models/*.swift` (e.g. `MealPlan.swift`, `Meal.swift`)
- Supabase fetches go through `ios/Siloh/Services/*Service*.swift` and
  `PlanFetching.swift`, using `supabase-swift`'s `.execute().value` (implicit
  `JSONDecoder`)
- View bodies that render the fetched data are under `ios/Siloh/Features/**`
  and `ios/Siloh/Components/**`

## Known root-cause patterns in this codebase

**A. Lazy NSString→Swift String bridging inside `body` evaluation.**
`JSONDecoder` for large/deeply-nested Supabase payloads (e.g.
`meal_plans → meal_plan_days → meal_slots → recipes → recipe_ingredients`)
can hand back string values as NSString views into the parser's raw buffer
rather than eagerly copying to native Swift `String` storage. The actual
bridge/copy cost is deferred until something *reads the characters* —
often the first `Text(recipe.title)` / `ForEach(steps)` call inside a
`body`, which runs synchronously on the main thread inside SwiftUI's
`CADisplayLink` render callback. Symptom: `_bridgeCocoaString` /
`_CFStringGetCStringPtrInternal` frames, hang duration scales with payload
size, and it recurs specifically on the first full re-render after a fresh
decode (state replacing `plan` with a new nested value re-triggers the
lazy bridge). Fix direction: force string materialization off the main
thread right after decode (e.g. `Task.detached` walking the payload once,
touching each string with `_ = s.utf8.count`) so bodies only ever read
already-bridged storage.

**B. Staggered `@Observable` writes causing N coalesced re-renders instead of 1.**
A `load()` that fires several `async let` sub-fetches and lets *each one*
mutate its own `@Observable` property the instant it resolves causes
SwiftUI to re-run the full view body once per staggered completion, each
one doing real work (gradients, nested rendering) synchronously. Fix
direction: collect all sub-fetch results into local values first, then
perform every `@Observable` write in one batch after all `await`s resolve
— Swift actor-reentrancy means this lands as a single main-actor hop.
Already fixed once for `TodayView.load()`
(`ios/Siloh/Features/Today/TodayView.swift`, worktree `fix-mainthread-hang`,
branch `fix/mainthread-hang-lineargradient`) — check that pattern is applied
consistently to any other multi-source `load()` function before treating a
new hang as novel.

## Applying fix B — compiler pitfalls

When converting a `load()` from "each `async let` sub-fetch mutates `self`
the instant it resolves" to "collect into locals, batch-write after
`await (a, b, c, d, e)`", expect these two Swift concurrency errors and
their fixes:

- `main actor-isolated property 'X' can not be referenced from a
  nonisolated autoclosure` / `cannot be accessed from outside of the
  actor` — happens when an `async let` closure body reads or writes
  another main-actor-isolated singleton's state directly (e.g.
  `GoalBlockService.shared.activeBlock` inside the closure). Fix: extract
  a private `@MainActor` helper function that does the read/write-free
  fetch-and-return (e.g. `fetchActiveCampBlock() async -> GoalBlock?`)
  and await *that* from the `async let`, instead of inlining the
  singleton access.
- `call can throw, but it is not marked with 'try'` — a service method's
  throwing signature (e.g. `FoodLogService.todayLogs() async throws`)
  gets swallowed when you flatten it into an `async let X = ...`
  expression; you must handle the `try` explicitly right there, e.g.
  `async let x: [T] = (try? await Service.call()) ?? []`, not rely on a
  later `try?` at the point of use.

General rule: every sub-fetch collected via the batched-tuple `await`
must itself be a *pure fetch* (no `self` mutation, no direct singleton
mutation) — push any "refresh a shared service's cache" side effect into
its own private helper method so the `async let` list is just parallel
reads.

## Verification technique — proving the render-collapse, not just compiling

A green `xcodebuild` only proves the batched code compiles — it does not
prove the fix actually collapses N staggered re-renders into 1. To verify
the mechanism itself without needing an on-device Instruments trace,
write a throwaway standalone Swift script (`/tmp/hermes-verify-*.swift`,
run via `swift <path>`, delete after) with two `@MainActor` classes whose
`@Observable`-style properties record a `CFAbsoluteTimeGetCurrent()` on
`didSet`: one mirrors the OLD per-fetch-mutates-immediately shape, one
mirrors the NEW batched-tuple-then-write shape, both fed by the same
`actor FakeNetwork` with staggered `Task.sleep` latencies. Cluster the
write timestamps (writes within ~5ms count as one render pass) — OLD
should show >1 cluster, NEW should show exactly 1. This is a cheap,
fully-decoupled sanity check on the concurrency *shape* itself, separate
from whether the surrounding app compiles.

## Pitfall — don't conflate A and B

Pattern A (string bridging cost) and pattern B (multiple staggered renders)
produce similar watchdog symptoms (main thread blocked during a SwiftUI
render pass) but require different fixes and can both be present in the same
screen without one masking the other. Diagnose which mechanism is actually in
the stack trace (string-bridging symbols vs. no such symbols, just repeated
`body` re-entry) before reusing a fix from one pattern on the other.

## When answering "why did this hang happen" without being asked to fix it

Give the causal chain grounded in file:line citations (model definition →
fetch call site → view body read site), name the specific existing pattern
(A or B above) it matches, and explicitly flag whether it overlaps an
in-flight sibling fix. Don't propose or write the fix unless asked.

## When asked to implement + file a Linear bug + GitHub PR

**Isolate the fix in a fresh worktree, don't commit on the working branch.**
The active local branch (e.g. `migration-parity-3`) may already carry
unrelated staged/uncommitted changes from another workstream. Don't mix
your fix into it. Instead:
```
git fetch origin beta --quiet
git worktree add ../siloh-worktrees/<fix-name> -b <you>/<fix-name> origin/beta
```
Confirm the correct upstream base first — **this repo's active integration
branch is `beta`, not `main`.** `origin/main` exists and accepts merges but
is not what feature/fix PRs should target; opening against `main` produces
a PR against the wrong branch and has to be re-pointed
(`gh pr edit <n> --base beta`). Check recent merge history
(`git log --oneline -5 origin/beta`) if unsure which branch is current.

**Linear: no MCP/CLI configured for this repo — call the GraphQL API
directly.** `lin_api_...` personal API keys go in the `Authorization`
header as the raw key (no `Bearer` prefix):
```python
import urllib.request, json
req = urllib.request.Request(
    "https://api.linear.app/graphql",
    data=json.dumps({"query": query, "variables": variables}).encode(),
    headers={"Content-Type": "application/json", "Authorization": api_key},
)
```
Query the team's `states { nodes { id name type } }` first to get the
right `stateId` (e.g. "Todo") — don't guess it. Then
`issueCreate(input: {teamId, title, description, stateId, priority})`.
The response's `issue.identifier` (e.g. `SIL-577`) is the real ID — if
you referenced a placeholder issue number in code comments/commit
messages before the Linear call returned, go back and fix them to match.

**Verify the build before opening the PR, not after.** A full
`xcodebuild -scheme Siloh -destination 'platform=iOS Simulator,name=iPhone 17'
build` in the new worktree is the actual bar — "it should compile" is not
enough for this codebase's hang fixes given how easy it is to trip a Swift
6 concurrency error (see "Applying fix B" pitfalls above). Run it in the
background with `notify_on_complete` and wait for the real exit code.

## Pitfall — disk space kills xcodebuild silently as a package-resolution error

This repo's many parallel worktrees each accumulate their own multi-GB
`DerivedData`, and `~/Library/Developer/Xcode/DerivedData` grows unbounded
across all of them (100s of GB is normal here). When `xcodebuild` fails
with `fatal: write error: No space left on device` during "Resolve Package
Graph", it's disk space, not a real dependency/package problem. Check
`df -h /` before spending time debugging the wrong thing. Safe to reclaim:
`DerivedData` folders under `~/dev/siloh-worktrees/*/DerivedData` for
worktrees that are already merged/abandoned (confirm with the user which
ones), and old dated folders under `~/Library/Developer/Xcode/DerivedData`
— both regenerate automatically on next build, no source is at risk.
Always confirm with the user before a bulk delete; it will trip a
mass-file-deletion security prompt.
