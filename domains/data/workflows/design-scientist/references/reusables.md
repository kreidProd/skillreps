# Reusables — Native-First & Approved Free Registry Stack

## Native-First Audit Checklist
Before adding or installing any external UI component:
1. Check `src/components/ui/` (core form, modal, select, toggle, pill, drawer primitives).
2. Check `src/components/<domain>/` (domain tables, filter bars, KPI cards, page headers, inspector panels, timelines, tokens).
3. Never clobber or break existing exports — enhance or compose alongside native primitives.
4. Prefer zero heavy new runtime dependencies on the entry chunk; adapt external patterns onto React + Tailwind + existing Radix / `lucide-react` / `motion` primitives when lighter.

## Approved Free Registry Stack

| Source | Approved Components | Notes / Exclusions |
| --- | --- | --- |
| `transitions.dev` | `success-check`, `error-state-shake`, `tabs-sliding` | Pull one transition per CLI call (`npx transitions-dev add <name>`). Cap durations at ≤ 300ms, respect `prefers-reduced-motion`, never use `transition-all`. |
| `@uiarc` | `floating-button-group` | Floating action bar for canvas/workflow toolbars. |
| `@kobra` (free only) | `conversation` | Only `@kobra/conversation` is free (HTTP 200). All other 19 `@kobra/*` items are paid (HTTP 401) and excluded. |
| `designs.here` (`https://api.designs.here/mcp`) | `prompt-box`, `segmented-control`, `checkbox`, `dot-matrix`, `status-dot`, `badge`, `progress-bar`, `skeleton`, `notch-toolbar`, `dock`, `status-island` | **Explicitly excluded (rejected):** `text-field`, `toggle`, `slider`, `bento-grid`, `feature-grid`, `review-wall`, `logo-sheet`, `side-nav`, `ai-orb`, `notice`. |
| `@coss` (`coss.com/ui`) | `p-table-8`, `p-group-23`, `p-combobox-19`, `select`, `p-pagination-3`, `form`, `field`, `input`, `p-input-12`, `card`, `frame`, `chat`, `composer` (`p-composer-1` / `p-input-group-29`), `tabs` | 100% free. Adapt onto existing Radix/Tailwind primitives if `@base-ui/react` bloats the entry chunk. |
| `swamimalode07/rare-ui` | `streaming-response`, `task-list`, `ai-status`, `web-search`, `delete-button`, `notification-bell`, `animated-counter`, `theme-selector` | 100% free. Uses `motion` + `lucide-react`. Replace `react-use-measure` with a lightweight `ResizeObserver` hook. |
| Domain-native reusables | `PlanCard`, `QuestionCard`, `MagneticDropzone`, `LogoPicker` | Standardized in `src/components/<domain>/` using semantic tokens. |

## Integration & Design Kit Rules
- **Spacing scale:** 4px grid (`0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64`), 2px only inside icons/badges.
- **Motion:** `maxMs: 300`, explicit properties only (`opacity`, `transform`, `translate`, `scale`, `rotate`, `background-color`, `color`, `border-color`) — never `transition-all`.
- **Typography & styling:** Enforce consistent link/button affordance without underline clutter (e.g., `noUnderline.check.ts` when underlined links are disallowed).
- **Pagination:** Label format `^\d+–\d+ of \d+$` with URL `?page=` sync.
- **Loading:** Skeletons use `[data-skeleton]`; avoid blank/spinner > 300ms.
- **Code & bundle:** Cyclomatic complexity ≤ 10 per function (`oxlint`), entry chunk ≤ 200 KB gzip (`build:demo`).
