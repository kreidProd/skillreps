# Phase 7 — Landing Page

The landing page is half of the CVR equation. Even perfect ads die on a bad LP. Reboot's standard: one LP per campaign or service, single CTA path, mobile-first, sub-3-second load. Reuse the React template system (`config` object at top, 5-min reskins per prospect, hosted on Cloudflare Pages).

---

## Required structure — every LP, every time

### Above the fold (visible without scrolling on mobile)

1. **Trust strip** (very top, 2–3 trust signals)
   - "Licensed & Insured" / "GAF Master Elite" / "4.9★ on Google (500+ reviews)"
2. **Logo + tracked phone number** (right side, click-to-call)
3. **H1** — Matches search intent verbatim
   - "[Service] in [City]" e.g., "Roof Replacement in Dallas"
4. **Subhead** — Differentiator + offer
   - "Family-owned since 1998. Free inspection. No-pressure quotes."
5. **Hero photo** — Real photo. Crew on a roof, truck with logo, before/after. Never stock.
6. **Lead form** OR **call CTA**
   - Form: 4 fields max — Name, Phone, ZIP, Service Type (dropdown). NO email-only.
   - Call: massive button "Call Now: [tracked number]" on mobile
7. **Sub-CTA** — "Or schedule online in 60 seconds" → Cal.com / form modal

### Below the fold (in order)

8. **Social proof bar** — Review count, average rating, BBB badge, manufacturer cert badges
9. **3 quick benefits** — Why pick this contractor (icons + 1-line each)
   - "Free Inspection" / "Same-Day Service" / "Lifetime Workmanship Warranty"
10. **Service-specific content** — What they're searching for, explained in 2–3 paragraphs
11. **Process section** — 3–4 step "what happens when you call us"
12. **Testimonials** — 2–3 real customer quotes with name + city. Photo if possible.
13. **Recent work** — 3–6 before/after photos with city tags
14. **Service area section** — Map or list of cities served
15. **FAQ section** — 4–6 common questions (financing, warranty, response time, insurance)
16. **Trust signals row** — Manufacturer cert logos, BBB logo, license # display
17. **Bottom CTA** — Repeat the form + phone CTA from hero
18. **Sticky CTA bar on mobile** — Phone + form button, always visible

---

## Page elements that MUST be present (checklist)

| Element | Required value |
|---|---|
| H1 matches search intent | Yes, exact match where possible |
| Phone in header | Yes, click-to-call (`tel:` link) |
| Form above the fold | Yes, on mobile too |
| Real photos | Yes, no stock |
| Review count + rating | Yes |
| Manufacturer certs | Yes if applicable |
| License # | Yes (state required disclosure in many states) |
| BBB rating | Yes if A+ |
| No nav menu | Yes — single conversion path |
| Mobile load < 3s | Yes (PageSpeed Insights mobile ≥ 70) |
| Sticky CTA on mobile | Yes |
| Service area listed | Yes |
| Thank-you page | Yes — separate page for conversion firing |
| Schema markup | LocalBusiness + AggregateRating |

---

## LP by campaign — one per

| Campaign | LP slug | H1 |
|---|---|---|
| Brand | `/` (home or `/welcome`) | "[Client Name] — [Headline Tagline]" |
| Emergency | `/emergency-roof-repair-[city]` | "Emergency Roof Repair in [City]" |
| Replacement | `/roof-replacement-[city]` | "Roof Replacement in [City]" |
| Repair | `/roof-repair-[city]` | "Roof Repair in [City]" |
| Storm | `/storm-damage-roof-[city]` | "Storm Damage Roof Repair in [City]" |
| Inspection | `/free-roof-inspection-[city]` | "Free Roof Inspection in [City]" |
| Metal | `/metal-roof-installation-[city]` | "Metal Roof Installation in [City]" |
| Commercial | `/commercial-roofing-[city]` | "Commercial Roofing Contractor in [City]" |
| Gutters | `/gutters-[city]` | "Gutter Installation in [City]" |

Each LP gets a thank-you page: `/[slug]/thank-you`. Conversion tag fires on thank-you load.

---

## Form best practices

- **4 fields max** — Name, Phone, ZIP, Service Type. Add Email only if email nurture is the planned follow-up channel.
- **Phone field uses `type="tel"`** — pulls numeric keypad on mobile.
- **Submit button copy**: "Get My Free Inspection" or "Get My Quote" — not "Submit".
- **Below-form microcopy**: "We'll call you within 60 minutes during business hours."
- **Honeypot field** — invisible to humans, catches bot submissions. Required.
- **Form provider**: Webflow native, Formspree, or custom POST to backend. Submit-then-redirect-to-thank-you-page pattern.

---

## Mobile speed — non-negotiable

70%+ of roofing traffic is mobile. Slow mobile = lost CVR.

| Issue | Fix |
|---|---|
| Heavy hero image | WebP format, max 200KB, lazy-load below-fold images |
| Webfont blocking | Preload critical fonts, swap fallback |
| Multiple JS bundles | Code-split, defer non-critical |
| Render-blocking CSS | Inline critical CSS, async the rest |
| Embedded video | Use poster image, lazy-load iframe |
| Third-party scripts | Audit — keep only what conversion-tracks |

Target: PageSpeed Insights mobile score ≥ 70. Stretch: ≥ 85. Test at `pagespeed.web.dev`.

---

## Reboot React template — fastest path

Reboot has a React landing page template system (CONFIG object at top, inline SVGs, 5-step qualifying booking modal, hosted on Cloudflare Pages at `roof-8dg.pages.dev`).

**To reskin for a new client (5 minutes):**
1. Duplicate the template repo
2. Edit `CONFIG` object:
   ```js
   const CONFIG = {
     clientName: "Client Name Roofing",
     city: "Dallas",
     phone: "+1-214-555-0100",  // tracked number
     reviewCount: 487,
     rating: 4.9,
     certifications: ["GAF Master Elite", "BBB A+"],
     services: ["Replacement", "Repair", "Inspection", "Storm Damage"],
     primaryColor: "#0066CC",
     // ...
   }
   ```
3. Drop in 3–6 real photos (hero + recent work)
4. Update testimonials object
5. Deploy to Cloudflare Pages (~2 min)
6. Add custom domain or subdomain

This template ships with all required structure, schema markup, conversion-firing on submit + thank-you page, and mobile sticky CTA.

---

## When client won't allow LP build

Some clients refuse to let Reboot replace their site. Fallback:
1. Build LPs on a subdomain (`go.theirsite.com`) and run ads there.
2. Use Unbounce, Instapage, or Webflow CMS — fast, no developer required.
3. If they insist on running ads to their existing site, document the CVR delta you expect (3.7% → 7%+ with proper LP) and capture in writing that the client is choosing the lower CVR path. CYA.

---

## Phase 7 → Phase 8 gate

Move to launch day (Phase 8) when:
- One LP per campaign live and tested on mobile + desktop
- Form submission tested end-to-end (form → thank-you page → conversion tag fire → CRM tag)
- Mobile PageSpeed ≥ 70 on every LP
- Sticky mobile CTA verified
- Schema markup verified via Google Rich Results Test
- Each LP URL final-confirmed and entered into the campaign's Final URL field

Once these green: campaign tree + keywords + ads + tracking + LPs all complete. Time to push live.
