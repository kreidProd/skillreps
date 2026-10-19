---
name: highest-positive-sum
description: Use when asked to improve, optimize, review, compare, or choose between options for code, an issue, or a decision: scores options against DO_NOTHING in a weighted matrix and knows when to stop.
---

# Highest positive sum

Never answer "what's the improvement?" open-ended. An open question with no baseline always produces a change. Instead, run this procedure and return the matrix.

## 1. Frame (before any options)
- Objective in one line: what "better" means here.
- Sides: the 2-4 features or stakeholders that must not lose (e.g. speed vs. safety, user vs. maintainer, cost vs. quality). Give each a floor: the most it may get worse.
- Criteria: 3-6, with weights summing to 1. Include Cost (effort + risk + added complexity) as its own criterion. Write the weights down NOW. Never add or reweight criteria after scoring.

## 2. Research, then options
- Do the due diligence first: read the code, run the tests, check the data or sources. Options come from evidence, not imagination.
- List 3-5 real options. `DO_NOTHING` (keep the status quo) is ALWAYS a row.

## 3. Score
- Score each option on each criterion from -2 to +2 relative to DO_NOTHING (which is 0 everywhere by definition).
- Tag every cell with its evidence and confidence:
  - measured (test, benchmark, query result): conf 1.0
  - sourced (doc, citation, prior incident): conf 0.7
  - estimated (judgment only): conf 0.4
- A cell you scored by asking yourself (or the proposing model) counts as estimated, never measured.

## 4. Equation
```
Net(o) = sum_i  w_i * s_i(o) * conf_i(o)  -  w_cost * Cost(o)
```
Winner = argmax Net(o), only if:
- Net(winner) > margin (default 0.2; the noise floor: smaller differences are not real), and
- no side drops below its floor (this is the "positive sum" constraint).
Otherwise DO_NOTHING wins, and saying so is a correct, complete answer.

## 5. Stop rule
Stop iterating when any of these is true:
- DO_NOTHING wins two rounds in a row.
- The best option's edge over DO_NOTHING is under the margin.
- The only evidence for the gain is the proposer's own say-so.
- The time or token budget is hit.
If the best option keeps clearing the margin with measured evidence, keep going: the work is not near its ceiling yet.

## 6. Output
1. The matrix (options x criteria, cells as `score/tag`), weights in the header, Net in the last column.
2. Winner, and the one-line reason the runner-up lost.
3. What evidence would flip the decision.
4. Verdict: APPLY <option> / STOP (DO_NOTHING wins) / CONTINUE (next round's focus).

Label claims proven / convention / opinion.

## Anti-patterns
- "Here are 5 improvements" with no baseline row.
- Adding a criterion after seeing which option it favors.
- Every cell tagged estimated, yet a confident winner.
- Ten rounds of polish after DO_NOTHING already won.
