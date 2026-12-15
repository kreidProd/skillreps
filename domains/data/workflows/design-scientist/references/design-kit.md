# Design kit (web repos)

Reusable Playwright suite that machine-checks the design rules on every PR. Source of truth: `kit/` in this skill. Each web project vendors an exact copy at `e2e/design-kit/`. Configuration lives at the repo root (`design-kit.config.json`, `design-allowlist.json`, `.github/workflows/ci.yml`).

## What it enforces

Per route x theme x viewport (`kit/rules.json`, defaults in `kit/config.ts`):

- **Page rules**: spacing (scale 0-64, fine 2px only in svg/badge/icon), radius (0/4/6, pills only on badges/chips/avatars/switches), type-scale (sizes 11-32, weights 400/500/600), tabular-nums, table-num-align, divider (1px, line/gray vars), box-depth (max 1 nested box outside floating layers), shadow, brand (primary vars only on primary buttons / current nav), transition-props, transition-all, motion-duration (<=300ms, compositor/color props), clickable, dead-link, one-h1, title (not generic), pagination-rows (<=50), pagination-shape, h-scroll, focus-ring (12 tabs), reduced-motion.
- **axe** (`axe/*`): wcag2a, wcag2aa, wcag21aa.
- **Global**: hover-media, css-transition-all.
- **States checks** (`states.spec.ts`): skeleton (skeleton shown at 300ms for loading routes), empty-state (`[data-empty-state]`), prefetch (nav and row links), load-budget (route ready within 1500ms under throttled network/CPU).
- **Bundle budget** (`bundle.mjs`): entry <=200 KB gz (plus optional `totalGzipKb` cap), read from the build output.

## Install / update

From the repo root:

```
rsync -a --delete ~/dev/skillreps/domains/data/workflows/design-scientist/kit/ e2e/design-kit/
```

Fallback when skillreps is not cloned: `~/.claude/plugins/marketplaces/kreidprod/skills/design-scientist/kit/`.

Then add `@axe-core/playwright` (only dep), `design-kit.config.json` and `design-allowlist.json` at the root, and copy `kit/ci.yml` to `.github/workflows/ci.yml`. Check `e2e/design-kit/VERSION` equals `kit/VERSION`.

**Never edit the vendored copy.** Change `kit/` in skillreps, publish, re-run rsync. `--delete` wipes local edits.

## design-kit.config.json

Only `routes` is required; every other key deep-merges one level over the defaults in `kit/config.ts`.

| Key | Shape |
|---|---|
| `routes` | `[{slug, path, click?, ready?, themes?, empty?}]` (required) |
| `themes` | `{name: {localStorage?: {k: v}}}` (default light, dark) |
| `ready`, `startPath`, `ignore`, `maxElements`, `titleGeneric`, `axeTags` | ready selector, initial route for state probes (default `'/'`), skip selector, element cap, generic title text, axe tags |
| `spacing` | `{scale[], fine[], fineWithin}` |
| `radius` | `{allowed[], pillWithin}` |
| `type` | `{sizes[], weights[]}` |
| `divider` | `{width, colorVars[], except}` |
| `maxBoxDepth`, `floating`, `depthOk` | depth cap, floating-layer selector, optional selector exempting structured board cards/columns from depth & shadow |
| `brand` | `{vars[], allowedWithin}` |
| `motion` | `{properties[], maxMs}` |
| `viewports`, `focus` | `number[]`, `{tabs}` |
| `pagination` | `{maxRows, rows, label, param}` |
| `loading` | `{skeleton, spinner, atMs, delayMs}` |
| `empty`, `prefetch` | `{selector}`, `{links, rowLinks}` |
| `budget` | `{routes[], ms, network{latency,download,upload}, cpu, entryGzipKb, totalGzipKb?}` |

## Allowlist workflow

`design-allowlist.json` (repo root) maps `"<rule> <key>"` to an accepted violation count: exceptions on record. It may only shrink.

- **bootstrap**: `node e2e/design-kit/allowlist.mjs bootstrap` once, after a full run; refuses if the file exists.
- **update**: `... update` after fixing violations; lowers counts, drops cleared keys, never raises. Also appends to history.
- **adopt `<rule>`**: bring a newly added rule under the allowlist deliberately.
- **shrink-check**: `... shrink-check origin/<base>` in PR CI; exits 1 with one line per key that grew or is new versus the base branch.
- **record**: `... record` (CI, `if: always()`) appends one JSON line per run to `design-history.jsonl`.
- **selftest**: `... selftest` checks the logic.

## CI

`kit/ci.yml` is the template: `npm ci`, `npm test`, build, `bundle.mjs`, `shrink-check` on PRs, Playwright, `record`, artifact upload on failure. Use `npm run build:demo` (or any build that never loads live data); tests must not touch production. Target Playwright < 120s.

Branch protection on `main`: require status check `ci / test` and Code Owners review (CODEOWNERS covering `e2e/design-kit/`, `design-allowlist.json`, `design-kit.config.json`) so nobody weakens the kit or grows the allowlist unreviewed.

## Known gaps

- Timing rules (load-budget, motion, skeleton at 300ms) may flap on slow CI; the template retries once.
- Bootstrap must run against a build whose backend is demo or local, or the baseline records live-data states.
- States routes must run in `default` mode, not `serial`: a serial failure skips later routes and bootstrap misses them.

## Companion Web Verification Suite (General Tests)

The Design Kit pairs with three lightweight, project-agnostic verification patterns on web apps:

1. **Navigation / Route Sweep (`sidebar-sweep.spec.ts` pattern):** Parse the app's navigation manifest and visit every primary destination. Hard-fail on `pageerror`, unexpected redirect, stub/error copy (`/something went wrong|not supported|not implemented|coming soon/i`), or empty `<main>`; soft-annotate `console.error`, HTTP `>=400`, failed network requests, and lingering spinners (`>8s`).
2. **Static + Runtime Style & Brand Guardrails:** Run fast Node/TS source checks in `npm test` (e.g., banned utility tokens such as `transition-all`, `animate-pulse`, or disallowed `underline` classes; deterministic WCAG contrast-fitting checks for dynamic/tenant brand colors; URL/CSS brand-value sanitization) alongside Playwright computed-style and stylesheet `:hover`/`:focus` checks.
3. **Multi-Viewport & Core Flow Smoke:** Verify responsive layout across mobile (`375px`), laptop (`1024px`/`1236px`), and desktop (`1440px`) with zero horizontal scroll, zero nav wrapping, and zero clipped CTAs, plus a non-production E2E core mutation smoke test (e.g., create record -> list/board count increments by 1).
