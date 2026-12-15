# Frontend Craft & Anti-AI-Slop SOP

General-purpose visual systems, anti-slop rules, interaction fluency, and production frontend practices for marketing sites and application UIs. Project-specific palettes, typography choices, and domain overrides belong in the project's own design spec (`DESIGN_TASTE.md` / `DESIGN_LOG.md`), never hardcoded here.

---

## 1. Anti-AI-Slop Rulebook — Marketing Sites

| Dimension | Avoid (Template / AI Slop) | Do Instead (Institutional Craft) |
|---|---|---|
| **Header / Nav** | Multi-tier stacked chrome (utility bars + 10+ link nav + alert banners) or oversized CTAs that wrap or clip on laptop viewports. | Single clean bar (`3–7` links max). Transparent over hero, solid on scroll. |
| **Hero** | 2-column split jammed with 2-tone color-split H1, pill eyebrows, 2–3 competing buttons, or a giant form/card covering the media. | Unobstructed full-bleed photography or video. `4–8` word headline, 1 short support line, `1–2` clean CTAs/links, minimal corner media control if needed. |
| **Containers & Cards** | Rounded SaaS cards (`rounded-lg/xl/2xl`), `shadow-2xl`, dark glassmorphism (`bg-white/5 backdrop-blur`), thick colored top borders, or mismatched Bento grids. | Full-bleed alternating contrast bands separated by `1px` horizontal or vertical hairlines. Let alignment and whitespace structure the page. |
| **Icons, Badges & Pills** | Icon-in-circle grids, `rounded-full` pill eyebrows, `[ Bracketed ]` eyebrow clones, blinking/pulsing status dots (`animate-pulse`), floating chat FABs. | Zero icon-in-circle grids, zero pill eyebrows, zero pulsing dots. Bare hairline arrows or clean typography carry hierarchy. |
| **Process / Numbering** | `STEP 01 / STEP 02 / STEP 03` badges, `01–04` index labels, or circular icon timelines. | Plain typographic columns, ruled rows, or native `<details>` accordions. |
| **Copy Density & Footer** | Walls of filler copy, redundant lead forms, and 5-column link-farm footers. | Concise, concrete language on the homepage; deep details on subpages; quiet, restrained footer. |

---

## 2. Anti-AI-Slop Rulebook — Application UIs (Workspaces, Tables, Dashboards, Forms)

- **Hybrid Density Rule:**
  - **Lists, tables, pipelines, and drawers:** crisp flat rows separated by `1px` hairlines (`divide-y`), zero nested boxes, and hover-revealed row actions.
  - **Overview / home and record detail views:** airy negative space, clear visual hierarchy, and at most **1** solid primary CTA per viewport. Secondary actions use ghost or outline variants.
- **No Cards-Inside-Cards:** Max **1** container level per region outside floating layers (`[role=dialog]`, menus, popovers, tooltips) or explicitly opted-in structured board containers (`depthOk`). Never nest bordered tiles inside bordered cards or wrap sections in gray wells.
- **Neutral-First Color Discipline (85–95% Neutral):**
  - Neutral canvas, surfaces, hairlines, and ink carry 85–95% of pixels.
  - Brand accent color appears only in purposeful interactive slots: primary CTA, focus ring, and active navigation indicator (plus optional subtle highlight). Never flood surfaces, headers, or cards with brand color.
  - Semantic tints (emerald, amber, rose, cobalt) are strictly for status and real data—never decorative.
- **Per-Tenant / Dynamic Brand Contrast Guardrail:**
  - Whenever an app accepts tenant or user-supplied brand colors, compute WCAG AA contrast programmatically against both light and dark surfaces and auto-darken/adjust for buttons and text when raw brand colors fail (`>= 4.5:1` text, `>= 3:1` UI).
  - Validate and sanitize user-supplied brand values (hex format, `https:` logo URLs) before injecting CSS variables or rendering.
- **Honest Data Visualization:**
  - Sparklines and charts must plot real time-series data from adapters. If a series is unavailable, render an explicit empty/unavailable state rather than fabricated or hardcoded points.
  - Prefer calm line/area sparklines (with hover inspection) over chunky rainbow bar/bubble charts on overview screens.
