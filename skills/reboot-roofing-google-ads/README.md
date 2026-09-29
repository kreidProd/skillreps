# Reboot Roofing Google Ads Skill

A Claude skill for running end-to-end Google Ads for residential and commercial roofing contractors, built specifically for Reboot Media operations.

**Author:** K Reid (Kendall Reid) / Reboot Media LLC
**Created:** 2026-05-28
**Audience:** Reid, future Reboot Media VAs, future Reboot Media operators

---

## What this skill does

**Activates the moment a contract is signed on an IGNITED sales call.** Walks Reid (or any Reboot operator) through every phase of post-close delivery — 60-minute setup sprint, optional intake gap-fill, pre-launch audit, build, launch, ongoing bi-weekly optimization — without him having to remember what step is next or recompute the playbook.

The IGNITED diagnostic call captures everything needed for the build (job value, close rate, ad spend, tracking state, decision authority, owner's goal language). This skill picks up there. **No separate kickoff meeting. No re-asking what the call already covered.**

Every output is structured, ClickUp-integrated, Reboot-branded, and economically scoped to residential vs commercial separately.

---

## How to invoke it

The skill auto-triggers on phrases like:

- "Just closed [client]" / "Contract signed with [client]" / "[client] paid the deposit"
- "Set up Google Ads for [client]"
- "Audit [client's] ad account"
- "Build the campaign for [client]"
- "What's the bi-weekly cadence for [client]"
- "Write the launch checklist for [client]"
- Any mention of Reboot's current prospects (Casa Roofing, All Star Sheet Metal, MidCities, Armament Coatings, etc.) in a Google Ads context

It will NOT trigger for pre-close sales work (use IGNITED), non-roofing verticals, or non-paid-ads work.

---

## File structure

```
reboot-roofing-google-ads/
├── SKILL.md                              # Main router with phase map
├── README.md                             # This file
├── references/
│   ├── 00-sales-handoff.md              # Phase 0 — 60-min post-close sprint
│   ├── 01-grill-discovery.md            # Phase 1 — intake reconciliation (optional, gaps only)
│   ├── 02-prelaunch-audit.md            # Phase 2 — Tracking Verification Report
│   ├── 03-campaign-architecture.md      # Phase 3 — LSA → Search → PMax structure
│   ├── 04-keywords-bidding.md           # Phase 4 — keywords + match types + bidding
│   ├── 05-ad-copy-extensions.md         # Phase 5 — RSAs + sitelinks + callouts
│   ├── 06-tracking-setup.md             # Phase 6 — GTM, GA4, Enhanced Conversions
│   ├── 07-landing-page-checklist.md     # Phase 7 — LP requirements
│   ├── 08-launch-day.md                 # Phase 8 — pre-flight + day 1 + week 1
│   ├── 09-biweekly-optimization.md      # Phase 9 — ongoing cadence
│   ├── 10-residential-vs-commercial.md  # Context overlay for commercial work
│   ├── 11-benchmarks-2026.md            # 2026 CPC/CPL/CVR by metro
│   ├── 12-clickup-tracking.md           # PM integration with Reid's workspace
│   └── 13-naming-conventions.md         # Reboot naming standard
└── assets/
    ├── tracking-impact-calculator.html  # The interactive ROI calc for client demos
    ├── negative-keywords-starter.txt    # 100+ negatives to apply at account level
    ├── biweekly-checklist.md            # Operator checklist for each cycle
    └── monthly-report-template.md       # Client-facing monthly report template
```

---

## How to use

### Default flow — the 60-minute post-close sprint:

1. **End of IGNITED call → "Just closed [Client]"** → Phase 0 kicks in: skill asks Reid to paste call notes / Granola transcript / PandaDoc terms, then extracts the build inputs, sends Leadsie + welcome email, spins up ClickUp, blocks build calendar, identifies any gaps. **Target: 60 min from end-of-call.**
2. **If gaps exist → "Send gap-fill"** → Phase 1: ONE message to client, 3 items max, written (no meeting). Most clients reply in 24h.
3. **Once gaps filled (or zero gaps) → "Audit their setup"** → Phase 2 — Tracking Verification Report against the 10 Failures.
4. **After audit → "Build the campaign"** → Phases 3–7 in sequence (architecture → keywords → copy → tracking → LP).
5. **After build → "Launch checklist"** → Phase 8 — pre-flight, day 1, week 1.
6. **Going forward → "Bi-weekly check-in"** → Phase 9 forever.

### As targeted work (any single phase):

- "What's the LP requirements for a commercial roofer" → Phase 7 + Phase 10
- "Pull the 2026 CPL for Phoenix" → Phase 11
- "What's the naming convention" → Phase 13

---

## Hard rules baked into the skill

These will be enforced automatically; the skill will push back if Reid tries to violate them:

1. 60-minute post-close sprint — no "I'll get to it tomorrow"
2. No kickoff call ever — IGNITED was the kickoff
3. Never re-ask what IGNITED captured — pull from call notes / Granola / PandaDoc
4. $3K/month ad spend floor
5. Tracking verified live before any campaign goes live
6. Enhanced Conversions required, not optional
7. Residential ≠ commercial — never blended
8. Never Broad Match without Smart Bidding
9. No PMax until Search has 30+ conversions
10. LSA is priority #1 where available
11. Quote bids from data, not vibes
12. CTR < 1% → kill the asset
13. One client report per month, plain English, revenue-led
14. Gap-fill messages max 3 items — never email 12 questions post-close

---

## Update cadence

- **Quarterly:** refresh `11-benchmarks-2026.md` with new industry data + Reboot internal blended numbers
- **As Reid hits new playbook situations:** add a new section to the relevant reference file; update this README
- **As Google adds/changes features:** check Phase 5 (assets), Phase 6 (tracking), Phase 8 (launch flow) for outdated guidance

---

## Dependencies

- `adspirer-ads-agent:keyword-research` — pulls live CPC/volume data when quoting (use in Phase 4)
- `adspirer-ads-agent:campaign-performance` — post-launch analysis support (use in Phase 9)
- `docx` — for client-facing Tracking Verification Reports and monthly performance reports
- ClickUp MCP — for all client workspace setup and ongoing logging
- Web search — for current 2026+ industry benchmarks

---

## What this skill deliberately does NOT cover

- Meta / Facebook Ads (separate skill if/when Reboot expands beyond Google)
- SEO (use `searchfit-seo:*` skills)
- Brand voice / messaging (use `brand-voice:*` skills)
- Sales call grading (use Reid's existing IGNITED framework playbook)
- Cold outreach scripts (separate Carol VA materials)

Stay narrow. Roofing Google Ads only. Depth beats breadth.

---

## Hesitation is death. Execute.
