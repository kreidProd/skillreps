# Phase 14 — LSA Deep Dive (Local Services Ads / Google Verified)

LSA is the highest-margin channel in the residential roofing playbook when run right, and a slow-leaking budget hole when run wrong. This file is the operator manual.

**Rule of thumb:** in any metro where LSA is available, it gets configured BEFORE Search. Cheaper per lead, Google Verified badge, pay-per-lead model (not pay-per-click), Google pre-qualifies for intent. The only reason to deprioritize is if onboarding (license/insurance/background check) will take longer than the client can wait — in which case Search runs in parallel.

LSA is RESIDENTIAL ONLY. There is no commercial roofing LSA program. Do not promise it to commercial clients.

---

## 1. What LSA actually is

LSA = Local Services Ads. Google's pay-per-lead product. Appears ABOVE Search ads, with a "Google Verified" badge, a star rating pulled from Google Business Profile (GBP), and a phone number. Mobile takes the top 3 slots; desktop shows 3 above the Search ads block.

**You pay only when a lead contacts the business** — phone call, message, or booking. Not per click, not per impression. Lead price varies by category, metro, and competitiveness ($55–$250+ for roofing in 2026).

**Google Verified** (2026): Google's LSA help pages now show a single "Google Verified" badge once all checks pass ([Getting started](https://support.google.com/localservices/answer/6224841?hl=en&co=GENIE.CountryCode%3DUS), fetched 2026-09-28). The old split — **Google Guaranteed** for home services (roofers) with a money-back guarantee up to ~$2,000, and **Google Screened** for legal/financial/real-estate — is folded into Verified. Badge still carries the trust signal; it is the reason verified advertisers rank above pre-badge ones.

