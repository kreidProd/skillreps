# Phase R — Inherited Account Rescue

**When this track runs:** Reboot did NOT build the account. Spend is already live (or was recently). Someone else — a prior agency, a Smart Campaigns wizard, the owner's nephew — made every structural decision in the account, and nobody wrote down why.

**The governing difference from Greenfield:** In a Greenfield build, tracking is a gate you pass once and then trust. In an inherited account, **tracking is a thing that silently breaks mid-flight and keeps reporting green while it's broken.** Every assumption in Phases 0–8 that "we built it, so we know it works" is false here. You are doing forensics, not construction.

Source of truth for this file: the ADC Roofing (American Dream Construction) rescue, Jun–Jul 2026. Every failure mode below actually happened on that account.

---

## The prime directive

> **Do not optimize an account you have not inventoried.**

The single most expensive mistake in a rescue is jumping straight to bid/budget/keyword work because that's what "Google Ads management" feels like. On an inherited account, the constraint is almost never the thing you can see in the campaign table. It's a dead phone number, a sitelink pointing at a dead page, or a conversion action that has never fired and nobody noticed.

Run R1 → R6 in order. Each one gates the next. You do not touch bids until R2 passes.

---

## R1 — Inherit inventory (what do we actually own?)

**Job:** Write down everything you did not build, and mark who controls it. 30–45 minutes. Output goes in the client worklog (see R6).

Inventory these, and for each record **owner** (client / prior vendor / Reboot / Google system) and **can we change it? (Y/N)**:

| Asset | What to check | ADC failure mode |
|---|---|---|
| **Phone numbers** | Every number in ads, extensions, LSA, GBP, and on the LP. Who owns the tracking number? Is the forward target current? | An 844 tracking number owned by the prior vendor rang dead for **9 days**. Tap-to-call conversions kept counting the whole time, so every automated health check stayed green. |
| **Conversion actions** | Full list incl. system-created ones. Note `primary_for_goal`, status (Active / **Awaiting conversions** / Inactive), attribution model, count/value settings. | A Smart-Campaign-era conversion action was **system-locked** — visible, counting, and not editable. "Submit lead form" sat at *Awaiting conversions* (never fired a real one) while everyone assumed it worked. |
| **Tag stack** | GTM container ID, GA4 measurement ID, Ads conversion ID + label, who has publish rights on the container. | Container existed but Reboot did not have publish access until asked for it. |
| **Landing pages** | Every URL receiving ad traffic in the last 30 days — pull the Landing Pages report, not the ad final URLs. | Two live pages. Everyone believed there was one. See R4. |
| **Assets / extensions** | Sitelinks, callouts, snippets — **at BOTH account level and campaign level**. Account-level assets serve on campaigns that never opted into them. | 12 sitelinks found; 6 account-level ones were quietly routing paid clicks to a weak root page. Junk inherited from a template: "Loans Jupiter X Templates", "hello-world", a pesticides page. |
| **CRM / lead sink** | Where does a lead physically land? Who gets notified? Is there a workflow tag? | GHL. Needed a server-side merge of gclid/wbraid/gbraid into one field before offline upload was possible at all. |
| **Billing** | Payment method, autopay state, whose card. | — |
| **Negative keyword sets** | Shared sets vs campaign-level. Count them. | Shared set existed at 142 terms with no B2B exclusions; roofer-to-roofer B2B traffic was being paid for. |

**Gate to R2:** you can name, for every dollar of spend, which asset it flows through and who controls that asset.

---

## R2 — Conversion path liveness (end-to-end, not tag-level)

**Job:** Prove that a real human can complete each lead path *today* and that it produces a countable conversion. This is the check that would have caught the 844.

A tag firing is **not** proof. Tag Assistant confirms the browser sent the hit. It does not confirm the phone rings, the form emails anyone, or the lead lands in the CRM.

Run every path, physically:

1. **Phone — dial it.** From an outside line. Does a human or the answering system pick up? Is the forward target correct? Time-to-answer under 60s? Then confirm the click generated a conversion in the Ads UI within 3 hours.
2. **Form — submit it.** Use a real submission with a traceable marker (name it `TEST <date>`). Confirm: dataLayer event fires → conversion appears in Ads → lead appears in the CRM → notification reaches the human who is supposed to call it.
3. **Booking / calendar path** — same, end to end.
4. **Calculator / quote tool / any secondary CTA** — if it can produce a lead, it is a conversion path. Inventory it and decide whether it's Primary, Secondary, or off.
5. **Click-to-call on the LP** (distinct from the ad extension — different tag, often missed).

