---
name: reboot-call-prep
description: Reboot Media's official sales call prep workflow using the IGNITED framework (Initiate, Gauge, Nurture, Illustrate, Turn, Extract, Decide). Use this skill whenever the user asks to "prep me for my call with [prospect]", "build a call prep", "diagnostic prep", "sales call prep", "prep me for [name/company]", "build a game plan for [prospect]", or mentions a prospect's name in the context of an upcoming Reboot Media diagnostic, discovery, or sales call. Also triggers on "prep my day", grading a recorded call, building game plans for roofing prospects, or working with prospects from Close CRM. Pulls Close + ClickUp data, audits the prospect's website, classifies tier (1A / 1B / 2 / 3), diagnoses mental state, then builds a stage-by-stage game plan using the right IGNITED tier master. The output is a printable HTML game plan saved to the client's folder.
---

# Reboot Media — IGNITED Call Prep

Reboot Media is a Google Ads agency for roofing contractors. **IGNITED** is the only sales framework used. Every diagnostic, discovery, or closing call runs through these seven stages, with tier-specific moves layered on top.

This skill encodes the full prep workflow — from "I have a call with X tomorrow" through a printable game plan tailored to that prospect's tier, mental state, and stated goals.

## The seven stages

| Letter | Stage | What gets installed |
|---|---|---|
| **I** | Initiate | Frame control (peer + diagnostic + specialist) |
| **G** | Gauge | Pain (flag), Desire, Money, Support |
| **N** | Nurture (Tier 2) / Notice (Tier 1A) | Pain (full), Doubt, Cost |
| **I** | Illustrate | Desire (ROI), Trust in Method |
| **T** | Turn | Trust in You, Company, Method (3 Pillars + Dual Offer) |
| **E** | Extract | Rebuild the missing belief + rev share pivot if needed |
| **D** | Decide | All 7 installed, temp check, investment drop, collect payment |

Target call length: **17–22 minutes** depending on tier. Past 25 minutes = lost frame.

## Tier selection — do this FIRST

The framework changes substantially by tier. Pick the right one before drafting anything.

| Tier | Buyer profile | Key adaptations | Reference file |
|---|---|---|---|
| **1A** | Currently running Google Ads, no conversion tracking | Problems-First syntax · Screen share REQUIRED · "Notice" replaces "Nurture" · Lead with $2,500 fix offer | `references/tier-1a.md` |
| **1B** | Ran Google Ads in last 12 mo, paused, no tracking, blames the ads | Problems-First + Doubt repair · "Why this time is different" · Past-tense regret math | `references/tier-1b.md` |
| **2** | Never ran Google Ads. Built on referrals | Goals-First syntax · NO screen share lead · Education-based authority · Early Qualifier · Label Bridge ("depends on luck not a system") · Fix is baseline, retainer is the ask | `references/tier-2.md` |
| **3** | Established + already running ads + decent tracking | (Not yet codified — escalate to user if encountered) | — |

**Decision tree:**
- Currently running ads + no tracking → **1A**
- Past ads + paused + no tracking → **1B**
- Never ran ads (or just had a website / Google Business Profile, no real campaign) → **2**
- Watch for tier-drift: a Tier-2-labeled prospect who admits running real ads in the past should be re-routed to 1B mid-call (or with a 1B doubt-repair sidebar baked in).

Read the tier reference file **before drafting the prep doc**. Each one contains the stage-by-stage script bank, mental state map, objection cards, and pricing scaffolding specific to that tier.

## The 5-step prep workflow

When the user names a prospect or asks for a call prep, run this sequence:

### Step 1 — Pull prospect context

Use whatever CRMs and tools are connected:

- **Close CRM** (`mcp__685fe7ec...__lead_search` or `__search`) — pull lead record, status, activity history, notes, and crucially any call recordings or transcripts from prior touchpoints (cold call, booking call, demo).
- **ClickUp** (`mcp__aa65070c...__clickup_search`) — pull prospect task, custom fields (review count, tier label if present, city/state).
- If a recent inbound or booking call exists in Close, **transcribe it** via `mcp__gemini-transcribe__gemini_transcribe_audio_url` to extract verbatim prospect language. Their own words become ammo at every later stage.

See `references/data-sources.md` for the exact patterns — including how to extract a signed S3 URL from a Close call recording (Close uses session cookies; you need to follow redirects via the Chrome MCP).

### Step 2 — Audit the website

Run a quick live audit on the prospect's site to map their tracking gap. This determines tier and gives you concrete, visual proof to point at on the call.

