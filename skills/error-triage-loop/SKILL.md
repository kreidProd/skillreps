---
name: error-triage-loop
description: >-
  Production error telemetry with an agentic triage loop — client reporter, scrubbing RPC, append-only events table, nightly SQL rollup into clusters, quota-capped daily agent, issue tracker + chat digest. Use when setting up production error visibility, error triage automation, "bugs from real usage not complaints", or an agent that files issues from logs.
version: 1.0.0
---

# error-triage-loop

Stack-agnostic (any app + Postgres + CI). Reference implementation: Siloh-io/app
(iOS + Supabase + GitHub Actions + Linear + Slack), built and shipped 2026-08-04.

## When to use this

- You want to know about production bugs before a user emails support.
- You already have a crash reporter (Sentry, etc.) but it only sees crashes —
  handled failures (retries, silent fallbacks, swallowed errors) are invisible.
- You want an agent that reads error logs and files issues, but don't want it
  hallucinating counts or trends, or burning API spend on every error.
- Someone asks for "an agent that triages bugs from logs" or "error visibility
  from real usage, not just complaints."

## Architecture (the load-bearing shape)

```
client reporter → scrubbing RPC → append-only events table
  → nightly SQL rollup into clusters → daily quota-capped agent
  → issue tracker + chat digest
```

Runs alongside a crash reporter (Sentry or similar) as a sibling system, not a
replacement. Crashes kill the process before any DB insert happens, so the
events table owns **handled** failures only — the two cover each other's blind
spots.

The killer feature over a SaaS error tracker: rows in your own table are
JOINable to product data. "11 users hit 402 — 9 have expired subscriptions" is
a query, not a support ticket investigation.

Reference: `supabase/migrations/20260801120000_error_events.sql`,
`20260804171843_error_clusters.sql`.

## Division of labor (the core principle)

**SQL counts. Models judge. Never the reverse.**

- SQL does ALL counting, dedup, and ranking — deterministic, free, cannot
  hallucinate.
- A cheap model (Haiku, batched, forced `tool_choice`) screens new clusters.
- An expensive model (Sonnet via headless `claude -p` with a real repo
  checkout) diagnoses only the top few clusters per day.
- The model never produces a number that gets trusted downstream — it only
  reads already-grouped rows and supplies judgment (genuine-bug calls,
  severity opinions, hypotheses).

Cost scales with **clusters diagnosed** (quota-capped), not with error volume.
10x users hitting the same bug is still one cluster and one diagnosis.

## Design decisions (each took debate — keep the why)

1. **Fingerprint excludes `user_id` and app version.** One user retrying 40x
   is 1 cluster (rank by `count(distinct user_id)`, not `count(*)`); a bug
   spanning 3 builds is 1 cluster, not 3. Include a fingerprint-algo version
   smallint in the hash; bumping it must re-fingerprint existing clusters in
   the *same* migration that changes the algo.
2. **Refusals (401/402/403/429) are classified server-side as a GENERATED
   column, not filtered out.** A SQL promotion rule makes refusal clusters
   triage-eligible once `distinct_users >= 3`: one user's 402 is a stale
   subscription; eleven users' 402 is a bug wearing a refusal costume.
   Hard-filtering refusals blinds you to your worst bug class — entitlement
   and auth-state bugs.
3. **Severity weight is exponential** (`data_loss` 1000 / `blocking` 50 /
   `degraded` 5 / `cosmetic` 1) `× distinct_users`, so severity dominates at
   small user counts and classes can't interleave — 15 cosmetic-bug users
   must never outrank 1 data-loss user. A deterministic severity **floor**
   comes from an operation-name regex (write-path ops → `blocking` minimum);
   the model may raise severity, never lower it.
4. **Nothing auto-closes.** An events table only records failures, so
   silence is ambiguous — fixed vs. nobody-walked-the-path vs.
   users-gave-up. Quiet clusters (≥14d) get flagged in the digest; a human
   closes. Recurrence reopens the *same* issue (regression history stays in
   one thread, and reopening costs no quota).
5. **Adopt, don't file, when there's a plausible match.** Before filing,
   search the tracker for open human-filed issues on the same area; on a
   plausible match, comment the telemetry onto it and link the cluster.
   Bias toward adopting — a stray comment is cheaper than a duplicate issue.
   Adoptions and reopens don't consume quota.
6. **Hard quota, computed in SQL** (e.g. 5 new issues / rolling 7 days).
   Filed diagnoses are **hypotheses**, and the issue template says so
   explicitly — the motivating production bug took 3 wrong diagnoses before
   the real one.
7. **The digest self-grades.** Report acceptance rate (filed vs. cancelled
   by a human); below ~50% means the loop is worse than manual triage — tune
   or pause it. The digest also reports its own last-successful-run gap: a
   missing digest for ≥48h is itself the alert (GitHub silently disables
   scheduled workflows after 60 days of repo inactivity — a fully idle repo
   goes triage-blind with no error of its own).
