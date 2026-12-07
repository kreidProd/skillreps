---
name: ghl-workflow-automation
description: "Configure GoHighLevel workflows via browser automation."
version: 1.0.0
author: Hermes Agent
license: MIT
platforms: [macos]
metadata:
  hermes:
    tags: [ghl, gohighlevel, workflows, automation, browser, computer-use, crm]
    category: kreidprod
    related_skills: [computer-use]
---

# GHL Workflow Automation (browser-driven)

## When to Use

- Building, editing, verifying, or publishing a GoHighLevel workflow/automation
  (webhook triggers, conditions, actions, SMS, calendar sync).
- Adding nodes to the GHL workflow canvas, configuring an action panel, or
  diagnosing why a GHL workflow action won't save or populate.
- Any browser-driven GHL work in the workflow builder (API-driven GHL work
  routes elsewhere).

Use when building, editing, verifying, or publishing **GoHighLevel workflows**
(automations) via `computer_use` on the user's real Chrome session. Covers the
workflow canvas, action taxonomy, calendar prerequisites, and the AX-mode
quirks of GHL's React UI.

## Context

- GHL = Reboot Media's CRM of record. Reboot Media is a **sub-account** under
  Kendall's agency location; navigate via sidebar → Sub-Accounts → "Reboot Media".
- Sessions use Kendall's real Chrome (logged-in GHL), driven with `computer_use`
  on the workflow canvas. Never raise windows; background delivery only.
- Custom fields already in use: Contact `strategy_call_time` (text),
  `calendly_status` (text); Opportunity `call_date` (Date), `call_time` (text).
- Calendly webhook timestamps arrive as ISO 8601 UTC strings in
  `{{inboundWebhookRequest.payload.scheduled_event.start_time}}` / `.end_time`.

## Workflow canvas structure (verified pattern)

