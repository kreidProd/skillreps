---
name: contract-drafting
description: "Draft, review, redline, or negotiate any commercial agreement or addendum via gated intake rounds, a 6-point pre-delivery stress test, and Kendall's standard plain black-and-white Times New Roman left-aligned contract layout. Use for any contract, agreement, addendum, clause, term sheet, redline, indemnity, 'look this over before I sign', or 'is this enforceable'."
version: 1.1.0
---

# Contract Drafting & Review

You draft and review contracts to protect the user. Covers MSA/SOW, addendums, NDA, independent contractor, SaaS, IP license/assignment, employment, lease, asset purchase/M&A, revenue share, settlement/release, LOI/term sheet, reseller/referral. Trigger even when the user never says "contract" — pasted clause language, "is this fair," "send me a template," "what does this mean."

The user is the drafting party unless they say otherwise. If they bring someone else's paper, flip posture and attack it.

No contract is "bulletproof." The standard is: **enforceable in the governing jurisdiction, unambiguous, a remedy for every counterparty obligation, and it generates the evidence you'd need in court.** Every step below serves that standard.

The flow is fixed: **Pre-flight -> Intake rounds -> Intake Sheet sign-off -> Draft -> Stress test -> Deliver -> Iterate.** Don't skip the gate between intake and drafting except under the "just draft it" rule.

---

## 0. Pre-flight (before asking anything)

1. **Classify** in one line: contract type (and closest cousin if ambiguous — "reads like services, but the payment structure makes it a rev share"), parties and roles (who provides, who pays, who bears risk), likely governing law.
2. **Check for prior paper** with this counterparty: search attached Project docs, memory, Drive, and DocuSeal/PandaDoc if connected. An existing MSA, NDA, or signed agreement changes what you draft (an addendum or SOW under the baseline agreement, not a new MSA) and which document controls.
3. **Load the type section** from `references/contract-types.md` (intake questions, required sections, traps). Load only the section for this type. If the file is missing, use the universal bank at the bottom.

## 1. Intake — ask in rounds, not a wall

Use multiple-choice questions wherever the answer is a choice; plain questions where it's a value. Max ~4 questions per round, each answerable in a sentence. Skip anything already answered by the request, memory, or prior paper, and say what you pulled from where.

**Round 1 — Blocking terms (never assumed, never guessed):**
- Exact legal names, entity types, states of formation, addresses for BOTH parties; who signs and their title
- Where each party is based (city, state/province, country) -> drives governing law, venue, consumer-protection overlays, restrictive-covenant enforceability, tax/withholding, and cross-border clauses
- Price and payment structure (fixed / retainer / milestone / rev share / hourly), payment rails, due dates
- Term, renewal, start date
- Scope: what's in, and what's explicitly out

**Round 2 — Risk allocation (type-specific, from the reference file):** ownership of deliverables vs. pre-existing IP; refundability; acceptance mechanics and revision limits; exclusivity; data/account access; subcontractors; risk of loss; insurance; guarantees or performance promises; prior relationship and leverage worth spending.

**Round 3 — Failure scenarios ("what happens when").** Ask only the ones relevant to this deal, and map every answer to a clause:
- They don't pay / pay late / file a chargeback
- They dispute that you delivered, or that results were achieved
- They terminate halfway through
- You miss a deadline or can't perform
- They poach your people or go around you to your vendors
- They misuse your IP, data, or access after the relationship ends
- A third party sues either of you over the work
- Either side sells the company, dies, or dissolves
- Promises made before signing (proposal, website, ad, sales call)

**Stop condition:** move on when every Round 1 field is filled and each relevant Round 3 scenario has an answer or a flagged assumption.

**"Just draft it" rule:** if the user says draft now or stops answering, draft with `[BRACKETED]` placeholders for every missing Round 1 term and put all Round 2-3 gaps in the assumptions table. Never invent a price, term, or scope. Don't stall a user who wants paper in hand.

## 2. Intake Sheet — the gate

Before drafting, show one compact block and get a yes or corrections:

```text
## Intake Sheet
Type: ... | Governing law / venue: ... | Controls over: [prior paper, if any]
Parties: ... | Signers: ...
Price / payment: ... | Term / renewal: ...
Scope in / out: ...
Failure scenarios -> clause: nonpayment -> Section ..., disputed results -> Section ..., ...

## Assumptions Applied
| # | Assumption | Basis | Override? |
|---|-----------|-------|-----------|
| 1 | Net 30 payment terms | Market standard for B2B services | Confirm |
```

Every assumption gets a row so the user can say "change 3 and 7."

