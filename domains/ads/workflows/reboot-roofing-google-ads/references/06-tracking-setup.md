# Phase 6 — Tracking Setup

This is what Reboot Media sells. If this phase is broken, nothing else matters. Build it once, verify it twice, never assume it stayed working. Use Reid's Google Ads MCC: 137-307-4441 (hello@rebootmedia.us). Conversion ID: AW-18068984019.

---

## The stack — what gets installed, in order

1. Google Tag Manager (container per client)
2. GA4 (property linked to Google Ads + GTM)
3. Google Ads conversion actions
4. Enhanced Conversions (hashed first-party data via GTM)
5. Call tracking (CallRail preferred)
6. CRM integration (Zapier or native API)
7. Verification + handoff

Skip any layer = the report is incomplete.

---

## Step 1 — GTM container

**One container per client.** Never share containers across clients.

1. Create GTM container at `tagmanager.google.com`.
2. Install the GTM snippet on every page of the client's site (`<head>` + `<body>` snippets, both required).
   - **WordPress:** GTM4WP plugin or Insert Headers and Footers
   - **Webflow:** Project Settings → Custom Code
   - **Squarespace:** Code Injection
   - **Lovable (Vite + React SPA):** Once Reid has editor access on the client's Lovable project, edit `index.html` directly — drop the GTM snippet into `<head>` and right after `<body>`. Redeploy. Done in 15 min. For day-1 launch this is enough — form submit dataLayer pushes and SPA History Change Trigger are month-2 refinements, not launch blockers. Lovable hosts the result on Cloudflare R2 or its own infra; no separate host install step needed.
   - **Custom:** ask dev to add to template
3. Publish empty container first to confirm install. Use GTM Preview Mode to verify firing on test page.
4. Set up workspace permissions: grant Reboot ops Edit access via Leadsie.

---

## Step 2 — GA4 setup

1. Create GA4 property at `analytics.google.com`.
2. In GTM, add a tag:
   - Tag Type: Google Tag (`gtag.js`)
   - Tag ID: GA4 Measurement ID (G-XXXXXXX)
   - Trigger: All Pages
3. Set up GA4 → Admin → Data Streams → Web → Measurement ID. Copy that into the GTM tag.
4. Enable Enhanced Measurement in GA4 (page views, scrolls, outbound clicks, site search, video, file downloads — all on).
5. Link GA4 to Google Ads under GA4 Admin → Product Links → Google Ads. This enables audience sharing and reporting cross-flow.

---

## Step 3 — Google Ads conversion actions (the heart of it)

Create three primary conversion actions, minimum:

### Conversion action 1: "Submit lead form"
- Category: **Submit lead form**
- Value: Use the same value for each conversion → $100 (proxy for lead value; refined later with CRM data)
- Count: **One**
- Click-through window: 30 days
- View-through window: 1 day
- Attribution model: **Data-driven** (or Position-based as fallback)
- Include in "Conversions": **Yes**

### Conversion action 2: "Phone call lead"
- Category: **Phone call lead**
- Configure either:
  - **Calls from ads** (call extension forwarded number) → set min duration 60 seconds
  - **Calls from website** (dynamic insertion via Google Forwarding Number) → set min duration 60 seconds
  - **Imported calls** (from CallRail/CTM) → preferred if call tracking platform is in place
- Count: **One**
- Other settings: same as form

### Conversion action 3: "Book appointment"
- Category: **Book appointment**
- Trigger: thank-you page view OR Cal.com event creation webhook
- Settings: same as form

Optional (Tier 3 or as CRM matures):
- **Qualified lead** — fires only when CRM tags the lead as Qualified (via offline conversion import)
- **Closed deal** — fires only on closed contract from CRM (via offline conversion import with revenue value)

These offline conversions are the unlock for Maximize Conversion Value bidding.

---

## Step 4 — Enhanced Conversions (REQUIRED, not optional)

Enhanced Conversions sends hashed first-party data (email, phone, name, address) to Google. Recovers 30–40% of conversions lost to cookie deprecation and iOS privacy. Without it, every account's reported conversion volume is artificially low — leading to bad bidding, bad attribution, bad decisions.

**Setup via GTM (preferred method):**
1. In Google Ads → Tools → Conversions → [conversion action] → "Customer Data" section → toggle on **Enhanced Conversions** → method **Google Tag Manager**.
2. In GTM, on each conversion tag (Google Ads Conversion Tracking tag):
   - Click "Include user-provided data" → New Variable → User-Provided Data
   - Set type: **Manual configuration** (for most) or **Code** (for advanced)
   - Map fields:
     - Email → variable that pulls form email field
     - Phone Number → variable that pulls form phone field
     - First/Last Name → optional but improves match
     - Street/City/State/ZIP/Country → optional but improves match
