# Phase 8 — Launch Day + Week 1

Launch is not "click enable." Launch is a verification sequence that catches the things every operator forgets in their first 20 accounts. Every check below = a saved client retention.

---

## T-minus 24 hours — pre-flight

Run these the day before going live. Catching issues now = no fire drill at 9am tomorrow.

| Check | How | Pass criteria |
|---|---|---|
| All conversion actions Active | Tools → Conversions | No "Inactive" status |
| Enhanced Conversions Recording | Tools → Conversions → Diagnostics | "Recording" with no warnings |
| Each campaign has at least 1 ad group with at least 2 RSAs | Campaign list | True |
| All RSAs have "Good" or "Excellent" ad strength | RSA detail | Yes (any Poor → rewrite before launch) |
| Negative keyword list applied to every Search campaign | Campaign settings → Negative keywords | Yes, with starter list applied |
| Daily budget set per campaign | Campaign settings | Calculated from monthly ÷ 30.4 |
| Geo target = Presence (not Presence or interest) | Campaign settings → Locations | Yes |
| Search Partners unchecked on Search campaigns | Campaign settings → Networks | Unchecked |
| Auto-applied recommendations OFF | Recommendations → Auto-apply | OFF |
| Final URLs assigned per ad group | Ad group settings | LP URL, not homepage |
| Call extension tracking number correct | Account settings → Assets → Call | Verified by test call |
| Tag Assistant fires on test form submit | Live LP, Chrome Tag Assistant | All tags green |
| CallRail forwarding number works | Test call from personal phone | Call lands at client number, 60s+ logged |
| CRM gets test lead with UTM source | Submit test form, check CRM | Lead tagged "Google Ads" |
| Daily budget caps confirmed with client | Email/Slack | Client signed off in writing |
| Hours of operation set in account | Ad schedule | Match client's pickup hours |
| Client sales team briefed on incoming leads | Phone call | Yes — expectations set |

Miss any of these → push launch by 24h. Fixing post-launch costs trust.

---

## Launch day — the sequence

1. **9:00 AM** — Final glance at all checks above. Take a screenshot of each campaign in "Eligible" status with budget loaded.
2. **9:30 AM** — Enable campaigns in this order:
   - LSA (if not already running)
   - Brand
   - Emergency
   - Service (Replacement, Repair)
   - PMax stays OFF until Search has 30 conversions banked (typically week 3+)
3. **9:45 AM** — Run one test query in incognito Chrome for each campaign's primary keyword. Click your own ad once. Verify:
   - Ad shows in expected position
   - LP loads correctly
   - Tag Assistant fires conversion tag if you complete a test form
4. **10:00 AM** — Slack/email Reid + client: "Campaigns are live. First leads expected in 4–48 hours. I'll send a 24-hour summary tomorrow."

---

## First 24 hours — watch for these red flags

Most launches will have at least one. Don't panic — diagnose.

| Symptom | Likely cause | Fix |
|---|---|---|
| No impressions after 4 hours | Bids too low / budget too small / ad disapproved / geo too restrictive | Check Auction Insights, Diagnostics, Ad Status |
| Impressions but no clicks (CTR < 0.5%) | Ad copy off-intent / RSA assets weak / wrong audience | Rewrite RSA, check ad strength |
| Clicks but no conversions (CVR 0%) | LP broken / tracking broken / form errors | Tag Assistant on LP, test form yourself |
| All clicks from one keyword | Bid too high on that keyword, others not competitive | Add bid caps, rebalance |
| All conversions junk / no-shows | Ad copy attracting wrong audience / form too easy / no qualifier | Add service-type dropdown, add qualifier field |
| Spend hitting daily cap by noon | Daily budget too low for keyword competition | Increase daily budget or narrow targeting |
| Calls but no form submits | Mobile dominant audience (good) / LP form broken (bad) | Test form on mobile + desktop |
| Search terms report shows garbage queries | Match types too loose / negatives missing | Add negatives, tighten match types |

---

## Day 2–7 — daily check (15 min/day)

Don't tune yet. Watch and document. The Smart Bidding learning period is 7 days; touching settings resets it.

**Daily checklist (15 min):**
- [ ] Open Google Ads, check yesterday's spend vs. budget
- [ ] Scan search terms report for any obvious garbage (negate as it appears)
- [ ] Check conversion log: how many, what source, what device
- [ ] Verify CallRail dashboard for call quality (qualified vs. spam)
- [ ] Check CRM for incoming leads, confirm UTM source = Google Ads
- [ ] Slack note to Reid: "Day [N]: X spend, Y leads, Z calls. Anything to flag."

**If anything is broken (broken tracking, broken LP, broken form):** stop and fix immediately. Don't accumulate days of bad data.

---

## End of week 1 — first review

Now you tune. Meet criteria first:
- 7 days elapsed since launch (learning period over)
- At least one campaign has 15+ conversions (Smart Bidding ready)
- Tracking confirmed clean (no broken events, no missing UTM)

**Review checklist:**

1. **Search terms cleanup** — Pull search terms report for the full week. Add every irrelevant query as a negative. Add high-converting unexpected queries as new keywords.

2. **Keyword performance audit** — Sort keywords by clicks. For any keyword with 50+ clicks and 0 conversions: pause or move down a tier (Exact → Phrase → Phrase → Negative).

3. **Ad performance audit** — Pull RSA performance. For any RSA with 200+ impressions and <1% CTR: pause and rewrite. For winners, write a new variant to test against.

4. **Bid strategy decision** — If any campaign has 15+ conversions, move to Maximize Conversions (drop Max Clicks). If 30+, set tCPA = current CPA.

5. **Geo audit** — Look at conversion locations. Any city pulling 2x avg CPL → exclude or set -30% bid adjustment.

6. **Device audit** — If mobile CVR is <60% of desktop CVR, the mobile LP probably has an issue. Investigate before adjusting bid (LP fix is bigger lever than bid mod).

7. **Asset audit** — In each RSA, check headline + description ratings. Replace any "Low" with a new variant.

---

## End of week 1 — client report

Send a tight, written summary. Plain English. Lead with revenue.

**Template:**

```
Subject: [Client] Week 1 Recap — [N] leads, $[spend] spent, [X] estimated revenue

Hi [Client],

Quick week 1 update on your Google Ads.

What we delivered:
- Leads: [N total] ([M] form / [P] calls)
- Booked appointments (if tagged in CRM): [Q]
- Estimated revenue from these leads at your close rate: $[R]
- Total spend: $[S]
- Cost per lead: $[T]
- For comparison, industry avg roofing CPL is $228. Your CPL: $[T].

What we learned this week:
[2–3 sentences on which campaigns are working, which keywords are top performers, what we're adjusting next week]

What changes next week:
[2–3 specific optimizations planned, e.g., "We're shifting budget toward [campaign] which is delivering at $[X] CPL, and pausing [other] which hasn't converted."]

I'll send a fuller report at end of month. Hit reply if anything looks off — especially if any leads we sent weren't real homeowners or were out of your service area.

[Operator name]
Reboot Media
```

No screenshots of the Google Ads UI. Clients hate them. Revenue is the only metric they care about.

---

## Phase 8 → Phase 9 gate

Move to bi-weekly optimization cadence (Phase 9) when:
- Week 1 elapsed without paused campaigns / broken tracking
- First client report sent
- At least one campaign has 15+ conversions (ready for bid strategy progression)
- Search terms cleaned, negatives applied, top-of-the-list keyword performance documented

Now the optimization machine runs. Phase 9.
