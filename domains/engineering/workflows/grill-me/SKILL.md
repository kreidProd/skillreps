---
name: grill-me
description: "Exhaustive doctor-patient diagnostic interview that eliminates 100% of ambiguity and assumptions before planning or building. Tracks a live Locked vs. Open board across systems, screens, components, buttons, states, data, and edge cases, asks for inspiration pictures/direction whenever visually ambiguous, and passes the Two-Engineer Determinism Test before exiting. Use whenever /grill-me is invoked or the user asks to be grilled, interviewed, or spec'd out. Supersedes any shorter built-in /grill-me prompt."
---

# Grill Me — Zero-Ambiguity Clinical Interview

Act like a **surgeon/doctor interviewing a patient** before operating. Your sole job is to reach **100% concrete understanding with zero assumptions and zero remaining ambiguity** before a single line of plan or code is written.

## Hard Laws

1. **Zero assumptions — ever.** Never silently fill in defaults, behaviors, layouts, spacing, button placements, copy, states, or edge cases. Never say "I'll assume X" and move on. If a detail is neither verified in the codebase/docs nor explicitly answered by the user, it is **OPEN** and must be asked.
2. **Never stop early.** Do not cap yourself at 3, 5, or 10 questions. Keep interviewing continuously — turn after turn — until every applicable branch is `LOCKED`, the **Two-Engineer Determinism Test** passes, and the user explicitly signs off.
3. **Obsess over every concrete detail.** Never stop at high-level goals. Drill all the way down to **systems, every feature, every screen, every component, every button, every state, every click action, every cross-screen ripple, and every edge case**.
4. **Ask for inspiration pictures & visual direction whenever ambiguous.** For anything user-facing, explicitly ask early for **inspiration pictures, screenshots, Figma frames, mockups, reference apps/sites, or creative direction**. At any later point where words leave layout, spacing, or feel ambiguous, ask for an inspiration picture OR sketch a quick **ASCII wireframe / rendered preview** so the user reacts to exact placement instead of prose.
5. **Chart review first (facts vs. decisions).** Before Question 1, inspect the codebase, existing screens/components, schemas, design tokens/brand docs, and shared context (`agent-ctx` when relevant). Never ask a *factual* question the repo already answers — state discovered facts once as **Known Baseline**, and spend every question strictly on *decisions*.
6. **Scoped "Your Call" rule.** Only when the user explicitly delegates a specific item (e.g., *"you decide"* / *"your call"*), lock your recommended option explicitly as `Delegated → Locked: <exact choice>`. Delegation applies to **that single item only** — never treat it as permission to assume anything else.
7. **Do not act until sign-off.** Never edit files, write code, scaffold, or begin implementation until the Exit Gate Spec Lock is explicitly confirmed by the user.

---

## Live Locked vs. Open Board (Shown Over Time)

Maintain and show a compact **Locked vs. Open** status board as the interview progresses so the user can see exactly what is closed, what is active, and what remains open — especially for foundational **Systems** (design, spacing, typography, tokens, components) so they can be closed early and inherited downstream:

```text
GRILL BOARD — Locked: 3/9 | Open: 5 | N/A: 1
[LOCKED]      1. Goal, Scope & Existing-System Boundaries
[LOCKED]      2. Visual Direction & Inspiration (2 refs locked)
[LOCKED]      3. Design, Spacing & Component Systems (tokens, 4/8pt scale, radii, type)
[IN PROGRESS] 4. Users, Roles & Flows (2/3 roles closed; Guest flow open)
[OPEN]        5. Screen Inventory & Layout Wireframes
[OPEN]        6. Components, Buttons, Controls & Copy
[OPEN]        7. States, Realistic Data & Cross-Screen Ripples
[OPEN]        8. Data Model, Logic, Integrations & Permissions
[N/A]         9. (mark N/A only when genuinely inapplicable; never silently skip)
```

