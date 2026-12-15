# Test Battery — Pass/Fail Criteria

## Contents
1. Accessibility
2. Layout & spacing
3. Interaction & usability
4. Typography
5. Evaluation methods
6. Severity tiers & scorecard

Every audit pass selects the applicable tests, runs them, and reports against these criteria. Re-run only what a change affects, plus anything the change could break.

**Machine-checked on web.** Web repos run the design kit (`kit/`, see `references/design-kit.md`), which asserts many of these criteria automatically (see the mapping at the end of §6). A kit pass proves only those rules; still judge the rest. Entries in `design-allowlist.json` are deliberate exceptions on record.

---

## 1. Accessibility

### WCAG 2.2 Level AA — contrast
- Normal text (< 18px, or < 14px bold): **≥ 4.5:1**
- Large text (≥ 18px, or ≥ 14px bold): **≥ 3:1**
- UI components & meaningful graphics (icons, borders, focus rings): **≥ 3:1**
- AAA (stretch, note only): 7:1 normal / 4.5:1 large
- **Always compute with `scripts/contrast_check.py`. Never eyeball.**
- Common failure: Apple-style secondary gray (#8E8E93) on white ≈ 3.26:1 — fails body text, passes large only. Fix pattern: darken secondary for light mode (e.g. #6E6E73 ≈ 5.07:1) while keeping the lighter gray for dark mode where it passes.
- Common failure: mid-saturation greens on white for text/strokes (e.g. #36B37E ≈ 2.66:1). Fix pattern: keep the brand green for fills, add a darkened text/stroke variant (e.g. #1F8A5C).

### WCAG 1.4.1 — color is never the sole signal
For every place color communicates state/meaning, verify a redundant non-color signal exists (text label, icon, shape, position). ~8% of males have color vision deficiency. Checks: status dots need labels; completion needs a check glyph not just green; errors need icon + message not just red border; charts need labels/patterns not just hue.

### Automated a11y tooling
Recommend and (where possible) run: **Axe**, **Lighthouse** (web), **Xcode Accessibility Inspector** (iOS), **Android Accessibility Scanner**. Also verify: focus order, screen-reader labels on interactive elements, dynamic type support.

### Color-blindness simulation
Evaluate the palette under **protanopia** (no red cones), **deuteranopia** (no green cones), **tritanopia** (no blue cones). Red/green accent pairs are the classic collision — verify the pair remains distinguishable by lightness difference, not just hue, and that 1.4.1 redundancy covers the worst case. Tools: Sim Daltonism, Stark, Coblis.

---

## 2. Layout & spacing

### 8-point grid (4px base)
Every margin, padding, gap is a multiple of the base unit from a named scale (e.g. 4/8/12/16/20/24/32/40/48). Flag magic numbers (13, 17, 22...). Report % of spacing values tokenized vs hardcoded.

### Spacing scale / token adherence
Spacing referenced via tokens, not raw values scattered in code/design.

### Visual hierarchy
One clear focal point per screen — the primary action carries the most visual weight. Flag competing focal points. The eye's path through the screen should match the intended priority order.

### Gestalt principles
- **Proximity**: related items closer to each other than to unrelated items (within-group gap < between-group gap).
- **Similarity**: same-role elements share treatment.
- **Common region**: containers group related content.
- **Alignment**: consistent edges/grid; flag strays. Prefer optical alignment for icons.

### Whitespace / negative space
Sufficient breathing room; cramped density is the primary driver of "cluttered" perception. Whitespace is a design element, not leftover space.

---

## 3. Interaction & usability

### Nielsen's 10 Usability Heuristics
Score each screen 1–5 per heuristic; flag ≤3 with issue + fix. Produce a screens × heuristics matrix for full reviews.
1. Visibility of system status
2. Match between system and real world (no internal jargon)
3. User control and freedom (undo, back, escape without data loss)
4. Consistency and standards (same thing looks/behaves the same everywhere)
5. Error prevention (confirmation on destructive actions, constrained inputs)
6. Recognition over recall (show options; don't make users remember)
7. Flexibility and efficiency (shortcuts for power users, invisible to novices)
8. Aesthetic and minimalist design (every element earns its place)
9. Help users recognize & recover from errors (plain language + next step)
10. Help and documentation (guidance where needed: onboarding, empty states)

### Fitts's Law — touch targets
- iOS minimum **44×44pt**; Android minimum **48×48dp** (tappable area, which may exceed the visual element via padding/contentShape).
- Danger zones: small inputs, toggles, chevrons, overflow menus, send buttons, checkmarks.
- Web: primary actions sized and positioned for fast acquisition; row-level taps preferred over tiny affordances.

### Hick's Law — choice reduction
More options = slower decisions. Flag screens with excessive simultaneous choices; recommend grouping, defaults, or progressive disclosure.

### Component states audit
Required per element type:
- Buttons: default, hover (web), pressed, focus, disabled, loading
- Inputs: default, focus, filled, error, disabled
- Tappable cards/rows: default, pressed
- Lists/feeds: populated, **empty**, **loading**, **error**
- Toggles: on, off, disabled
- Every async action: **loading**, success, **error/retry**
Missing empty/loading/error states are the most common failures and the #1 cause of "unfinished" feel.

### Affordance
Interactive elements look interactive; non-interactive elements don't. Buttons read as tappable; links read as links; disabled reads as disabled.

### Progressive disclosure
Complexity revealed only when needed. Advanced options behind a step, not on the first screen.

---

## 4. Typography

### Type scale / modular scale
A named scale (display/title/heading/body/label/caption/overline) with visible size/weight distinction between levels. Limit weights (two is often enough). Flag ad-hoc sizes off the scale.

### Measure, leading, tracking
- **Measure** (line length): ideal ~45–75 characters per line for body text.
- **Leading** (line height): body ≈ 1.4–1.6; headings tighter ≈ 1.1–1.3.
- **Tracking** (letter spacing): slightly positive for small caps/overlines; never loose body text.

---

## 5. Evaluation methods

- **Heuristic evaluation** — the scored Nielsen matrix above; the formal "UI test."
- **Cognitive walkthrough** — step through a first-time user's task: will they know what to do, see how to do it, and understand the feedback at each step?
- **Usability testing** — recommend protocol: 5 users, task-based, think-aloud; observe, don't lead.
- **Automated web verification stack** — on web repos, combine the Design Kit (`references/design-kit.md`) with a full Navigation/Route Sweep (no `pageerror`, stub text, or empty `<main>`), Static + Runtime Style/Contrast Guardrails (dynamic brand color AA fitting, banned utilities), and Multi-Viewport checks (`375px` / `1024px`–`1236px` / `1440px`).

---

## 6. Severity tiers & scorecard

### Tiers
- **Blockers (must fix):** body-text contrast failures; color as sole signal; touch targets under platform minimum; missing error/loading states on async actions.
- **Advisories (fix or consciously accept):** large-text-only contrast passes; spacing magic numbers; heuristic scores of 3/5; borderline measure/leading.
- **Deliberate exceptions (document, don't fix):** any rule knowingly broken for a stated reason. Record the reason inline. (Even Apple ships sub-AA grays — by choice, on record.)

### Shipping bar — substantial compliance
Zero blockers. Every advisory either fixed or accepted with a one-line rationale. Exceptions never pass silently.

### Scorecard format
```
DESIGN SCIENTIST SCORECARD
Accessibility:      [grade] — [n] blockers, [n] advisories
Layout & spacing:   [grade]
Interaction:        [grade]
Typography:         [grade]
FLOOR (lowest):     [grade]
BLOCKERS:           [list or "none"]
DELIBERATE EXCEPTIONS ON RECORD: [list or "none"]
```
Grade the floor, not the average.

### Kit mapping (web)

| Section | Kit rules & companion checks |
|---|---|
| §1 Accessibility | `axe/*`, `focus-ring`, `reduced-motion`, dynamic brand AA contrast checks |
| §2 Layout & spacing | `spacing`, `box-depth`, `divider`, `h-scroll`, multi-viewport (`375px` / `1236px` / `1440px`) |
| §3 Interaction & usability | `skeleton`, `empty-state`, `prefetch`, `clickable`, `dead-link`, navigation sweep |
| §4 Typography & polish | `type-scale`, `tabular-nums`, `table-num-align`, `transition-props`, `hover-media`, static style guardrails |