**The liveness heuristic that replaces "0 conversions in 7 days = broken tag":**

> A conversion action that is **counting** tells you nothing. Ask instead: *when did a human last confirm they received a lead from this path?* If the answer is more than 7 days ago, the path is UNVERIFIED, regardless of what the conversion column says.

Log the date of every successful end-to-end test in the worklog. That date, not the conversion count, is the health signal.

**Gate to R3:** every live conversion path has a verification date inside the last 7 days, or is paused.

---

## R3 — Auction diagnosis (is it budget or is it rank?)

**Job:** One query settles what's actually constraining delivery. Do this before touching bids, budget, or keywords.

Pull, for the last 7 and last 30 days, per campaign:

- `search_impression_share`
- `search_rank_lost_impression_share`
- `search_budget_lost_impression_share`

Read it:

| Pattern | Meaning | Move |
|---|---|---|
| Lost-to-**budget** high | You are capped. Money is the constraint. | Raise budget, or raise tCPA if Smart Bidding is throttling. |
| Lost-to-**rank** high, lost-to-budget ~0 | **Ad Rank is the constraint. More budget does nothing.** | Go to R4 — this is a Quality Score / landing page problem, not a money problem. |

ADC: IS 17.9% → 15.0%, lost-to-rank 74.8% → **85.0%**, lost-to-budget 7.3% → **0.0%**. Budget was not the constraint and never had been. Raising it would have burned cash on the same losing auctions.

**Then decompose Quality Score.** Pull per keyword: `quality_score`, `creative_quality_score` (Ad Relevance), `search_predicted_ctr` (Expected CTR), `post_click_quality_score` (LP Experience). The *component pattern* is the diagnosis:

- Ad Relevance below avg → ad copy doesn't match keyword intent. Fix RSAs / tighten ad groups.
- Expected CTR below avg → position history + weak copy. Often self-reinforcing with low IS.
- **LP Experience below avg → the page, its speed, or its domain.** See R4.

ADC's pattern was consistent across every scored keyword: Ad Relevance ABOVE avg, Expected CTR BELOW, LP Experience BELOW. That points at the page, not the copy.

**API caveat — say this out loud so nobody wastes an hour:** named competitor domains in **Auction Insights are UI/CSV only. They are NOT exposed via the Google Ads API.** If Reid wants competitor names, he exports the CSV from the UI and pastes it. Do not promise to pull it programmatically.

**QS lags.** After a fix, Quality Score recomputes over **1–2 weeks**. Do not re-diagnose at day 3 and conclude the fix failed.

**Gate to R4:** you have named the constraint (budget vs rank) and, if rank, which QS component is dragging.

---

## R4 — Landing page routing and reality

**Job:** Every paid click lands where you think it lands, and there is exactly one live page per campaign intent.

**Rule: one live landing page per campaign intent.** Two pages split conversion data, halve the signal Smart Bidding learns from, and guarantee one of them is stale.

Find the split — do NOT trust ad final URLs:

1. Pull the **Landing Pages report** (`landing_page_view`) for 30 days. Any URL with impressions is live traffic, whatever the ads say.
2. If a second URL appears, the leak is almost always **assets**: sitelinks, callouts, or an image extension. Check **account-level assets** — they serve on campaigns that never opted in, and campaign-level assets override them.
3. Fix by creating campaign-level overrides pointing at the correct page, then clean the account-level junk.

ADC: the ads pointed at the offer page; 6 account-level sitelinks were sending clicks to the weak root. That's where the "mystery" 30-day metrics on page two came from.

**Subdomain reality.** A thin subdomain (`offer.client.com`) carries none of the root domain's history. If LP Experience is below average and the page is *well built* — matched H1, above-fold form, click-to-call, mobile viewport, trust stack — the ding is likely **speed or domain thinness**, not copy. Two options:

- Speed-optimize the subdomain, or
- **Migrate to the main site** to inherit domain strength.