```bash
curl -sL -A "Mozilla/5.0" https://<their-site> -o /tmp/site.html
grep -oE "GTM-[A-Z0-9]+" /tmp/site.html | sort -u            # GTM container
grep -oE "G-[A-Z0-9]{6,12}" /tmp/site.html | sort -u         # GA4
grep -oE "AW-[0-9]+" /tmp/site.html | sort -u                # Google Ads conversion ID
grep -c "facebook.net.*fbevents" /tmp/site.html              # Meta Pixel
grep -c "<form " /tmp/site.html                              # Form tags
grep -ocE 'tel:[+0-9-]+' /tmp/site.html                      # Click-to-call
```

Document what's present and what's missing in a small table for the prep doc. The **missing Google Ads conversion ID** is the kill shot for Tier 1A and the most common gap for Tier 2 (their site has analytics installed but no real campaign infrastructure).

### Step 3 — Diagnose tier + mental state

Cross-reference what you found in Steps 1–2 with the tier criteria above. Then pick the mental state:

- **Tier 1A** → States A, B, C, D (see `references/tier-1a.md`)
- **Tier 1B** → States A, B, C, D (see `references/tier-1b.md`)
- **Tier 2** → States A (Curious-Open), B (Referrals Work Fine), C (Want to Grow), D (Skeptical of Digital) — see `references/tier-2.md`

State diagnosis informs the path bias (retainer vs rev share), the discovery emphasis, and the close style.

### Step 4 — Build the prep doc

Use the tier reference file's structure. The prep doc is an HTML file with the following sections:

1. **Hero** — name, company, market, tier, mental state, call time
2. **THE ONE THING** — the single sentence that defines the whole call
3. **Pre-installed frames** — any callback frames from prior touchpoints (e.g., booking call) that the prospect already agreed to
4. **Snapshot** — owner, market, stated growth focus, current state, budget signal, diagnostic time
5. **Booking call intel** (if applicable) — verbatim quotes from prior calls
6. **Website audit** — present-vs-missing table (in pocket for Tier 2; lead with it for Tier 1A)
7. **Mental state read** — primary state + backups
8. **Stage-by-stage game plan** — IGNITED stages with scripts adapted to this prospect
9. **Prospect-specific landmines**
10. **Pre-call checklist**
11. **10 killer rules** (from the relevant tier master)

Save to `/reboot/clients/<Client Name>/diagnostic-prep-<contact-firstname>-<YYYY-MM-DD>.html`.

If the client folder doesn't exist, create it. Follow the existing naming convention (lowercase, hyphen-separated) seen in folders like `Casa Roofing`, `ADC Roofing`, etc.

Always use **light mode** for the HTML (white/cream backgrounds). See `references/output-format.md` for the visual aesthetic conventions and a working starter template.

### Step 5 — Update Close + ClickUp + present

- Add a comment to the ClickUp task noting the prep is built and what was found in the audit
- (Optional) Add a note to the Close lead pointing at the prep doc
- Present the file to the user with `mcp__cowork__present_files`
- Brief them in chat on: (a) tier diagnosis, (b) mental state read, (c) any landmines specific to this prospect, (d) what was preserved or changed from prior prep docs if rebuilding

## Voice — ALWAYS draft scripts in Reid's voice

**Before writing a single script block for any prep doc, read `references/reid-voice.md`.**

The master IGNITED framework files render scripts in clean, grammatically-correct English. **That voice does not match how Reid talks on the phone.** Scripts rendered in coach voice get read as "salesman energy" and lose frame in the first 30 seconds.

The short version of the voice rules:

1. **Peer cadence, not seller cadence.** "What's good, man" not "Appreciate your time." Address by first name freely.
2. **Premise + forced binary.** State the premise as fact, force the prospect to pick one of two answers. Example from the canonical cold-call: *"You a real business. And the next 60 days, did they book that for you or you just out here hoping?"*
3. **Reframe-as-curiosity.** Push back as a question, not a statement. *"Why you waiting till the storm hit?"* instead of *"You shouldn't wait."*
4. **Vernacular grammar.** "You a real business" not "Are you." "Them 10 repeats" not "those." Drop articles and contractions to match the prospect's register. Not lazy — deliberate.
5. **Active listening tells.** "I'm following" / "got it" / "yeah, man" — short phrases that signal listening without interrupting.

**Banned phrases (always strip from scripts):** "appreciate your time," "comfortably invest," "ballpark," "circle back," "touch base," "I'd love to," "would you be open to," "does that resonate," "I just want to flag."

**Match the prospect's register.** Reid's default is Southern / vernacular cadence (his roofing audience). For a more formal prospect (commercial property manager, credentialed buyer), Reid tightens grammar — still no softeners, still premise+binary, but cleaner. Reid never goes MORE formal than the prospect.

