# Platform Conventions (Web · iOS · Android)

Read this when designing for a specific platform or deciding how a pattern should behave natively. Honor platform conventions (Jakob's Law) unless there's a strong, stated reason to diverge.

## Web / responsive
- **Navigation:** top nav bar or left sidebar; persistent primary nav, breadcrumb for depth. Cart/account top-right by convention.
- **Targets:** mouse + touch; design to ≥44px touch even on desktop for hybrid devices.
- **Conventions to honor:** underlined or clearly colored links, back-button works, logo links home, search top-right, forms submit on Enter.
- **Breakpoints:** content-driven; common anchors ~480 / 768 / 1024 / 1280. Collapse nav to a menu on small screens; promote the primary action.
- **Performance is UX:** Core Web Vitals (LCP, INP, CLS) affect perceived quality; reserve space for images/ads to avoid layout shift (CLS).
- **Tech idioms (for handoff):** CSS variables for tokens, fl/grid for layout, `rem` for type, `prefers-color-scheme` and `prefers-reduced-motion` media queries.

## iOS (Apple Human Interface Guidelines)
> Summary only. For any real Apple-platform review, cite the actual page via `apple/look.md` (routes into `apple/hig/`).
- **Structure:** tab bar (≤5 items) for top-level sections at the bottom; navigation bar at top with large titles that collapse on scroll.
- **Type:** San Francisco + Dynamic Type text styles; support user font scaling.
- **Spacing/targets:** 44×44pt minimum; standard margins ~16pt.
- **Patterns:** swipe-back gesture, pull-to-refresh, action sheets and modals from the bottom, segmented controls, system share sheet. Prefer SF Symbols for iconography.
- **Materials:** translucency/blur for layered surfaces; respect safe areas (notch, home indicator) and Dynamic Island.
- **Feel:** content-first, deferential chrome, crisp spring animations. Don't import Android patterns (no FAB, no hamburger as primary nav).

## Android (Material Design 3)
- **Structure:** navigation bar (bottom) or navigation rail/drawer; top app bar. **FAB** for the single most important action on a screen.
- **Type:** Roboto/system; Material type roles (Display/Headline/Title/Body/Label).
- **Spacing/targets:** 8dp grid, edge margins 16dp, touch targets ≥48dp.
- **Patterns:** Material components (filled/outlined/text buttons, chips, snackbars for transient messages, bottom sheets), elevation via tonal surfaces + shadow, ripple feedback on touch.
- **Theming:** Material You dynamic color (palette derived from wallpaper); design tokens map cleanly to Material's color roles (primary, on-primary, surface, surface-container…).
- **Feel:** expressive motion, bold color, clear elevation hierarchy.

## Cross-platform decisions
- **Don't lowest-common-denominator.** If shipping iOS + Android, let each feel native (bottom tab vs. nav bar, back gesture vs. system back, share sheet vs. share intent) rather than forcing one look on both.
- **Shared design system, platform-specific bindings:** keep tokens (color, type scale, spacing) shared; map them to each platform's component conventions.
- **Name the platform in every spec** so a handoff implements the right idioms (e.g. "iOS: present as a sheet; Android: bottom sheet; Web: centered modal").

## When to break convention
Only when the payoff is clear and you can state it: a novel interaction that's genuinely better, a brand moment that doesn't impede the task, or a constraint the convention doesn't handle. Note the divergence explicitly in the handoff so it's a decision, not an accident.