8. **Client reporter rules:**
   - Fire-and-forget — never awaited, never breaks a screen on failure.
   - Closed enum for error detail, not `localizedDescription` — that string
     echoes user-entered text and fires 0 or 2 times per error depending on
     where it's read (report at the throw site, not in a lazily-evaluated
     error-description property).
   - Client-side throttle *and* a server rate limit that **fails closed**:
     dropping telemetry is harmless, unbounded writes aren't.
   - DO report expected refusals (server classifies them, see #2). DO drop
     user cancellations.
9. **Scrub PII in SQL on every write** (emails, UUIDs, JWTs, digit runs),
   not just at the client layer — the guarantee has to hold even if a client
   is bypassed or a future caller writes directly to the RPC.
10. **Token discipline:**
    - A static surface→file map (JSON: surface/operation → code paths) turns
      "which files handle this" from paid exploration into a free lookup.
    - A rank floor keeps a shallow queue from sending junk to the expensive
      model on a quiet day.
    - Batch the cheap-model calls.

## Trigger/compute selection (already argued out — don't relitigate)

**Scheduled CI runner** (cron + manual dispatch) won over every alternative:

| Rejected | Why |
|---|---|
| Webhooks | Wrong shape — ranking and quota are batch computations over a window, not per-event reactions. |
| Edge functions | No repo checkout, so no code-reading diagnosis; wall-clock execution limits. |
| n8n / Zapier | Logic lives outside the repo, unreviewable in code review, and needs a whole new credential store + service for one daily job. |

Keep the agent's logic in repo files so the *trigger* stays swappable plumbing
(portable to a hosted scheduler later without touching the logic). Secrets
live in the scheduled workflow **only** — never any `pull_request` trigger on
a workflow holding live secrets (attacker-controlled PR content must never
reach a job that can spend money or file issues). Spend-cap the model API key
at the provider console too, not just in code.

## Deployment gotchas (each cost a real debug cycle)

- **No IPv6 on GitHub-hosted runners.** Supabase's direct `db.<ref>` hostname
  is IPv6-only → use the Supavisor **session pooler** instead. The pooler
  host's shard prefix (`aws-0`, `aws-1`, ...) is project-specific and is
  **not** derivable from region. Probe it: a dummy password gets
  "password authentication failed" on the right shard, "tenant not found" on
  the wrong one. Username is `postgres.<ref>`, not `postgres`.
- Install `deno`/`node` explicitly in the workflow; scope `deno --allow-env`
  to exactly the vars each script reads.
- The default `GITHUB_TOKEN` lacks `actions:read` — add a `permissions:`
  block for run-history lookups. Once *any* permissions block exists in the
  workflow, everything is deny-by-default — re-add `contents: read` too, or
  checkout breaks.
- `revoke all from public` does **not** remove default-privilege grants to
  `authenticated`/`anon` — on functions *and* tables (RLS doesn't gate
  `TRUNCATE`, either). Verify `pg_proc.proacl` / `pg_class.relacl` **live**
  after every apply; a migration diff won't show you this.
- CLI output formats drift across versions (`supabase migration list` grew
  backtick-wrapping mid-project and broke a naive parser). Parse defensively;
  fail loudly on an empty ledger rather than silently treating it as "no
  migrations."
- **First run is always dry**, via manual dispatch. Dry gates *only* the step
  that spends money or writes to the tracker — everything else (export,
  classify, rank, digest) still runs, so the digest previews what a live run
  would do. The dry-run ladder is cheap insurance: it caught 5 environment
  bugs at zero cost before the first live run.

## Rollout order

1. Schema + scrubbing RPC
2. Client reporter (compile it, and archive-build it in Release mode — debug
   config differences have hidden telemetry code before)
3. Clustering (the nightly rollup)
4. Workflow — wire secrets *first*; a secretless scheduled run just fails red
5. Dry run via manual dispatch
6. Go live

Ship ingestion before clustering if the timeline allows a gap — tuning
fingerprints against imagined error shapes is guesswork; tuning them against
a week of real rows is not.

## Reference implementation

Siloh-io/app:
- `supabase/migrations/20260801120000_error_events.sql` — events table,
  server-side fingerprint function + trigger, expectedness classification.
- `supabase/migrations/20260804171843_error_clusters.sql` — nightly rollup,
  severity ranking, refusal-promotion rule.
- `.github/workflows/error-triage.yml` — the scheduled runner, secrets,
  dry-run gating.
- `scripts/error-triage/` — `PROMPT.md` (agent instructions), `classify.ts`
  (Haiku screening), `digest.ts` (Slack digest + self-grading), `surface-map.json`
  (surface → file lookup table).
- `docs/error-triage-setup.md` — operator's guide (secrets, first run,
  reading the digest).
- `ios/Siloh/Utilities/ErrorTelemetry.swift` — the client reporter.

## Notes

- This only works if the app has an events table it owns. A pure SaaS-tracker
  setup (Sentry alone) can't do the SQL-join trick or the SQL-side quota/rank
  math — you'd be back to a human reading a dashboard.
- If there's no CI/cron surface available at all, the loop still works
  logically as a design, but the "scheduled CI runner" trigger choice above
  is the one part of this skill that's genuinely environment-dependent —
  substitute whatever cron-with-secrets primitive the stack has, keeping the
  logic in repo files either way.