**Do NOT promise clients or homeowners a Google guarantee or $2K refund.** Secondary reporting ([Scorpion](https://www.scorpion.co/home-services/insights/blog/verticals/home-services/from-google-guaranteed-to-google-verified-what-h/)) dates the switch to ~2025-10-20 and says the guarantee was removed. ⚠️ UNVERIFIED on a Google primary page (exact date + guarantee removal) — confirm against Google's announcement before quoting a date on a sales call. Older decks, scripts and forum posts saying "Guaranteed" are stale.

---

## 2. Eligibility & verification — the gating bottleneck

Before LSA can serve a single impression, the client passes three verification gates. This is the slowest part of the entire roofing acquisition stack — plan for it.

| Gate | What's required | Timeline | Failure mode |
|---|---|---|---|
| **Business license** | State or municipal contractor license where local law requires one (FL needs CILB, CA needs CSLB, etc.). **No state roofing license (e.g. TX)** → business registration instead — see Texas note below | 1–5 business days | License expired, name doesn't match LLC on the application, wrong category |
| **Insurance** | Google's published platform minimum is $250K GL for roofing in most states. **Reboot's enforced floor is $1M per occurrence / $2M aggregate** — at $250K a single bad job wipes the contractor out and torpedoes the agency along with them. Workers' comp if employees. | 1–3 business days | Coverage too low for actual job exposure, certificate expiration < 90 days out, named insured doesn't match license |
| **Background check** | Owner + each LSA-tied employee via Google's third-party verification vendor (currently **Evident** and **Checkr** — Google migrated off Pinkerton; older docs and forum posts still reference Pinkerton). Civil + criminal | **2–4 weeks typical** (county-court delays are common) | Felony hits, identity verification issues, address mismatch with license |

**Texas note (no state roofing license).** TDLR does not license roofing contractors ([RCAT](https://www.rcat.net/licensing.html); ⚠️ not yet confirmed on a TDLR page). Google's roofing license rows are "where applicable by local law" ([requirements](https://support.google.com/localservices/answer/12174778?hl=en&co=GENIE.CountryCode%3DUS)), and it accepts **business registration** in place of a license: **D-U-N-S number** (name/address must match GBP; a new D&B application can take up to 30 days), or if none, **Secretary of State registration**, **IRS EIN letter**, or state Dept. of Revenue registration ([Screening process](https://support.google.com/localservices/answer/6226575?hl=en)). The owner still ticks "I hold all appropriate licenses," which covers **city/county** registrations (e.g. City of Dallas contractor registration — ⚠️ secondary source only; confirm with the city first). **RCAT is voluntary, not a Google-accepted license** as far as any Google page shows, and requires 2 years of Texas operation — never plan LSA around it or write "licensed" in copy on its strength. Collect the SOS/EIN doc on day 1; file D&B only if neither is on hand.

**Total verification window: typically 14–28 days.** Worst-case 5–6 weeks when a background check stalls in a slow county. Pad client expectations accordingly — do not promise "LSA live in week 1."

**Phase 0 handoff implication:** if the client is in a state with slow license verification (CA, FL especially) and the build is happening in storm season, Search/PMax launch first to catch demand, LSA layers in once verified.

---

## 3. Setup workflow — step by step

This runs inside the client's **Google Ads account** under the "Local Services" tab (the standalone localservices.google.com dashboard still exists but the Ads-integrated view is the path of record as of 2025).

1. **Confirm GBP is verified and the address is single-location or service-area-business (SAB).** LSA pulls reviews and hours from GBP. If GBP is unverified or has duplicates, fix GBP FIRST — do not start LSA setup on a broken GBP.
2. **Profile creation.** Business name (must match license exactly), address or service area, primary phone (must be the number that rings — LSA tracks call quality, see §6), hours, languages, year founded.
3. **Service categories — parent + job types.** Google's taxonomy uses parent categories ("Roofing", "Gutter Services", "Insulation Services") with granular **job types** selected under each (e.g., under Roofing: asphalt shingle roofing installation, roof repair, metal roofing installation, TPO installation, gutter installation, etc.). Pick the parent categories that apply, then enable ONLY the job types the client actually services. As of late 2024 Google **stopped auto-crediting "job type not serviced"** mismatches — every checked-but-not-serviced job type is now paid leakage. Audit job types before enabling, not after.
4. **Service area.** ZIP-code level granularity. Set to the client's actual driveable radius from each crew base — NOT the aspirational "anywhere in the metro." Over-targeting torches budget on leads that won't close.
5. **Upload license(s) or business registration.** Photos or PDFs. Each licensed worker tied to LSA needs their license attached. No state license (TX) → D-U-N-S / SOS / EIN doc per §2 Texas note.
6. **Upload insurance certificates.** Same — photo or PDF.
7. **Order background checks.** Google emails each person individually; they complete identity verification with Google's vendor (Evident/Checkr; §2). Track this in ClickUp under the client's onboarding task — the #1 cause of LSA delay is a forgotten background check email.
8. **Photos.** Minimum 1, recommended 8–12. Real before/afters of finished roofs. Stock photos visibly tank ranking — Google's image AI flags them. Crew + truck shots build trust; pure house shots without people convert worse.
9. **Bid type.** Choose between **Max Per Lead bid** (you cap what you'll pay) and **Maximize Leads** (Google sets the bid, you set a weekly budget). Reboot rule and trade-off vs Google's day-one Maximize Leads recommendation: see §5.
10. **Weekly budget.** Set to 4× the per-lead bid as a starting floor (Google's recommended minimum to avoid pacing throttle). Roofing clients on $3K/mo total Reboot retainer should run $1.2K–$1.8K of that through LSA in serving metros.
11. **Lead types accepted.** Phone calls, messages, bookings. Enable all three unless the client explicitly cannot handle one (rare — most roofers want phone primarily, messages as secondary).
12. **Ask for reviews from the GBP profile to start flowing.** No reviews = no ranking, regardless of bid. See §8.

---

## 4. The LSA ranking algorithm — what actually moves the needle

LSA does NOT have keywords. Google chooses which advertiser to show based on a weighted blend of factors. **Google does not publish weights**; the percentages below are Reboot operator estimates from running portfolio data, not official. Treat them as directional ordering, not gospel.

| Factor | Direction (Reboot estimate) | How to move it |
|---|---|---|
| **Responsiveness — call answer rate, message reply speed** | Heaviest weight. Late-2024 algo change pushed this above proximity. | Answer phone < 60 sec. Messages < 5 min business hours. Below 90% answer rate = severe deprioritization within 7 days. |
| **Review count + recency** | Very high | Target 40+ all-time, 5+ in last 90 days. See §8. |
| **Star rating** | Very high | Stay ≥ 4.7. A single 1-star tanks ranking for weeks. |
| **Proximity to searcher** | Moderate (was higher pre-2024) | Tight, accurate service area beats sprawling one |
| **Hours of operation** | Moderate | 24/7 storm response wins emergency leads. Answering service counts |
| **Lead feedback / "Rate this lead"** | Growing | Rate every lead in the dashboard — feeds Google's AI for auto-credit eligibility (see §7) |
| **Bid** | Low | You cannot outbid a 4.2-star competitor when you're 4.8 |
| **Photos + profile completeness** | Low–moderate | Real before/afters beat stock; AI flags stock photos |

**Operator implication:** responsiveness, review velocity, and accurate service area beat bid increases nine times out of ten. If a client is underperforming in LSA, audit those before raising the bid.

---

## 5. Bidding strategy — when to use what

LSA bidding options as of 2026: **Max Per Lead Bid** (manual cap), **Maximize Leads** (Google sets bid against your weekly budget), and **Target Cost per Lead** (newer, rolling out in select accounts in 2025–2026 — opt in when offered, performs well once 30+ conversions exist). Standard playbook below uses Max → Maximize; Target CPL replaces Maximize once available.

**Google vs Reboot on the starting mode.** Google recommends **Maximize Leads from day one** ("recommended for optimal performance"), with a weekly budget of at least **~10 leads** and ~2 weeks for the model to settle ([bidding](https://support.google.com/localservices/answer/10125017?hl=en), [ad rankings](https://support.google.com/localservices/answer/7527305?hl=en)).

**Reboot rule:**
- **Budget ≥ 10 × metro CPL per week** (e.g. ≥ ~$900–$1,300/wk in a Tier 1 metro) → start on **Maximize Leads on day one**, per Google. There is enough volume for the model to learn and a manual cap only slows it.
- **Budget below that** (the usual new-client / cold-start case) → **Max Per Lead for weeks 1–4** (table below), then Maximize Leads at week 5.

**Trade-off, stated to the client:** Max Per Lead caps cost per lead and protects a thin budget while reviews and answer rate are unproven, but it learns slower and can under-serve if the cap is below the auction. Maximize Leads learns fastest and wins more share, but on a sub-10-lead budget it can spend the week on a few expensive leads with no ceiling on CPL. Log which branch was chosen, and why, in the client's ClickUp onboarding task.

| Phase | Strategy | Why |
|---|---|---|
| Week 1–4 (cold start, budget < 10 leads/wk) | Max Per Lead at metro benchmark + 10% | Cap CPL on a thin budget while conversion history builds |
| Week 5+ (warm) | Maximize Leads (Google sets bid, you cap weekly budget) | Google's bidder consistently beats manual once it has 20+ conversions |
| Week 8+ if available | Target Cost per Lead at the metro CPL benchmark | Smart bidding aligned with retainer math; opt in when Google offers in the account |
| Storm event | Max Per Lead at 2× normal for 7–14 days | Emergency keywords spike to $250+; manual lets you cap downside |
| Post-storm comedown | Drop bids 30% for 14 days | Volume crashes; let competitors overpay |
| Low review count (< 10) | Max Per Lead at metro benchmark + 25% | Compensate for ranking deficit until reviews catch up |

**Weekly budget guidance for residential roofing (2026):**

| Market tier | Recommended weekly LSA budget | Rationale |
|---|---|---|
| Tier 1 (Dallas, Denver, Houston, Tampa, Phoenix) | $500–$1,500/week | High CPL, high volume. $2K minimum on retainer for LSA share. |
| Tier 2 (mid-size metros, $5–$15 CPC markets) | $250–$750/week | Solid volume. $1K–$1.5K LSA share. |
| Tier 3 (small markets, low competition) | $150–$400/week | LSA may not have enough volume — Search-primary, LSA opportunistic. |

---

## 6. Lead types & response protocol

LSA tracks every lead and grades the client on response. Below 90% answer rate = ranking deprioritization, often within 7 days.

| Lead type | Charged when | Response SLA | Notes |
|---|---|---|---|
| **Phone call** | Call duration > 30 seconds | Pick up < 60 sec (rings to live human or qualified IVR) | Most volume. Voicemails count as missed — call back within 5 min or dispute |
| **Message** | Customer sends initial message | Reply < 5 min business hours, < 30 min off-hours | Underused — set up auto-reply with "we'll call back in 15 min" |
| **Booking** | Customer books a time slot | Confirm < 1 hour | Requires integrated calendar — Calendly, Housecall Pro, ServiceTitan |

**Hard rule for the client:** if they cannot guarantee a < 60-second answer 90%+ of business hours, install an answering service BEFORE LSA goes live. Rev Roofing learned this — they lost LSA rank in Phoenix for 6 weeks because the owner was on roofs all day not answering. $4K of wasted spend.

---

## 7. Lead credits & "Rate this lead" — the margin lever (NEW SYSTEM)

**The old playbook (manual 14-day dispute window with refund categories) is obsolete.** Google migrated LSA to an **Automated Lead Credits** system. Two operator-side mechanics replaced the old manual dispute:

### A. Automated Lead Credits (Google-side, machine-driven)
Google's ML reviews every charged lead and automatically issues credits for clear-cut bad leads — **typically processed within 30 days of lead delivery**. The categories Google still auto-credits:
- Spam / job seekers / unsolicited sales calls
- Customer didn't intend to contact a business (misdial, wrong number)
- Duplicate of a prior lead within 30 days

**The categories Google STOPPED auto-crediting in late 2024** — and this is the painful part:
- **"Outside service area"** — your fault for setting the area wrong. Fix the ZIP map.
- **"Job type not serviced"** — your fault for checking job types you don't service. Audit categories in §3.

This means **bad targeting is now permanently expensive.** What used to be a Friday dispute pass is now a Friday SETTINGS audit.

### B. "Rate this lead" feedback (operator-side, trains the AI)
The dashboard's "Rate this lead" prompt is the new lever. Every lead should be rated — quality (booked / didn't book / not a real lead) plus a reason code. **This feedback trains Google's automated credit AI for YOUR account** and signals targeting precision. Operators who skip rating see slower auto-credits and worse ranking over time.

### C. Operator workflow — every Friday afternoon (REVISED)
1. Pull the week's LSA lead list from the dashboard.
2. Cross-check against the CRM (Close, ServiceTitan, JobNimbus).
3. **Rate every lead** with the quality + reason fields in the dashboard.
4. For leads that match an auto-credit category (spam, misdial, duplicate), confirm Google credited within 30 days. If not, escalate via LSA support.
5. **Audit settings, not disputes.** For every "wrong area" or "wrong job type" lead — go fix the ZIP map or uncheck the job type. That bad lead is unrecoverable; the next one is preventable.
6. Track auto-credit dollar value monthly. Reboot's portfolio benchmark: $50–$200 in auto-credits per $1,000 spent — anything above that suggests bad targeting that needs fixing, not celebration.

**Track in ClickUp:** leads delivered, leads rated, auto-credits issued, $ credited, targeting changes made. Monthly report line: "$XXX credited automatically; $YY/lead effective cost after credits."

**Why the change matters:** the old playbook rewarded operators who disputed aggressively. The new playbook punishes sloppy setup. A 15–30% "budget leakage" client we used to recover via disputes is now a 15–30% permanent loss until the targeting is fixed. Tight job-type and ZIP setup at Phase 0 is now the single highest-leverage decision in LSA economics.

---

## 8. Reviews engine — the long game

Reviews drive ~50% of LSA ranking (count + rating combined). Every roofing client needs a reviews engine running from day 1 of LSA, ideally before.

**Floor:** 4.7 star average. Below 4.5 = unrankable in most metros, regardless of bid.
**Velocity:** 5+ new reviews in last 90 days to stay in fresh-content boost.

**Reviews engine that works for roofers:**
1. **Trigger:** crew foreman marks job complete in CRM.
2. **24-hour delay:** so the customer has time to see the finished work and walk the property.
3. **Two-channel send:** SMS + email with the direct GBP review link. SMS hits 95% open, email is the fallback.
4. **Soft-ask copy:** "Mind sharing what you thought of the crew?" beats "Please leave us a 5-star review."
5. **Negative review interception (carefully):** if the customer rates internally below 4, route to a follow-up call before they post. Do NOT block public reviews — Google penalizes review-gating if detected.

**Tools:** Podium, NiceJob, BirdEye are the roofing-industry standards. Even a Zapier flow from the CRM to a templated SMS via Twilio works for a sub-$200/mo solution.

---

## 9. LSA vs Search — channel interaction

Both serve at the top of the SERP. They compete for the same eyeballs, but the searcher's intent differs by query type, and the ROI math is different by channel.

| Intent / query | Winner | Why |
|---|---|---|
| "roofer near me" | **LSA** | Local intent, badge + reviews close the click |
| "emergency roof leak" | **LSA + Search both** | Run both; LSA gets the trust click, Search captures research-pause clicks |
| "metal roof installation cost" | **Search** | Research intent; LSA has no copy/landing page to address it |
| "best roofing contractors [city]" | **LSA** | Star-rating-driven query; LSA wins on the badge |
| "[brand name] roofing reviews" | **Search (branded)** | LSA can't target brand terms; defend with branded Search |
| Insurance claim queries | **Search** | Needs nuanced copy + landing page about insurance work |
| Commercial queries | **Search only** | LSA doesn't serve commercial |

**Budget split (residential client, $3K+/mo ad spend, LSA-eligible market):**
- LSA: 40–55% of total
- Search (non-branded): 25–35%
- Branded Search: 5–10%
- PMax: 0% in month 1, layer to 10–20% by month 3 once conversion history exists
- Display/remarketing: < 10%

---

## 10. Multi-location / franchise considerations

For multi-location operators (Tier 3A/3B clients), LSA must be configured **per location, not as a single account.** Google ties LSA to a verified GBP, and a multi-location operator has one GBP per location.

- Each location gets its own LSA profile, its own license/insurance verification, its own background check stack.
- Owner background check can carry across locations if the owner is on each profile.
- Service areas should NOT overlap — split by ZIP for the closest crew. Overlap = competing against yourself in the same auction.
- Budget should NOT be evenly split — allocate by historical close rate per location. A location closing 30% should get more share than one closing 15%.
- Disputes are filed per location's dashboard.

For MidCities-style operators with multiple metros (DFW + San Antonio), this means 2× the verification time and 2× the reviews engine work. Plan for an 8-week LSA ramp on multi-location.

---

## 11. Commercial roofing & LSA

There is no LSA program for commercial roofing as of 2026. Don't promise it.

The one exception: a residential-primary roofer who ALSO does small commercial (under-10K sqft flat roofs, small TPO/EPDM jobs for property managers) can run residential LSA and pick up commercial leads incidentally. Don't categorize them as commercial in LSA — Google won't have an option for it. Just let the residential profile catch the long tail.

For pure-commercial roofers, the channel mix is: Search (long-tail commercial queries), LinkedIn for facility managers, ABM for top property-management groups, and an SDR layer for direct outreach. LSA gets zero share. This is documented in `10-residential-vs-commercial.md`.

---

## 12. Common failures & fixes

| Failure | Diagnosis | Fix |
|---|---|---|
| Verified but no leads | Bid too low, low reviews, narrow service area, hidden by hours | Audit §4 ranking factors before raising bid |
| 50%+ dispute rate | Service area too wide, wrong categories selected, after-hours misrouting | Tighten ZIP map; remove categories client doesn't service; install answering service |
| Verified but service "paused" | Insurance lapsed, license expired, background check stale | Check the dashboard's verification badge — Google sometimes silently pauses without email |
| Star rating dropped < 4.5 | Either a real review issue OR a Google review pull failure | Open GBP first; sometimes Google holds back a review batch for 7+ days. Real complaint = respond publicly within 24 hours, then private outreach |
| Lead cost spiked overnight | New competitor entered, storm event, or Google adjusted auction floor | Pull weekly auction insights; if competitive shift, raise bid 15% for 2 weeks then re-evaluate |
| Phone leads tracked but not in CRM | Forwarding setup wrong; tracking number not whisper-recording | Audit call-forwarding chain end-to-end. LSA call tracking is separate from Google Ads call tracking — don't confuse |
| Background check stuck > 14 days | Background-check vendor (Evident/Checkr) identity match failure (address mismatch, name variants) or unopened email | Have the person update their vendor profile with a current address and name matching their license/registration |

---

## 13. 2026 LSA benchmarks for roofing — by metro tier

| Metro tier | Avg CPL | Top-quartile CPL | Storm-peak CPL | Notes |
|---|---|---|---|---|
| Tier 1 — hail/storm metros (Dallas, OKC, Denver, Minneapolis) | $90–$130 | $60–$85 | $200–$300+ | Volatile; budget for storm windows |
| Tier 1 — hurricane metros (Houston, Tampa, Charlotte, New Orleans) | $85–$120 | $55–$80 | $180–$280 (post-named-storm) | Insurance lift swings volume |
| Tier 2 — competitive non-storm (Phoenix, Atlanta, Vegas, Nashville) | $70–$100 | $50–$70 | $130–$180 | Steady volume, less spike risk |
| Tier 3 — secondary metros (50–250K pop) | $55–$80 | $40–$60 | $100–$150 | Best ROI tier — lower competition |
| Tier 4 — small markets (< 50K pop) | $40–$70 | $30–$50 | $80–$120 | LSA volume thin; Search may win |

**Lead-to-job close rate (LSA only):** 25–35% with proper response protocol. Higher than Search because Google pre-qualifies intent.

**Effective CPA (lead cost ÷ close rate):**
- Tier 1 storm metro: $90 / 0.30 = **$300 per closed job** at $12K avg = **40× return**
- Tier 3 secondary: $65 / 0.30 = **$217 per closed job** at $10K avg = **46× return**

This is why LSA is the channel-of-record for residential roofing. Show this math on Phase 3 architecture review with every client.

---

## 14. The LSA Phase 0 mini-handoff

When Phase 0 runs (post-close 60-min sprint), the LSA-specific items added to the gap list are:

- [ ] Verified GBP for each location? (yes/no — fix first if no)
- [ ] License current and matches LLC? (year of expiration)
- [ ] GL insurance ≥ $1M / $2M? (carrier, expiration)
- [ ] Owner willing to complete background check this week? (yes/no)
- [ ] Phone answer rate currently > 90% in business hours? (yes/no; if no, answering service required)
- [ ] CRM in use? (Close, ServiceTitan, JobNimbus, other)
- [ ] Existing review count + rating? (pull from GBP)
- [ ] Service area by ZIP, by location?

If any answer is "no" or "unknown," it goes into the Phase 1 gap-fill message. Capped at 3 items per the playbook's hard rule.

---

## 15. LSA Direct Booking — CRM integration (2026 operator essential)

LSA now supports **Direct Booking** — the customer books a time slot from the LSA result without picking up the phone. This is the single largest 2025–2026 LSA feature change.

**Why it matters for roofers:**
- Booking leads convert ~2× phone leads on the same account because the customer self-qualifies on time/availability.
- They cost the same per-lead as phone — but the close rate lift means effective CPA drops 30–50%.
- The booking flow reduces missed-call leakage (huge for crews on roofs all day).

**Supported integrations as of 2026:**
- **Jobber** — native LSA Direct Booking integration; ideal for residential-only roofers
- **Housecall Pro** — native integration; common with retail roofers
- **ServiceTitan** — native; common with larger / commercial-blended operators
- **GoHighLevel (HighLevel / LeadConnector)** — on Google's LSA booking-partner list ([Booking partners](https://support.google.com/localservices/answer/15400753), US, "depending on the booking partner offering"). Mechanism is Reserve with Google: GHL calendars + service menu → feeds uploaded → LSA linked to GBP → Google verifies/publishes feeds (GHL says typically 1–2 weeks) ([GHL doc](https://help.gohighlevel.com/support/solutions/articles/48001217374-reserve-with-google-integration-local-service-ads-lsa-)). ⚠️ UNVERIFIED: that **roofing** is inside HighLevel's supported verticals, and native LSA lead sync into GHL contacts — confirm in the account before promising either. Fallback: LSA notification emails → GHL workflow + Friday reconciliation against the LSA lead inbox.
- **Google Calendar** — basic fallback if no CRM, but loses CRM logging
- Others on Google's list include Workiz and Scorpion; check the partner page for the current set.

**Setup at Phase 0:** ask which CRM the client uses; if Jobber/HCP/ServiceTitan/GoHighLevel (roofing support confirmed), schedule Direct Booking activation as a Phase 6 (tracking setup) task. If they're on JobNimbus, AccuLynx, or a custom CRM with no native integration, fall back to Google Calendar + manual CRM logging until the integration ships.

**Hard rule:** if Direct Booking is available for the client's CRM, it gets enabled. Default-off is leaving 30%+ of the channel's value on the table.

---

## 16. Enhanced Conversions for Leads + CRM offline conversion upload

This is the biggest underused lever in roofing Google Ads in 2026. **Smart Bidding optimizes for whatever signal you feed it.** If you only feed it "form fills," it optimizes for cheap form fills — including spam. If you feed it "closed-won jobs with revenue," it optimizes for revenue.

**Two mechanisms to feed Google the close signal:**

### A. Enhanced Conversions for Leads (web-side)
- Captures hashed email/phone at form submit, sent to Google with the conversion event.
- Required for cross-device / post-cookie attribution.
- Mandatory across every roofing client account starting day 1 (already in SKILL.md rule #6).

### B. Offline Conversion Tracking / CRM upload (back-end, the real lever)
- From the CRM, push closed-won deals back to Google Ads with the GCLID (or Enhanced Conversion hash) and the deal revenue.
- Smart Bidding then optimizes for "leads that become $12K jobs" instead of "leads that become form-fills."
- 30–60% reduction in cost-per-closed-job within 60 days of activation in our portfolio data.

**Integration paths:**
- **ServiceTitan, Housecall Pro, JobNimbus** — native Google Ads offline conversion connectors. Configure once.
- **Close.com, Pipedrive, custom CRM** — Zapier/Make to Google Ads Conversion Adjustments API. ~2-hour build.
- **AccuLynx** — no native connector; CSV upload weekly via Conversion Imports until they ship one.

**Hard rule for the playbook:** offline conversion upload is configured in Phase 6 (tracking setup), not "month 3 when we're sure tracking works." It's the single largest leverage point in client ROI math. Without it, Smart Bidding optimizes for the wrong outcome and your $228 industry-avg CPL never compresses to $124.

---

## 17. Consent Mode v2 + Privacy Sandbox readiness

Consent Mode v2 became mandatory for EEA traffic in 2024 and is now the de facto baseline for any roofing account that runs Display, YouTube, or Demand Gen alongside Search/LSA. Required configuration in GTM:
- Consent banner that returns explicit ad_storage, ad_user_data, and ad_personalization signals
- Conversion modeling toggle on in Google Ads account settings
- Tag firing wired to consent state, not unconditional

US-based roofers don't legally need it — but Google's modeling for cookieless conversions is materially better when Consent Mode v2 is wired up. Worth the 30-minute GTM config on every account.

Privacy Sandbox / cookieless deprecation is not yet a hard deadline as of 2026, but every account should already be on server-side tagging (sGTM) for any account spending > $5K/month. Configure in Phase 6.

---

## 18. AI Max for Search + Gemini in Google Ads — 2026 operator notes

**AI Max for Search** (rolling out 2025–2026): Google bundles broad-match + responsive search ads + intelligent landing-page-relevance signals into a single setting. For roofing: enable on the **branded** campaign first (low risk, lift on long-tail brand queries). Hold on non-branded until 90 days of stable conversion history exists. AI Max + new account = budget burn.

**Conversational Experience (Gemini in Google Ads UI):** good for first-draft ad copy, RSA asset generation, and quick keyword expansion. Bad for benchmark quoting, bid recommendations, or anything that requires the client's actual data. Use as a drafting assistant, never as a strategy oracle.

**PMax campaign-level negatives + brand exclusions** (shipped late 2024): mandatory configuration on every roofing PMax campaign. Without it PMax cannibalizes branded Search at 60–80% lower margin. Set brand exclusion in the PMax campaign settings and add the client's brand name + variants as account-level negatives.

---

## 19. Ongoing LSA cadence — bi-weekly checklist

Every other Friday, run this on every active LSA client. Document in ClickUp.

- [ ] Pull lead list for past 14 days.
- [ ] Cross-check against CRM. Tag closed jobs. Push closed-won revenue to Google via offline conversion upload (§16).
- [ ] **Rate every lead** in the dashboard — feeds the auto-credit AI (§7).
- [ ] Confirm prior 30 days' auto-credits posted; escalate any missing via LSA support.
- [ ] **Audit settings, not disputes** — any "wrong area" or "wrong job type" lead = fix the ZIP map / uncheck the job type. The lead itself is unrecoverable.
- [ ] Check star rating + new review count. Flag if rating dipped < 4.7 or velocity < 2/month.
- [ ] Check answer rate. Flag if < 90%.
- [ ] Check Direct Booking utilization if enabled (§15). If < 20% of leads coming via booking, investigate the booking link placement.
- [ ] Check bid pacing. If weekly budget consistently underspent, raise bid 10%. If consistently maxed out 4 days in, raise weekly budget 15% or hold bid.
- [ ] Auction insights — note any new competitor moving up.
- [ ] Update client's monthly report with: leads delivered, $ spent, $ auto-credited, closes attributed, revenue attributed, effective CPA post-credits.

This cadence is what keeps LSA on a 30%+ margin instead of 5%.

---

## Audit log

| Date | Change |
|---|---|
| 2026-05-28 | Initial file created |
| 2026-06-08 | Gemini pressure-test pass: corrected (a) disputes → automated lead credits + Rate-this-lead, (b) background check vendor Pinkerton → Evident/Checkr, (c) insurance Google-minimum $250K vs Reboot-floor $1M/$2M, (d) categories restructured to parent + job types, (e) ranking weights re-labeled as Reboot estimates with responsiveness now top, (f) bidding strategy added Target CPL, (g) added §15 Direct Booking, §16 Offline Conversion Upload, §17 Consent Mode v2, §18 AI Max + Gemini + PMax brand exclusions. |
| 2026-09-28 | Research pass (sources: Whitestone S4 build-out guide, Google LSA help pages fetched 2026-09-28): (a) §1 Guaranteed/Screened → single Google Verified badge, no $2K guarantee promise (date ⚠️ secondary); (b) §2 removed wrong "TX needs RCAT", added Texas business-registration note (D-U-N-S / SOS / EIN); (c) §5 Reboot rule vs Google's day-one Maximize Leads, with trade-off; (d) §15 added GoHighLevel as a Google-listed booking partner (roofing vertical ⚠️ unverified); (e) remaining Pinkerton references in §3/§12 → Evident/Checkr. |
