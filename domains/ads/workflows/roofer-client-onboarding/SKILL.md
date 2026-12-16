---
name: roofer-client-onboarding
description: "End-to-end onboarding, repo intake, 7-pillar website audit, and Reboot Ops wiring for a new roofer client or internal company. Use on 'new client', 'onboard roofer', 'clone and audit repo', or 'run client setup'."
version: 1.0.0
---

# Roofer Client Onboarding & Website Audit

Runs Reboot Media's repeatable Day-0 setup when onboarding a **new signed roofer** or an **internal / in-house company** with an existing website repository.

## Live Checklist (post at start and keep updated)

- [ ] **Stage 0:** Client Type & Trigger Gate
- [ ] **Stage 1:** Repo Intake & Local Workspace (`~/dev/<slug>-website`)
- [ ] **Stage 2:** 7-Pillar Website & Repo Audit
- [ ] **Stage 3:** Client Registration & Ops Wiring (Approval-Gated)
- [ ] **Stage 4:** Handoff to Parallel Kickoffs (`roofer-seo-geo-kickoff` / `roofer-ads-kickoff`)

---

## Stage 0 — Client Type & Trigger Gate

Identify the entity type before touching any repo or database:

1. **Signed Roofer Client:**
   - Confirm DocuSeal contract is completed (a territory deposit is **not** a signature).
   - Confirm setup fee cleared (ask K once if not in thread).
   - If either is missing, stop and report which gate is open.
2. **Internal / In-House Company** (e.g., Legacy Construction Group, Reboot-owned entities):
   - Bypass DocuSeal signature and setup-fee gates.
   - Tag entity as `in_house` in notes and `ops.public.clients` (`(In-House)` suffix in `display_name`).

Collect baseline identifiers: `client_id` (kebab-case slug), `display_name`, primary `domain`, `metro` / `state`, `client_email`, `crm_type` (`reboot_crm` / `gohighlevel` / `other`), and `crm_external_id` (Arc CRM company UUID if present).

---

## Stage 1 — Repo Intake & Local Workspace

1. Clone the website repository into `~/dev/<client-slug>-website`:
   ```bash
   git clone <repo-url> ~/dev/<client-slug>-website
   ```
   (If a private repo fails over HTTPS, use `gh repo clone <owner>/<repo> ~/dev/<client-slug>-website`.)
2. Inspect top-level structure without modifying files:
   - Framework & runtime (`package.json`, `next.config.*`, `wrangler.jsonc`, `build.mjs`, etc.)
   - Git history (`git log -n 10 --oneline`) and branch state
   - `.gitignore` coverage for `.env*` and secret hygiene
   - Asset footprint (`du -sh public public/*` or static asset dirs)
   - Local dependency/build readiness (`node_modules` presence; run `npm run lint` / `npm run build` only if dependencies exist and no external secrets are required).

---

## Stage 2 — 7-Pillar Website & Repo Audit (Read-Only)

Audit all 7 pillars and output a severity-ranked report (`P0` Critical/Legal/Blocker, `P1` High, `P2` Medium, `P3` Low) with clickable `file://` links:

