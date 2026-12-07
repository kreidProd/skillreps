---
name: meeting-sync
description: Pull finished meetings from Granola or Fathom (Pocket later) and file them into Kendall's per-venture systems — Notion canon, People Ledger, Linear/ClickUp tasks, Review Queue, Slack receipts — via the Jev meeting pipeline. Use when Kendall says "pull from Granola", "process my meetings", "sync Fathom", "file that call", "run the meeting pipeline", or names a specific meeting to process. Also use to dry-run or explain what a meeting would route to.
version: 1.0.0
---

# meeting-sync

The procedure lives in the pipeline repo; this skill just points at it and scopes the run.
Read both files before doing anything:

- `~/dev/jev-meetings/PIPELINE.md` — the step-by-step (ingest → normalize → classify venture with Jev → extract → people → write + verify → receipt → close). Follow it exactly.
- `~/dev/jev-meetings/routing.yaml` — every destination id, confidence bands (auto > 0.60, review 0.40–0.60, drop < 0.40), receipt channels, `mode`.

## Scope the run from what Kendall said

| Kendall says | Run |
|---|---|
| "pull from Granola" | Granola only, unprocessed meetings (last 30 days, not in `state/processed.json` `done`) |
| "pull from Fathom" | Fathom only, `created_after` = cursor |
| "process my meetings" / no source | both sources |
| names a meeting ("the ADC call", "today's sprint") | find that one meeting, process only it — even if already in `done` (re-process = revise in place, never duplicate) |
| "dry run" / "what would this do" | treat as `mode: DRY_RUN` for this run regardless of routing.yaml |

Default batch cap is `max_meetings_per_run`; if more are waiting, say how many are left.

## Non-negotiables (from PIPELINE.md, repeated because they're the ones that bite)

- Classify venture before any write. Never route one venture's content into another's Notion/Linear/ClickUp/Slack, even as a fallback — report the gap instead.
- No meeting pages in Notion. Revise the existing canon page in place. Contradicts existing canon → Review Queue `NEEDS_DECISION`, never overwrite.
- Re-read every write; unverified = failed.
- Update `state/processed.json` and write `runs/<UTC-ts>.md` so scheduled runs don't redo the work.

## Report back

One short block per venture: status (SUCCESS / REVIEW REQUIRED / PARTIAL / FAILED), what was written with links, what went to the Review Queue, failures with reasons. Send the Slack receipts per `routing.yaml`.

## Known gotchas

- Jev call needs Bash `allowed_domains: ["api.typesafe.ai"]` if sandboxed; blanket `UNDECIDED 0.00` = Jev unreachable → review band.
- Keep Kendall's own emails out of the Jev situation text (his rebootmedia.us address skews everything to Reboot).
- Reboot Slack bot can't DM user ids — receipts go to channel `#jev-note` (C0C49CW7PQS); Personal to HQ `#jev-receipts`; Siloh is a self-DM via user token.
- Granola notes list only Kendall as participant — expect people to land in review unless an email/company is in the notes.
- ClickUp: pick the "Sprint N (m/d - m/d)" list in Reboot Media → Work Week covering today.
