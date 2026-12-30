---
name: minimal-one-pager
description: "Design and render crisp, single-page minimal editorial one-pagers for any company — both Operational Checklists/SOPs (muted pastel pill accents) and Executive/GTM/Economics Memos (thesis headline, metadata rail, KPI strip, inline bar splits, crisp SVG flow diagrams, hairline financial & action tables). Use whenever creating or updating a one-pager, checklist, SOP sheet, GTM plan, deal memo, economics brief, or sales playbook PDF."
version: 1.0.0
---

# Minimal Editorial One-Pager System

Company-agnostic design & PDF component library for every operational checklist, sales playbook, GTM plan, deal sheet, economics brief, and executive one-pager across Reboot Partners, Polynomos, Siloh, or any other company. **Not for legal contracts/addendums** (use `contract-drafting` for plain black-and-white Times New Roman legal documents).

## Shared Visual DNA (Non-Negotiable Across All Modes)

1. **Pure White Editorial Canvas:** `#FFFFFF` background, `#18181B` primary ink, `#3F3F46` body text, `#71717A` muted metadata, `#E4E4E7` light hairlines, `#18181B` structural rules. **Zero noisy colored card backgrounds, zero drop shadows, zero rounded dashboard boxes.**
2. **Restrained Brand Accents Only:** Pick **one primary brand accent** (e.g., Reboot Plum `#5B3A70`, Polynomos Pine `#2C5E4F`, or the target company's brand color) and optionally **one muted warm highlight** (`#B85D19` terracotta/amber for key deadlines or gates). Use color ONLY inside:
   - Muted pastel pills (`Mode A` checklists/SOPs), OR
   - A `3px` top brand stripe, inline proportional bars, one focal SVG box border/tint, and one deadline/gate callout (`Mode B` executive/GTM/economics memos).
3. **Typography & Numbers:**
   - Clean sans-serif (`-apple-system, BlinkMacSystemFont, "Inter", "Helvetica Neue", Arial, sans-serif`), tight display tracking (`-0.025em`) on headlines and KPIs, `font-variant-numeric: tabular-nums` on every figure/table.
   - Monospace (`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`) `6.5pt–7.2pt` uppercase wide-tracked (`0.06em–0.09em`) for running headers, record IDs, metadata labels, footnotes, and footers.
   - Zero em dashes (`—`) or en dashes (`–`). Use non-breaking hyphens (`&#8209;`) inside numeric ranges (`3-5+`, `15-20`).
4. **No Redundancy:** Never repeat the company logo in the footer (text-only branded footer). Delete already-automated items from checklists. Omit legal/DocuSeal boilerplate unless explicitly requested.
5. **Strict Single Page:** Every one-pager fits cleanly on **1 US Letter page** (`page_count="1"`), visually verified before delivery.

---

## Choose the Right Mode

### Mode A — Operational Checklist / SOP / Sales Playbook
*Use for: setter/closer checklists, onboarding sheets, playbooks, standard operating criteria.*

- **High-Contrast Structural Lines, Clean Restrained Typography:** Use bold structural rules for visual authority while keeping typography light and easy to scan (`font-weight: 600–700`, never heavy `800` black text everywhere). **No Mode B thesis headline or deck block** — Mode A goes straight from the top running bar into the bold-lined 4-step rail.
- **Top Stripe & Unified Running Bar:** Full-width `4px` primary brand bar at top edge (`#5B3A70` Reboot Plum or target company brand color), followed by a single crisp running header row above a `1.25px solid #D4D4D8` rule:
  - **Left:** `[Logo mark (17px)]` | vertical divider | **`COMPANY`** `SUFFIX` (`8.1pt` `font-weight: 700` `#18181B` primary word, unbold `#71717A` secondary word — e.g. **`REBOOT`** `PARTNERS`).
  - **Right:** Uppercase mono document name + 4-digit revision ID ONLY (`DOCUMENT NAME • RP-0004` — **no date on Mode A**). **Increment the 4-digit ID on every revision of a document** (`RP-0001` -> `RP-0002` -> `RP-0003` -> `RP-0004`).
- **4-Step Bold-Lined Rail:** 4 equal columns anchored by a strong **`2px solid #18181B`** top rule (`1.5px solid #D4D4D8` bottom, `1px solid #D4D4D8` vertical dividers); each step starts with a bordered muted pastel pill (`01 • ...` through `04 • ...`), `9.2pt` `font-weight: 600` `#18181B` step title, `#52525B` subtext.
- **High-Contrast Section Headers (EVERY section & sub-section):** Clean uppercase `8.6pt` (`font-weight: 700`) `#18181B` title left + right-aligned bordered pastel pill + **`1.75px solid #18181B`** structural rule underneath.
  - High-contrast pastel pill tokens (each includes a `1px` tinted border so pills pop crisply off `#FFFFFF`):
    - Plum: `#EFE6F7` / `#4A2D5E` (`#DCCCEB`) · Sky: `#E5F0FA` / `#244768` (`#C8DDF0`) · Sand: `#F4ECDA` / `#5C451E` (`#E3D4B4`) · Sage: `#E3F1E8` / `#1E4B34` (`#C2DFCD`) · Rose: `#F7E4E3` / `#782E29` (`#E8C5C3`)
- **2-Column Grids:** Crisp `11px` square checkboxes (`border: 1.5px solid #18181B; border-radius: 2px;`) for required criteria; `#782E29` rose `×` marks for disqualifiers/coaching flags. Body copy in `9pt` `#3F3F46` with `font-weight: 600` `#18181B` lead-ins.
- **Bold-Ruled Minimal Footer:** `1.5px solid #18181B` top rule, bold/unbold text-only wordmark left (**`REBOOT`** `PARTNERS` — never repeat logo), clean domain right (`REBOOTMEDIA.US` — no extra slogan clutter like `ONE ROOFER PER CITY`).

### Mode B — Executive / GTM / Economics / Deal Memo
*Use for: go-to-market plans, unit economics breakdowns, partner memos, financial models, launch action plans.*

Mix and match these modular components in vertical sequence on a `0.42in 0.52in` US Letter grid:

1. **Unified Top Brand Bar + Running Header (Same Minimalist Lockup as Mode A):**
   - Full-width `3px` solid brand accent rule at top edge, then a single minimalist running header row above a `1px solid #E4E4E7` rule:
     - **Left:** `[Logo mark (17px)]` | vertical divider | **`COMPANY`** `SUFFIX` (bold primary word + unbold secondary word — e.g. **`REBOOT`** `PARTNERS`).
     - **Right:** Expanded uppercase mono document title + incrementing 4-digit revision ID + date (`SETTER TEAM ECONOMICS • RP-0005 • DEC 30, 2026` — **increment the 4-digit ID on every iteration**).
   - **No separate eyebrow/recipient subline below the running bar** (`MEMO TO ...` / repeated team labels are redundant when the running bar carries the brand left and the expanded document name right).
2. **Short Thesis Headline + 2-Line Deck:**
   - **Short, Punchy Thesis Headline** (`20pt–22pt`, bold, `line-height: 1.12`, `letter-spacing: -0.028em`, **8–12 words max**, 1–2 lines) directly under the running header rule, stating the core conclusion outright — keep headlines tight and scannable, never wordy.
   - **2-Line Deck** (`9pt`, `#3F3F46`, `line-height: 1.44`) summarizing the structure in plain English.
3. **4–5 Column Metadata Strip:**
   - Between two `1px solid #E4E4E7` rules, equal columns with light vertical hairlines: `6.5pt` uppercase mono label + `8.2pt` bold value (`OWNERSHIP | FIRST CALLS | CAPACITY | PAYOUTS`).
4. **4-Column Big-Number KPI Strip:**
   - `1.5px solid #18181B` top rule, 4 equal columns with vertical hairlines: small muted label (`7.4pt`), massive bold tabular figure (`20pt–22pt`, e.g., `~$330K`, `$57K`, `31% -> 14%`, or a highlighted gate date `Feb 16` in `#B85D19`), and 1-line muted caption (`7.2pt`).
5. **Section Heading with Inline Muted Subtitle:**
   - Bold `9.8pt` heading (`How one client makes money`) + inline quiet muted descriptor right beside it (`7.8pt`, `#71717A`: `full stack at list price, year one`) above a `1.25px solid #18181B` rule.
6. **Split Unit-Economics Block (Hairline Pricing Table + Inline Proportional Bars):**
   - **Left:** Clean hairline table (`1.5px` header rule, `1px #E4E4E7` row rules, right-aligned `tabular-nums` currency columns, bold summary row, compact uppercase mono footnote underneath).
   - **Right:** Horizontal proportional bars (`12px` height on `#F4F4F5` track, filled with primary brand color) with left label + right-aligned figure (`Client pays [========] ~$88K year one`), followed by a 3-line bold lead-in takeaway (`Year two is the business. ...`).
7. **Architectural Flow Diagram (Inline SVG):**
   - Clean crisp SVG showing who contracts with whom and where money flows: sharp rectangular boxes (`1px solid #18181B` for external parties, `1.5px solid <brand>` + subtle `#F2F7F5` fill ONLY on the focal/prime entity), orthogonal solid arrows with dollar labels, dashed arrow for operational/no-contract work, clean split branches underneath.
8. **Side-by-Side Responsibility Columns:**
   - 2 equal columns (`The prime does` / `The sub does`), each with bold title + quiet mono tag, `1.25px solid #18181B` rule, and 3 crisp unbulleted hairline-separated lines.
9. **Hairline Action Plan Table:**
   - `Action | Owner | Done when` columns with `1px #E4E4E7` row dividers; highlight only critical-path dates in the warm accent (`#B85D19`, bold).
10. **Bold Lead-In Prose Paragraphs:**
    - Short 2–3 line paragraphs starting with bold lead-in phrases (`How we sell.`, `How we price.`, `When cash moves.`, `After the gate.`) — dense, scannable, zero fluff.
11. **3-Column Scenario Sensitivity Strip (`What moves the math`):**
    - 3 equal columns separated by vertical hairlines (`50% renew` | `62.5% plan` | `80% renew`) showing muted label + bold tabular figures.
12. **Sources Line + Institutional Footer:**
    - Optional `6.5pt` uppercase mono `SOURCES · ...` line; `1px #E4E4E7` footer rule with `COMPANY · CONFIDENTIAL` (or tagline) left and `1 / 1` right.

---

## Reference CSS Core

```css
@page { size: letter; margin: 0.44in 0.52in; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: -apple-system, BlinkMacSystemFont, "Inter", "Helvetica Neue", Arial, sans-serif;
  color: #18181B; background: #FFFFFF; font-size: 8.5pt; line-height: 1.42;
  font-variant-numeric: tabular-nums;
  -webkit-print-color-adjust: exact; print-color-adjust: exact;
}
.mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 6.8pt; letter-spacing: 0.07em; text-transform: uppercase; color: #71717A; }
.top-stripe { height: 3px; background: var(--brand, #5B3A70); margin-bottom: 10px; }
.pill { display: inline-block; font-size: 6.9pt; font-weight: 600; padding: 2.5px 9px; border-radius: 999px; letter-spacing: 0.02em; white-space: nowrap; flex-shrink: 0; }
.sec-head { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; border-bottom: 1.25px solid #18181B; padding-bottom: 5px; margin-bottom: 10px; }
.kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1.5px solid #18181B; padding: 10px 0; margin-bottom: 14px; }
.kpi-val { font-size: 20pt; font-weight: 700; letter-spacing: -0.03em; line-height: 1.1; margin: 3px 0; }
.bar-track { height: 11px; background: #F4F4F5; border-radius: 2px; overflow: hidden; }
.bar-fill { height: 100%; background: var(--brand, #2C5E4F); }
table.editorial { width: 100%; border-collapse: collapse; font-size: 8.2pt; }
table.editorial th { text-align: left; font-weight: 600; color: #52525B; border-bottom: 1.25px solid #18181B; padding: 4px 6px 5px 0; }
table.editorial td { border-bottom: 1px solid #E4E4E7; padding: 5px 6px 5px 0; vertical-align: top; }
table.editorial th.num, table.editorial td.num { text-align: right; white-space: nowrap; }
```

## Build & Visual Verification Gate (Mandatory)

1. Draft HTML (plus local brand logo if Mode A/B header uses one) in the conversation scratch directory.
2. Render to PDF via Chrome headless:
   ```bash
   "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
     --headless=new --disable-gpu --no-pdf-header-footer \
     --print-to-pdf="<output.pdf>" "file://<source.html>"
   ```
3. Visually inspect the rendered PDF (`read_file` with `page_image`) and verify **every check** before delivering:
   - Exact `page_count="1"` (zero overflow onto page 2).
   - Crisp hierarchy: pure white canvas, sharp hairlines, zero noisy colored card fills.
   - No wrapping pills, no split numeric ranges, no overlapping SVG labels, no duplicate footer logo, zero em/en dashes.
   - Balanced bottom alignment across columns and zero dead whitespace gaps — if spare space appears near the bottom, **increase body/table text size and row breathing room** rather than leaving an empty gap.
