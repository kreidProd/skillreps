# Onboarding, sign-up and login: building buy-in

Read before designing, critiquing or auditing any first-run flow: welcome, questionnaire, sign-up, login, permission prompts, paywall placement, first-session Home. The craft rules still belong to the `better-*` skills; this file covers the *why* behind the order and the payoff.

## The core diagnosis

Drop-off in onboarding is rarely a screen-count problem. It is a **payoff problem**. People will answer 20+ questions when every answer visibly builds *their* thing (Noom and Cal AI run long flows and convert well). They quit when the questions feel like a form and the reward is a blank page.

Fix in this order: **the order of questions → the payoff → then cut screens.**

## What the brain is doing during onboarding

Reason from these mechanisms, not from screen counts. Name the mechanism in every recommendation.

- **Threat check first (amygdala, ~50–100 ms).** Before reading, the brain asks "is this safe and worth it?" Dense forms, sensitive asks (date of birth, weight, sex, payment) and walls of text register as cost or threat. A single big goal choice and one clear button register as safe. The first screen must pass this check pre-attentively.
- **Working memory holds about 4 chunks (prefrontal cortex).** Every field, choice and paragraph on a screen draws from that budget. Once it's spent, the user feels "this is a lot" and the cheapest relief is leaving. Spend the budget on one decision per screen.
- **Dopamine follows *expected* reward, not effort (reward prediction).** Motivation spikes when a reward is anticipated and confirmed. Questions with no visible payoff produce prediction error with no reward, and motivation decays screen by screen. A reveal ("here are *your* numbers") is the dopamine hit that makes the effort feel worth it.
- **Self-relevance lights up the medial prefrontal cortex.** People attend to and remember information about *themselves* far better than generic content. Their name, their goal and their numbers on screen hold attention; generic feature tours don't.
- **Goal-gradient effect.** Effort speeds up as the finish line gets closer. Show real progress (2 of 4), never fake progress, and keep the line short enough that the end is visible from the start.
- **Zeigarnik effect.** An unfinished task stays active in memory. A started-but-unsaved result ("Save your numbers") pulls people back to finish; a half-done form they gained nothing from doesn't.
- **Loss aversion (losses weigh about 2× gains).** Once the user owns a result, losing it hurts more than gaining it pleased. That is why the account wall goes *after* the reveal.
- **Commitment and consistency.** A small, voluntary, self-describing yes ("I want to build muscle") makes later yeses consistent with the person's self-image. The first tap should be identity, not data.
- **Peak-end rule.** People judge an experience by its peak and its end. End onboarding on the reveal (the peak), not on a permission prompt, a paywall or a tour.
- **Decision fatigue and Hick's Law.** Choice time grows with the number of options, and each decision drains the next. Defaults, auto-advance and deferral beat choice.
- **Trust is prediction accuracy.** The brain trusts what behaves as predicted. Every broken promise ("Five screens" that becomes 15) is a prediction error that reads as deception.

## Short by default

Buy-in dies with length that doesn't pay. Treat time as the scarcest budget:

- **Target: install to a useful Home in under 60 seconds, about 4 screens, one tap to make the account.** Anything over that has to earn its place with a visible payoff.
- **The cut test for every screen and field.** "Does this tier use this answer *now*, and will the user see it come back?" If not, defer it to the moment it matters. Don't delete it.
- **One idea per screen, one primary action per screen, no scrolling on question screens.**
- **Copy: one line of headline, one line of support.** If a screen needs a paragraph to explain itself, the screen is wrong.
- **Auto-advance on single choices.** Take inputs from the platform (locale for units, Apple or Google for the name) instead of asking.
- **Count interactions, not screens.** A "short" flow with a username gate, wearables sheet, permission prompt and 7-step tour bolted on after it isn't short.

## What makes someone buy in (the brain, then the mind)

Buy-in is decided fast and mostly below awareness. Design for these mechanisms, in the order the user meets them:

- **The first 50 ms is a threat-or-reward call.** Pre-attentive vision judges density, contrast and faces before any word is read. A dense form reads as work (a threat); one big tappable question reads as easy (a reward). Processing fluency, meaning how easy something is to take in, is felt as trust and as "this is for me."
- **"Me" grabs attention.** Self-referential content (my goal, my body, my numbers) gets privileged attention and memory. Every early screen should be about the user, not the product.
- **Anticipation beats delivery.** Dopamine tracks *expected* reward and the surprise when it beats expectation (reward prediction error). Tease the result ("Building your numbers…") and then deliver something specific and slightly better than expected. A generic result kills the loop.
- **Working memory holds about four things.** Each extra field, choice or unknown spends the prefrontal budget, and decision fatigue drives the "I'll do this later" exit. One decision per screen keeps the budget intact.
- **Sensitive asks trigger caution.** Weight, age, body photos, health data and payment raise vigilance. Ask them after a yes, with the reason attached ("to set your calories"), never as the first screen.
- **Progress pulls.** Goal-gradient: effort speeds up as the finish nears. Zeigarnik: unfinished things nag. A short, honest progress indicator that starts partly filled (endowed progress) works, as long as the start is real.
- **Identity locks it in.** "I'm someone who trains" outlasts any discount. Reflect the user's chosen identity back in copy ("Built for your lean bulk") and make the first action match it.
- **Peak and end are what's remembered.** People judge the flow by its best moment and its last one (peak-end rule). Make the reveal the peak and end on one clear next action, never a settings screen.