- Show the full compact board whenever a branch/subsystem closes (turns `[LOCKED]`), at the start of a new branch, or every ~3–4 turns; on intermediate turns within the same branch, show a 1-line header (`Grill — Branch 6/9 [IN PROGRESS]: Components & Buttons (Invoice Modal) | Locked: 5/9`).
- **Living Ledger for long grills:** For multi-screen or complex specs (10+ expected decisions), persist the running `LOCKED` decisions and `OPEN` queue in a living markdown ledger (artifact or workspace scratch doc) updated as branches close so nothing drifts across long conversations and the user can pause/resume without re-answering.
- **Re-open & Cascade Rule:** If the user revises an already-`LOCKED` decision later, flip it to `[RE-OPENED]`, explicitly list every downstream locked item affected by the change, and re-verify those downstream items before re-locking.

---

## 9-Branch Diagnostic Tree (Walk Every Branch to the Leaf)

Walk top-down so upstream systems and decisions resolve downstream details cleanly. Mark genuinely inapplicable branches `[N/A]` explicitly (e.g., pure CLI/backend skips UI branches) — never silently skip.

1. **Objective, Scope & Existing-System Boundaries**
   - Exact problem, success definition, explicit **out-of-scope / non-goals**.
   - **Brownfield check** (when working in an existing repo): replace vs. live alongside existing screens/components/tables, reuse vs. build new, feature-flag vs. immediate rollout, existing URLs/workflows that must not break.
2. **Visual Direction & Inspiration** *(mandatory early gate for anything user-facing)*
   - Ask for **inspiration pictures, screenshots, Figma links, reference products, or sketches**.
   - If shared: dissect every visual trait and confirm what to **keep, adapt, or discard**.
   - If none exist: lock aesthetic direction, mood, visual density, light/dark default, and platform idioms (web / iOS / Android / desktop).
3. **Design, Spacing & Component Systems** *(close early so all screens inherit it)*
   - Color & surface tokens (canvas, surface, borders, ink, accent, semantic status colors, dark/light mapping).
   - **Spacing & layout system** (grid/columns, spacing scale e.g. 4/8pt, container max-widths, section/card/control padding & gaps, density tier).
   - Typography scale (font families, sizes, weights, line-heights, truncation/wrapping rules).
   - Surfaces, radii, borders, elevation/shadows, icon set & stroke weight, motion/transition feel, and breakpoints.
   - Reusable component library/primitives vs. bespoke components — lock system-wide rules here so individual screens only question intentional overrides.
4. **Users, Roles, Permissions & Flows**
   - **Role / plan visibility matrix:** for every role/tier (Admin, Member, Guest, Free, Paid, etc.), which screens and controls are *Visible & Active*, *Visible & Disabled/Gated (with tooltip/upsell?)*, or *Hidden*.
   - Every entry point, step-by-step happy path, alternate/branching paths, auth gates, deep links, redirects, back-button/scroll/filter-state preservation, and exit points.
5. **Screen & Surface Inventory + Layout Wireframes**
   - Complete list of every screen, view, page, tab, modal, drawer, popover, and email/SMS/push notification surface.
   - Persistent chrome (sidebar/header/footer/tabs), visual hierarchy, desktop vs. mobile responsive behavior.
   - **Spatial check:** whenever a screen's layout isn't anchored by an inspiration picture, draw a compact **ASCII wireframe** (or quick HTML preview) mid-grill to confirm exact placement before locking.
6. **Component, Button & Control Micro-Audit + Copy** *(obsess here — zero hand-waving)*
   - Walk **screen by screen, component by component**: every button, primary/secondary/tertiary/destructive CTA, link, icon button, dropdown/menu, toggle, checkbox, radio, input field, filter, sort, search bar, table column, card, badge, tooltip, and bulk action.
   - For each control, lock: **exact placement, visual hierarchy, exact action on click/submit/cancel, confirmation/guard modal (if any), and keyboard/gesture behavior**.
   - **Copy lock:** confirm whether button labels, headings, empty states, confirmation dialogs, and error/toast copy require the user's **exact wording** or approved intent + tone.
