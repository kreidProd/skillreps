# Phase 3 — Campaign Architecture

The structure is the strategy. Wrong structure = wrong attribution = wrong optimization = waste. This file defines the Reboot Media-standard campaign tree for any roofing client. Customize values; do not deviate from structure without a documented reason.

---

## The priority order (memorize)

For any new roofing account, build in this order. Do not parallel-build — each campaign learns from the one above it.

1. **LSA (Local Services Ads)** — Apply immediately if available. Pay-per-lead, Google Guaranteed badge, highest-converting channel in roofing.
2. **Branded Search** — Cheapest CPL ($44 avg), highest intent. Protects from competitor poaching.
3. **Emergency / High-Intent Search** — "Emergency roof repair", "leak", "storm damage". Highest CPC but converts fast.
4. **Service-Specific Search** — Replacement, repair, gutters, inspection, by service.
5. **Performance Max** — Only after Search has 30+ conversions banked. Feed it the winning audience signals.
6. **Display + Remarketing** — Bottom of the stack. Brand recall, not lead generation.

If client budget is $3–5K, run only #1, #2, #3. Add #4 at $5K+, #5 at $7.5K+, #6 at $10K+. Trying to run all six on $3K = none of them work.

---

## Campaign-by-campaign blueprint

### Campaign 1 — LSA (separate platform, but counts in architecture)

**Setup steps:**
1. Verify Google Business Profile complete, primary category = "Roofing contractor".
2. Apply for Google Guaranteed (background check + insurance + license verification — 1–3 weeks).
3. Set service categories: pick roof installation/replacement + roof repair as primary. Add others as secondary.
4. Set service area = same radius as Search (default 25 miles).
5. Set weekly budget = LSA monthly target ÷ 4. Start at $500–$1,500/week.
6. Upload reviews — Google syncs from GBP, but verify the count.
7. Set bid type: "Maximize leads" default. Switch to "Maximize lead value" once you have 50+ leads tagged in CRM.

**KPIs:** CPL $55–$130 (storm metros $150–$250+ in season), conversion-to-job 25–35% (higher than Search — pre-qualified by Google).

---

### Campaign 2 — Brand (Search)

**Naming (per `13-naming-conventions.md`):** `[Client]-Brand-Search`

**Purpose:** Defend brand. Stop competitors from buying your client's name.

**Structure:**
- One ad group: `Brand-Exact`
- Keywords: `[client name]`, `[client name] roofing`, `[client name] [city]`, `[client name] reviews`. Exact + Phrase only.
- One RSA per ad group, headlines reference the brand directly.
- Bidding: Maximize Clicks (cheap) or Maximize Conversions if conversion volume supports.
- Budget: 5–10% of total monthly. Should never burn out.

**Watch for:** If CPC > $3 on brand terms, a competitor is bidding. Add their name as negative on their campaign + escalate to client.

---

### Campaign 3 — Emergency / High-Intent Search

**Naming:** `[Client]-Emergency-Search`

**Purpose:** Capture the bottom-of-funnel, "I have water coming in my house right now" searches. Highest convert rate, highest CPC.

**Structure:**
- Ad groups by intent cluster:
  - `Leak-Repair-Exact` — `[roof leak repair near me]`, `[roof leak fix]`
  - `Emergency-Repair-Exact` — `[emergency roof repair]`, `[24 hour roofer]`
  - `Storm-Damage-Exact` — `[storm damage roof]`, `[hail damage roof]`, `[wind damage roof]`
- Match types: Exact and Phrase only. Never Broad here — CPC is too high to waste.
- RSAs lead with speed + availability ("Same-day repairs", "24/7 emergency response").
- Bidding: Start Max Conv. Move to tCPA after 15+ conversions.
- Schedule: 24/7 IF client can answer 24/7. Otherwise restrict to hours they pick up.

**KPIs:** CPC $15–$45 (post-storm $80+), CVR 8–12%, CPL $80–$160.

---

### Campaign 4 — Service Search (the workhorse)

**Naming:** `[Client]-[Service]-Search` — one campaign per major service.

**Purpose:** Capture "I'm planning to do this" intent. Bigger volume than Emergency, slower funnel, fundamental to scale.

**Structure (split into per-service campaigns):**
- `[Client]-Replacement-Search`
  - Ad groups: `Replacement-Exact`, `New-Roof-Exact`, `Roof-Cost-Phrase`
- `[Client]-Repair-Search`
  - Ad groups: `Repair-Exact`, `Shingle-Repair-Phrase`
- `[Client]-Inspection-Search`
  - Ad groups: `Inspection-Exact`, `Free-Inspection-Phrase`