## Keep it short: the cut rules

- **Target:** install to a useful Home in under 60 s, at most 4 decision screens before the reveal, and one tap per screen wherever possible.
- **Cut test for every question:** (1) does this tier use the answer *today*? (2) can it be inferred (locale, Apple or Google name, device, health data later)? (3) can it wait until the moment it matters? A question that fails (1), or passes (2) or (3), leaves onboarding.
- **Prefer defaults to questions.** Pre-select the most common answer and let the user change it on the reveal.
- **Count interactions, not screens.** A screen with six fields is six asks.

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

## How to research a flow (the method)

This is how the Siloh assessment was done. Run it before recommending anything on an existing flow.

1. **Map the real flow from the source, not the pitch.** Read the coordinator or router code and every screen it routes to, in order, including what fires *after* "done": paywalls, permission prompts, username gates, sheets, tours, the first Home state. Build a table: # · screen · what it asks · what the user gets back. Cite file names.
2. **Count every interaction.** Fields, taps, choices, OS prompts and dismissals all count. Compare the count with what the copy promises ("Five screens") and with the target (under 60 s, about 4 screens).
3. **Find the leak with data before theorizing.** Pull step-level funnel events (PostHog `onboarding_step_viewed` or equivalent) or join auth and user tables (anonymous sessions → passed screen 2 → account created). Note how the data overcounts (re-launches, returning users) and treat ratios as directional. Say where the leak is: top, middle, or paywall.
4. **Walk it as a brand-new user on a device**, with a fresh account and the free tier, timing it. Note every moment of "why are they asking this?" and every promise that breaks.
5. **Benchmark against 3–5 best-in-class flows in the category** (for fitness and nutrition: Strava, MyFitnessPal, MacroFactor, Fitbod, Noom, Cal AI). For each, record question order, when the account is asked for, when price appears, the payoff moment and the time to Home. Steal the pattern, not the pixels.
6. **Diagnose each drop point with a named mechanism** from the neuroscience and principles sections: threat check, working-memory overload, no reward prediction, broken promise, price before value, permission without reason.
7. **Recommend in order: question order → payoff → cuts → deferrals.** Give the new flow as a numbered screen list, a "deferred, not deleted" list with the trigger moment for each, the day-1 Home, and where the paid tier shows up in context.
8. **Separate verified facts from inference.** Mark which claims came from code or data and which are judgment. List the open decisions only the owner can make.
9. **Define the measurement.** Name the events and the success metric (step-2 pass rate, time to Home, account creation rate) so the change can be judged after it ships.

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
- [ ] Does the first screen pass the threat check (one big choice, no sensitive asks)?
- [ ] Does any question screen exceed the working-memory budget (more than one decision, or scrolling)?
- [ ] Does the flow end on its peak (the reveal), not on a prompt, paywall or tour?
- [ ] Does day-1 home show a single next action and the social layer (if social matters)?
- [ ] Do any legal or attestation checkboxes avoid gating the sign-in buttons? (Apple rejects that under App Store 2.1(a).)
- [ ] Are the step events instrumented (for example `onboarding_step_viewed`) so the leak can be measured, not guessed?

Report the leak location from data when it exists. Anonymous sessions overcount real people, so treat raw drop-off ratios as directional.

## The solo onboarding assessment (how to research a flow)

Run this loop whenever the job is "fix onboarding," "people drop off," or "make sign-up shorter." It is how the Siloh short sign-on (2026-10) was researched. "Solo" means the path for a user who arrives alone (no club, trainer or invite code). Assess it separately from the invite path, because intent differs.

1. **Walk it cold.** Fresh install, fresh account, on a real device or simulator. Screen-record it. Log every interaction (tap, field, toggle, prompt) with its screen, time and what it asked for. Note every copy promise ("About a minute", "Last step").
2. **Measure the leak.** Pull step events (for example `onboarding_step_viewed` / `_completed`) and build a funnel per step. Find the biggest *relative* drop. Anonymous sessions overcount real people, so treat ratios as directional. No events? Instrumenting the steps is the first fix.
3. **Tear down 3–5 references.** Pick the best in the category plus one outside it (for fitness and nutrition: Strava, MyFitnessPal, MacroFactor, Fitbod, plus Duolingo or Noom for long-but-converting flows). For each, record: total interactions to Home, the first question, where the account wall sits, what payoff comes before it, when price appears, when each permission is asked, and what day-1 Home shows. One table, one row per app.
4. **Map every ask to its payoff.** For each current question: where does the answer show up, for which tier, and when? Anything without a visible payoff today goes on the defer list, tagged with its trigger moment (first plan, first social action, first sync, after the first logged meal).
5. **Diagnose with the brain model.** For the leaking step, name the mechanism: threat at first glance, a "me"-less ask, no anticipation, working-memory overload, a sensitive ask too early, a broken promise, or a price before value.
6. **Redesign the shortest path.** Goal first → minimal stats → reveal → "Save your ___" sign-in → Home with one next action. Apply the cut rules. Render it (see Visualize before locking) before anyone builds it.
7. **Audit and set the success bar.** Grade the redesign against the checklist above and the test battery. Write down the number that proves it worked (for example install→Home completion, day-1 retention), the event that measures it, and when to re-check. Log locked decisions and deferrals in the persistent log.

Deliverable: the interaction log, the funnel, the teardown table, the ask→payoff map with a defer list, the rendered short flow, and the success metric. Keep it to one page plus the render.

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
