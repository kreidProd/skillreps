# Motion — rules, grading, and the before/after method

Load when judging or building transitions, press feedback, loading states, or anything that moves. Distilled from the Siloh motion refresh (2026-09-26) and the transitions.dev / make-interfaces-feel-better / beautifului / shadcn / rare-ui references. The goal is **fluid and fast**: motion explains where things came from and confirms touch; it never makes the user wait.

## Default rules (Kendall's locked taste)

1. **Apple's spring table.** Springs are set by damping ratio + response (SwiftUI `.spring(response:dampingFraction:)`; Motion `bounce`/`duration`). Move/reposition `1.0 / 0.4`; drawer/sheet `0.8 / 0.3`; rotation `0.8 / 0.4`; everything else critically damped (`1.0`, response 0.3–0.4; CSS fallback `cubic-bezier(0.2, 0, 0, 1)`). Bounce (`~0.8`) also fits any flick/drag release that carried velocity; overshoot on something that merely appeared stays wrong. Physics, velocity handoff and projection: `fluid-interaction.md`.
2. **Press feedback everywhere tappable.** Standalone cards/buttons scale to `0.96` (never below 0.95) on press, ~150ms, interruptible. Inside a bordered/grouped list, do **not** scale (it opens gaps) — highlight the row edge-to-edge and fade the dividers directly above and below it.
3. **Exits softer and shorter than enters.** Enter ~250–300ms; exit ~150ms, small lift (−8…−12pt) + fade.
4. **Spatial continuity.** Card → detail grows from the tapped card (iOS 18 `.navigationTransition(.zoom)` + `matchedTransitionSource`; web View Transitions / shared layout). Fall back to the platform default push, never a custom slide.
5. **Loading: show less, not fancier.** No indicator for loads under ~150ms; once shown, keep it ≥300ms so it doesn't flash; content crossfades in, never pops. Skeletons for lists/feeds; a quiet neutral indicator (grey three-dot pulse) for buttons/inline; brand mark only for true full-screen waits; shimmer text ("Thinking…") for AI composing.
6. **Loaders are neutral.** The brand's action colour means "tap me" — a loader in it competes with real CTAs. Inside a button the loader takes the button's text colour.
7. **Content never shoves layout.** Late-arriving sections fade in inside reserved space; empty states appear only after a query actually returns empty (no "No matches." during debounce).
8. **High-frequency = near-instant.** Tab content, keystrokes, hover: ≤150ms opacity/colour only. A selection indicator may travel (tab pill slides) while the content swaps instantly.
9. **Numbers roll, icons swap.** Changing values use numeric-roll text transitions; toggled icons swap with scale 0.25→1 + blur 4→0 + fade.
10. **Errors shake once** (±~6pt, ~0.4s) with an error haptic — on the failed control, only when the error returns.
11. **One haptic per action.** If the press style already buzzes, remove the call inside the action (keep it on programmatic/VoiceOver paths).
12. **Reduce Motion:** movement becomes opacity; zoom falls back to default push; shimmers and pulses go static. Opacity fades <250ms may stay.
13. **Tokens, not literals.** Every duration/spring lives in the motion token file; screens reference names.

## Grading rubric (0–2 per criterion, per flow)

| | Criterion | 2 | 1 | 0 |
|---|---|---|---|---|
| R1 | Press response | visible within 100ms | delayed / inconsistent | none |
| R2 | Layout stability | nothing jumps | minor pop | content shoves layout |
| R3 | Spatial continuity | destination grows from source | directional but generic | teleport / unrelated slide |
| R4 | Interruptible | retargets mid-flight | finishes then reverses | blocks input |
| R5 | No indicator flash | none for fast loads, ≥300ms when shown | flashes sometimes | spinner every time |
| R6 | Exit softer than enter | yes | same as enter | exit heavier |
| R7 | Reduce Motion sane | opacity-only, still clear | partly | ignored |
| R8 | Haptic matches action | one, right kind | doubled / wrong kind | missing on key action |

Score only criteria that apply ("–" otherwise). Keep one table per build in the repo (`docs/motion/<build>/SCORECARD.md`).

## Before/after method

1. **Baseline first, untouched code.** Build the target branch unchanged; keep the binary. Record the base unit-test failures so later reds are attributable.
2. **Dedicated devices.** One simulator the user signs into for recordings (real data — empty accounts hide loading states), a second for builds/tests. Always address devices by ID, never "booted".
3. **Record flows, don't screenshot them.** `xcrun simctl io <id> recordVideo`, then `ffmpeg -vf fps=30` frame strips to judge motion; a single screenshot catches one frame. ~7–12 flows: tab switch, card→detail, sheet with a load, grouped-row press, push from a feed, AI/composer load.
4. **Grade the baseline** with the rubric; list themes (e.g. "R1 = 0 everywhere").
5. **Pick-before-rollout for taste calls.** Build variants side by side in a preview screen (launch argument), light + dark, at real app scale, and let the user pick before sweeping.
6. **Verify inside sheets and on fresh launch.** Root-level style modifiers don't reach presented sheets; environment-dependent transitions may miss the first frame after launch. A fix isn't done until it works 3/3 on cold launches.
7. **After captures** for every changed flow, light + dark, same flows as baseline; re-score.

## Common traps

- A root `.progressViewStyle` builds green but sheets keep the system spinner — swap call sites.
- Branching view identity on an optional environment value (`if let namespace {…} else {…}`) makes zoom source/destination fail to pair intermittently — keep one code path, swap arguments instead.
- Two caches for the same remote media → the zoom lands on a placeholder. Share one.
- Dark-mode highlights built from a subtle grey can be near-invisible; check contrast in dark specifically.
- Blend modes (multiply) that vanish on dark backgrounds.
