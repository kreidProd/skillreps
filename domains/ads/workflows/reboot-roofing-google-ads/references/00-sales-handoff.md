# Phase 0 — Post-Sale Setup (60-Minute Sprint)

The IGNITED call IS the kickoff. Contract gets signed live on the call (per [[feedback_walk_contract_live_dont_release]]). The moment Reid says goodbye to the prospect, this phase runs. Target completion: **60 minutes from end-of-call.**

No separate kickoff call. No "we'll be in touch." The next time the client hears from Reboot, it should be "your tracking is being installed and your campaigns will be live by [date]."

**Trigger:** Reid says "Just closed [Client]" / "Contract signed with [Client]" / "[Client] paid the deposit" / "Wrapping up the call with [Client]."

---

## The 60-minute sprint — in order

### 1. Capture the call data (10 min — do this first or it evaporates)

**Source of truth, in order:**
1. Granola / Fireflies transcript if recorded
2. Reid's call notes (paste them to the skill verbatim)
3. PandaDoc signed contract (terms, pricing, special clauses)
4. Reid's memory while it's fresh — record a 2-minute voice note if needed

**Paste raw input to the skill.** The skill extracts:
- Avg residential / commercial job value
- Close rate (booked → signed)
- Monthly retainer signed
- Ad spend committed
- Pilot/intro rate language if applicable
- Service area (city + radius if discussed)
- Multi-location detail
- Service mix % residential vs commercial
- Insurance vs retail split
- Current ad state (running / paused / never)
- Current CPL (their number)
- 10 Tracking Failures score from the Grind stage
- Manufacturer certifications mentioned
- Decision authority (owner alone / owner + spouse / partner)
- Owner's verbatim month-3 success language
- Sales process for new lead (how they handle calls/forms)
- Form response time mentioned
- Weekly job capacity mentioned

Skill outputs a structured intake summary + a flagged gap list. Phase 1 only runs if gaps exist.

### 2. Verify Zapier automations fired (2 min)

**Leadsie invite and welcome email are automated via Zapier.** Trigger = PandaDoc "document completed/signed". The moment the client signs, both fire.

