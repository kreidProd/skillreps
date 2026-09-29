# Output Format — Prep Doc Conventions

How the prep doc should look and where to save it.

## File naming + location

```
/reboot/clients/<Client Name>/
├── diagnostic-prep-<contact-firstname>-<YYYY-MM-DD>.html
├── transcript-<call-type>-<YYYY-MM-DD>.md  (when transcript exists)
├── call-grade-<contact-firstname>-<YYYY-MM-DD>.md  (after the call)
└── ad-spend-calculator.html  (if needed for this prospect)
```

**Existing folders to match the convention from:** `Casa Roofing/`, `ADC Roofing/`, `All Star Sheet Metal & Roofing/`, `Lucky Dog Roofers/`, `Hartland Roofing & Construction/`, `Williams Roofing/`, `TruBuilt Colorado/`, `Proud Roofing TX/`, `Fernando Roofing/`.

If the client folder doesn't exist, create it with the company's actual name (proper case, spaces and ampersands allowed). Folder lives at `/reboot/clients/`.

## Visual aesthetic

- **Light mode always.** Background `#f5f5f0` (cream) or pure white. Dark text on light surfaces.
- **System fonts.** `-apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, sans-serif`. No web fonts.
- **Generous whitespace.** Reid prints these and reads them with one Zoom monitor; legibility > density.
- **Color palette:**
  - Accent (interactive elements, links): `#1d72b8` (blue) — IGNITED brand
  - Success (the "after" state, positive math): `#2e7d32` (green) with `#eaf3de` fill
  - Danger (the "before" state, kill shot, missing tags): `#c62828` (red) with `#fce4ec` fill
  - Warning (notes, optional moves): `#b8860b` (gold) with `#fff8e1` fill
  - Purple (Voss techniques, decision trees): `#6a1b9a` with `#f3e5f5` fill
- **Stage colors (consistent across all prep docs):**
  - I — Initiate: `#b8860b` (gold)
  - G — Gauge: `#1d72b8` (blue)
  - N — Nurture/Notice: `#e65100` (orange)
  - I — Illustrate: `#2e7d32` (green)
  - T — Turn: `#6a1b9a` (purple)
  - E — Extract: `#c62828` (red)
  - D — Decide: `#1a1a1a` with `#b8860b` border (black/gold)

## Required sections (in order)

1. **`<header>` / Hero** — name, company, market, tier badge, mental state chips, call time
2. **THE ONE THING box** (cream highlight, gold left border) — the single sentence framing the whole call
3. **Pre-installed frames** (purple) — any callback frames from prior touchpoints
4. **Snapshot table** (white card) — owner, market, stated growth focus, budget signal, diagnostic time
5. **Booking call intel** (if applicable) — verbatim prospect quotes + intel-extraction notes
6. **Website audit** — present-vs-missing table; lead with for Tier 1A, pocket for Tier 2
7. **Mental state read** — primary + backup cards
8. **Flow nav** — circular stage letters with time markers
9. **Seven stage cards** (Initiate → Decide) — each with purpose, script bank, Voss notes, do/don't boxes, decision trees
10. **Prospect-specific landmines** — bullet list of "don't do X" rules tuned to this prospect
11. **Pre-call checklist** — Zoom, audit pages, PandaDoc, cheat sheet, etc.
12. **10 killer rules** (gold-border card) — pulled from the relevant tier reference
13. **Footer** — note the framework version used and source references

## HTML starter template