- `[Client]-[Material]-Search` (only if material is differentiator)
  - Metal: `Metal-Roof-Exact`, `Standing-Seam-Phrase`
  - Tile: `Tile-Roof-Exact`
- `[Client]-Gutters-Search` (if they sell gutters)

**Why split:** Each service has different CPL, different LP, different audience. Combined = wrong attribution.

**Bidding:** Max Conv → tCPA once each campaign has 30 conversions independently. Don't combine for bidding purposes — the model will optimize for the cheapest service and starve the high-ticket ones.

**KPIs:** CPC $8–$18, CVR 6–10%, CPL $90–$180.

---

### Campaign 5 — Performance Max (month 2+)

**Naming:** `[Client]-PMax-[Theme]` — one campaign per theme, NOT one mega-campaign.

**Critical rule:** Do not turn on PMax until at least one Search campaign has 30 conversions banked. PMax inherits learnings from your account-wide conversion history. Empty account = bad asset rotation = wasted spend.

**Themes (asset groups):**
- `Residential-Replacement` — for residential roof replacement
- `Residential-Repair` — for residential roof repair
- `Commercial-Flat` — for commercial flat roof (separate ICP entirely)
- `Storm-Restoration` — for insurance-claim/storm work (different copy + LP)

**Asset minimums per asset group:**
- Headlines: 11 (5 minimum, Google rewards more)
- Long headlines: 5
- Descriptions: 5
- Images: 15 across all aspect ratios (1.91:1, 1:1, 4:5)
- Logos: square + landscape
- Videos: at least 1 manually produced 15-sec clip per asset group. Auto-generated video underperforms manual by 25–40%.
- Audience signals: customer match list (past customers from CRM) + in-market audiences (home improvement, home services)

**Bidding:** Max Conv Value if you have CRM-tagged conversion value. Otherwise Max Conv.

**Account exclusions:**
- Negate brand search terms (PMax will cannibalize your Brand campaign otherwise — file a support ticket if cannibalization persists)
- Exclude "jobs"/"careers" via account-level negatives
- Apply brand-safety placement exclusions (gambling, news, controversial)

**KPIs:** CPC variable (display + YouTube blended), CPL 80–120% of Search CPL, ROAS 3–5x baseline.

---

### Campaign 6 — Display / Remarketing (Tier 3 only)

**Naming:** `[Client]-Remarketing-[Audience]` — one per audience segment.

**Purpose:** Stay in front of website visitors who didn't convert. 30/60/90-day windows.

**Audiences (from GA4 → Audiences):**
- `All-Visitors-30d` — broadest
- `LP-Visitors-No-Form-7d` — most targeted
- `Pricing-Page-Viewers-30d` — high-intent

**Bidding:** Max Clicks at first (cheap), shift to Max Conv after audience size is meaningful (10,000+ users).

**Budget cap:** Never more than 10–15% of total monthly. Display is brand recall, not lead engine.

---

## Account-wide settings

Set once, applies everywhere:
- **Auto-applied recommendations:** Turn OFF. Google's auto-changes have destroyed accounts. Apply manually after review.
- **Network:** Search Network only on Search campaigns (uncheck Search Partners by default, test in month 2). PMax handles its own networks.
- **Devices:** All. Adjust bid modifiers later based on conversion data.
- **Location targeting:** "Presence" (people IN the location), not "Presence or interest". Roofing is local.
- **Ad rotation:** "Optimize for conversions" (default).
- **Final URL suffix:** Add tracking parameters (`utm_source=google&utm_medium=cpc&utm_campaign={campaignname}&utm_content={adgroupname}`).

---

## Account structure cheat sheet

```
[Client Account]
├── LSA (separate platform)
├── [Client]-Brand-Search
│   └── Brand-Exact
├── [Client]-Emergency-Search
│   ├── Leak-Repair-Exact
│   ├── Emergency-Repair-Exact
│   └── Storm-Damage-Exact
├── [Client]-Replacement-Search
│   ├── Replacement-Exact
│   ├── New-Roof-Exact
│   └── Roof-Cost-Phrase
├── [Client]-Repair-Search
│   └── Repair-Exact
├── [Client]-PMax-Residential-Replacement (month 2+)
├── [Client]-PMax-Commercial-Flat (if commercial client)
└── [Client]-Remarketing-All-Visitors-30d (Tier 3 only)
```

---

## Phase 3 → Phase 4 gate

Move to keywords + bidding (Phase 4) when:
- Account structure mapped on paper
- Budget allocation per campaign drafted
- Each campaign has a designated LP (Phase 7 dependency)
- LSA application submitted if applicable

The next phase fills the campaigns. This phase just defines the empty containers.
