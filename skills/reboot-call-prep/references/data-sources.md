# Data Sources — How to Pull Prospect Context

Step-by-step patterns for the data-gathering phase of the prep workflow.

## Close CRM

The source of truth for leads, activity history, notes, and call recordings.

### Find the lead

```python
# Quick lookup by name
mcp__685fe7ec...__lead_search(name="<Company Name>")
# Returns lead_id and basic profile
```

Or natural language search:
```python
mcp__685fe7ec...__search(query="lucky dog roofers")
```

### Pull the full lead record

```python
mcp__685fe7ec...__fetch_lead(id="lead_xxxxxxxxxxxxxxxxxx")
# Returns: status, address, contacts, opportunity, activity summary
```

Look in the `summaries` array for:
- Tier classification (custom field on the lead, e.g., "Tier: 2")
- Review count / rating (often present but **verify** — Close fields are sometimes stale/wrong)
- Recent call directions/durations
- Notes from VAs (especially Carol's cold call notes)
- Status (New, Contacted, Follow Up, Booked, Won, Lost, etc.)

### Pull activity history

```python
mcp__685fe7ec...__activity_search(lead_ids=["lead_xxx"])
# Returns calls, notes, status changes, emails
```

Use `activity_types=["activity.call"]` to filter to just calls. Use `activity_types=["activity.note"]` to filter to VA notes.

### Get a call recording transcript

Close does not expose call recording URLs through the MCP. Use Chrome to extract the signed S3 URL:

1. Navigate to `https://app.close.com/lead/<lead_id>/call/<activity_id>/`
2. Read the page — Close embeds the recording in an `<audio>` element with `src="https://app.close.com/call/<activity_id>/recording/"`
3. That redirects to a signed S3 URL of the form `https://closeio-call-recordings.s3.amazonaws.com/REXXXXXX.mp3?AWSAccessKeyId=...&Signature=...&Expires=...`
4. The S3 URL is publicly fetchable for ~24 hours after generation
5. Pass it directly to `mcp__gemini-transcribe__gemini_transcribe_audio_url`

```javascript
// Inside Chrome MCP — get the signed URL
// First navigate to the call page, then:
const audio = Array.from(document.querySelectorAll('audio'))
  .find(a => a.src.includes('<activity_id>'));
audio.src; // app.close.com URL
audio.load(); // triggers fetch; check network requests for the S3 redirect target
```

Or simpler: navigate the tab directly to `https://app.close.com/call/<activity_id>/recording/` and read the resulting URL — it auto-redirects to the signed S3 URL.

### Transcribe with Gemini

```python
mcp__gemini-transcribe__gemini_transcribe_audio_url(
  url="<signed S3 URL>",
  speaker_labels=True,
  context="Inbound booking call. Speaker 1 is Kendall Reid (Reboot Media). Speaker 2 is <Owner Name>, owner of <Company>. Context: <brief situation>."
)
```

Save the transcript to `/reboot/clients/<Client>/transcript-<call-type>-<YYYY-MM-DD>.md` with:
- Header (date, activity ID, duration, direction, outcome)
- Full speaker-labeled transcript
- Intel-extraction table at the bottom listing the verbatim quotes that become ammo on the diagnostic

## ClickUp

The prospect database / pipeline tracker (older system; Close is the source of truth, but ClickUp may have richer custom fields).

```python
mcp__aa65070c...__clickup_search(keywords="lucky dog")
# Returns matching tasks across the workspace
```

For the full task with all custom fields:
```python
mcp__aa65070c...__clickup_get_task(task_id="86agxb8pn", detail_level="detailed")
```

Custom fields to look at (when present):
- Tier (1A, 1B, 2, 3)
- Review count / rating
- Google Tags status (None / Analytics / Remarketing / Conversions)
- Meta Tags status
- G-Ads status (Never / Current / Past)
- Engagement Level (Cold / Warm / Hot)
- Notes
- Last contact date

Add a comment summarizing what you found and a pointer to the prep doc:
```python
mcp__aa65070c...__clickup_create_task_comment(
  task_id="<task_id>",
  comment_text="DIAGNOSTIC PREP BUILT — <date>. Tier <X>, State <Y>. <key findings>. Full prep: <file path>."
)
```

## Live website audit

For the website audit step, fetch the site and grep for tracking signals.

```bash
cd /tmp
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36" \
  https://<prospect-site> -o site.html

echo "Size: $(wc -c < site.html) bytes"

echo "=== GTM ===";       grep -oE "GTM-[A-Z0-9]+"       site.html | sort -u
echo "=== GA4 ===";       grep -oE "G-[A-Z0-9]{6,12}"    site.html | sort -u
echo "=== AW- (kill shot for 1A) ===";  grep -oE "AW-[0-9]+" site.html | sort -u
echo "=== gtag/dataLayer ===";  grep -cE "gtag\(|dataLayer" site.html
echo "=== Meta Pixel ===";      grep -c "facebook.net.*fbevents" site.html
echo "=== Call tracking ===";   grep -oE "callrail|whatconverts|calltrk" site.html | sort -u
echo "=== Forms ===";           grep -c "<form " site.html
echo "=== tel: ===";            grep -ocE 'tel:[+0-9-]+' site.html
echo "=== Title ===";           grep -oE "<title>[^<]+</title>" site.html | head -2
```

**Map of what these results mean:**

| Signal | Present | Missing |
|---|---|---|
| GTM container | "Someone built the box" | "No central tag manager — every event has to be hand-coded" |
| GA4 | "Google sees the traffic" | "No analytics layer at all" |
| `AW-` conversion ID | "Conversions are firing" | **★ KILL SHOT.** Ads run, no signal back. Tier 1A diagnosis confirmed. |
| Meta Pixel | "Meta attribution exists" | "No Facebook attribution layer" |
| Call tracking | "Phone leads are tracked" | "60–70% of roofing leads are calls. Untracked." |
| `<form>` tags | "Forms are visible in HTML" | "Form is JS widget — submission tracking unverified" |
| `tel:` links | "Click-to-call exposed" | "No click-to-call CTA" |

If the prospect has GTM + GA4 firing but no AW- conversion ID and no call tracking, they're a textbook tier-1A "box built, never plugged in" case. The audit is your visual proof for Notice.

If they have nothing — no GTM, no GA4, nothing — they're likely Tier 2 (never ran a real campaign).

If they have remnants (GA4 firing, no GTM) — could be Tier 1B (someone ran ads briefly, removed most of the tags, left the basics).

## Web search for review count / brand intel

The Close "Reviews" field is often wrong (data import artifacts, sometimes 1000x off the real number). Always verify via web search if the number is going to be used as the "identity chip" in the prep doc.

```python
WebSearch(query="<Company Name> <City> Google reviews rating")
```

If you can't find them in search results, **flag the Close number as unverified in the prep doc** and tell the user to ask the prospect directly in Gauge Q2. Never assert a review count you can't verify.

## Putting it all together

The data-gathering phase produces:

1. **Lead profile** from Close (owner name, contact info, market, status, opportunity value)
2. **Activity history** (cold call notes, prior conversations, booking call if exists)
3. **Booking call transcript** (if applicable) — saved as `transcript-booking-call-<date>.md`
4. **Live website audit** — present-vs-missing table
5. **Tier classification** based on cross-referencing the above
6. **Mental state read** based on transcript + cold-call notes
7. **Verified review count** (or unverified flag)

All of this feeds Step 4 of the workflow — building the prep doc.
