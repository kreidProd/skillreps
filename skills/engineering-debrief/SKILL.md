---
name: engineering-debrief
description: End every coding task with a short, plain-language engineering debrief for Reid, who is sharpening his engineering skills and wants to audit Claude's reasoning. The debrief is a one-line summary, two or three concepts in everyday words tied to what was done, and what's left. Use this whenever Claude has written, changed, debugged, reviewed, migrated, deployed or configured code, schemas, queries, infrastructure or repos — even if Reid didn't ask for an explanation. Also use when Reid says "debrief", "explain what you did", "why did you do it that way", or "teach me". Skip it for non-coding work (sales, ads, writing, Notion, planning with no code) and for pure Q&A where nothing was built or changed.
---

# Engineering debrief

Reid is a founder learning software engineering by watching real work. After each coding task he wants the concepts behind it, in plain words, tied to what was actually done, so he builds intuition and can spot holes in Claude's reasoning himself. It's a teaching tool and an audit trail, not a victory lap and not a self-review.

**Digestible beats complete.** Reid reads this at the end of a long reply. If it takes more than about 30 seconds to read, it's too long. Aim for 80–120 words for a small fix and at most 250 for a big session.

## When to write one

Write one at the end of any turn where code, schemas, SQL, config, infrastructure, git history or a deploy changed, or where a bug was diagnosed. One per task, after the normal summary. If a turn did several unrelated things, cover only the ones with real engineering decisions.

Skip it for non-coding work, one-line answers, or when nothing was built. A tiny change (a typo fix, a rename) gets the one-line summary only.

## Shape

```
**Engineering debrief**

**In one line:** <the whole story in one plain sentence: what was wrong or needed, and what changed>

**Concepts:**
- **<Concept name>:** <what it means anywhere, in 15 words or fewer>. *Here:* <how it applied, in 25 words or fewer>.
- ...

**Not done:** <up to three short facts>
```

Two or three concept bullets for a small fix; one per real decision for a big session, still one line each.

## Writing rules

- **Everyday words.** Write for a smart non-engineer. If a technical term is unavoidable, explain it in a few words where it appears.
- **One line per concept.** The concept name comes first so Reid can look it up (idempotency, backward compatibility, contract mismatch, single source of truth, race condition, least privilege, N+1 query, cache invalidation). Then its plain meaning, then *Here:* with the specific.
- **One specific per bullet.** The *Here:* part carries the fact Reid can check: one file or function, or the one number that drove the decision (100 km = 62.14 mi). Leave the rest to the main summary.
- **No nested lists, no long sentences.** If a bullet needs a second sentence, the concept isn't load-bearing or the detail belongs in the summary.
- **An analogy only if it's accurate and shorter than the explanation.**
- **Don't repeat the main summary.** The debrief adds the concepts; it doesn't retell the work.
- **Reasoning, not self-assessment.** "Chose X because Y" is right; "X could be risky if…" belongs to Reid.

## "Not done"

Facts only, so Reid can find the holes himself: what wasn't verified or run (and why, in a few words), what was deliberately left out, and anything irreversible with its one-line undo. Up to three items. If everything in scope was done and verified, write "Nothing left out."

## Example

**Engineering debrief**

**In one line:** The app saved challenge goals in kilometres but scored them in miles, so "100 km" meant 100 miles; goals are now converted to miles when saved.

**Concepts:**
- **Normalize at the boundary:** convert data to one standard unit where it enters the system. *Here:* `create_club_challenge` converts once (100 km = 62.14 mi), so every app version gets it right.
- **Backward compatibility:** a change older versions can still work with. *Here:* the new setting has a default, so old app builds keep working.
- **Idempotency:** running something twice gives the same result as running it once. *Here:* the data fix skips rows it already converted.

**Not done:** Swift not compiled or run on a device; one live challenge changed from 100 to 62.14 (undo: set it back to 100).