- **Crafted AI-Native Surfaces (Anti-AI-Wrapper):**
  - Ban decorative `Sparkles` icons in buttons, headers, nav items, and banners.
  - Ban purple/lavender AI callout banners and generic `"Hi [Name], how can I help you?"` centered prompt-tile clone heroes inside operational apps.
  - Signal genuine AI capabilities through craft and spatial structure: monochrome surface + `1px` hairline + a quiet status dot/focus ring, or a dedicated dot-grid studio canvas with smooth cubic Bezier wires and a floating prompt dock.
- **Typography, Tabular Precision & Affordance:**
  - Apply `tabular-nums` to every currency figure, metric, count, percentage, date, and phone number. Right-align numeric table columns.
  - Prefer sentence-case labels and headings over harsh ALL-CAPS or heavy monospace on UI estimates.
  - Interactive semantics: actions are `<button>`s and links (`<a href>`) only navigate. Keep link/button affordance consistent and free of messy underline clutter (enforce via static + runtime checks when underlined links are disallowed).
- **Icon & Component Stack Hygiene:**
  - **Marketing sites:** `0–5` inline raw `<svg>` paths total (zero icon-pack bundle overhead).
  - **Application UIs:** pick **one** sharp, thin-stroke/outline icon library (`currentColor`, stroke tracking text weight) and use headless unstyled primitives (Base UI, Radix Primitives, React Aria, Ark UI) for keyboard/a11y behavior without baked-in template styling.

---

## 3. Fluent Interaction & CSS Polish SOP

- **Shadows vs. Borders:** Use shadows only for true elevation (`fixed`, `absolute`, or floating layers like dialogs, menus, popovers). Use `1px` hairline borders for structure (dividers, table cells, inputs, selected states).
- **Concentric Radii:** Keep radii tight and consistent (e.g., `0px`–`6px` on controls, `6px`–`10px` on cards/panels, pills only on badges/chips/avatars/switches), following `outerRadius = innerRadius + padding`.
- **Named Transition Properties Only:** Transition only compositor and color properties (`opacity`, `transform`, `translate`, `scale`, `rotate`, `background-color`, `color`, `border-color`). **Never** use `transition: all` or Tailwind `transition-all`.
- **Timing & Scale Discipline:**
  - Press feedback: scale `0.96` (never below `0.95`) over `~150ms` `ease-out`; never on disabled controls; in grouped/bordered lists, highlight row background instead of scaling so dividers don't gap.
  - High-frequency UI (row hovers, tab switches, keystrokes): instant or `<= 150ms` on `opacity`/`background-color` only.
  - Modals, drawers, and dropdowns: `200–250ms` enter; exits shorter and softer (`~150ms`). Never animate from `scale(0)`—start at `scale(0.95)` + `opacity: 0`.
  - Command palettes (`⌘K`) and keyboard shortcuts never animate.
- **Environment & Input Guards:**
  - Wrap hover rules in `@media (hover: hover)` so touch devices don't get stuck hover states.
  - Wrap movement, scale, and blur animations in `@media (prefers-reduced-motion: no-preference)` with an opacity-only fallback.
  - Set `overscroll-behavior: contain` on dialogs, drawers, and scrollable menus.
  - Suppress CSS transitions during light/dark theme switches so surfaces snap cleanly without staggered fades.

---

## 4. Frontend Architecture & Production Fluency Practices

- **Semantic Tokens Only:** Zero hardcoded `#FFFFFF` / `bg-white` or raw hexes scattered in components. All UI primitives consume semantic CSS variables (`--bg-canvas`, `--bg-surface`, `--border-hairline`, `--text-primary`, etc.) with verified light and dark mode contrast.
- **Perceived Speed & Preloading:**
  - Show layout-matching skeletons (`[data-skeleton]`) within `300ms` on async/lazy routes—never blank screens or indefinite spinners past `300ms`.
  - Prefetch route chunks/data on link hover (`nav a[href]`, primary row links) so clicks settle in `< 1s`.
  - Enforce a throttled route load budget (`<= 1.5s` main content ready) and entry JS bundle cap (`<= 200 KB` gzip).
- **Pagination & Realistic Dense Data:**
  - Paginate any list/table exceeding `50` rows with explicit range labels (`1–50 of 214`), Prev/Next controls, and URL `?page=` synchronization.
  - Test and screenshot with realistic dense data (long names, multi-digit currency, real dates, edge-case empty states that name the next action)—never placeholder-looking `"Test 1"` fixtures.
- **Reusable-First Primitives:** Check the repo's existing `ui/` and domain component folders before adding external dependencies. Keep UI helper functions at or below cyclomatic complexity `10`.
