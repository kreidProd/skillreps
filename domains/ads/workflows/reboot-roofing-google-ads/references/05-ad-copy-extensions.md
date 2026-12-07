# Phase 5 — Ad Copy + Assets

The ad is what the searcher actually sees. Match it to the search intent or the click rate dies. CTR < 1% = kill the ad. Reboot writes ads that resemble what the prospect was searching for, then layers proof + urgency + a path to the next step. Headlines do the work; descriptions reinforce; assets close the click.

---

## Responsive Search Ad (RSA) — the standard

Every Search ad group gets one RSA. Pin sparingly; Google's machine learning needs degrees of freedom.

**RSA composition:**
- Headlines: 15 (Google requires 3, allows 15, uses 3 at a time). Provide all 15.
- Descriptions: 4 (Google requires 2, allows 4, uses 2). Provide all 4.
- Path display URL: `/roofing-service/city-name` (matches LP intent)
- Final URL: dedicated landing page (NOT homepage)

**Pinning rules:**
- Pin headline 1 = primary search intent ("Roof Repair in Dallas")
- Pin headline 2 = brand or proof point ("Family-Owned Since 1998")
- Leave headlines 3–15 unpinned for Google to rotate
- Pin description 1 = primary CTA ("Free Inspection - Same-Day Service")
- Leave descriptions 2–4 unpinned

Over-pinning destroys ad strength rating. Under-pinning lets Google mismatch headlines to bad combos. The 1-and-1 pin pattern is the balance.

---

## Headline framework — 5 categories, 3 headlines each

Build 15 headlines per RSA grouped into:

### 1. Search-intent match (3 headlines)
Mirror what they typed. Quality score driver.
- "[Service] in [City]"
- "[City] [Service] Experts"
- "Top-Rated [Service]"

### 2. Differentiator / certification (3 headlines)
Why pick this contractor over the other 14 ads on the page.
- "GAF Master Elite Contractor"
- "Licensed & Insured Since [year]"
- "[Manufacturer] Platinum Preferred"
- "Local Family-Owned Business"

### 3. Proof / social (3 headlines)
- "500+ 5-Star Google Reviews"
- "Rated 4.9★ on Google"
- "Over [X] Roofs in [City]"
- "BBB A+ Rated"

### 4. Urgency / offer (3 headlines)
Avoid fake scarcity. Use real urgency or real offers.
- "Free Roof Inspection"
- "Same-Day Repairs Available"
- "$500 Off Full Replacement This Month" (only if true)
- "24/7 Emergency Service"
- "No Pressure, Free Estimate"

### 5. Call to action (3 headlines)
- "Schedule Free Inspection Today"
- "Get Your Free Quote Now"
- "Call for Same-Day Service"
- "Book Online in 60 Seconds"

---

## Description framework

Four descriptions, written to be combined with any pair of headlines.

**Template:**
1. **Proof + service-specific offer**
   - "Trusted by [X] [city] homeowners. Free inspection, transparent pricing, no high-pressure sales. Licensed, insured, GAF Master Elite."
2. **Urgency + path**
   - "Same-day estimates. Most repairs completed in 24 hours. Call now or book online in 60 seconds — no obligation."
3. **Differentiator + close**
   - "Local family-owned since 2003. Lifetime workmanship warranty. 4.9★ on 500+ Google reviews. Schedule today."
4. **Pain → solution**
   - "Roof leak getting worse? Our crews respond same day with tarp + permanent fix. Insurance claim help included."

Keep each description under 90 characters of the 90 allowed. The hard cap gets truncated on mobile.

---

## Copy by ad group type

### Emergency ad group RSA
Lead with speed.
- HL1 (pinned): "Emergency Roof Repair [City]"
- HL2 (pinned): "24/7 Same-Day Service"
- HL3–15: mix of trust, response time, leak focus
- D1 (pinned): "Roof leak right now? Same-day response, tarp + permanent fix. Call 24/7."

### Replacement ad group RSA
Lead with planning + financing.
- HL1 (pinned): "Roof Replacement [City]"
- HL2 (pinned): "Free In-Home Estimate"
- HL3–15: financing, manufacturer cert, warranty, longevity
- D1 (pinned): "Get a full roof replacement quote at no cost. Financing available. 50-year warranty options."

### Repair ad group RSA
Lead with diagnostic, low-commitment.
- HL1 (pinned): "Roof Repair [City]"
- HL2 (pinned): "Free Inspection — No Pressure"
- HL3–15: small repair specialty, honest assessment, fix-vs-replace
- D1 (pinned): "Honest inspection. Sometimes you don't need a full replacement — we'll tell you the truth."