**Migration is gated on a full tag test, not on enthusiasm.** Before repointing anything, verify on the destination page: GTM container loads, GA4 config fires, Ads conversion tag fires with correct ID+label, form submit pushes the dataLayer event, click-to-call fires, gclid/wbraid persists into the CRM field, and a test lead lands in the CRM. All seven. Then repoint **ad final URLs AND every sitelink in the same change window** — a partial migration recreates the exact two-page split you just fixed.

**Gate to R5:** Landing Pages report shows one URL per campaign intent, and the 7-point test passed on it.

---

## R5 — Click-ID capture and offline conversion reality

**Job:** Determine whether closed-won revenue can ever get back into Google Ads. Usually the answer starts as "no."

Offline conversion upload requires a stored **gclid** (or `wbraid` / `gbraid` for iOS app/web journeys) captured at lead creation and persisted on the CRM record. If the CRM never captured it, **that revenue can never be uploaded.** Not "hard" — impossible. There is no retroactive fix.

Check, in order:

1. Does the LP capture `gclid` / `wbraid` / `gbraid` from the URL into a hidden field?
2. Does the CRM **store** it on the contact/opportunity record (one merged field is cleanest — GHL needs a server-side merge of all three into a single `google_click_id`)?
3. Is there an upload path (native connector, Zapier→API, or manual CSV)?
4. Is there a **conversion action of type upload** configured to receive it?

ADC: a ~$20K closed job could not be uploaded because no click ID was captured at lead creation. That single miss is why Smart Bidding was optimizing toward cheap form fills instead of closed jobs.

**Also check attribution model.** If nearly every converting journey is single-interaction, Data-Driven Attribution buys you very little — it's a low-priority change, not a fix. Don't sell it as one.

**Gate to R6:** click-ID capture is either working or explicitly logged as a known, dated gap with a fix owner.

---

## R6 — Stabilize, log, and decide

**Job:** Convert the rescue into a system, and make a renewal-grade call.

**The worklog is the deliverable.** One markdown file per client, appended chronologically, never rewritten. ClickUp tracks *tasks*; the worklog holds *reasoning* — what you found, what you changed, what you expected, what actually happened. On a rescue this file is more valuable than the account itself, because it's the only record of why the inherited setup was the way it was.

Every worklog entry:

```
### YYYY-MM-DD — <short title>
**Found:** <observed state, with numbers>
**Changed:** <exact action + IDs>
**Expected:** <what should move, and by when>
**Verify on:** <date>
```

Append-only. Keep a STATUS NOW header at the top with current tCPA, budget, live LP, and open P0s.

**Then make the call.** A rescue ends in one of three places, and you state which:

- **Stabilized** — constraint identified and fixed, verification dates current, leads flowing. Move to Phase 9 (bi-weekly) as a normal account.
- **Still constrained** — the fix is in but QS/IS hasn't recomputed. Name the date you re-check. Do not re-diagnose early.
- **Structurally unfixable at this spend** — below the $3K floor, or the client controls an asset they won't release (phone number, site access, CRM). Say so plainly and price accordingly or exit.

---

## Rescue-specific hard rules

- **R-1. Assume nothing you didn't build works.** Verify, with a date, or treat it as broken.
- **R-2. A counting conversion action is not a working lead path.** Dial the phone. Submit the form.
- **R-3. Diagnose rank-vs-budget before spending a dollar more.** More budget cannot fix an Ad Rank problem.
- **R-4. One live landing page per campaign intent.** Check the Landing Pages report, not the ads.
- **R-5. Account-level assets are guilty until proven innocent.** They serve where you didn't opt in.
- **R-6. Repoint ads and sitelinks in the same change window.** Never one without the other.
- **R-7. No click ID at lead creation = that revenue is permanently unattributable.** Fix capture before chasing upload tooling.
- **R-8. QS recomputes over 1–2 weeks.** Set a verify date; don't panic at day 3.
- **R-9. Competitor names in Auction Insights are UI/CSV only.** Never promise an API pull.
- **R-10. Log every finding in the client worklog the same session you find it.** Un-logged forensics evaporate.

---

## Rescue output format

```
## Rescue R[n] — [Client]

**Constraint:** [budget / rank / tracking / routing / click-ID — one line]

**Verified live (date):**
[each conversion path + last confirmed human receipt]

**Found:**
[observed state with numbers]

**Changed:**
[exact actions + resource IDs]

**Verify on:** [date]

**Worklog:** [appended Y/N]
```