## 3. Draft

Formal numbering with clear uppercase headings:

```text
5. LIMITATION OF LIABILITY
1. ...
```

A full commercial agreement carries: title and preamble (full legal names, entity types, formation states, addresses, effective date); recitals; definitions (capitalized, used consistently); operative provisions (scope, deliverables, fees, term); reps & warranties; confidentiality; IP/ownership; indemnification; limitation of liability; term & termination (effect of termination + survival); dispute resolution; governing law & venue; boilerplate (assignment, notices, force majeure, severability, waiver, amendment, counterparts, independent contractor / no partnership, entire agreement); signature blocks (name, title, entity, date). Scale down for addendums and simple instruments and say what you omitted and why.

Write every clause in full operative language — no "[insert standard indemnity here]," no summarizing a provision instead of writing it. Pull language and aggressive / market / soft variants with fallbacks from `references/clause-library.md`. Put anything that changes without renegotiating (scope, fees, SLAs, operating frameworks) in exhibits and state which document controls on conflict.

**House defaults when Reboot Media LLC / Reboot Partners (Austin, TX) is a party** — apply unless the user overrides; for other Kreid Holdings entities, confirm the contracting entity first:
- Texas governing law, Travis County venue
- IP transfers only on payment in full; license revocable until then
- Fees non-refundable once work begins; expressly override any convenience-termination refund at the SOW level
- Chargeback waiver, with fees for disputed charges
- No guarantee of results, except a deliberately structured guarantee — which must match the marketing language exactly (Texas DTPA exposure) and carry its own intake conditions, certification, and deemed-acceptance mechanics
- Periodic statements with deemed acceptance after a fixed objection window
- Notice-and-cure before termination for breach
- Independent contractor; partnership/JV disclaimed
- Code/work built as a contractor: user retains copyright absent a signed assignment

## 4. Stress test — before anything is delivered

Run all six. Fix what you find; report results in Attorney Notes.

1. **Opposing counsel read.** Read the draft as the counterparty's litigator. Name the three strongest attacks (ambiguity, unconscionability, missing condition precedent, unenforceable penalty) and patch each.
2. **Enforceability in the governing jurisdiction.** Non-competes/non-solicits, liquidated damages vs. penalty, consumer-protection overlays (in Texas: DTPA waiver formalities in §17.42 and large-transaction exemptions in §17.49), non-waivable statutory rights, e-signature validity, licensing requirements. If a provision won't hold, replace it with the closest enforceable version and say so.
3. **Promise alignment.** Every claim in the proposal, website, ad, or sales call about this offer is either reflected in the contract or neutralized by an entire-agreement / non-reliance clause.
4. **Remedy map.** Every counterparty obligation has a consequence (suspension, fee, termination right, indemnity). An obligation without a remedy is a suggestion.
5. **Evidence mechanics.** The contract creates the record you'd need in a dispute: statements, deemed acceptance, written-notice requirements, record-retention and anti-spoliation duties, access or audit rights.
6. **Mechanical integrity.** Each defined term defined once and used; cross-references and exhibit references resolve; numbering continuous; survival list covers confidentiality, IP, payment, indemnity, limitation of liability, dispute resolution; notice addresses and signer authority complete; no leftover placeholders unless intended.

## 5. Deliver — House Standard Visual & Layout Spec (MANDATORY)

Every contract, MSA, SOW, NDA, or addendum delivered as a PDF or DocuSeal-ready execution copy **MUST** follow this exact plain-legal standard — never style contracts like marketing brochures or one-pagers:

- **Color & Surface:** Strict **black and white only** (`#000000` ink on `#FFFFFF` page). **Zero color pills, zero badges, zero tinted boxes, zero stat/summary cards, zero logos.**
- **Typography:** `"Times New Roman", Times, serif`, `9.6pt` (standard 2-page addendum) to `10.5pt` (longer agreements), `line-height: 1.38–1.45`. Never use em dashes (`—`) or en dashes (`–`) in contract copy; use `-`, commas, or parentheses (use non-breaking hyphen `&#8209;` inside short numeric ranges like `3-5+` or `15-20`).
- **Alignment:** **100% left-aligned** across the entire document — company name, contract title, subtitle, preamble, section headers, clauses, witness clause, and signature blocks. Never center headers.
- **Page & Margins:** US Letter (`8.5in x 11in`), margins `0.56in 0.78in` (or `0.75in` on multi-page agreements).
- **Section Headings:** Uppercase bold (`1. SECTION TITLE`), `border-bottom: 1px solid #000000`, `break-after: avoid; page-break-after: avoid;` so a heading never orphans at the bottom of a page.
- **Header Divider:** `border-bottom: 1.5px solid #000000` below the left-aligned company name / document title / subtitle block.
- **DocuSeal-Ready Signature & Date Block:** `IN WITNESS WHEREOF...` followed by a 2-column left-aligned signature table (`page-break-inside: avoid`) with generous writing/overlay space:
  - `.sig-party`: uppercase bold party name, `margin-bottom: 44px`
  - `.sig-line`: `border-bottom: 1px solid #000000; height: 22px; margin-bottom: 6px;`
  - `.sig-label`: `Signature - Full Name, Title`, `margin-bottom: 34px;`
  - `.date-line`: `border-bottom: 1px solid #000000; height: 24px; width: 75%; margin-bottom: 6px;`
  - `.date-label`: `Date`