### Commercial ad group RSA
Lead with capability + references.
- HL1 (pinned): "Commercial Roofing Contractor"
- HL2 (pinned): "TPO • EPDM • Modified Bitumen"
- HL3–15: project size, references, maintenance contracts, warranty
- D1 (pinned): "Servicing [city] commercial properties since [year]. Full-spec installations, maintenance, repair."

### Brand ad group RSA
Defensive — protect the brand.
- HL1 (pinned): "[Client Name]"
- HL2 (pinned): "Official Site"
- HL3–15: years in business, reviews, services
- D1 (pinned): "Schedule directly with [Client Name]. Local family-owned. 4.9★ on Google."

---

## Asset coverage — required, not optional

Build these at the account level so every campaign inherits them. Then override per campaign where relevant.

### Sitelink extensions (minimum 6 at account level)
Each sitelink = headline (25 char) + 2 description lines (35 char each) + URL.

Examples:
- **Free Roof Inspection** — Same-Day Availability / No-Obligation Quote — `/free-inspection`
- **Roof Replacement** — 50-Year Warranty / Financing Available — `/replacement`
- **Emergency Repairs** — 24/7 Response / Tarp + Permanent Fix — `/emergency`
- **Storm Damage** — Insurance Claim Help / Free Damage Assessment — `/storm-damage`
- **Our Reviews** — 4.9★ on 500+ Google Reviews / Read Customer Stories — `/reviews`
- **Financing Options** — 0% Intro APR / 5-Year Plans Available — `/financing`

### Callout extensions (minimum 10 at account level)
25-character snippets, no link.
- "Free Inspections"
- "Same-Day Service"
- "Licensed & Insured"
- "Family-Owned"
- "GAF Master Elite"
- "BBB A+ Rated"
- "4.9★ on Google"
- "Financing Available"
- "50-Year Warranty"
- "No High-Pressure Sales"

### Structured snippet extensions (minimum 1 per applicable header)
Pick "Services" header. Values:
- Roof Replacement
- Roof Repair
- Storm Damage Restoration
- Free Inspections
- Gutters
- Metal Roofing
- Tile Roofing

### Call extension
Required. Single number, tracked via CallRail/CTM. Verify the number forwards correctly.

### Location extension
Linked to GBP. Enables map pack visibility.

### Lead form extension (test, don't default)
Pre-fills Google account info. Sometimes lifts conversions on mobile, sometimes generates junk leads. Test with one campaign for 30 days, then expand if CPL beats LP-form CPL.

### Image extension (REQUIRED 2026)
Pin a 1200×1200 image of crew on a roof, real photo. Improves Search CTR 4–7%.

### Promotion extension (only with a real promo)
"$500 Off Replacement" — only if the client has documented the offer and will honor it. Never fake.

---

## Ad strength — the rating to chase

Google rates RSAs on a scale: Poor → Average → Good → Excellent. Aim for "Excellent" but don't sacrifice strategy for it. The biggest levers:
- Number of headlines (15 = max)
- Diversity (don't write 15 variations of the same headline)
- Keyword inclusion (each ad group's keyword should appear in at least 3 headlines)
- Pinned percentage (high pin rate hurts strength rating)

Ad strength correlates with performance but doesn't guarantee it. Don't optimize blindly for "Excellent" — optimize for CTR + CVR.

---

## Testing cadence

- Run 2 RSAs per ad group simultaneously (one is your control, one is your test).
- Don't compare RSAs against each other before 30 days OR 200 impressions per RSA.
- Change ONE variable at a time: headline strategy OR description tone OR CTA wording. Never multiple at once.
- Pause the loser, replicate the winner with a new variation. Always test next.

---

## Common copy mistakes

- **Generic headlines** — "Quality Roofing Services" wins nothing. Get specific to a service, a city, or a differentiator.
- **All-uppercase or excessive punctuation** — Google rejects ads with shouting copy.
- **Hyperbole without proof** — "Best roofer in America" with no source. Replace with quantified proof ("4.9★ on 500+ Google reviews").
- **Mismatched LP** — Headline says "Free Inspection" but LP says "Get a Quote". Searchers bounce. Quality score drops.
- **Forgetting the city** — Local intent searchers want city/area validation. Include it in at least 3 headlines.

---

## Phase 5 → Phase 6 gate

Move to tracking setup (Phase 6) when:
- Every Search ad group has 2 RSAs drafted
- All account-level assets configured (sitelinks, callouts, structured snippets, call ext, location ext, image ext)
- Final URLs assigned per ad group (depends on Phase 7 LPs being ready)
- Promotion/lead form extensions either deployed or explicitly declined

Tracking is the gate to going live — Phase 6 next.