3. Save + Publish.
4. In Google Ads → Tools → Conversions → Diagnostics tab → verify Enhanced Conversions status = "Recording" within 48h.

**Setup verification:**
- Submit a test form on the live site
- Within 48 hours, check Google Ads Diagnostics page
- Status should read "Recording" with no warnings
- If "Not recording" → debug data layer or GTM variable mapping

---

## Step 5 — Call tracking

**Always install. Roofing is 60–70% phone calls.** Static phone number = blind.

**CallRail (Reboot default):**
1. Sign up CallRail account for the client (or add to existing MCC if Reboot is reselling).
2. Create a Source = "Google Ads".
3. Get a tracking number (or numbers — one per source: Google Ads, Organic, Direct, LSA).
4. Enable Dynamic Number Insertion via JavaScript snippet — install via GTM.
5. Configure call event sending to Google Ads:
   - Integration: CallRail → Google Ads → enter Conversion ID + Label
   - Set: Only send qualified calls (duration > 60s, not from same caller in 30 days)
   - Map "Qualified call" → Google Ads "Phone call lead" action
6. Configure call event sending to GA4: native GA4 integration in CallRail.

**Alternative: CallTrackingMetrics** — same flow, similar config.

**Lowest tier (if client refuses CallRail):**
- Use Google Forwarding Numbers in call extensions only. Misses calls from organic + direct, but better than nothing.

---

## Step 6 — CRM integration

Lead has to land in the client's CRM with source = Google Ads. Otherwise reporting is one-sided and the agency takes the blame for "leads that didn't go anywhere."

**By CRM:**

| CRM | Method |
|---|---|
| JobNimbus | Native Zapier integration. Trigger: Webhook from form submit → JobNimbus contact create. Tag with source. |
| AccuLynx | API integration via Zapier. |
| Salesforce | Native Web-to-Lead form OR Zapier. Tag with UTM source. |
| Pipedrive | Native Zapier. |
| HubSpot | Native form embed OR HubSpot tracking script. |
| "Spreadsheet" / Phone | Push them to a real CRM. JobNimbus is the simplest path for residential roofers. |

**Required fields to capture and pass:**
- Name, email, phone (lead identity)
- Source (always "Google Ads")
- Campaign name (from utm_campaign — set in account-wide Final URL suffix)
- Ad group name (from utm_content)
- Service requested (from form field)
- Address / ZIP (for routing to right rep)
- Submission timestamp

**Offline conversion import (Tier 3):**
Once CRM tagging is reliable, import "Qualified lead" + "Closed deal" events back to Google Ads. Two methods:
1. Manual CSV upload (Google Ads → Conversions → Uploads)
2. Automated via Zapier → Google Ads Conversion Upload API

Closed-deal import with revenue value = unlocks Maximize Conversion Value bidding. Best campaigns Reid will ever run.

---

## Step 7 — Verification

Before going live, every conversion path must fire correctly. Test each:

| Path | Test | Pass criteria |
|---|---|---|
| Form submit | Submit test form on live site | Tag Assistant shows GA4 `generate_lead` event AND Google Ads conversion tag fire AND Enhanced Conversions user-provided data populated. Google Ads "Recent conversions" shows the event within 3 hours. |
| Phone call | Call the tracked number, talk 60+ seconds | CallRail dashboard shows call. Google Ads "Phone call lead" conversion logs within 24h. |
| Booking | Submit a Cal.com / form-based booking | Thank-you page loads, conversion tag fires, GA4 logs event. |
| CRM landing | Verify the test lead in client CRM with source = Google Ads | Tagged correctly, routed to right rep. |

**Screenshot every successful test.** These go into the Tracking Verification Report from Phase 2.

---

## Reboot-specific account values

Use these where applicable (saves time, avoids copy errors):

| Field | Value |
|---|---|
| Conversion ID | AW-18068984019 |
| Submit lead form label | DAZeCNjxjJccENOh-6dD |
| Book appointment label | (set per client at Reid's Google Ads UI) |
| Default form value | $100 (proxy until CRM revenue data is flowing) |
| Default click-through window | 30 days |
| Default attribution | Data-driven (Position-based fallback) |

---

## Phase 6 → Phase 7 gate

Move to landing page (Phase 7) when:
- GTM container live and verified
- GA4 firing on all pages, events configured
- Google Ads conversion actions configured (3 minimum)
- Enhanced Conversions verified "Recording" in Diagnostics
- Call tracking installed and event-syncing to Google Ads
- CRM receiving test leads with full UTM tagging
- Tracking Verification Report draft populated with screenshots

Without these green, landing page work is premature.