Working template (copy into a new file, swap variables):

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>IGNITED-[TIER] — Game Plan: [CONTACT], [COMPANY]</title>
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;
       background:#f5f5f0;color:#1a1a1a;line-height:1.65;font-size:14px}
  .wrap{max-width:880px;margin:0 auto;padding:24px 18px 60px}

  /* Hero */
  .hero{background:linear-gradient(135deg,#1e3a5f 0%,#2a4a7f 50%,#1a3060 100%);
        border-radius:14px;padding:28px 26px;margin-bottom:20px;color:#fff;
        position:relative;overflow:hidden}
  .hero h1{font-size:22px;font-weight:900;letter-spacing:-0.4px}
  .hero .sub{font-size:13px;color:#a0b4cc;margin-top:4px}
  .hero .meta{margin-top:12px;display:flex;gap:8px;flex-wrap:wrap}
  .hero .chip{background:rgba(255,255,255,0.08);border:1px solid rgba(251,191,36,0.3);
              color:#c8d6e5;font-size:11px;padding:3px 9px;border-radius:5px}
  .hero .chip.hot{background:rgba(251,191,36,0.16);color:#fbbf24;font-weight:700}

  /* THE ONE THING */
  .one-thing{background:#fff8e1;border-left:4px solid #b8860b;
             border-radius:0 8px 8px 0;padding:14px 18px;margin:18px 0;
             font-size:14px;line-height:1.7}

  /* Section headers */
  .section-hdr{font-size:11px;font-weight:700;text-transform:uppercase;
               letter-spacing:1.5px;color:#888;margin:28px 0 12px;
               padding-bottom:6px;border-bottom:1px solid #e0e0e0}

  /* Stage cards */
  .stage{background:#fff;border:1px solid #e0e0e0;border-radius:12px;
         margin-bottom:12px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.06)}
  .stage-header{padding:14px 18px;display:flex;align-items:center;gap:12px;
                background:#fafafa;border-bottom:1px solid #eee}
  .stage-dot{width:38px;height:38px;border-radius:50%;display:flex;
             align-items:center;justify-content:center;font-size:16px;
             font-weight:800;color:#fff;flex-shrink:0}
  .stage-title{font-size:15px;font-weight:700;color:#1a1a1a}
  .stage-sub{font-size:11px;color:#888;margin-top:1px;text-transform:uppercase}
  .stage-body{padding:14px 18px 18px}

  /* Scripts (the actual lines to say) */
  .script{background:#f0f7ff;border-left:3px solid #1d72b8;
          border-radius:0 6px 6px 0;padding:10px 14px;margin:8px 0;
          font-size:13px;color:#1a1a1a;line-height:1.65;font-style:italic}
  .script .tag{font-size:9px;font-weight:700;text-transform:uppercase;
               letter-spacing:1px;color:#1d72b8;font-style:normal;
               display:block;margin-bottom:3px}

  /* Do boxes (advice, callouts) */
  .do-box{border-radius:6px;padding:10px 14px;margin:8px 0;
          font-size:12.5px;line-height:1.6}
  .do-label{font-size:9px;font-weight:700;text-transform:uppercase;
            letter-spacing:0.5px;margin-bottom:3px}
  .do-box.good{background:#f1f8e9;border:1px solid #c8e6c9}
  .do-box.good .do-label{color:#2e7d32}
  .do-box.bad{background:#fce4ec;border:1px solid #f8bbd0}
  .do-box.bad .do-label{color:#c62828}
  .do-box.warn{background:#fff8e1;border:1px solid #ffe082}
  .do-box.warn .do-label{color:#b8860b}
  .do-box.purple{background:#f3e5f5;border:1px solid #ce93d8}
  .do-box.purple .do-label{color:#6a1b9a}

  /* Print */
  @media print{
    body{font-size:11px}
    .hero{break-inside:avoid}
    .stage{break-inside:avoid;page-break-inside:avoid}
  }
</style>
</head>
<body>
<div class="wrap">

<header class="hero">
  <h1>IGNITED-[TIER] — Game Plan: [CONTACT], [COMPANY]</h1>
  <div class="sub">[COMPANY] · [CITY], [STATE] · [STATED GROWTH FOCUS]</div>
  <div class="meta">
    <span class="chip hot">DIAGNOSTIC: [DATE] · [TIME]</span>
    <span class="chip">Tier [TIER] · State [MENTAL STATE]</span>
    <span class="chip">[CONTACT EMAIL]</span>
    <span class="chip">[PHONE]</span>
  </div>
</header>

<div class="one-thing">
  <b>THE ONE THING.</b> [ONE-SENTENCE FRAMING.]
</div>

<!-- Pre-installed frames (if applicable) -->

<!-- Snapshot table -->

<!-- Booking call intel (if applicable) -->

<!-- Audit table -->

<!-- Mental state cards -->

<!-- Stage cards: Initiate, Gauge, Nurture/Notice, Illustrate, Turn, Extract, Decide -->

<!-- Landmines, checklist, killer rules, footer -->

</div>
</body>
</html>
```

## Filling in script blocks

For each stage, use `.script` blocks for the actual lines to say. Wrap context/intent notes in `.do-box` of the appropriate color.

```html
<div class="script">
  <span class="tag">1. Goals — Desire</span>
  "[Name], fast-forward 6 to 12 months — if everything goes right, what does [company] look like? How many [jobs/accounts] a month are you trying to get to?"
  <span class="brandon-note"><b>Why:</b> Anchors his desired state for math + close.</span>
</div>
```

## Length target

The prep doc should be ~50–70KB of HTML. If it's under 30KB you're probably missing tier-specific moves; if it's over 100KB you're padding. Scannable in 5–7 minutes by Reid the morning of the call.

## After saving

Always call `mcp__cowork__present_files` with the prep doc path so the file appears as a clickable card in chat. Then brief the user verbally on tier diagnosis, mental state read, and any landmines specific to this prospect.