1. **Stack, Build & Code Quality:** Framework/versions, build/lint/typecheck status, broken links or unused starter assets, monolithic/high-complexity files (cyclomatic complexity > 10 hotspots).
2. **Technical SEO & GEO Readiness:** `<title>`, `<meta name="description">`, `alternates.canonical`, `robots.txt`/`robots.ts`, `sitemap.xml`/`sitemap.ts`, OpenGraph tags, JSON-LD schema (`RoofingContractor` / `LocalBusiness`, `Service`, `FAQPage`), persistent `<h1>` hierarchy, and service/city page structure (check `roofer-seo-geo-kickoff` R07/R10: schema on every page, no near-duplicate city pages >80% identical without `noindex`).
3. **Tracking, Analytics & Conversion Plumbing:** Presence of GA4 (`G-*`), Google Ads (`AW-*`), GTM (`GTM-*`), Meta Pixel, Clarity; form submission target (CRM webhook vs third-party form like Web3Forms); conversion events on submit; `/thank-you` route; clickable `tel:`/`mailto:` links; TCPA/SMS consent disclosure; `/privacy`, `/terms`, `/sms-terms` pages.
4. **CRO, UX & Performance:** Above-the-fold CTA clarity, form friction, trust signals (real reviews, licenses, warranties vs stock/placeholder copy), media bloat (`public/videos`, unoptimized hero frame sequences, leaked reference screenshots), NAP consistency (local phone area code vs stated metro/address).
5. **Texas Roofing Legal & Copy Compliance (`roofing-ppc-ground-truth`):**
   - Scan all copy for **Tex. Ins. Code §4102.163** (*TDI v. Stonewater Roofing*) violations: advertising claim approval, negotiating with adjusters, representing claim scope, or acting as an "insurance specialist."
   - Scan for **Tex. Bus. & Com. Code §27.02** (HB 2102) violations: deductible waivers, "no out-of-pocket," or "free roof."
   - Scan for fabricated **"Texas 25% rule"** claims.
   - Flag any unapproved `"Pending legal / client approval"` placeholder text left in UI.
6. **Security & Deployment Readiness:** Hardcoded secrets/keys, `.env*` in `.gitignore`, form bot protection (Cloudflare Turnstile vs checkbox honeypot only), `dangerouslySetInnerHTML`/`innerHTML`, and Cloudflare Workers/Pages deployment config (`wrangler.jsonc`, `@opennextjs/cloudflare` or static `dist/`).
7. **Reboot Ops & Client Registration Gap:**
   - Read-only check against `ops` Supabase (`fqlgfmuiedrdowxnvcjv`) `public.clients`, `~/dev/reboot-automation-hub/automations/registry/clients.yaml`, and Arc CRM (`eihfbiajhhwyoalacyph`).
   - Identify missing client registration or unlinked CRM IDs.

---

## Stage 3 — Client Registration & Ops Wiring (Approval-Gated)

**Hard stop at the approval boundary.** Draft the exact registration artifacts and present them to K for explicit approval before executing any production write:

1. **Draft `ops` Supabase (`fqlgfmuiedrdowxnvcjv`) `public.clients` `INSERT`:**
   Include `client_id`, `display_name`, `client_email`, `crm_type`, `crm_external_id`, `metro`, `state`, `vertical` (`'roofing'`), `active`, `client_stage` (`'onboarding'`), `ads_state` (`'intake_access'`), `seo_state` (`'entity_setup'`).
2. **Registry Sync Command (after SQL approval):**
   `python3 ~/dev/reboot-automation-hub/automations/registry/render_registry.py --write`
3. **Shared Context (`agent-ctx`):**
   Record `reboot_<slug>_website_overview` in `personal` (`state_write`) with local clone path, stack, top P0/P1 findings, and pending registration status.

---

## Stage 4 — Handoff to Parallel Kickoffs

Once P0 legal/tracking blockers are logged and `ops.public.clients` is approved:

- **SEO/GEO:** Run `roofer-seo-geo-kickoff` (Stage 0–5: Access, Keyword Map, GBP, Site, Citations, Run).
- **Paid Search:** Run `roofer-ads-kickoff` (Phase 1–4: Intake, Plan, Build, Launch).
- **Site Launch / Cloudflare Worker:** If migrating or deploying from template, follow `~/dev/ss-roofing/docs/roofer-launch-playbook.md` (DNS → Resend → Maps key → Worker + Secrets → Smoke test → SMS alerts).

---

## Hard Stops

- **Never** mutate production `ops` Supabase (`fqlgfmuiedrdowxnvcjv`), `clients.yaml`, DNS, or Google Ads without explicit K approval.
- **Never** modify client repo files during the initial intake/audit unless explicitly asked to fix findings.
- **Never** ship *Stonewater* (Tex. Ins. Code §4102.163) or HB 2102 (Tex. Bus. & Com. Code §27.02) copy violations.
