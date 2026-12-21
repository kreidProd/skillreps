---
name: reboot-googleads-audit
description: "Run Reboot's read-only Google Ads & LP audit for residential roofing accounts using Reboot benchmarks ($228.15 CPL), Maximize Conversions, Rank+Budget Lost IS, TX legal copy sweep, ad-group consolidation, and SOP-10 marination gating."
---

# Reboot Google Ads Audit

Read-only diagnostic & diff audit for Reboot roofing accounts, built on `/Users/kendallreid/dev/google-ads-agent` (`feat/reboot-canon-audit`). Pairs with `roofing-ppc-ground-truth` and Notion *Google Ads SOP* (`409ae5de-3843-81d8-b857-db835d120655`).

## 1. Pre-Flight & Marination Check

1. Confirm the 10-digit customer ID (`cid`) and account name (never assume).
2. Query `ops.ads_change_log` and `ops.change_requests` (`fqlgfmuiedrdowxnvcjv`) for any active 14-day marination freeze before proposing live writes.

## 2. Run the 4-Command Audit Pipeline

From `/Users/kendallreid/dev/google-ads-agent` (or via CommandDesk **Run Reboot Ads Audit**):

```bash
.venv/bin/python code/audit_dashboard_data.py --config code/cache/<cid>-audit-config.json
.venv/bin/python code/cro_score.py code/cache/<cid>-final-urls-<date>.json code/cache/<cid>-cro-<date>.json
.venv/bin/python code/build_audit_dashboard.py \
  --data code/cache/<cid>-dashboard-<date>.json \
  --pages code/cache/<cid>-cro-<date>.json \
  --config code/cache/<cid>-audit-config.json \
  --out assets/audit-report.html \
  --previous code/cache/<cid>-dashboard-<prev_date>.json
.venv/bin/python code/render_check.py assets/audit-report.html
```

## 3. Enforced Reboot Canon Rules

- **Benchmarks:** Use LocaliQ/WordStream 2025 Roofing & Gutters medians (`$228.15` CPL, `3.70%` CVR, `$10.70` CPC, `5.66%` CTR) + SearchLight Q1 2026 (`$69–$674`). Never use blended Home & Home Improvement (`$90.92` CPL).
- **Bidding:** `Maximize Conversions` from launch; `tCPA` only at `30+` conversions/month. Flag `Manual CPC` / `eCPC` / `Max Clicks` as off-canon.
- **Required Assets:** `Lead Form` (CRM webhook wired), `Business Message` (verified reply #), `Business Name`, `Business Logo`, `Call`, `Sitelinks`, `Callouts`, `Structured Snippets`, `Images`, and `Location` (GBP).
- **Negatives:** Check all active scopes (account + campaign-attached shared lists). Competitor names + `siding`, `scrap`, `old metal`, `leftover metal`, `used metal`, `metal buyer`, `shingles for sale`, `home depot`, `lowes` are Tier-1 PHRASE negatives.
- **City Pinning & URLs:** Validate pinned Headline 1 and final URL path against the **ad-group** target city first, falling back to the campaign city.
- **Impression Share:** Pull `search_rank_lost_impression_share` alongside `search_budget_lost_impression_share`. Never recommend raising budget when Rank-limited (`>40%`) or `conv < 10`.
- **Texas Legal & Policy Sweep:** Scan all live RSAs for Stonewater claim-handling (`§4102.163`), HB 2102 deductible waivers (`§27.02`), Florida 25% rule, and dead Google Guarantee claims.
- **Landing Pages & Forms:** Count radio groups as **1** question and exclude `_honey` / `aria-hidden="true"`; enforce `<= 8` visible fields. Actively fix `Below Average` LP Experience pages.
- **Consolidation:** Consolidate sub-50-impression/30d ad groups into core hub groups instead of expanding them. Defer LP A/B split-testing below `50` clicks/week/page.
- **GBP & LSA:** 0-impression linked SAB Location asset = GBP optimization/suppression gap. Verify residential roofing LSA (`Google Verified`, weekly budget, job types, ZIPs, `>90%` answer rate) directly in the LSA UI.
- **First-Party Tagging:** Prefer Cloudflare Google Tag Gateway (`/m4k9/gtag/js`, `Forward IP = ON`, `Set up tag = OFF`) so custom DNI `phone_conversion_callback` stays intact.

## 4. Diff & Route by SOP-10

Compare `--previous` vs current (`before`, `after`, `leaks`, `txLegalSweep`, `rank_lost_share`, `ops.ads_change_log`):
- **Apply live immediately (zero learning reset):** Tier-1 waste/siding/scrap/competitor PHRASE negatives + self-blocking negative removal (conflict-checked against all enabled keywords), logged to `ops.ads_change_log`.
- **Queue in `ops.change_requests` (until marination gate clears):** Bidding switches, conversion goal/value fixes, ad-group consolidation, positive keywords, assets, H1 pinning, AR ZIP cleanup, and LP fixes.
- **Surface report:** Open or link `assets/audit-report.html` (and CommandDesk **Open HTML Report**) with exact `ops` DB IDs.
