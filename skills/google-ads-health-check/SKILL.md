---
name: google-ads-health-check
description: "Run a complete 'Is This Account Healthy or Sick?' Google Ads + GA4 + Clarity health check across every campaign, ad group, ad, keyword QS/CTR/LP score, and search term. Use when diagnosing 0-lead droughts, bounce cliffs, QS drops, or post-rebuild regressions."
---

# Google Ads Health Check — "Healthy or Sick?"

Companion to `reboot-roofing-google-ads` (playbook) and `roofing-ppc-ground-truth` (verified facts & Texas law). Run this audit whenever an account has clicks without conversions, a post-rebuild regression, or needs a full vital-signs check.

## 6-Pillar Audit Procedure

> **Hard Rules:**
> - **Never switch to Maximize Clicks:** Keep campaigns on `Maximize Conversions` until conversion volume supports `Maximize Conversion Value`.
> - **Marination Rule:** Fix immediate structural levers now (`Ad Strength < GOOD`, negatives, routing, broken tags/forms), but give lagging Quality Score metrics (`QS < 7` on recently upgraded ad groups) ~14 days of breathing room before churning again.
> - **Constant-Audit Thresholds:** Flag any mature keyword with `QS < 7`, any ad with `Ad Strength < GOOD`, and any `CTR < 1%` or `Expected CTR = BELOW_AVERAGE`.

1. **Liveness & Conversion Path (Gate)**
   - Confirm primary vs. secondary conversion actions (`CLICK_TO_CALL` must be secondary).
   - Check `call_view` for missed/short calls and verify the live phone + form endpoint (`/api/lead` → CRM) actually fire.
   - If 0 confirmed leads in >7 days, treat as **SICK (P0)** before touching bids.

2. **Pull Full Account Vital Signs**
   Run the read-only health check script:
   ```bash
   cd ~/dev/reboot-google-ads-scripts
   .venv/bin/python ads_health_check.py --cid <10-digit-cid> --days 14
   ```
   Inspect:
   - **Campaigns**: CTR, Avg CPC, Search IS, Lost-Budget vs. Lost-Rank, `PRESENCE` geo, `search_partners=False`.
   - **Every Ad Group & Ad**: Ad count (target 3 RSAs), Ad Strength (`GOOD`/`EXCELLENT`), Policy approval, Final URL.
   - **Every Active Keyword**: QS (1–10), Expected CTR, Ad Relevance, LP Experience, plus `CUT/FIX` / `FIX` / `KEEP` flags.

3. **Traffic & Search Term Hygiene**
   - Compute % of spend visible vs. hidden in `search_term_view`.
   - Flag DIY/material/price-research/competitor leaks and routing leaks (e.g., general roofer terms hitting a repair LP).
   - **Rule:** Cut bleeding broad/phrase terms (`QS <= 4` or wrong-intent) and add missing PHRASE negatives to the shared negative list.

4. **Auction & Bidding Economics**
   - Check if `Maximize Conversions` is running uncapped below ~30 conversions/month per campaign (causes $80–$100+ single-click spikes).
   - Check if Lost-Rank > Lost-Budget (quality/bid constraint, not budget).

5. **GA4 & Clarity Funnel Behavior**
   - Pull GA4 `sessionDefaultChannelGroup`, Paid Search `landingPagePlusQueryString` (bounce rate + avg session duration), and `form_start` vs. `generate_lead` using `site_export._ga4_fetcher(property_id)`.
   - Pull Microsoft Clarity 3-day UX metrics (`RageClickCount`, `DeadClickCount`, `ScrollDepth`, `QuickbackClick`, `ScriptErrorCount`) when quota allows (10 calls/day limit).
   - Separate **intent mismatch** (bad search terms) from **LP/form friction** (high `form_start` abandonment or single-LP bounce cliff).

6. **Deliver the "Healthy vs. Sick" Scorecard**
   - **Healthy**: What is working (CTR, Ad Relevance, Geo Presence, LP speed).
   - **Sick**: Exact root causes with numbers, percentages, and dollar waste.
   - **Cut / Keep / Fix**: Exact keywords paused, negatives added, and remaining items requiring approval (form condensation, bidding cap, RSA upgrades).
