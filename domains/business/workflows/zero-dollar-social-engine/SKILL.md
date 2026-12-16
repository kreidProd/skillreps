---
name: zero-dollar-social-engine
description: Build and run a $0/mo, zero-laptop, phased autonomous social media and inbound lead engine (X + developer/founder forums + YouTube comments -> human Yes/No approval queue -> inbound funnel). Trigger when setting up organic social growth, inbound community monitoring, or porting the SignalProof social engine to a new project.
version: 1.0.0
---

# Zero-Dollar Social & Inbound Engine

## When to use this

- Launching a `$0/mo`, serverless/VM-only organic social and inbound lead engine for a SaaS, agency, or niche product.
- Avoiding platform bans, AutoMod removals, and AI-slop voice while keeping human Yes/No approval over every post.
- Porting the battle-tested SignalProof social & inbound pipeline to a new business or client.

## Hard Guardrails (`$0` & Anti-Ban)

1. **`$0/mo` stack only:** No `$30/mo` Grok Bot, no `$200/mo` X Basic API, no paid Postiz Cloud, no Canva Pro.
2. **Zero automated replies to strangers:** Bots scout conversations and draft replies; a human approves and posts. Automated keyword-triggered replies get X accounts suspended.
3. **Respect community & age rules:** Enforce a `strict_no_links` flag for zero-link communities (e.g., `r/woocommerce` Rule #1 bans promotional links/mentions in both posts and comments) and account-age gates (e.g., `r/shopify` AutoModerator deletes comments from accounts `<30 days` old).
4. **Standalone niche teardown persona:** An independent teardown/builder account (e.g., "Checkout & Ecom Teardown") outperforms a stiff corporate logo account.
5. **Bio & Pinned Post funnel:** Keep replies 100% helpful and link-free during warmup; let profile curiosity convert visitors via Bio + Pinned Post.

## 6-Repo Lean Triage (Keep vs. Skip)

When evaluating popular X/AI social-bot repo stacks, keep only what adds `$0` signal without bloat:

| Repo | Decision | Role in This Engine |
| --- | --- | --- |
| `blader/humanizer` | **Keep (rules)** | Bake its anti-AI strip list directly into `brand/voice.md`. |
| `egbertbouman/youtube-comment-downloader` | **Keep (`$0` Scout)** | Mine recurring questions and frustrations from niche YouTube video comments. |
| `mvanhorn/last30days-skill` | **Skip** | Replaced by the `$0` 5-source server Scout cron. |
| `unclecode/crawl4ai` | **Skip** | Overkill; stdlib RSS and public JSON APIs suffice. |
| `remotion-dev/remotion` | **Skip** | Replaced by lightweight Playwright HTML-to-PNG cards or HyperFrames. |
| `gitroomhq/postiz-app` | **Defer to Phase 3** | Only self-host on VM once expanding beyond X to LinkedIn/Threads/IG. |

## Phased Rollout

### Phase 0 — Voice & Funnel

1. **Grill interview (5 questions):** Lock niche, standalone persona name, 3 content pillars, CTA target (lead magnet / free scan / landing page), and 5–10 real writing samples.
2. **Write `brand/voice.md`:** Encode sentence cadence, hook patterns, and the `blader/humanizer` banned list:
   - Never use: `"Here's the thing"`, `"Let's dive in"`, `"game-changer"`, `"unlock"`, `"delve"`, `"tapestry"`, `"It's not X, it's Y"`, emoji spam, hashtags, em/en dashes (`—`/`–`), unsourced claims, or forbidden compliance/legal trigger words.
3. **Set Bio & Pinned Post funnel:** Clear one-line value prop + link to the free entry tool or landing page.

### Phase 1 — `$0` Serverless Scout + Warmup + Writer + Approval Gate

1. **Server Scout (4h VM cron or GitHub Actions):** Poll zero-auth public APIs/RSS (`wp_forums` RSS, GitHub Open Issues, Dev.to API, HN Algolia API, StackExchange API, `youtube-comment-downloader`, Monid) and upsert scored threads into the DB queue.
2. **3-Phase Automatic Warmup State Machine (`inbound_warmup_state`):**
   - **Phase 1 (`warmup_zero_link`):** `<14 days` OR `<15` posted replies -> max `2 replies/day`, **0 links, 0 brand mentions**.
   - **Phase 2 (`soft_technical_help`):** `<30 days` OR `<30` posted replies -> max `4 replies/day`, still **0 links**.
   - **Phase 3 (`full_guide_link`):** `30+ days` AND `30+` posted replies -> max `8 replies/day`, unlocks guide links **only** where `strict_no_links = false`.
3. **Daily Writer (8:00 AM VM cron, stdlib Python + optional Jev/Gemini free tier):** Generate `1` original post (with `3` contrarian hooks) + `3–5` high-intent reply drafts -> insert into `social_post_queue` and ping Slack/dashboard.
4. **`$0` X Search:** Surface 1-click `x.com/search?f=live` query links inside the dashboard instead of paying `$200/mo` for X Basic API.
5. **Approval UI:** Copy / Approve / Reject buttons in the dashboard + Slack Yes/No. Nothing publishes without explicit human approval.

### Phase 2 — `$0` Automated Hands & Visuals (after 3–7 days of clean manual approvals)

1. **X Free Write-Only API (`$0`, ~500 posts/mo):** Auto-publish **approved original posts only** on schedule (keep replies manual).
2. **Clean Visual Cards:** Render `<10`-word teardown/stat cards via Playwright HTML-to-PNG (or HyperFrames) using `brand/visuals.md` tokens.

### Phase 3 — Monday Analyst & Multi-Platform Repurposing

1. **Monday 9:00 AM Analyst:** Compare top 3 vs. bottom 3 posts (impressions, bookmarks, replies, profile visits). Flag small sample sizes honestly and propose edits to `brand/voice.md` for human approval.
2. **Multi-platform expansion (one channel at a time):** Self-host `postiz-app` on the VM only when ready to adapt approved X posts into LinkedIn, Threads, and IG carousels.

## Reference Implementation

Live production implementation in `~/dev/signalproof`:
- `brand/voice.md` — Persona, hook patterns, and `blader/humanizer` strip rules.
- `scripts/inbound_community_monitor.py` — `$0` multi-source Scout + 3-Phase Warmup State Machine.
- `scripts/social_scout_writer.py` — Daily 8:00 AM Writer feeding `social_post_queue`.
- `supabase/migrations/20261215090000_social_post_queue.sql` — Queue schema and warmup state table.
