# Calendly → Contact Workflow (Reboot Media) — spec & node map

Session evidence 2026-08-13. Node IDs are the GHL canvas UUIDs (stable across
sessions until nodes are re-added). Verified on canvas 2026-08-13 (all nodes
configured + saved); publish toggle state was ambiguous at session end
(multiple toggle+save cycles — verify on the list page before trusting it).

## Goal

Auto-process Calendly bookings into Reboot Media's CRM:
1. Move booked calls to "Booked" opportunity stage
2. Populate call time/date fields on contact + opportunity
3. Sync to GHL calendar (Book appointment)
4. Send SMS confirmation (booked) + nudge (not booked, 3-hr wait)

## Node map (verified on canvas, all configured)

```
c2274e98  Trigger: Inbound Webhook (no filters)
  → 24ee8879  Create contact
    → 66ee3e8b  Condition: calendly_status = "active"
       ├─ TRUE (Booked branch):
       │   → 899313dd  Update contact field: strategy_call_time =
       │              {{inboundWebhookRequest.payload.scheduled_event.start_time}}
       │     → Create/update opportunity:
       │              pipeline "Roofers—Meta Funnel", stage "Booked",
       │              call_time = {{contact.strategy_call_time}},
       │              call_date populated (custom date from start_time)
       │       → d1f11ab5  Book appointment (Communication category):
       │              Title "Strategy Call", Calendar "Strategy Calls"
       │              (Id RBzSshsiU7B1LzKZ4toE), Timezone GMT-05:00
       │              US/Central (CDT), Start =
       │              {{inboundWebhookRequest.payload.scheduled_event.start_time}},
       │              Team member Kendall Reid
       │         → SMS confirmation:
       │              "Thanks for booking! Your strategy call with Reboot
       │              Media is confirmed for {{contact.strategy_call_time}}.
       │              We'll review your roofing business and map out next
       │              steps. Talk soon! - Kendall" (185 chars, 1 SMS)
       │           → END
       └─ FALSE (None branch):
           → 9bc0b2d1  Add Tag
             → 5bcc55d5  Wait: 3 hours ("For a set period of time",
                        Standard mode, unit Hours)
               → SMS nudge:
                    "Hey there! You started booking a strategy call with
                    Reboot Media but didn't finish. We help roofing companies
                    get more jobs from Google Ads — want us to hold a free
                    30-min spot for you? Reply YES and we'll get you on the
                    calendar." (230 chars, 44 words)
                 → END
```

## Custom fields in use

| Object | Field | Type | Source |
|---|---|---|---|
| Contact | `strategy_call_time` | text | webhook `scheduled_event.start_time` |
| Contact | `calendly_status` | text | webhook condition value |
| Opportunity | `call_date` | Date | derived from start_time |
| Opportunity | `call_time` | text | `{{contact.strategy_call_time}}` |

## Webhook variables available

- `{{inboundWebhookRequest.payload.scheduled_event.start_time}}` — ISO 8601 UTC
- `{{inboundWebhookRequest.payload.scheduled_event.end_time}}` — ISO 8601 UTC

## Calendar prerequisite (resolved)

The "Book appointment" CALENDAR dropdown showed "No Data" until a GHL
calendar existed in the sub-account. Created: **"Strategy Calls"** (Personal
booking, 30 min, Id `RBzSshsiU7B1LzKZ4toE`) after adding staff user Kendall
Reid (k.reid@rebootmedia.us, ACCOUNT-ADMIN) — the team-member dropdown is
empty until staff users exist. GHL auto-created "Kendall Reid's Personal
Calendar" (Id `xV7cPvPMPiyE1btSRe5q`) when the user was added. Google
Calendar connected to k.reid@rebootmedia.us (OAuth, synced).

## Configuration gotchas hit on 2026-08-13 (all resolved)

1. **Variable picker for datetime**: START DATE & TIME reverted raw set_value;
   used Custom variable picker button → Inbound Webhook Trigger → Payload →
   Scheduled Event → Start Time.
2. **Team member commit**: set_value + Enter (System Events key code 36);
   Escape first if Chrome's password AutoFill popup overlays the field.
3. **Wait action**: "For a set period of time" → Standard → time period "3"
   (typed, not set_value — numeric field) → unit dropdown → Hours.
4. **Publish ambiguity**: toggled + saved multiple times; the Draft/Publish
   labels are static, switch value not in AX summary. Final state UNVERIFIED.

## Environment notes

- Chrome window pid 17502 / window 42290 hosts the GHL session; element
  indices are only valid for the capture they came from.
- Tabs in window 1983502289 (AppleScript id): tab 3 = "Calendly → Contact"
  workflow canvas; user frequently switches to Siloh PR tabs mid-session —
  restore with `set active tab index of window id 1983502289 to 3`.
- Workflow canvas URL:
  `https://app.gohighlevel.com/v2/location/lmQGItcrgUwKXRtPAJpW/automation/workflow/d0b633af-5ced-47be-9e38-cbb84753ef47`
