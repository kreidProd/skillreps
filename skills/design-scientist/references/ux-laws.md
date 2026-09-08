# UX Laws, Cognition & Behavioral Principles

Read this to name the principle behind a recommendation and to diagnose *why* something works or fails. Citing the mechanism is what separates expert critique from taste.

## Perception & attention (neuroscience)
- **Pre-attentive processing** — the brain registers a few visual properties (color, orientation, size, motion) in <250ms before conscious attention. Use exactly one of these to make the primary action win. If many elements claim it, the search becomes serial and slow.
- **Foveal vs. peripheral vision** — only ~2° of the visual field is sharp. Critical info must sit on the likely gaze path; periphery is for motion cues and ambient context.
- **Von Restorff (isolation) effect** — the item that differs is remembered and noticed. One distinct CTA beats five colorful buttons.
- **Change blindness** — users miss changes that aren't in focus or aren't announced. Confirm state changes explicitly (toast, inline update, motion).
- **Serial-position effect** — first and last items in a list are best recalled. Put the most important nav/menu items at the ends.

## Decision & load
- **Hick's Law** — decision time grows with the number/complexity of choices. Reduce options, use progressive disclosure, set smart defaults.
- **Miller's Law** — ~7±2 chunks in working memory. Chunk phone numbers, steps, menus.
- **Cognitive load** — intrinsic (task), extraneous (bad UI), germane (learning). Your job is to crush extraneous load: remove, group, default, and pre-fill.
- **Tesler's Law (conservation of complexity)** — every system has irreducible complexity; decide whether the user or the system absorbs it. Absorb it for them wherever possible.
- **Recognition over recall** — show choices rather than make users remember them (menus over command lines for most users).

## Interaction
- **Fitts's Law** — time to hit a target ∝ distance / size. Make primary targets big and near; use edges/corners.
- **Jakob's Law** — users spend most of their time on *other* products and expect yours to work the same way. Honor conventions (cart icon top-right, back gesture, underlined links) unless you have a strong reason and a clear payoff.
- **Doherty Threshold** — keep system response <400ms or perceived productivity drops. Below that, use optimistic UI, skeletons, and progress feedback.
- **Postel's robustness** — be liberal in what input you accept (parse messy dates/phones), strict in what you produce.

## Motivation & behavior (use ethically)
- **Fogg Behavior Model** — Behavior = Motivation × Ability × Prompt. To get an action: increase motivation, make it easier, or prompt at the right moment. Easiest lever is usually **Ability** (reduce friction), not nagging.
- **Hook model** — trigger → action → variable reward → investment. Powerful and easy to abuse; use to build genuine habits, never compulsion traps.
- **Peak-end rule** — people judge an experience by its most intense moment and its end. Invest in the peak (the "aha") and a graceful finish (success states, thoughtful empty/he done screens).
- **Zeigarnik effect** — unfinished tasks nag at memory; progress bars and checklists leverage this productively.
- **Goal-gradient effect** — motivation increases near the finish; show progress and "almost there" framing.
- **Loss aversion** — losses loom ~2× larger than equivalent gains; frame carefully and honestly.
- **Cialdini's principles** — reciprocity, commitment/consistency, social proof, authority, liking, scarcity, unity. Persuasion tools; cross into **dark patterns** the moment they deceive or coerce.

## Dark patterns to refuse
Refuse and offer an ethical alternative when asked for: fake scarcity/countdowns, confirm-shaming ("No, I don't want to save money"), hidden costs revealed late, roach-motel cancellation, pre-checked consent, disguised ads, or contrast/ordering that tricks the eye into the profitable-for-you choice. Ethical persuasion makes the *good* choice the easy choice; dark patterns make the *bad-for-the-user* choice the easy one.

## Using a principle in critique
Pattern: **Observation → principle → consequence → fix with values.**
> "The two buttons have equal weight (no Von Restorff winner), so the eye has to read both before deciding (Hick's Law) — that hesitation is likely costing you clicks. Make 'Continue' the only filled button; demote 'Back' to a text link."
