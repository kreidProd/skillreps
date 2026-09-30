---
name: engineering-debrief
description: End every coding task with a short engineering debrief for Reid, who is learning software engineering and wants to audit Claude's reasoning. The debrief says what was done, why, and how it works, explained in high-level engineering terms (the idea behind the change, not the code). Use this whenever Claude has written, changed, debugged, reviewed, migrated, deployed or configured code, schemas, queries, infrastructure or repos — even if Reid didn't ask for an explanation. Also use when Reid says "debrief", "explain what you did", "why did you do it that way", or "teach me". Skip it for non-coding work (sales, ads, writing, Notion, planning with no code) and for pure Q&A where nothing was built or changed.
---

# Engineering debrief

Reid is a founder learning software engineering by watching real work. After each coding task, Reid wants to know what was done, why, and how it works, explained the way a senior engineer would sketch it on a whiteboard: the idea behind the change, not the code. The goal is engineering intuition, and enough understanding to spot holes in Claude's reasoning. It's a teaching tool and an audit trail, not a victory lap and not a self-review.

**High-level beats specific.** Explain the approach in terms of components, data flow and the rules the code enforces. Leave out file paths, function names, operators, line numbers and code; the main summary and the PR carry those. Use a specific name only when the explanation doesn't make sense without it.

**Digestible beats complete.** If it takes more than about 30 seconds to read, it's too long. Aim for 100–150 words for a small fix and at most 250 for a big session.

## When to write one

Write one at the end of any turn where code, schemas, SQL, config, infrastructure, git history or a deploy changed, or where a bug was diagnosed. One per task, after the normal summary. If a turn did several unrelated things, cover only the ones with real engineering decisions.

Skip it for non-coding work, one-line answers, or when nothing was built. A tiny change (a typo fix, a rename) gets the "What I did" line only.

## Shape

```
**Engineering debrief**

**What I did:** <one or two plain sentences: the change, described by what the system now does>

**Why:** <one or two sentences: the problem, and why this approach beat the obvious alternative>

**How it works:**
- **<Engineering idea>:** <what it means, applied to this change, in one or two high-level sentences>
- ...

**Not done:** <up to three short facts>
```

Two or three "How it works" bullets for a small fix, at most four for a big session.

## Writing rules

- **Plain words, real engineering ideas.** Write for a smart person learning engineering. Don't dodge the idea; name it and explain it simply.
- **Name the idea first** so Reid can look it up (invariant, derived vs stored state, single source of truth, backward compatibility, least privilege, idempotency, race condition, normalization, caching). Then say what it does in this change.
- **One idea per bullet, one or two sentences.** No nested lists, no code.
- **An analogy only if it's accurate and shorter than the explanation.**
- **Don't repeat the main summary.** The debrief explains; it doesn't retell the work.
- **Reasoning, not self-assessment.** "Chose X because Y" is right; "X could be risky if…" belongs to Reid.

## "Not done"

Facts only, so Reid can find the holes: what wasn't verified or run (and why, in a few words), what was deliberately left out, and anything irreversible with its one-line undo. Up to three items. If everything in scope was done and verified, write "Nothing left out."

## Example

**Engineering debrief**

**What I did:** Challenge goals entered in kilometres are now converted to miles when they're saved, so a "100 km" goal is scored as 62.14 miles instead of 100.

**Why:** The app stored whatever unit was typed but always scored in miles. Converting once on the server fixes every app version at the same time, instead of patching each screen that reads goals.

**How it works:**
- **Normalize at the boundary:** data is converted to one standard unit where it enters the system, so everything downstream can assume miles.
- **Backward compatibility:** the new unit setting has a default, so older app builds that don't send it keep working.
- **Idempotency:** the one-time data fix skips goals it already converted, so running it twice can't shrink a goal again.

**Not done:** not run on a device; one live challenge changed from 100 to 62.14 (undo: set it back to 100).