**Your job in this step is verification, NOT sending.** Confirm:
- [ ] Leadsie invite hit the client's inbox (check the Leadsie dashboard for the new pending request, or ask the client to confirm receipt)
- [ ] Welcome email landed (check Reid's Gmail Sent folder for the auto-fired email, or check the Zapier run log for the success event)
- [ ] Zapier run status = success for the most recent PandaDoc completion event

**If either automation failed:**
- Open Zapier → run history → check the most recent task for the relevant Zap
- Common failures: PandaDoc webhook delay (5–10 min lag), email bounce (typo in PandaDoc contact field), Leadsie API throttle
- Fallback: send manually using the saved Gmail template + Leadsie manual invite link
- Log the failure in ClickUp on the client task with a note for the next Zap audit

**Permissions Leadsie should request:**
- Google Ads (Admin)
- Google Analytics 4 (Edit)
- Google Tag Manager (Publish)
- Google Business Profile (Manager)
- LSA (if active)

If the Zap requests fewer than these, audit the Zap configuration — missing permissions block the build.

No "we'll schedule a kickoff." There is no kickoff. The setup just happens.

### 3. ClickUp workspace setup (15 min)

Per `references/12-clickup-tracking.md`:
- Duplicate template list:
  - Tier 1 fix only → `TEMPLATE - Diagnostic Setup` (901324952625)
  - Tier 2 / Tier 3 / Rev share → `TEMPLATE - Retainer Management` (901324952634)
- Rename: `[Client] - [Template Name]`
- Populate custom fields from the captured call data (Owner Name, Phone, Email, City, State, Website, Notes pasted with call summary)
- Set due dates on the template's setup tasks (T+0 = today, T+5 = launch deadline)
- Move the original prospect task from Tier 1A/1B list → Signed Clients list (this is the billing record)
- Calling Status on the prospect task → no UUID needed, just update task status field to "closed" or equivalent
- Create the bi-weekly recurring task scheduled to start 2 weeks from launch date

### 4. Schedule the build (15 min)

Block calendar time for the actual ad work:
- T+0 to T+1: Wait for Leadsie access to land (verify within 24h or escalate)
- T+1 to T+2: GTM container + GA4 install (Phase 6)
- T+2 to T+3: Conversion actions + Enhanced Conversions + CallRail
- T+3 to T+4: Landing page deploy (Phase 7)
- T+4 to T+5: Campaign build (Phases 3–5) + verification
- T+5: Go-live (Phase 8)
- T+5 to T+12: Day-1 through Week-1 monitoring (Phase 8 continued)
- T+12: First bi-weekly recap to client
- T+30: First monthly performance report

If client says "hold off until X" — fine, but block the build window on the calendar so it doesn't slide indefinitely.

### 5. Run Phase 1 only if gaps exist (10 min)

Output of step 1 is a gap list. If the gap list is empty (rare — usually 2-4 items) → skip Phase 1 entirely and jump to Phase 2 (Pre-Launch Audit).

If gaps exist → fire ONE follow-up message to the client (email or SMS, whichever they prefer per call notes) asking only the missing items. Example:

```
Subject: Two quick items to finalize your setup

Hey [Owner],

Three quick things to lock in so I can have everything live by [date]:

1. Service radius — how many miles from [city] do you typically take jobs?
2. Manufacturer certifications — are you GAF Master Elite, Owens Corning Platinum, or anyone else?  (helps us put proof in your ads)
3. When someone fills out a form on your site, what's the typical time before someone calls them back?

Reply right here when you get a sec.

Reid
```

Never email 12 questions. Never schedule a meeting for this. Three items max, written, in their inbox.

---

## Output of Phase 0 — handoff brief

The brief is what Phase 2 uses as input.

```
## Post-Sale Setup Brief — [Client Name]
Date closed: [YYYY-MM-DD HH:MM]
Time to brief complete: [Nm — should be ≤ 60]

**Contract terms (from PandaDoc)**
- Tier: [1/2/3/RevShare]
- Monthly retainer: $___
- Ad spend committed: $___/month
- Pilot rate language: [yes — paste exact / no]
- Contract length minimum: [N] months
- Start date: [YYYY-MM-DD]
- Special clauses: [list anything non-standard]

**Captured from IGNITED call (verified by source)**
- Avg residential job value: $___ (source: [transcript timestamp / Reid's note])
- Avg commercial job value: $___ or N/A
- Close rate (booked → signed): ___%
- Current ad state: [running / paused / never]
- Current spend if running: $___/month | Current CPL: $___
- Service area: [city + radius if stated]
- Service mix: [X]% residential / [Y]% commercial
- Insurance vs retail: [X/Y if stated]
- Manufacturer certs: [list]
- 10 Tracking Failures score from Grind: ___ of 10 broken
- Decision authority: [owner alone / owner + spouse / partner]
- Owner's month-3 success language: "[verbatim quote]"
- Sales process for new lead: [summary if discussed]
- Form response time: [minutes if discussed]
- Weekly capacity: [jobs if discussed]

**Done (in the 60-min sprint)**
- Zapier verified — Leadsie invite fired: [yes/no, timestamp]
- Zapier verified — Welcome email fired: [yes/no, timestamp]
- (If Zap failed) Manual fallback sent: [N/A or timestamp]
- ClickUp template duplicated + populated: [link to new list]
- ClickUp due dates set: [yes/no]
- Moved to Signed Clients billing list: [yes/no]
- Build calendar blocked T+0 to T+5: [yes/no]

**Gaps for Phase 1 follow-up (limit to 3 items in client message)**
- [item 1]
- [item 2]
- [item 3]
- [more — but only ask 3, defer the rest to a later touch]

**Notes / risks**
- [anything unusual from the call worth flagging]
```

---

## Phase 0 → Phase 1 gate

Move to Phase 1 (Intake Reconciliation) only if gaps exist. Otherwise jump to Phase 2.

**Move to Phase 2 directly when:**
- Gap list from step 1 is empty (everything captured live on the call)
- Zapier-fired Leadsie + welcome email both verified delivered
- Leadsie access has landed in the Reboot Google Ads MCC
- ClickUp workspace populated
- Build calendar blocked

Most clients will move straight to Phase 2 if Reid runs a tight IGNITED call.
