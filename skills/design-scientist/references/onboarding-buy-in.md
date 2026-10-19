# Onboarding, sign-up and login: building buy-in

Read before designing, critiquing or auditing any first-run flow: welcome, questionnaire, sign-up, login, permission prompts, paywall placement, first-session Home. The craft rules still belong to the `better-*` skills; this file covers the *why* behind the order and the payoff.

## The core diagnosis

Drop-off in onboarding is rarely a screen-count problem. It is a **payoff problem**. People will answer 20+ questions when every answer visibly builds *their* thing (Noom and Cal AI run long flows and convert well). They quit when the questions feel like a form and the reward is a blank page.

Fix in this order: **the order of questions → the payoff → then cut screens.**

## Principles (brain first, then behavior)

1. **The first question sets the frame.** The first screen is judged pre-attentively, before it's read. Name, date of birth and sex read as a medical intake form. "What are you working toward?" reads as *about me*. Lead with the aspiration as one tap; collect stats second.
2. **Commitment builds from small yeses.** A one-tap answer that reflects the user's own goal starts commitment and consistency (Cialdini). Each later yes is cheaper. Never open with a hard or sensitive ask.
3. **Effort needs a visible return.** Effort turns into investment (the IKEA effect, endowed progress) only when the user can *see* answers turning into something. Every question should map to something they get back. If the tier they're on never uses an answer, don't ask it now.
4. **Show value before the account wall.** Put a personal result (their numbers, their plan, their preview) *before* sign-up, and frame sign-up as "Save your ___." Loss aversion then works for you: leaving means losing something they already have.
5. **One decision per screen.** Every sub-decision is a chance to stop and think "this is a lot" (Hick's Law, cognitive load). A screen that fans out into six choices should become one choice plus deferrals.
6. **Keep every promise the flow makes.** "Five screens," "About a minute," "Last step": if the real effort is bigger, people feel misled and trust collapses (expectation violation). Promise less, then keep it.
7. **No price before value.** A Free vs Paid comparison before anything has been used turns curiosity into a buying decision. Show the paid tier at the moment the user *feels* the work it removes (planning a week, the third day of manual logging, a feature they reached for), as a contextual paywall, never as an onboarding gate.
8. **Ask permission with a reason, at the moment of relevance.** A push, location or health prompt fired before anything has happened usually gets declined, and declines are rarely reversed. Ask after the first meaningful action ("Want a nudge at dinner?").
9. **Social identity is a retention engine.** If the product's growth goal is social (clubs, teams, friends), the first session must show it above the fold. An empty "activity will land here" slot is a wasted reward slot.
10. **Defer, don't delete.** Username, preferences, wearables, tours: ask the first time they matter (first social action, first plan, first sync), not in the first minute.

## Audit checklist for a first-run flow

Walk the flow as a brand-new user, count every interaction, and grade each item:

- [ ] Time from install to a useful home screen (target: under 60 s).
- [ ] Does the first question ask about the user's goal, not their data?
- [ ] Does every collected answer show up somewhere this user will see?
- [ ] Is there a personal result *before* the account wall?
- [ ] Is sign-up framed as saving something they already have?
- [ ] Is it one decision per screen?
- [ ] Do the copy promises ("N screens", "last step") match reality?
- [ ] Is the price or tier choice absent from onboarding and shown in context later?
- [ ] Is every OS permission prompt tied to a just-completed action?
- [ ] Does day-1 home show a single next action and the social layer (if social matters)?
- [ ] Do any legal or attestation checkboxes avoid gating the sign-in buttons? (Apple rejects that under App Store 2.1(a).)
- [ ] Are the step events instrumented (for example `onboarding_step_viewed`) so the leak can be measured, not guessed?

Report the leak location from data when it exists. Anonymous sessions overcount real people, so treat raw drop-off ratios as directional.

## Ethics line

Commitment, loss aversion and endowed progress are only ethical when the value is real. The user must actually keep what they were shown, can skip deferred steps, and is never trapped behind a paywall disguised as a step. Refuse fake progress bars, fake scarcity and confirmshaming, and offer the honest alternative (see `ux-laws.md`, dark patterns).

## Worked example: Siloh solo onboarding (2026-10)

Before: about 20 inputs across 4 screens, then a Free vs Coach screen labelled "Last step", a push prompt before the account existed, sign-up, a blocking username gate, a full-screen wearables offer and a 7-step tour. The user landed on a Home that said "Log what you eat as you go." The welcome screen had promised "Five screens"; the real flow was 15+ interactions. Data showed the leak at the top (welcome and about-you), not at the paywall.

After (recommended, then built as the short sign-on flow):
1. **Welcome:** one-line thesis, Start, Log in, and a small "Have a code?" link. Copy says "About a minute."
2. **Goal:** goal cards, one tap, auto-advance.
3. **You:** sex, age, height, weight. Units come from the locale and the name from Apple or Google. A required one-line "cleared to exercise" check sits here, never gating the sign-in buttons.
4. **Your numbers:** the reveal (calories, protein, training-day vs rest-day split), then "Save your numbers" with Apple or Google.

Deferred: food preferences (first plan), username (first social action), wearables (a Home checklist row), push (after the first logged meal), and the tour (replaced by a 3-item checklist). Club or invite codes route the user into that club after the reveal, because it's the highest-intent path. Pro appears only in context: "Build it yourself" vs "Have Siloh build it", after day 3 of manual logging, and on AI-only features. Canon line: "Free, you do the thinking. Pro, Siloh does it."