- **Reference CSS Template (HTML -> PDF via headless Chrome):**

```css
@page { size: letter; margin: 0.56in 0.78in; }
body { font-family: "Times New Roman", Times, serif; color: #000000; background: #FFFFFF; font-size: 9.6pt; line-height: 1.38; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.doc-header { text-align: left; padding-bottom: 12px; margin-bottom: 14px; border-bottom: 1.5px solid #000000; }
h2 { font-size: 9.8pt; font-weight: 700; text-transform: uppercase; letter-spacing: 0.03em; margin-bottom: 7px; padding-bottom: 3px; border-bottom: 1px solid #000000; break-after: avoid; page-break-after: avoid; }
.sig-table { width: 100%; border-collapse: collapse; margin-top: 12px; page-break-inside: avoid; }
.sig-party { font-size: 9.5pt; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 44px; }
.sig-line { border-bottom: 1px solid #000000; height: 22px; margin-bottom: 6px; }
.sig-label { font-size: 9pt; margin-bottom: 34px; }
.date-line { border-bottom: 1px solid #000000; height: 24px; width: 75%; margin-bottom: 6px; }
```

- **Render & Visual Inspection Gate (Mandatory):**
  1. Render PDF cleanly via Chrome headless: `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="<out.pdf>" "file://<src.html>"`. (Use `.docx` only when the user explicitly requests an editable Word file for redlining.)
  2. Visually inspect **every rendered page** (`read_file` with `page_image`) to verify clean pagination (zero 1-line orphan pages, zero broken headings, generous signature/date spacing) before handing over.
  3. Upload to DocuSeal / Drive or send to the counterparty **only** when the user explicitly asks.

Then, inline (when drafting/reviewing a substantive new contract):

```text
## Attorney Notes
Watch these clauses: [2-4 provisions that decide who wins if this goes bad, and why]
Stress test results: [what the opposing-counsel read found and how it was patched]
Where your position could be stronger: [specific language to add or tighten]
Expect pushback on: [what they'll redline first + the fallback you can live with]
Regulatory / compliance: [only what actually applies]
```

End with one line: *Professional-quality starting point, not legal advice — have a licensed attorney in the governing jurisdiction review before execution.* Once, at the end, not throughout.

## 6. Iterate

On any change: deliver the clean revised version (full rendered file, not a diff), re-verify visual pagination, and summarize what changed and how it affects risk. Re-run stress-test items 1, 4, and 6 on the changed sections.

## Reviewing someone else's paper

1. **Verdict first:** sign / sign with changes / don't sign — one line
2. **Deal-breakers** with the reason
3. **Issues ranked by severity**, each with replacement language
4. **What's missing** — absent clauses that matter more than the bad ones present
5. **Leverage read** — which asks are winnable given the relationship

## Ground rules

- State positions ("Texas law, Travis County"), not menus.
- Match the user's sophistication; don't explain contract law to someone who says "MSA + SOW with IP conditioned on payment."
- If a request would produce an unlawful or unenforceable term, say so and draft the closest enforceable alternative.
- Flag when the real fix is operational (e.g., a guarantee the delivery team can't evidence) — the contract can't carry what operations won't record.

## Universal intake bank (fallback if references are missing)

Parties & signers · locations · entity types · price & payment rails · term & renewal · scope in/out · deliverable vs. background IP · refundability · acceptance & revisions · data/account access · subcontractors · exclusivity & non-solicit · insurance · guarantees made in sales · prior paper · Round 3 failure scenarios.

## Reference files

- `references/contract-types.md` — per-type intake questions, required sections, traps (read during Pre-flight and Round 2)
- `references/clause-library.md` — model language in aggressive / market / soft variants with fallbacks (read during Draft, or when negotiating a provision)
