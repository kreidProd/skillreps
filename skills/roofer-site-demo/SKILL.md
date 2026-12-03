---
name: "roofer-site-demo"
description: "Spin up and deploy a branded 5-screen roofing contractor demo site from ~/dev/roofer-web given a roofer's Google Business Profile, reviews, and logo. Use when K sends a roofer GBP, reviews, and logo to build or deploy a prospect/client site."
version: 1.0.0
---

# Roofer Site Demo

Turn a roofer's **Google Business Profile (GBP)**, **reviews**, and **logo** into a live, branded 5-screen demo site on Cloudflare Pages (`https://<client-slug>.pages.dev`) using the reusable template in `~/dev/roofer-web`.

## Repo & Canon

- **Template workspace**: `~/dev/roofer-web` (Vite + React + TypeScript + Tailwind CSS).
- **Active files to swap**:
  - `public/logo.<ext>` (default `public/logo.png`, referenced by `siteConfig.brand.logo.src`)
  - `src/config/siteConfig.ts` (single source of truth for all brand, theme, market, estimator, and page content)
- **Per-client archive**: `clients/<client-slug>/` (`siteConfig.ts` + `logo.*`). **Never** store multiple clients' logos inside `public/` — Vite copies everything in `public/` into `dist/`, which would leak other prospects' assets.
- **Texas / storm copy canon**: Load `roofing-ppc-ground-truth` **before** editing copy whenever the roofer is in Texas or storm/insurance copy is touched.

## Step 1 — Extract Inputs (GBP + Reviews + Logo)

1. **Identity & NAP**:
   - Use the exact GBP business name (`brand.name`, `brand.shortName`, `brand.legalName`, `brand.dbaName`) — no keyword stuffing unless it is a real DBA.
   - Phone: `contact.phoneDisplay`, `contact.phoneSecondaryDisplay`, and digits-only `contact.phoneNumeric` + local `contact.phonePlaceholder`.
   - Address & hours: real HQ street address (`contact.hqAddress`) and real GBP hours (`contact.hoursLabel`; only claim `24/7` if the GBP lists 24-hour service).
   - Domain & email: use the GBP website/email if provided; otherwise set `info@<domain-or-slug>.com` and flag it as a placeholder in the final summary.
2. **Reviews & Rating**:
   - Set `reviews.rating`, `reviews.countLabel`, and `reviews.googleReviewsUrl` (the real GBP Maps link).
   - Populate `reviews.testimonials[]` with the **real** reviews provided (verbatim quotes, real reviewer names, city/state, relative dates). If fewer than 6 reviews were supplied, render only the real ones provided — **never** pad with invented reviews or leave prior-client reviews.
3. **Logo & Brand Colors**:
   - **If a logo is provided**: Inspect dimensions, background, and wordmark. Save to `public/logo.<ext>`, update `brand.logo.src`, set `brand.logo.showTextLockup: false` if the logo already includes the wordmark, and sample primary/secondary/accent hex colors into `siteConfig.theme`.
   - **If no logo is provided**: Remove any prior client's `public/logo.*` file, generate a crisp geometric roof-monogram `public/logo.svg` (transparent/clean badge with client initials), update `<link rel="icon">` in `index.html` to `/logo.svg`, and keep `brand.logo.showTextLockup: true`.
4. **Market, Roof Systems & Pricing**:
   - Set `market.city`, `stateCode`, `stateName`, `metroLabel`, `regionShort`, `climateLabel`, `stormLabel`, `countiesLabel`, and `market.validZipPrefixes` (e.g. `['75', '76']` for DFW, or `[]` for universal coverage).
   - Populate realistic local `sampleZipsPlaceholder`, `sampleCitiesPlaceholder`, `sampleStreetPlaceholder`, 6–10 real nearby suburbs in `market.serviceAreas[]`, `estimator.addressPresets[]`, and `market.serviceHubs[]` (use real HQ address + regional dispatch corridors; never invent fake suite numbers).
   - Adapt `services.items[]` and `estimator.materialSystems[]` to the roofer's actual GBP services and climate (e.g., Architectural Shingles / Class 4 Impact / Standing Seam Metal / Gutters / TPO in TX & Midwest vs. Tile R&R / Foam in AZ/FL).

## Step 2 — Hard Compliance & Truthfulness Rules

- **Zero fabricated credentials**: Never claim state license numbers, `GAF Master Elite`, `Owens Corning Platinum`, `$2,000,000` general liability, `50-Year Non-Prorated Warranty`, or `0% APR Financing` unless verified on the roofer's GBP, website, or K's notes. Replace unverified badges with factual GBP/service copy.
- **Texas legal hard stops (`roofing-ppc-ground-truth`)**:
  - Never mention a "25% rule" in Texas (that is Florida law only).
  - Never advertise claim negotiation or adjusting (`Tex. Ins. Code §4102.163`, *TDI v. Stonewater Roofing*) — avoid phrases like "Insurance Restoration Mastery", "Insurance Coordination", or "we handle your claim". Use contractor-role inspection language only (e.g., *"Written Storm & Hail Photo Report"*, *"We'll meet your adjuster on site"*).
  - Never imply waiving or absorbing deductibles (`HB 2102` / `Tex. Bus. & Com. Code §27.02`).

## Step 3 — Snapshot, Verify & Leakage Check

1. Save a backup snapshot of the new client's `src/config/siteConfig.ts` and `public/logo.<ext>` into `~/dev/roofer-web/clients/<client-slug>/`.
2. Run full verification in `~/dev/roofer-web`:
   ```bash
   cd ~/dev/roofer-web
   npm run lint
   npm test -- --run
   npm run build
   node ~/.gemini/harness/gate.mjs
   ```
   All checks must pass (`rung=DONE failures=0`).
3. Verify zero leakage from any prior client by grepping `dist/assets/*.js` for the previous client's name, city, phone, and license (e.g. `stone creek|phoenix|scottsdale|6025557663|324918`) — must return zero matches.

## Step 4 — Deploy to Isolated Cloudflare Pages Project

- **Approval gate**: Deploy immediately if K's prompt asked to deploy/publish it; otherwise stop after local build verification and ask: `"Deploy to https://<client-slug>.pages.dev?"`.
- **Cloudflare account**: `k.reid@rebootmedia.us` (`3d21198607dc10ea0dc9207c64fea62b`).
- Check existing projects first (`npx wrangler pages project list`).
- If `<client-slug>` does not exist yet, create it with `--force` (required on Wrangler v4 so it creates a Pages project instead of delegating to Workers):
  ```bash
  npx wrangler pages project create <client-slug> --production-branch main --force < /dev/null
  ```
- Deploy `dist/` to production (do **not** pass `--force` on `pages deploy`):
  ```bash
  npx wrangler pages deploy dist --project-name <client-slug> --branch main --commit-dirty=true < /dev/null
  ```
- Verify `HTTP/2 200` on `https://<client-slug>.pages.dev/`, `/services`, and `/logo.<ext>` via `curl -sI`.

## Common Mistakes

- Leaving `public/` polluted with previous clients' logos (always archive to `clients/<slug>/` outside `public/`).
- Leaving `brand.logo.showTextLockup: true` when the client's logo already contains their wordmark.
- Keeping Stone Creek's Phoenix ZIP prefix (`['85']`), Arizona climate copy, or unverified `GAF Master Elite` / `50-Year Warranty` badges on a new prospect's demo.
