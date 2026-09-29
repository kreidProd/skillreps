# Phase 9 — Bi-Weekly Optimization Cadence

The forever loop. This is what the retainer pays for. Run on a fixed cadence so clients see consistent action and account performance compounds month over month.

**Cadence summary:**
- **Weekly (internal, 45 min):** Search terms cleanup, negatives, bid adjustments, lead quality review
- **Bi-weekly (client, 15 min call):** Share wins, flag issues, get lead-quality feedback
- **Monthly (client, written):** Full performance report with revenue attribution

---

## The bi-weekly internal checklist — 45 minutes

Run this every other Monday. Same order, every time. Discipline beats heroics.

### 1. Account-level health (5 min)
- [ ] Conversion tracking still firing — check Tools → Conversions → "Recent" column. Any conversion action with 0 conversions in 7 days while spend is running = broken tag, investigate immediately.
- [ ] Enhanced Conversions still "Recording" — Tools → Conversions → Diagnostics
- [ ] Daily budget pacing — any campaign hitting daily cap by noon = either raise budget or narrow targeting
- [ ] Any new recommendations from Google to review (do NOT auto-apply, review manually)

### 2. Search terms cleanup (10 min)
- [ ] Pull search terms report, last 14 days
- [ ] Sort by clicks descending
- [ ] For every term with 5+ clicks AND 0 conversions AND not a strategic keyword → **add to negatives**
- [ ] For every term with 1+ conversion AND not currently a keyword → **add as a new Exact or Phrase keyword**
- [ ] For every term that looks like an entirely new ad group → flag for next week's build

### 3. Keyword performance (10 min)
- [ ] Sort keywords by clicks descending
- [ ] For each keyword with 50+ clicks AND 0 conversions:
  - If recent (< 14 days): leave one more cycle
  - If older: pause OR demote (Exact → Phrase → Negative)
- [ ] For each keyword with <1% CTR: pause unless it's a strategic high-volume term being defended
- [ ] For each keyword with high conversions but Phrase-only: consider adding Exact match version
- [ ] Quality Score audit: any keyword with QS ≤ 4 → check landing page experience, ad relevance, CTR

### 4. Bid strategy decision (5 min)
- [ ] For any campaign that crossed 15 conversions/30 days threshold: move to Max Conv
- [ ] For any campaign that crossed 30 conversions/30 days threshold AND has stable CPA: set tCPA = current CPA, then nudge down 10%
- [ ] For any campaign that crossed 30 conversions with revenue tagging: consider Max Conv Value with tROAS

### 5. Ad / asset rotation (10 min)
- [ ] Per RSA: check ad strength rating. Any "Poor" or "Average" → add more diverse headlines/descriptions
- [ ] Per ad group: pause any RSA with 200+ impressions and <1% CTR
- [ ] Per winning RSA: write a new variant for next-cycle A/B test
- [ ] Asset rotation in PMax: any asset rated "Low" 4+ weeks → replace with new variant
- [ ] Image extensions: refresh photos quarterly (algorithm rewards recency)

### 6. Lead quality review (5 min)
- [ ] Pull CRM for last 14 days of Google Ads-sourced leads
- [ ] Spam/junk rate: should be < 15%. Higher = tighten targeting, add qualifier to form, add negative keywords for off-intent
- [ ] Service-area mismatch rate: leads outside service area. Should be < 5%. Higher = geo tightening
- [ ] Wrong-service rate: e.g., commercial leads on a residential campaign. Higher = match type tightening
- [ ] No-show / no-response rate: tagged in CRM. Track trend over time

---

## The bi-weekly client call — 15 min

Fixed agenda, fixed time, every other week. Reid runs these — the skill prepares him.

**Agenda template:**

```
1. Numbers since last call (3 min)
   - Leads delivered
   - Cost per lead
   - Estimated revenue at their close rate
   - Comparison to prior 2-week window

2. Wins (2 min)
   - Top performing keyword/campaign/ad
   - Any breakout metric

3. What we changed this cycle (3 min)
   - Specific actions taken — in plain English
   - Why

4. Lead quality feedback (5 min) — the most important section
   - "How was the lead quality the last 2 weeks?"
   - "Any leads that were spam / out of area / wrong service?"
   - "Of the booked appointments, how many turned into estimates?"
   - "Of estimates, how many became contracts?"
   - Document every answer in CRM + ClickUp task

5. What we're doing next 2 weeks (2 min)
   - 1–2 specific changes planned
   - Set expectation for next call

Total: ~15 min.
```

The lead quality section is the retention lever. Clients churn agencies because they feel unheard. Asking the question + acting on the answer = the strategic-partner positioning.

---

## The monthly written report

Send within 3 business days of month-end. Written, not slides.

**Structure:**

```
# [Client] — [Month Year] Google Ads Report

## Executive summary (3 sentences)
[Spend, leads, revenue-attributed, headline metric. E.g., "$5,400 in ad spend generated 38 leads and an estimated $96,000 in revenue at your 20% close rate and $12K avg job. CPL was $142, 38% below industry average. Top performing campaign was Storm Damage Search at $98 CPL."]

## What we delivered
- Spend: $X | Budget: $Y | Pacing: [on track / under / over]
- Leads total: N | Form: M | Calls: P
- Booked appointments (per your CRM): Q
- Estimated revenue at your close rate: $R
- Cost per lead: $T (industry avg $228; with proper tracking $124)
- Click-through rate: X%
- Conversion rate: Y%

## By campaign

[Table — campaign / spend / leads / CPL / status]

## What worked
- [Top performing keyword/campaign with numbers]
- [Specific optimization win, e.g., "Adding 47 negative keywords reduced wasted spend by $640/month"]

## What we changed
- [List of every meaningful change made this month, in plain English]

## What's next month
- [2–3 specific changes planned, with expected impact]

## Asks for you
- [Any feedback we need on lead quality]
- [Any operational issues we need help on — answer time, sales follow-up, etc.]

## Long-term trend (months 2+)
- [Month-over-month chart of leads, CPL, revenue-attributed]

Questions or concerns — hit reply or grab time on my calendar.

[Operator]
Reboot Media
```

Save the report as a PDF in their ClickUp client folder + send via email. Build the report-write workflow on the `docx` skill to generate polished output.

---

## Tier 3 (Market Domination) optimization additions

For $20K/month clients, add to the bi-weekly:
- Cross-channel attribution review (Google + Meta + LSA blend)
- Quarterly competitor analysis with Auction Insights
- Referral engine audit (insurance adjusters, realtors, GCs — are they referring?)
- Retargeting audience refresh (rebuild every 90 days)
- LP A/B testing (one test per LP per cycle)
- Sales process coaching (call review, follow-up SLA compliance)

---

## When to escalate to Reid

The skill handles ops. Reid handles strategy. Escalate when:
- Client churn risk (signals: slow CRM updates, "leads aren't great", missed bi-weekly calls)
- Client wants to add Meta / commercial vertical / multi-location → moves them up a tier
- Performance step-change (good or bad) that requires re-quoting expectations
- Tracking failure that requires platform-level investigation (e.g., Enhanced Conv stops Recording)
- Contract renewal / upsell conversation

---

## Phase 9 — there is no next phase

The bi-weekly cadence runs forever. The skill's job is to make sure no week is skipped, no checklist is partial, no report is late.

Monthly: re-read each phase reference for accuracy as the account matures and the playbook evolves.
