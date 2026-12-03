---
name: "roofer-ads-kickoff"
description: "Start the Google Ads setup for a newly signed roofer: confirm the signature and setup fee, then run the 4-phase playbook (Intake, Plan, Build, Launch) with K's gates. Use on 'roofer signed', 'start ads for X'."
---

# Roofer Google Ads kickoff

Runs Reboot's signature-to-launch playbook for one roofer. This skill is the trigger and the runner. The doctrine lives in Notion, not here.

## Canon (read it every run, never from memory)

- Notion: "Roofing — Paid Search & Maps Advertising" (https://app.notion.com/p/409ae5de384381d8b857db835d120655). Sections: Setup: signature to launch, Rule book, Reference, Automate list.
- Notion: "How Google Ads works" for terms.
- Notion is reachable from K's Mac (multi-notion), not from cloud sessions. In the cloud, fall back to the Claude Doc copy https://claude.ai/artifact/6kv4nTgdKtbr6XVtxJcqxY and say you used the copy. If the two disagree, Notion wins.
- `roofing-ppc-ground-truth` before quoting any benchmark or writing insurance copy.
- `reboot-roofing-google-ads` only for RESCUE of an inherited account. Its build steps (IGNITED, PandaDoc, Zapier, ClickUp, 7 phases) are superseded by the Notion playbook.

## Step 0. The trigger gate

The playbook starts when BOTH are true:
1. Contract signed: check DocuSeal (search documents for the roofer) and show the completed date. A $1K territory deposit is NOT a signature.
2. Setup fee paid: K confirms it cleared. No connector shows payments, so ask once if it isn't in the thread.

If either is missing, stop and say which. Then pull the roofer's name, company, town, and the close call notes (Fathom) so nothing gets re-asked.

## Then run the phases in order

Follow the Notion playbook step by step. Each phase ends at its gate review table; nothing moves to the next phase until K approves the packet.

- **Phase 1 Intake and access (day 0).** Pre-fill the intake from public sources. Draft the intake email and the Leadsie link for K to approve before anything is sent. Advertiser verification and LSA verification start day 0. Open the Client Profile and the Supabase client record.
- **Phase 2 Plan.** Market class, town list, Keyword Planner pull (full output, CSV, date ranges), 100 gate, negatives, tree, budget table. Show all of it at the gate.
- **Phase 3 Build.** Part A tracking and test lead (test routes to K only, never a live roofer path without TEST and removal), Part B pages, Part C ads (hand-check every ad), Part D paused build, validate-only first, then read-back.
- **Phase 4 Launch.** Read-back diff since the Phase 3 sign-off. K writes go. Log the launch and forecast in Supabase change_log. Hand off to the COO.

Post a checklist of the four phases at the start and keep it current. Target: launch-ready 7 days after signature.

## Hard stops

- K approves every send, Ads write, CRM write and publish, in the owning thread. Once he approves, don't ask again.
- Ask every permission the run will need up front in one card, then finish and report once.
- Nothing is automated that hasn't run by hand on two roofers. As of 11-24 the playbook has not run end to end on any roofer; only the paused API build (Automate list #15) and the twice-weekly digest (#19) are built. Do the other steps by hand with Claude, and say so.
- After each gate and launch, propose the same-day lesson edit to the template, seed file, copy library or master negatives. K approves it.
- Never test on a live client account. Google validate-only runs are fine.