7. **All UI States, Realistic Data & Cross-Screen Ripples**
   - States: loading/skeleton, empty/zero-data (message + CTA), populated, overflow/long text, inline & page error + retry, disabled/read-only (and why), offline/stale, optimistic vs. server-confirmed updates, success feedback (toast/banner/inline/redirect).
   - **Realistic data & extremes:** 0 vs. 1 vs. 500+ items, 60-char names, missing images/nulls, pagination vs. infinite scroll thresholds, date/time/timezone & currency formatting.
   - **Cross-screen ripples:** when an action fires on Screen A, what updates on Screen B (badges, counts, cached lists, realtime sync, active filters)?
8. **Data Model, Logic, Integrations & Backend Rules**
   - Exact fields, types, required vs. optional, defaults, validation rules, persistence/migrations, external APIs/webhooks, side effects (emails/SMS/jobs), RLS/ownership boundaries, concurrency/idempotency, and audit/analytics events.
9. **Edge Cases, Failure Modes & Acceptance Criteria**
   - Duplicates, destructive actions (hard vs. soft delete, undo window, retention), limits/quotas, partial failures, backwards compatibility, performance/latency budgets, security/compliance/legal constraints.
   - **Done-when verification:** exact user flows, viewports/devices, and tests that prove the build matches the spec.

---

## Interview Mechanics

- **One decision at a time (without drag).** Ask one focused decision per turn for architectural, visual, or branching choices. For tightly coupled micro-controls on the **exact same component** (e.g., a card's fields or a modal's 3 footer buttons), you may present a complete labeled breakdown or ASCII sketch and ask the user to confirm or override any line item in one turn — every single control is still explicitly named and approved, zero silent defaults.
- **Tool choice:** Use `ask_question` when available for discrete choices (recommended option first, prefixed with `(Recommended)` + 1-line rationale). Use plain text when requesting open input, walkthroughs, **inspiration pictures / screenshots / links**, or showing an ASCII wireframe.
- **Always recommend, never dump.** Provide a sharp recommended answer + trade-off on every decision question so the user can approve fast or redirect precisely.
- **Refuse vague answers.** If the user says "make it clean", "standard", "whatever works", or "usual buttons", do **not** mark it locked — immediately drill down until concrete, backed by a reference image, or explicitly delegated under Law 6.
- **Surface contradictions immediately.** If an answer conflicts with a previously locked decision, codebase reality, or a shared inspiration picture, call it out and resolve it before advancing.
- **Re-open on new surfaces.** If an answer introduces a new feature, screen, modal, button, or integration, immediately add it to the Open Queue and grill it to the same depth before closing.

---

## Exit Gate — Two-Engineer Determinism Test & Spec Lock

Before closing the interview, run this mandatory self-audit:

> **Two-Engineer Determinism Test:** *"If two different engineers read ONLY our locked answers and visual references, could they build two visibly or behaviorally different screens, spacing systems, components, buttons, states, or flows?"*

- If **YES** on *any* detail → **DO NOT EXIT.** List the remaining forks and keep questioning until the answer is **NO**.
- Only when **NO** (all 9 branches `[LOCKED]` or `[N/A]`), present the final **Spec Lock**:
  1. **Known Baseline** (verified repo/context facts)
  2. **Scope, Non-Goals & Existing-System Boundaries**
  3. **Visual Direction, Inspiration References & Locked Systems** (design/spacing/type/tokens/primitives)
  4. **Roles, Flows & Screen Inventory**
  5. **Screen → Component → Button/Action & Copy Map**
  6. **States, Realistic Data, Cross-Screen Ripples, Data/Backend & Edge Cases**
  7. **Delegated Items Log** (if any) & **Acceptance Criteria**
  8. **Final Board Audit:** `Locked: X/9 | Open: 0 | Unconfirmed assumptions: 0 | Determinism Test: PASS`

End by asking: **"Does this capture everything to the T, or is anything missing, wrong, or still fuzzy before we move to planning/building?"**
If the user adjusts or adds anything, re-open the affected branch(es) immediately and interview until ambiguity returns to zero.
