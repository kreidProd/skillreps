# Phase 4 — Keywords + Bidding

Keywords decide who sees the ad. Match types decide how forgiving Google is. Bidding decides how much you pay. Get one wrong and the other two stop mattering. Always pull live data with the `adspirer-ads-agent:keyword-research` skill before quoting — local CPCs vary 30–60% from national benchmarks.

---

## Match type cascade — the Reboot default

Use this hierarchy. Start tight, loosen as data justifies.

| Match type | Symbol | Use for | Bid level |
|---|---|---|---|
| Exact | `[roof repair]` | Money keywords. Highest intent. Budget gets these first. | 100% |
| Phrase | `"roof repair"` | Volume layer. Catches variations without paying for garbage. | 70–80% of Exact |
| Broad | `roof repair` | Only with Smart Bidding (tCPA/tROAS) AND only after 30+ conversions. | 40–60% of Exact |

**The cascade rule:** for every Exact term, also build the Phrase. Only add Broad once Smart Bidding is on and the account has training data. Broad without bidding control is the fastest way to lose a client account.

---

## Keyword research workflow (per campaign)

1. **Use `adspirer-ads-agent:keyword-research`** with seed list = client's services + city. Pull CPC ranges, search volume, competition.
2. **Add Google Keyword Planner pull** for cross-check. Filter monthly searches ≥ 100 for inclusion.
3. **Pull competitor terms** — use the auction insights report from any existing account or SpyFu/SEMrush if available.
4. **Add long-tail variants** — long tail converts better. "Lose 30 pounds on keto" > "lose weight" in Reid's intro example translates to "metal roof installation cost [city]" > "metal roof".
5. **Cluster by intent**, then map clusters to ad groups (not to campaigns — campaigns are by service, ad groups are by intent within service).

---

## Residential keyword starter — by ad group

### Emergency
```
[emergency roof repair]
[emergency roofer near me]
[24 hour roof repair]
[same day roof repair]
"emergency roof repair [city]"
[roof leak repair]
[roof leak fix]
"how to stop a roof leak"  ← NEGATE — DIY intent
```

### Storm
```
[storm damage roof repair]
[hail damage roof]
[wind damage roof repair]
"insurance claim roofer [city]"  ← only if doing insurance work
[tarp roof emergency]
```

### Replacement
```
[roof replacement [city]]
[new roof cost]
[roof replacement near me]
"how much does a new roof cost"
[roof replacement contractor]
[asphalt shingle replacement]
```

### Repair (non-emergency)
```
[roof repair [city]]
[shingle repair]
[flashing repair]
[roof patch]
[chimney flashing repair]
```

### Inspection
```
[free roof inspection]
[roof inspection [city]]
[roof inspection cost]
```

### Specialty (only if client sells)
```
[metal roof installation]
[standing seam metal roof]
[tile roof repair]
[flat roof repair]  ← if doing both res + commercial flat, split carefully
```

### Gutters (if offered)
```
[gutter installation]
[gutter repair]
[gutter guards [city]]
[seamless gutters]
```

---

## Commercial keyword starter — different audience entirely

Commercial buyers search differently. Less DIY, more spec-driven, often by material.

```
[commercial roofing contractor]
[commercial roof repair]
[TPO roof installation]
[EPDM roof repair]
[modified bitumen roofing]
[flat roof contractor]
[industrial roofing]
[commercial roof maintenance]
[roof coating contractor]
"commercial roofing companies near me"
```

If client does property management or REITs:
```
[multifamily roofing]
[apartment building roofer]
[HOA roofing contractor]
```

Bid levels: commercial CPCs run 15–30% lower than residential because volume is lower — but ticket sizes are 5–20x. CPL isn't the right KPI for commercial. Pipeline value is.

---

## Negative keyword starter list

Apply at account level via Shared Library. Then per-campaign add-ons.

