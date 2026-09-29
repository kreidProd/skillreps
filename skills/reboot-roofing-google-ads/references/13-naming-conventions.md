# Phase 13 — Naming Conventions

The naming standard. Use exactly this across every Reboot Media account, every campaign, every ad group, every asset. Consistent naming = readable reporting, fast diagnosis, easy handoff.

---

## Campaign naming

**Format:** `[Client]-[Network/Type]-[Theme]`

| Part | Values |
|---|---|
| Client | Client short name. Use UpperCamelCase or first word. e.g., `CasaRoofing`, `AllStar`, `MidCities` |
| Network/Type | `Search`, `PMax`, `Display`, `Remarketing`, `LSA` (LSA lives outside Google Ads but matches naming) |
| Theme | What's in it. e.g., `Brand`, `Emergency`, `Replacement`, `Repair`, `Storm`, `Commercial`, `Metal` |

**Examples:**
- `CasaRoofing-Search-Brand`
- `CasaRoofing-Search-Emergency`
- `CasaRoofing-Search-Replacement`
- `CasaRoofing-PMax-Residential-Replacement`
- `CasaRoofing-PMax-Commercial-Flat`
- `CasaRoofing-Remarketing-AllVisitors-30d`

If a client has multiple locations:
- `CasaRoofing-Phoenix-Search-Replacement`
- `CasaRoofing-Tucson-Search-Replacement`

---

## Ad group naming

**Format:** `[Theme]-[MatchType]` or `[Theme]-[SubTheme]-[MatchType]`

| Part | Values |
|---|---|
| Theme | Intent cluster. e.g., `LeakRepair`, `EmergencyRepair`, `StormDamage`, `Replacement`, `NewRoof`, `Inspection` |
| SubTheme | Specifier when needed. e.g., `Asphalt`, `Metal`, `Tile`, `Commercial` |
| MatchType | `Exact`, `Phrase`, `Broad`. Reflects the dominant match in the ad group. |

**Examples:**
- `LeakRepair-Exact`
- `EmergencyRepair-Exact`
- `StormDamage-Phrase`
- `Replacement-Exact`
- `Replacement-Metal-Exact`
- `Inspection-FreeOffer-Exact`

If multiple ad groups overlap intent (e.g., Repair vs Emergency), the theme distinguishes them; the campaign provides the parent context.

---

## RSA naming (inside ad groups)

Google doesn't expose ad names externally, but for internal tracking + reporting, label RSAs in their Notes or in your tracking sheet:

`[AdGroup]-RSA-[VariantNumber]-[Hypothesis]`

Examples:
- `LeakRepair-Exact-RSA-1-SpeedLed`
- `LeakRepair-Exact-RSA-2-TrustLed`
- `Replacement-Exact-RSA-3-FinancingHook`

When testing, you know what hypothesis each variant tests. Wins inform the next variant.

---

## Conversion action naming

| Action | Internal name |
|---|---|
| Form lead | `[Client]-LeadForm-Submit` |
| Phone call lead | `[Client]-PhoneCall-Lead` |
| Appointment booked | `[Client]-Booking-Confirmed` |
| Offline qualified lead (CRM-imported) | `[Client]-CRM-Qualified` |
| Closed deal (CRM-imported) | `[Client]-CRM-ClosedDeal` |

Keep "Conversions" category sorted by category type (form / call / booking). Don't mix.

---

## UTM tagging convention

Set at account level via Final URL Suffix:

```
utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_content={adgroupid}&utm_term={keyword}&gclid={gclid}
```

For PMax (no keyword):
```
utm_source=google&utm_medium=pmax&utm_campaign={campaignid}&utm_content={adgroupid}&gclid={gclid}
```

LSA (manual, since it's not Google Ads):
```
utm_source=google&utm_medium=lsa&utm_campaign=lsa_main
```

---

## Asset naming

| Asset type | Naming |
|---|---|
| Sitelink | `[Theme]-Sitelink-[Slot]` e.g., `FreeInspection-Sitelink-1` |
| Callout | `[Theme]-Callout-[Slot]` e.g., `LicensedInsured-Callout-1` |
| Structured snippet | `Services-StructuredSnippet-Main` |
| Image extension | `[Theme]-Image-[Variant]` e.g., `CrewOnRoof-Image-1` |
| Lead form ext | `[Client]-LeadForm-Ext-[Service]` |
| Promotion ext | `[Client]-Promo-[Offer]-[Month-Year]` e.g., `CasaRoofing-Promo-500Off-May2026` |

---

## ClickUp task naming

For client work in ClickUp:

| Task type | Format |
|---|---|
| Phase milestone | `[Phase #] [Phase Name] — [Client]` e.g., `Phase 6 Tracking Setup — Casa Roofing` |
| Campaign sub-task | `[Campaign Name]` matches the actual Google Ads campaign name |
| Recurring weekly ops | `Week of [Date] — Search Terms + Negatives Review` |
| Recurring bi-weekly call | `Bi-weekly Call — [Date]` |
| Monthly report | `[Month Year] Performance Report — [Client]` |

---

## File naming for deliverables

For docs, PDFs, reports saved to client folders or ClickUp:

| Deliverable | Filename |
|---|---|
| Tracking Verification Report | `[Client]_TVR_[YYYY-MM-DD].pdf` |
| Monthly performance report | `[Client]_Report_[YYYY-MM].pdf` |
| Campaign launch checklist | `[Client]_LaunchChecklist_[YYYY-MM-DD].md` |
| Discovery summary | `[Client]_DiscoverySummary_[YYYY-MM-DD].md` |
| Bi-weekly call notes | `[Client]_BiWeekly_[YYYY-MM-DD].md` |

Dates in ISO format only (YYYY-MM-DD) — sortable.

---

## Why naming matters

When the agency hits 5+ clients, reports break down without naming discipline. Searches like "show me all storm campaigns" only work if every storm campaign uses the word `Storm`. Filters like "performance of all repair ad groups" only work if every repair ad group starts with `Repair`. The cost of inconsistency compounds; the cost of discipline is one minute of attention per new asset.

Reid: enforce this on every contractor and VA from day one. Don't let "I'll fix the names later" happen — it never does.
