---
name: domain-ads
description: Route Google Ads, PPC audits, roofer ad kickoffs, keyword research, landing page audits, and batch hygiene checks.
---

# Ads Domain Router

Use `labels.json` for domain `states`, `presets`, and `outputs` templates.

## Workflows & Scripts

| Intent | Target |
| --- | --- |
| Batch hygiene audit (CLI) | `scripts/batch-audit.mjs` |
| Google Ads account audit / health | `workflows/reboot-googleads-audit/SKILL.md`, `workflows/google-ads-audit/SKILL.md`, `workflows/google-ads-health-check/SKILL.md` |
| Roofer kickoff, rescue, SEO/GEO, demo | `workflows/roofer-ads-kickoff/SKILL.md`, `workflows/reboot-roofing-google-ads/SKILL.md`, `workflows/roofer-seo-geo-kickoff/SKILL.md`, `workflows/roofer-site-demo/SKILL.md` |
| Roofing PPC rules & benchmarks | `workflows/roofing-ppc-ground-truth/SKILL.md` |
| Copy, keywords, negatives, audiences | `workflows/ad-copy-generation/SKILL.md`, `workflows/keyword-research/SKILL.md`, `workflows/audience-targeting/SKILL.md` |
| Bids, budgets, PMax, Shopping, QS | `workflows/budget-optimization/SKILL.md`, `workflows/pmax-optimization/SKILL.md`, `workflows/shopping-ads/SKILL.md`, `workflows/quality-score-optimization/SKILL.md` |
| Tracking, landing pages, remarketing, competitors | `workflows/conversion-tracking/SKILL.md`, `workflows/landing-page-audit/SKILL.md`, `workflows/remarketing-strategy/SKILL.md`, `workflows/competitor-analysis/SKILL.md` |
| Prebuilt google-ads-agent suite (unmodified) | `workflows/google-ads-agent-api-setup/SKILL.md`, `workflows/google-ads-agent-audit/SKILL.md`, `workflows/google-ads-agent-keywords/SKILL.md`, `workflows/google-ads-agent-campaign-plan/SKILL.md`, `workflows/google-ads-agent-write-ads/SKILL.md`, `workflows/google-ads-agent-build-website/SKILL.md`, `workflows/google-ads-agent-landing-page/SKILL.md`, `workflows/google-ads-agent-publish/SKILL.md` |