**Account-level (always negate):**
```
-jobs -careers -hiring -salary -wages -resume -recruitment
-diy -tutorial -"how to" -repair myself -fix yourself
-free -cheap -cheapest -lowest cost
-wholesale -supplier -material -lumber -shingles supplier
-pinterest -reddit -youtube -wikipedia
-school -education -training -course -certification
-cost calculator -estimator app
```

**Campaign-level for Service Search (non-emergency):**
```
-emergency -24 hour -same day -urgent
```
(those queries should go to the Emergency campaign, not Service)

**Campaign-level for Emergency:**
```
-replacement -new roof -installation
```
(those go to Replacement, not Emergency)

**Campaign-level for Residential (if client is residential-only):**
```
-commercial -industrial -warehouse -apartment -multifamily -HOA -tpo -epdm
```

**Campaign-level for retail (if client doesn't do insurance work):**
```
-insurance claim -adjuster -hail damage -storm chaser
```

Pull search terms reports weekly for the first 4 weeks. Add every irrelevant trigger as a negative. This single discipline reduces wasted spend 20–40% in month 1.

---

## Bidding strategy progression

Match the strategy to where the account is in its learning curve, not where you want it to be.

| Stage | When | Strategy | Why |
|---|---|---|---|
| Week 1–2 | < 15 conversions in last 30 days | **Maximize Clicks** with max CPC cap | Build click volume, generate impression data. Don't try to optimize on nothing. |
| Week 2–3 | First conversions arriving | **Maximize Conversions** (no target) | Let Google find the converters. Acceptable cost. |
| Week 4+ | 15+ conversions in 30 days | **Maximize Conversions** with tCPA | Set tCPA = current CPA, then nudge down 10% every 2 weeks. |
| Month 2+ | 30+ conversions in 30 days, tagging conversion value | **Maximize Conversion Value** with tROAS | Optimize for revenue, not lead count. Best for clients with strong CRM. |

**Bid caps** — set on Max Clicks only. Calculate: max CPC = (target CPL × CVR). E.g., $120 target CPL × 7% CVR = $8.40 max CPC. Don't bid wildly above benchmark or you'll blow daily budget on first 5 clicks.

**Smart Bidding learning period:** 7 days. During learning, performance fluctuates. Don't touch settings. Don't pause campaigns. Don't change bid strategy. Wait it out.

---

## Bid adjustments — apply selectively

Don't set bid adjustments until you have 4+ weeks of data per dimension. Then:

| Dimension | Look for | Adjust if |
|---|---|---|
| Device | Mobile vs desktop conversion rate | Mobile CVR < 60% of desktop → -20% mobile (likely LP issue, fix first) |
| Geo | CVR by city/zip | Cities with 2x avg CPL → -30% bid OR exclude entirely |
| Hour/day | CVR by hour-of-day | Hours with 50% lower CVR → -25% bid |
| Audience | Customer match performance | Past customers convert 3x → +50% bid |

Smart Bidding largely auto-adjusts these. Manual adjustments are for accounts where Smart Bidding isn't on yet.

---

## Common mistakes to avoid (from the prompt)

- **CTR < 1% → kill the keyword.** Hard rule. Don't "give it more time."
- **Bidding less than the high/low range** → no point. Either outbid by $0.01 or skip the keyword.
- **Don't change two things at once.** Test ad copy OR keywords OR LP, never two simultaneously. You won't know what worked.
- **Test every 200** — 200 clicks or 200 impressions per asset is the minimum for a directional read. Less = noise.
- **Match landing page to keyword.** If keyword = "metal roof installation", LP H1 must say "Metal Roof Installation". Mismatch tanks quality score and CVR.

---

## Phase 4 → Phase 5 gate

Move to ad copy (Phase 5) when:
- Every campaign has a populated keyword list (Exact + Phrase minimum)
- Negative keyword starter applied at account level
- Bid strategy selected per campaign with rationale
- Max CPC caps calculated where Max Clicks is being used

Next phase writes the ads that will run against these keywords.
