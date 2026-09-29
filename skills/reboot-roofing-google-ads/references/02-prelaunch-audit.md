# Phase 2 — Pre-Launch Audit

The audit is the Tracking Verification Report. Output: a binary pass/fail per item, screenshots where relevant, and a prioritized fix list. The client signs off before any campaign goes live — this becomes the agency's "we delivered" proof.

Run this even if the client says "everything's set up." 78% of advertisers say that. 78% are wrong.

---

## The 10 Tracking Failures — score every account against these

| # | Failure | How to check | If broken |
|---|---|---|---|
| 1 | No conversion tracking at all | Google Ads → Tools → Conversions — empty or only "Page views" | Install: form submit, phone click, booking, thank-you page |
| 2 | Vanity metrics tracked as conversions | Same screen — "Pageviews", "Time on site", "Scroll depth" listed as conversions | Pause those, install real lead-event tags |
| 3 | Ad traffic to homepage instead of LP | Look at landing page column in Search campaigns | Build LP per service / per campaign |
| 4 | No negative keyword list | Tools → Shared library → Negative keyword lists, or check each campaign | Apply the starter list from `assets/negative-keywords-starter.txt` |
| 5 | Broken mobile experience | Open LP on phone, PageSpeed Insights mobile score | Fix or rebuild LP. 70%+ traffic is mobile. |
| 6 | Not using LSA | Search "[service] [city]" — look for Local Services Ads slots | Apply for Google Guaranteed, set up LSA |
| 7 | No Enhanced Conversions | Tools → Conversions → action → Customer Data section toggle | Configure via GTM, hash email/phone, verify in Diagnostics |
| 8 | Broad Match without Smart Bidding | Filter keywords by match type Broad + bidding strategy | Switch to Phrase/Exact OR move to tCPA |
| 9 | No call tracking | Phone number on site = static? Or dynamic from CallRail/CTM? | Install CallRail (preferred), forward to client's number |
| 10 | No CRM integration | Test form submit → does it land in CRM? Does CRM tag source? | Zapier/native to push lead + source to CRM |

Score = how many of 10 are broken. Anything over 4 broken = the $2,500 infrastructure fix is the right first sale (per IGNITED Path A).

---

## Account access checklist

Before touching anything, verify access via Leadsie:
- [ ] Google Ads (admin)
- [ ] Google Analytics 4 (Edit)
- [ ] Google Tag Manager (Publish)
- [ ] Google Business Profile (Manager)
- [ ] LSA (if active)
- [ ] Domain registrar OR DNS provider (for any DNS TXT verification)
- [ ] Website CMS (Editor/Admin)
- [ ] CRM (admin or API key)

If any access is missing after 48h, escalate to Reid. Don't proceed with partial access — half-built tracking is worse than none.

---

## Conversion action audit

Pull the current list from Google Ads → Tools → Conversions. For each one:

| Field | Required value | Check |
|---|---|---|
| Conversion action | Must exist for: "Submit lead form", "Call from ads", "Book appointment" | Three minimum |
| Category | Submit lead form / Phone call lead / Book appointment | Drives Smart Bidding modeling |
| Count | One | Multiple per click inflates the number |
| Click-through conversion window | 30 days | Default |
| View-through conversion window | 1 day | Default |
| Attribution model | Data-driven (if available) → otherwise Position-based | NOT Last click |
| Include in "Conversions" | Yes | This is the Smart Bidding signal |
| Enhanced Conversions | Enabled, with user-provided data mapped | The 30–40% recovery |

If any action is "Manual" / counts non-leads / has the wrong category — fix first, don't migrate over a broken foundation.

---

## Tag firing verification — must be live, not assumed

Use Tag Assistant (Chrome extension) on the live site. For each:

1. **GA4 Config** fires on every page load.
2. **GA4 Event** fires on form submission (`generate_lead`), phone click (`phone_call`), booking confirmation page (`schedule`).
3. **Google Ads Conversion** fires on the same triggers with the right conversion ID + label.
4. **Google Ads Remarketing** fires on every page (audience building).
5. **Enhanced Conversions** — in Tag Assistant, verify user-provided data is present (hashed email/phone) on conversion events.

Take a screenshot of Tag Assistant showing each successful fire. These go in the Tracking Verification Report.

---

## Landing page audit — quick triage

For every page Google Ads currently sends traffic to (or will send traffic to):

| Element | Pass criteria |
|---|---|
| H1 matches search intent | "[Service] in [City]" or close variant |
| Phone in header | Click-to-call, tel: link |
| Form above the fold | Visible without scrolling on mobile |
| Real photos | Not stock. Client's trucks/crews/jobs preferred |
| Social proof | Review count + rating + 1–3 testimonials |
| Trust signals | Manufacturer certs, license #, insurance, BBB if A+ |
| No nav menu | Removed or minimal. Single CTA path |
| Mobile load < 3s | PageSpeed mobile score ≥ 70 |
| Conversion CTA on every screen | Sticky CTA on mobile especially |
| Service area listed | "Serving [city] and 25-mile radius" or similar |

Anything missing = LP rebuild before launch. Don't compromise here — LP CVR is the difference between $228 CPL and $124 CPL.

---

## Negative keyword starter audit

Pull existing negatives. Compare against `assets/negative-keywords-starter.txt`. Add anything missing. Common roofer negatives that catch every account:
- DIY queries: `how to`, `tutorial`, `diy`, `repair myself`
- Job seeker queries: `jobs`, `careers`, `hiring`, `salary`, `wages`
- Wrong intent: `material`, `wholesale`, `supplier`, `cost calculator`
- Wrong audience: `free`, `cheap`, `cheapest`
- Brand confusion: competitor names if running on Brand
- Insurance vs retail confusion: if retail-only, negate `insurance claim`, `adjuster`

---

## Deliverable — Tracking Verification Report

Output a single PDF/Notion doc (use the `docx` skill for client-facing version) with:

1. **Executive summary** (3 sentences). What we found. How bad it was. What it's costing them per month in unmeasured spend.
2. **10 Tracking Failures scorecard** — table of broken vs fixed, with screenshots.
3. **Conversion actions — before/after** screenshots.
4. **Tag Assistant verification** — screenshot per tag firing.
5. **Landing page audit** — table per LP with pass/fail per criterion.
6. **Negative keyword additions** — list of what was added.
7. **Quantified opportunity** — using their numbers in the calculator, show $/month being left on the table by current CVR vs proper-tracking CVR.

This is the proof artifact. Save to ClickUp task as attachment, send to client via PandaDoc or email. Always.

---

## Phase 2 → Phase 3 gate

Move to architecture (Phase 3) only when:
- All 10 failures addressed or actively in queue
- Tag Assistant verifies live firing for every required event
- Enhanced Conversions verified in Google Ads Diagnostics
- LP either approved or rebuild scheduled
- Client has signed off on the Tracking Verification Report

If any of these fail → stay in Phase 2. Do not launch campaigns into broken tracking.
