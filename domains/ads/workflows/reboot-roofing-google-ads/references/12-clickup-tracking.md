# Phase 12 — ClickUp Tracking Integration

The skill writes everything to ClickUp. No work happens off-system. This file is the wiring diagram — list IDs, custom field UUIDs, status UUIDs, template flows.

---

## Workspace map (Reid's existing structure)

| Space | ID | Used for |
|---|---|---|
| Sparta (Sales Blitz) | 90137702698 | Prospect pipeline pre-close |
| Inner Circle | 90137719759 | Course notes, ops, billing |
| Reboot Media | 901313038426 | **Client delivery — this is where Google Ads campaign work lives** |

The skill writes to **Reboot Media** space (901313038426). Once a prospect signs and moves from Sparta → signed client, their work moves into Reboot Media.

---

## Lists used by this skill

| List | ID | Purpose |
|---|---|---|
| Tier 1A/1B Prospects | 901324847727 | Pre-close (Sparta) — used by discovery phase only |
| Signed Clients | 901326443382 | Billing records (audit trail) |
| TEMPLATE - Diagnostic Setup | 901324952625 | 8-task template — pulled for Path A clients (Tier 1 fix) |
| TEMPLATE - Retainer Management | 901324952634 | 9-task template — pulled for Path B / Tier 2+ clients |

---

## Custom field UUIDs (Tier 1A/1B Prospects list)

These already exist. Use exact UUIDs — labels are not interchangeable.

| Field | UUID |
|---|---|
| Notes | `55ab2be4-fc24-4b47-a63e-d6fb1b4d406c` |
| Calling Status | `64713371-abfb-4750-a672-db693753f827` |
| Website | `778b7e44-4d7b-47f1-b23a-7fa5d0caa6fb` |
| Phone | `b58e3ab7-895a-4e50-a860-ed223aca0fa8` |
| Email | `cce42f5e-0f73-4b99-994b-828a48d400f3` |
| Owner Name | `3ca96caf-a45b-475f-a1b9-5842183ea7dd` |
| City | `0518a2e1-1c51-4597-890a-84b741453fc8` |
| State | `d3750eb1-b744-41d6-9707-d8ab251f7fd4` |

## Calling Status option UUIDs (Tier 1A/1B Prospects)

| Status | UUID |
|---|---|
| Booked | `666045de-8ee7-45c4-a0d8-143423757b85` |
| Spoke-Qualified | `19618723-f782-4cbb-9746-fc1e1f80edc2` |
| Left Message | `f4bf4715-f786-4b0f-95d8-8b99408f1937` |
| No Response | `ac32db5c-2d1c-4e71-a215-c0548849f995` |

Dropdown fields require the exact option UUID — not the label string.

---

## Workflow — onboarding a new client into ClickUp

When Reid says "I just closed [Client]" or "Set up [Client] in ClickUp":

### Step 1 — Determine which template

| Sale type | Template to clone |
|---|---|
| Path A — $2,500 infrastructure fix | TEMPLATE - Diagnostic Setup (901324952625) |
| Path B — Tier 2 retainer ($6K/mo) | TEMPLATE - Retainer Management (901324952634) |
| Tier 3 retainer ($20K/mo) | TEMPLATE - Retainer Management + custom Tier 3 list (create new) |
| Rev share pilot | TEMPLATE - Retainer Management + flag "Rev share" tag |

### Step 2 — Duplicate template, rename to client

Use `clickup_create_list_in_folder` or duplicate via API. Rename:
- Path A: `[Client] - Diagnostic Setup`
- Path B/Tier 2: `[Client] - Retainer Management`
- Tier 3: `[Client] - Tier 3 Delivery`

### Step 3 — Populate custom fields

For every task in the new list, set:
- Owner Name (from grill output)
- Phone (tracked number)
- City
- State
- Website
- Email
- Notes (link to grill summary doc)

### Step 4 — Set due dates

Diagnostic Setup tasks should land on:
- T+0: Welcome + Leadsie invite sent
- T+1: Kickoff call
- T+2: GTM container live
- T+3: GA4 + conversion actions configured
- T+4: Call tracking installed
- T+5: Verification + handoff

Retainer Management tasks recurring:
- Weekly: Search terms cleanup, lead quality review (recurring every Mon)
- Bi-weekly: Client call (recurring alt Mondays)
- Monthly: Performance report (first business day after month-end)

### Step 5 — Set up campaign workspace inside the client list

Inside the client's list, create sub-tasks or a sub-list for each campaign:

```
[Client] - Retainer Management
├── Setup
│   ├── Tracking verified
│   ├── LSA application submitted
│   ├── LPs deployed
│   └── Campaign architecture approved
├── Campaigns (live status)
│   ├── [Client]-LSA
│   ├── [Client]-Brand-Search
│   ├── [Client]-Emergency-Search
│   ├── [Client]-Replacement-Search
│   ├── [Client]-Repair-Search
│   └── [Client]-PMax-Residential (month 2+)
├── Weekly ops
│   ├── Week of [date] — search terms + negatives
│   └── (recurring)
├── Bi-weekly client call
│   └── (recurring)
└── Monthly report
    └── (recurring)
```

Each campaign sub-task has custom fields:
- Status (live / paused / building / killed)
- Daily budget
- Bid strategy
- Conversions last 7 days
- Current CPL
- Notes (link to optimization log)

---

## Logging conventions

Reid's logged-everything mindset. The skill is a partner in that discipline.

**Every action gets a note.** When the skill changes a setting, pauses an ad, adds a negative keyword: log it in the campaign sub-task's Notes field with timestamp. Format:

```
[2026-05-28 09:14] — Paused Emergency-Repair-Exact ad group keyword "fix my roof". 80 clicks, 0 conv, 14 days. Demoted to negative.
```

**Every bi-weekly cadence run gets a recap.** New comment on the recurring Weekly Ops task with:
- Date
- What was found in search terms
- What negatives were added
- What keywords were paused/added
- What ads were rotated
- What's flagged for next week

**Every client call gets a transcript or summary.** Granola or Fireflies if connected; otherwise typed summary in the bi-weekly task comments.

---

## When to escalate to a new ClickUp list

When a client crosses these thresholds, spawn a new dedicated workspace:
- Going to Tier 3 → new "Tier 3 Delivery" list (more granular tasks)
- Adding Meta Ads → new "Meta Ads" list nested under client
- Adding multi-location → new list per location

Avoid one mega-list per client. Split by initiative for scannability.

---

## ClickUp tool patterns (from Reid's existing memory)

These are documented limitations — work around them, don't fight them.

| Pattern | Reality | Workaround |
|---|---|---|
| `clickup_search` | Use simple keywords ("Maupin"), not complex filters | Plain text query |
| `filter_tasks` with status | Reliable | Use for pipeline-stage surfacing |
| Dropdown custom fields | Require exact UUID, not label | Look up UUID first |
| `clickup_update_document_page` | Consistently fails | Create a new page instead |
| Document page content | Plain text more reliable than markdown | Use plain text |

---

## Phase 12 — context, not a sequence

This file is wiring, not a step. The skill consults it every time it needs to write to ClickUp.

Update this file when:
- A new list is created (capture ID + custom field UUIDs)
- A new template is created (capture ID + clone path)
- A new tier or service mix appears (extend the routing logic)