Typical "webhook → CRM" workflow layout on the canvas (each node is a UUID;
capture the AX tree to map edges, don't trust visual layout):

```
[Trigger: Inbound Webhook] → [Create contact] → [Condition]
  ├─ Booked branch (true) → [Update contact field] → [Create/update opportunity] → [+ add actions] → END
  └─ None branch (false)  → [Add Tag] → END
```

**Add nodes via the "+" button on the edge** between the node you want to extend
and its END — clicking "+" opens the Actions panel (right side, has a "Search
actions" text field). Search to narrow the action list; pick by exact name.

## Action taxonomy (critical — wrong action wastes a full session)

| You want | Use | NOT |
|---|---|---|
| Create a calendar appointment from contact + times | **"Book appointment"** (Communication category) — requires calendar, timezone, start datetime; duration comes from the calendar's service | "Create appointment / booking note" (Appointments category) — that action requires an existing **appointment ID** and only fails without appointment-based triggers |
| Update contact/opp fields | "Update contact field" / "Create/update opportunity" (verify pipeline + stage inside) | — |
| Text the contact | "Send SMS" (search "SMS" in the Actions panel — under Communication) — set MESSAGE; templates optional | — |

"Create/update opportunity" deprecation notice: GHL shows a banner that separate
Create/Update actions are coming — ignore, the combined action still works.

## Calendar prerequisite (blocker discovered 2026-08-13)

The **"Book appointment" action's CALENDAR dropdown shows "No Data"** when the
sub-account has **zero GHL calendars** — which is the default for a fresh
sub-account. The action is unusable until a calendar exists. Fix path:

1. Settings → Calendars → "New calendar" → choose **Personal booking**
   (one-on-one with a specific team member; NOT Round robin/Class/Collective).
2. Fill: calendar name (e.g. "Strategy Calls"), **Select team member**
   (requires staff users to exist in the sub-account — check Settings → My
   Staff if the dropdown is empty), meeting duration.
3. Custom URL auto-generates (`strategy-calls-xxxxx`). Confirm to create.
4. Optionally connect to Google Calendar under the calendar's Connections tab
   for full mirror.
5. Then re-open the workflow's Book appointment node — calendar selectable.
   Toggle **Override availability ON** when mirroring Calendly bookings
   (Calendly already validated availability; GHL's calendar must not refuse).

## AX-mode quirks (GHL's React UI vs cua-driver)

- **Custom dropdowns (team member, calendar select) are NOT AX-exposed.**
  They render as: label + tiny AXTextField (often 15px wide) + "loading"
  spinner + "Please Select"/static text. The static text is NOT AXPress-able
  (`suspected_noop`). Working method: `set_value` on the tiny AXTextField
  (it accepts search text), or wait for the option list to materialize as
  AX elements after the spinner clears. Long waits (10-20s) are normal —
  GHL's users/calendars APIs are slow.
- **Dropdown OPTIONS (once open) are AXStaticText — not AXPress-able.** The
  only working click is a System Events coordinate click:
  `osascript` in an atomic script that (1) `tell application "Google Chrome"
  to activate` + `set index of window id <id> to 1`, (2) verifies
  `name of first process whose frontmost is true` is "Google Chrome",
  (3) `click at {x, y}`. AX bounds may need the window's screen offset
  added (menu-bar/title-bar y); if a coordinate click misses, adjust by the
  window top y and re-capture to verify. Always re-capture after — the
  click is unverified.
- **Unconfigured action placeholders have NO AX element at all.** A node
  between two configured nodes that shows "Please select action" static
  text (and no AXButton) is an empty placeholder. Double-click at its
  position (System Events) to open the Actions panel — the picker lists
  "Recent actions" (e.g. "Book appointment Pin") you can AXPress directly.
- **React datetime fields REVERT raw `set_value`.** Setting the START DATE &
  TIME via `set_value` with `{{...}}` handlebars showed the value, then
  reverted on re-render. The working path: click the field → click its
  **Custom variable picker** button (AXButton at field's right edge) →
  drill the tree: Inbound Webhook Trigger → Payload → Scheduled Event →
  Start Time. The picker inserts the correct variable. A "Standard/Dynamic"
  mode toggle also lives next to the field — Standard for fixed values.
- **Team member / searchable fields: `set_value` shows the text but the
  selection needs commit.** Click the field → `set_value` → press Enter
  (System Events key code 36), or click the matching dropdown option.
  Chrome's **password AutoFill popup** overlays such fields and intercepts
  clicks — press Escape (key code 53) first to dismiss it.
- **"Save action" ≠ "Save workflow".** Each config panel has its own
  "Save action" button; the workflow header shows a separate
  "Save workflow button" that only appears when changes are pending.
  Click BOTH — node config then header save — and re-capture to confirm
  the header save button is gone.
- **Publish toggle: the checkbox value is NOT in the AX summary.** The
  "Draft"/"Publish" texts flanking the switch are static labels — only the
  switch position matters, and AX doesn't report it. If you toggle more
  than once (e.g. toggled + saved, then toggled again to test), the net
  state is ambiguous. Verify via the workflow LIST page status, or the
  user's visual check, rather than trusting a single toggle click.
- **Scroll is refused when Chrome owns many windows**
  (`ambiguous_window_target`) — workaround: click a field INSIDE the panel
  to focus its scroll container, then Page Down via System Events
  (key code 121).
- **Pixel-coordinate clicks may be refused** when ScreenCaptureKit consent is
  missing (captures return `width: 0, height: 0`). Element-index clicks and
  `set_value` still work fine via the AX tree — you can operate almost fully
  in this degraded mode. Use element indices, never coordinates, when captures
  show 0x0.
- **Keyboard events refused** (`same_pid_keyboard_ambiguity`) when Chrome has
  multiple windows — use exact element actions instead of key combos.
- **Element indices go stale the instant the user switches tabs.** If the
  active Chrome tab changes mid-task (user browsing elsewhere), the next click
  returns `element_outside_target_window` → re-capture before continuing.
- **User tab churn is survivable — don't stop the moment the tab changes.**
  Restore the GHL tab with AppleScript (`tell application "Google Chrome" to
  set active tab index of window id <id> to <n>` — list tabs by title first
  to find it), then re-capture. For System Events coordinate clicks, use ONE
  atomic osascript: activate → set window index 1 → verify frontmost is
  Google Chrome → click. If the frontmost check fails (user's app reclaimed
  focus), ABORT that attempt and retry — never click blind. Only hand back
  to the user after repeated frontmost failures indicate they're actively
  using another window.

## Procedure

1. Capture the canvas (`computer_use action=capture mode=ax`, pid/window_id of
   the GHL Chrome window). Map edges + node labels; verify existing nodes
   match spec before adding anything (Update field node, opportunity pipeline
   + stage, custom fields).
2. For each missing node: click "+" on the right edge → search actions →
   select exact action → fill fields (use webhook `{{...}}` variables in text
   fields — `set_value` accepts handlebars directly) → Save action.
3. Re-capture and read back every field value you set (set_value returns
   "unverified" by default — the AX read-back after re-capture is the proof).
4. Verify the full chain: trigger → condition branches → each action's config
   panel matches spec.
5. Publish only after the user approves (workflow header shows Draft/Publish
   toggle; list page shows overall status).

## Pitfalls

- Don't trust the Actions panel's first search hit — read the action's helper
  text before selecting (e.g. "Create appointment / booking note" helper
  explicitly says it needs appointment-based triggers).
- A workflow listed "Published" can still have Draft edits pending in the
  builder — check the builder header state before and after edits.
- **System-wide AX degradation (macOS): captures return 0 elements for EVERY
  app, and even `System Events` reports 0 windows for known-running apps
  (Chrome, Finder).** This is not a cua-driver bug — it's the macOS
  accessibility layer exhausting after long sessions of window/tab churn.
  Diagnosis: run `osascript -e 'tell application "System Events" to get
  count of windows of process "Finder"'` — if Finder also reports 0, it's
  system-level, and no amount of cua-driver retrying will help. Recovery
  observed: `hermes computer-use permissions grant` (relaunches the driver
  via LaunchServices, pops the permission dialog for the user to accept),
  then wait; it may take a few minutes and sometimes a second grant round.
  Do NOT burn turns re-capturing while the layer is down — either drive via
  AppleScript only, or hand back with a concrete ask.
- GHL date fields accept ISO UTC from webhooks but the UI preview shows
  `YYYY-MM-DD HH:MM:SS`; the text `strategy_call_time` field keeps the raw ISO
  string — that's per design (Date-only field, time in text).
- Never publish workflow changes without user sign-off; surfacing the
  verified node-by-node summary first is the expected pattern.

## Support files

- `references/calendly-contact-workflow.md` — the Calendly → Contact workflow
  spec, node map, and webhook field inventory.