The full voice playbook with stage-by-stage examples is in `references/reid-voice.md`. Read it first when generating any new prep doc.

## Critical behavioral rules (corrections from Reid)

These override the master framework files where they conflict. Read them before drafting any prep:

1. **Rev share is $1,000 setup + 10% on CRM-verified closes. NO auto-convert to retainer.** The IGNITED-2 master says auto-convert at month 4 OR $50K cumulative revenue — that is **wrong**. Reid does not enforce that. The permanent rev share is the deliberate trade Reid makes. If the client wants to flip to a flat retainer later, that's their call to initiate. Never volunteer or anchor an auto-convert trigger on the call.

2. **Fix is baseline, retainer is the ASK, rev share is a PIVOT in Extract — not a lead offer.** Pitch the $6K/mo retainer in Turn with full conviction. Pre-offering rev share alongside the retainer signals you don't believe in your own retainer. Damages Trust in You.

3. **Diagnostic = sales call = first real conversation.** Do not say "last time we talked" unless there was a real prior conversation. Build rapport before grind, even for Tier 1A/1B.

4. **No third-person name-drops.** Reid speaks in first person on his own calls; Carol (VA) must not say "Reid" on her cold calls — first-person ("I could show you") keeps the specialist frame.

5. **"Why does that matter to you?" replaces "does that make sense?"** at every tie-down for Tier 2. Forces the prospect to verbalize understanding instead of nodding along. They sell themselves.

6. **Make them say the math back.** After delivering the three-number pitch in Illustrate, ask the prospect to repeat the revenue figure. Trust in Method that they install on themselves doesn't unravel under pressure.

7. **Reference the prospect's emotional Desired State at every objection in Extract.** Always use their verbatim words from Gauge ("earlier you said [their exact phrase] would mean [their personal answer] — has that changed?").

8. **Three numbers MAX in Illustrate.** Jobs, job value, total revenue. If they can't repeat it to their wife tonight, simplify.

9. **Never end the call without payment OR a booked follow-up.** "I'll call you when I'm ready" = dead lead. Minimum fallback: "Monday at 10 or Tuesday at 2?"

10. **Tier 2 = never ran ads, period.** No 2A/2B framework split. Don't invent variants.

11. **Don't critique the prospect's existing creative or current marketing.** If they show pride in their graphics, reviews, brand, or referral engine — compliment ONCE, then pivot. Attacking what they built loses frame.

12. **"Position in the market" and "gold bar vs gold nugget" are Reid's signature opportunity-cost frames.** When they show up in prior call transcripts, call them back verbatim in Initiate.

13. **HTML output is always light mode.** White or cream backgrounds, dark text. Never dark mode for these documents.

14. **Roofing CPCs:** residential ~$10.70 (national avg), Houston/commercial $14–$22+, emergency keywords on the high end. Don't quote $10.70 in commercial-heavy markets.

15. **Conversion / close rate baseline numbers:** Before (no system) — 3.7% CVR, 25% close, 25% close rate. After (IGNITED infra) — 7% CVR (residential) or 9% CVR (commercial), 30% close. These are average-case, not best-case.

## Where to read more

The tier reference files are short, focused playbooks. Read the one that matches the prospect:

- **`references/reid-voice.md` — ★ READ FIRST. The voice every script must be written in. Peer cadence, premise+binary, vernacular grammar, no softeners. Banned-phrase list.**
- `references/tier-1a.md` — Currently running ads. "Notice" stage. $2,500 fix lead offer. Screen-share required.
- `references/tier-1b.md` — Past ads paused. Doubt repair. "Why this time is different."
- `references/tier-2.md` — Never ran ads. Goals-First. Early Qualifier. Label Bridge. Fix is baseline.
- `references/shared-moves.md` — Rev share guardrails. The 10 Killer Rules. Hormozi Value Equation framing. Voss techniques (mirror, label, accusation audit). 7 Beliefs map.
- `references/data-sources.md` — Close CRM patterns, ClickUp queries, website audit, Close call recording extraction via Chrome.
- `references/output-format.md` — File naming, folder structure, visual aesthetic conventions, starter HTML template.

The full master framework files for each tier are in `assets/`:

- `assets/IGNITED-1A-Master-Framework.html`
- `assets/IGNITED-1B-Master-Framework.html`
- `assets/IGNITED-2-Master-Framework.html`
- `assets/ad-spend-calculator.html` (interactive ROI calculator, light mode, commercial/residential and retainer/rev-share toggles)

Open the relevant master file in a browser when you want to see the full interactive playbook with all the script blocks, decision trees, and visual aids. Read the file with the `Read` tool when you need to pull a specific passage into the prep doc.
