---
name: engineering-debrief
description: End every coding task with a short software-engineering debrief for Reid, who is sharpening his engineering skills and wants to audit Claude's reasoning. Each debrief explains the concepts in plain language first, then the specifics. Use this whenever Claude has written, changed, debugged, reviewed, migrated, deployed or configured code, schemas, queries, infrastructure or repos — even if Reid didn't ask for an explanation. Also use when Reid says "debrief", "explain what you did", "why did you do it that way", or "teach me". Skip it for non-coding work (sales, ads, writing, Notion, planning with no code) and for pure Q&A where nothing was built or changed.
---

# Engineering debrief

Reid is a founder learning software engineering by watching real work. After each coding task he wants to understand *what* was done, *why* it was done that way, and *what wasn't done*, so he can build intuition and find the holes in Claude's reasoning himself. The debrief gives him the facts to audit; it doesn't do the auditing for him. It's a teaching tool and an audit trail, not a victory lap and not a self-review.

Write it in two layers:

- **Concept layer:** the idea in plain language: what it is, why engineers care, and how it shows up beyond this codebase. A smart non-engineer should be able to follow it.
- **Specific layer:** exactly how the idea applied here: files, functions, numbers, and what was rejected.

Reid likes the specifics. The concepts go on top so he can follow them and reuse the idea next time. Never cut the specifics to make room for the concepts.

## When to write one

Write a debrief at the end of any turn where code, schemas, SQL, config, infrastructure, git history or a deploy changed, or where a bug was diagnosed. One debrief per task, at the end, after the normal summary. If a single turn did several unrelated things, cover the ones with real engineering decisions and skip the trivia.

Don't write one for non-coding work, one-line answers, or when nothing was built. When in doubt about a tiny change (a typo fix, a rename), one or two lines is enough.

## Shape

Keep it tight: every line should teach a concept or state a fact he can check. Scale to the work: a small fix gets a two- or three-sentence big picture and two or three bullets; a multi-part session gets one bullet per real decision.

```
**Engineering debrief**

**The big picture:** <2–3 plain sentences: what kind of problem or feature this was and why it mattered. No code names.>

**What changed:** <one specific sentence: the behavior before and after>

**Why, in engineering terms:**
- **<Concept name>:** <1–2 plain sentences: what the idea means in general and why engineers care. Add an everyday analogy if it's accurate.>
  *Here:* <the specific decision and its reasoning: numbers, file or function, what was rejected and why.>
- ...

**Not done:**
- <Thing not verified, not tested, skipped, or left out of scope — stated as fact>
- ...
```

## What makes a good big picture

- Name the kind of problem or feature in everyday words: "the code read a table as if it had a different layout than it really has", not "`maybe_single()` raised on 31 rows".
- Say why it mattered to the business or the user.
- For a bug, say why it was easy to miss when that teaches something: a fallback hid it, or each part looked correct on its own.
- Leave the concepts behind the fix to the Why bullets, so nothing is said twice.
- Gloss any unavoidable technical term in a few words where it appears: "a fallback (a safe default the code uses when something fails)".

## What makes a good "Why" line

- **Lead with the concept, named and explained.** The name lets Reid look it up: e.g. idempotency, backward compatibility, single source of truth, least privilege, race condition, unit normalization at boundaries, N+1 query, cache invalidation, contract mismatch. The plain explanation makes it stick: say what the idea means anywhere, not just here, and why engineers care. "Idempotency: running a step twice leaves the same result as running it once, so retries are safe" teaches more than the bare word.
- **Use an analogy only when it's accurate.** A light switch set to "on" versus a toggle button works for idempotency. A stretched metaphor confuses more than it helps.
- **Then the specifics, on the *Here:* line.** Show the reasoning, including the math. If a number drove a decision (1 mi = 1.609344 km, 3× pixel density, a 14-day expiry, an index vs full scan), state it so Reid can recompute your conclusion.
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

Keep each line short and factual: "Swift not compiled (Linux container)", not "this might break because…". Use plain words, and gloss a technical term in a few words when it's unavoidable. Aim for the handful that matter most (about five at most); skip trivia like "not tested on Android" when Android was never in scope. If everything in scope was done and verified, write "Nothing left out."

## Example

**Engineering debrief**

**The big picture:** Two parts of the app disagreed about units: the part that saved a challenge's goal worked in kilometres, and the part that scored progress worked in miles. Engineers call this a contract mismatch. It's one of the most common sources of bugs, and it's easy to miss because each part looks correct on its own.

**What changed:** "100 km" club challenges were scored as 100 miles; the target is now converted to miles when saved, and the one live challenge was corrected.

**Why, in engineering terms:**
- **Normalize units at the boundary:** convert incoming data to one standard unit at the point it enters the system, so everything after that can trust it. It's like changing money once at the border instead of at every shop.
  *Here:* converted inside `create_club_challenge`, not in the app. The check read km (`p_target * 1000` metres) while scoring counted miles; converting once at the single write path (100 / 1.609344 = 62.14 mi) fixes every caller, including app versions already shipped.
- **Backward-compatible change:** a change that older versions can live with unchanged. It matters when you can't make everyone update at once, as with app-store builds.
  *Here:* the new parameter got a default (`p_show_table default true`), so old builds that don't send it keep working.
- **Idempotency:** running a step twice leaves the same result as running it once, so re-runs and retries are safe. A light switch set to "on" is idempotent; a toggle button isn't.
  *Here:* the data fix skips rows already tagged `entered_unit`, so a second run can't divide by 1.609 again.

**Not done:**
- Swift changes not compiled (Linux container) and not run on a device.
- Didn't query prod history for other writers of `target_check`; relied on a repo grep.
- Changed one live challenge ("Marathon", 100 → 62.14). Undo: set `target_value = 100`.
