# Mockup → Coding Agent Handoff Spec

Read this whenever the goal is to turn a visual design/mockup into an implementation brief that a coding agent (Antigravity, Claude Code, etc.) or developer can build **so the result matches the mockup faithfully.** This is the core deliverable for the design→mockup→handoff workflow.

The failure mode to prevent: a beautiful mockup that gets implemented as a vague approximation because the spec left values to interpretation. **Eliminate ambiguity. Every visual decision becomes an explicit, named value.** The implementer should never have to guess.

## Principle: tokens before screens
Define the system once, reference it everywhere. A coding agent builds far more faithfully from a token table + component specs than from prose like "make the header feel clean." Specify the vocabulary first, then assemble screens from it.

## Handoff document structure
Produce the spec in this order. Keep it design-language (values, names, states) — not framework code — unless code was explicitly requested; the coding agent translates tokens into the target stack.

```
# [Project] — Design Handoff

## 0. Context
- Platform(s): web / iOS / Android (name idioms per platform)
- Target stack if known (e.g. React + Tailwind, SwiftUI, Jetpack Compose)
- Design intent in 2–3 lines: who, the job, the feeling

## 1. Design tokens
### Color (primitive + semantic)
- Primitive ramps: neutral-0…950, brand-50…900, semantic success/warning/error/info
- Semantic mapping: bg/surface/raised, text-default/muted/inverse, action-primary/hover/active/disabled, border, focus-ring
- Each token: name + hex (+ dark-mode value)
### Typography
- Font family/families + fallback stack
- Scale: name → px/rem, weight, line-height, letter-spacing (e.g. body-md → 16/24, 400)
### Spacing
- Base unit + named scale (space-1…space-12 → px)
### Radii, shadows/elevation, borders, z-index layers
### Motion
- Durations (e.g. fast 120ms, base 200ms, slow 320ms) + easing curves + what animates

## 2. Components
For EACH component, specify:
- Anatomy (parts) and which tokens fill each part
- Sizing (height, padding, min-width) in token values
- ALL states: default, hover, focus, active, disabled, loading, selected, error
- Variants (primary/secondary/ghost; sizes sm/md/lg)
- Behavior: what it does, keyboard interaction, accessible name/role

## 3. Screens / layouts
For each screen:
- Layout grid + breakpoints, and how it reflows
- Composition: which components, in what order, with which spacing tokens between them
- The ONE primary action and the intended visual path
- Real content/data states: default, empty, loading, error, long-content overflow
- Annotated notes for anything non-obvious

## 4. Accessibility acceptance criteria
- Contrast targets met (list any pair that's borderline + the passing value)
- Focus order, keyboard paths, target sizes, reduced-motion behavior
- Screen-reader semantics (roles, labels, live regions)

## 5. Build notes for the coding agent
- Map tokens to the target stack's mechanism (CSS variables / Tailwind config / SwiftUI Color set / Compose theme)
- Component → library mapping if a design system/UI kit exists
- Explicit "do not improvise" list: values that must be exact, conventions to honor
- Definition of done: "matches mockup at these breakpoints; all states implemented; AA contrast verified"
```

## Faithfulness tactics
- **Quantify everything.** Replace "rounded" with `radius-md (12px)`, "subtle shadow" with `elevation-2`, "some space" with `space-6 (24px)`.
- **Name, don't describe.** Reference token names so the agent pulls one source of truth, and a change propagates.
- **Spell out every state.** Most drift happens in hover/focus/disabled/empty/error — mockups often show only the happy path, so define the rest in writing.
- **Pin the responsive behavior.** State what stacks, hides, or resizes at each breakpoint; don't leave reflow to interpretation.
- **Call out platform idioms** so the same screen becomes a sheet on iOS, a bottom sheet on Android, a modal on web.
- **Give a definition of done** the agent can self-check against, plus the breakpoints/states to verify.

## When a mockup image is provided
Read it carefully and extract: exact-as-possible colors, the spacing rhythm, the type hierarchy, every visible component and its states, and the layout grid. Where the mockup is silent (hover, empty, error, dark mode, small screens), **fill the gaps explicitly and flag them as design decisions** rather than leaving them undefined — that's where faithful implementations are won or lost.

## Output
Default to a clean Markdown handoff doc (easy for a coding agent to consume). Offer to also emit the token layer in the target stack's format (CSS variables, Tailwind theme, SwiftUI/Compose theme) when the stack is known and the user wants code.
