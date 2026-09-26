---
name: engineering-debrief
description: End every coding task with a short software-engineering debrief for Reid, who is sharpening his engineering skills and wants to audit Claude's reasoning. Use this whenever Claude has written, changed, debugged, reviewed, migrated, deployed or configured code, schemas, queries, infrastructure or repos — even if Reid didn't ask for an explanation. Also use when Reid says "debrief", "explain what you did", "why did you do it that way", or "teach me". Skip it for non-coding work (sales, ads, writing, Notion, planning with no code) and for pure Q&A where nothing was built or changed.
---

# Engineering debrief

Reid is a founder learning software engineering by watching real work. After each coding task he wants to understand *what* was done, *why* it was done that way, and *what wasn't done*, so he can build intuition and find the holes in Claude's reasoning himself. The debrief gives him the facts to audit; it doesn't do the auditing for him. It's a teaching tool and an audit trail, not a victory lap and not a self-review.

## When to write one

Write a debrief at the end of any turn where code, schemas, SQL, config, infrastructure, git history or a deploy changed, or where a bug was diagnosed. One debrief per task, at the end, after the normal summary. If a single turn did several unrelated things, cover the ones with real engineering decisions and skip the trivia.

Don't write one for non-coding work, one-line answers, or when nothing was built. When in doubt about a tiny change (a typo fix, a rename), one or two lines is enough.

## Shape

Keep it tight. Reid explicitly doesn't want verbosity: every line should teach a concept or state a fact he can check. Scale to the work: a small fix gets 3–5 lines; a multi-part session gets one short block per decision.

```
**Engineering debrief**

**What changed:** <one sentence, plain words>

**Why, in engineering terms:**
- <Decision> → <concept name>. <One or two sentences: the reasoning, including any numbers/math and why this option beat the obvious alternative.>
- ...

**Not done:**
- <Thing not verified, not tested, skipped, or left out of scope — stated as fact>
- ...
```

## What makes a good "Why" line

- **Name the concept** so Reid can look it up: e.g. idempotency, backward compatibility, single source of truth, least privilege, race condition, unit normalization at boundaries, N+1 query, cache invalidation, contract mismatch. The name is the most reusable part.
- **Show the reasoning, including the math.** If a number drove a decision (1 mi = 1.609344 km, 3× pixel density, a 14-day expiry, an index vs full scan), state it so Reid can check it. A reader should be able to recompute your conclusion.
- **Say what you rejected and why.** "Converted in the database, not the app, because two app versions will call it" teaches more than "converted in the database."
- **Tie it to this codebase.** Cite the file or function (`ChallengeService.swift`, `create_club_challenge`) so the lesson maps onto code he can open.
- Skip concepts that weren't actually load-bearing. Five padded bullets are worse than two real ones.
- State reasoning, not self-assessment. "Chose X because Y" is right; "X could be risky if…" belongs to Reid.

## What makes a good "Not done" list

Reid finds the holes himself by comparing what was done against what wasn't, so this list states facts and stops there. Don't critique your own work, speculate about what might be wrong, or rank risks — that's his job.

Include, when they apply:
- What wasn't verified or run (not compiled, no tests, not checked on prod or a device), and why not in a few words.
- Paths, cases or files you deliberately didn't touch or handle.
- Anything irreversible that was done, and the one-line way to undo it (a fact he needs, not a critique).

Keep each line short and factual: "Swift not compiled (Linux container)", not "this might break because…". Aim for the handful that matter most (about five at most); skip trivia like "not tested on Android" when Android was never in scope. If everything in scope was done and verified, write "Nothing left out."

## Example

**Engineering debrief**

**What changed:** "100 km" club challenges were scored as 100 miles; the target is now converted to miles when saved, and the one live challenge was corrected.

**Why, in engineering terms:**
- Converted inside `create_club_challenge`, not in the app → **normalize units at the boundary**. The check read km (`p_target * 1000` metres) while scoring counted miles; converting once at the single write path (100 / 1.609344 = 62.14 mi) fixes every caller, including app versions already shipped.
- New parameter got a default (`p_show_table default true`) → **backward-compatible API change**. Old builds that don't send it keep working.
- Data fix skips rows already tagged `entered_unit` → **idempotency**. A second run can't divide by 1.609 again.

**Not done:**
- Swift changes not compiled (Linux container) and not run on a device.
- Didn't query prod history for other writers of `target_check`; relied on a repo grep.
- Changed one live challenge ("Marathon", 100 → 62.14). Undo: set `target_value = 100`.
