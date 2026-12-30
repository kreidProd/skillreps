# Clause Library — Model Language & Negotiation Positions

Each provision below carries three drafting postures. **Aggressive** is the opening position when
the user has leverage or is handing over their own paper. **Market** is what a reasonable
counterparty signs without a fight. **Soft** is the fallback — concede to this, not past it.

Adapt names, defined terms, and section numbers to the agreement. These are drafting starts,
not fill-in-the-blank forms.

## Table of contents
1. IP Ownership Conditioned on Payment
2. Limitation of Liability
3. Indemnification
4. Termination & Effect of Termination
5. Payment, Late Fees & Non-Refundability
6. Chargeback Waiver
7. Confidentiality
8. Non-Solicitation
9. Dispute Resolution
10. Governing Law & Venue
11. No Guarantee of Results
12. Independent Contractor / No Partnership
13. Survival, Assignment, Notices, Force Majeure
14. Signature Blocks

---

## 1. IP Ownership Conditioned on Payment

The highest-leverage clause in any services or development agreement. Ownership does not pass
until the invoice clears. It converts a collections problem into a licensing problem, where the
user holds the asset.

**Aggressive:**
> All right, title, and interest in and to the Deliverables shall remain exclusively vested in
> [PROVIDER] until [PROVIDER] has received payment in full of all amounts due under this
> Agreement and any Statement of Work, including any accrued late charges and collection costs.
> Upon receipt of payment in full, [PROVIDER] assigns to [CLIENT] all right, title, and interest
> in and to the Deliverables, excluding Provider Background IP. Prior to payment in full, Client
> holds no license, express or implied, to use, reproduce, display, modify, or distribute the
> Deliverables, and any such use constitutes infringement in addition to breach of this
> Agreement.

**Market:** Same structure, but Client receives a limited, revocable license to use delivered
work in the ordinary course pending final payment, revocable on notice of non-payment.

**Soft:** Ownership passes on delivery; Provider retains a security interest and the right to
revoke on non-payment after a cure period.

**Always pair with a Background IP carve-out:**
> "Provider Background IP" means all templates, frameworks, methodologies, tools, code libraries,
> and know-how owned or developed by Provider independent of this Agreement, including
> improvements thereto. Provider retains all rights in Provider Background IP and grants Client
> a non-exclusive, non-transferable license to use it solely as incorporated into the Deliverables.

---

## 2. Limitation of Liability

**Aggressive:**
> IN NO EVENT SHALL EITHER PARTY BE LIABLE FOR ANY INDIRECT, INCIDENTAL, CONSEQUENTIAL, SPECIAL,
> EXEMPLARY, OR PUNITIVE DAMAGES, OR FOR ANY LOST PROFITS, LOST REVENUE, LOST DATA, OR BUSINESS
> INTERRUPTION, REGARDLESS OF THE THEORY OF LIABILITY AND EVEN IF ADVISED OF THE POSSIBILITY OF
> SUCH DAMAGES. [PROVIDER]'S TOTAL AGGREGATE LIABILITY ARISING OUT OF OR RELATED TO THIS
> AGREEMENT SHALL NOT EXCEED THE AMOUNTS ACTUALLY PAID BY CLIENT TO PROVIDER IN THE [THREE (3)]
> MONTHS IMMEDIATELY PRECEDING THE EVENT GIVING RISE TO THE CLAIM.

**Market:** Cap at fees paid in the preceding twelve months; mutual consequential-damages waiver.

**Soft:** Cap at 1–2x total contract value, with carve-outs from the cap for indemnity
obligations, confidentiality breach, gross negligence, and willful misconduct.

**Carve-out drafting note:** Counterparties will push to except indemnity, confidentiality, IP
infringement, and data breach from the cap. Conceding all four can make the cap meaningless.
Concede confidentiality and willful misconduct first; hold the line on a *separate, higher*
super-cap (e.g., 3x fees) for indemnity rather than uncapped exposure.

---

## 3. Indemnification

**Aggressive (one-way, Client indemnifies):**
> Client shall defend, indemnify, and hold harmless Provider and its officers, directors,
> employees, contractors, and agents from and against any and all claims, demands, actions,
> losses, damages, liabilities, costs, and expenses (including reasonable attorneys' fees)
> arising out of or relating to (a) Client Materials, including any claim that Client Materials
> infringe or misappropriate any third-party right; (b) Client's use of the Deliverables in a
> manner not authorized by this Agreement; (c) Client's breach of this Agreement or violation of
> applicable law; or (d) the products or services Client offers to its own customers.

**Market:** Mutual indemnity, each party covering claims arising from its own materials, breach,
gross negligence, and willful misconduct.

**Soft:** Mutual, with the indemnified party required to give prompt written notice, tender sole
control of defense, and cooperate — and no settlement admitting liability without consent.

**Procedure clause worth including either way:**
> The indemnified party shall provide prompt written notice of any claim, grant the indemnifying
> party sole control over the defense and settlement, and provide reasonable cooperation at the
> indemnifying party's expense. Failure to provide prompt notice relieves the indemnifying party
> of its obligations only to the extent materially prejudiced thereby.

---

## 4. Termination & Effect of Termination

**Aggressive (asymmetric, favoring Provider):**
> Provider may terminate this Agreement or any Statement of Work at any time upon [thirty (30)]
> days' written notice. Client may terminate only for Provider's material breach that remains
> uncured [thirty (30)] days after written notice describing the breach in reasonable detail.
> Either party may terminate immediately upon the other party's insolvency, assignment for the
> benefit of creditors, or filing of a bankruptcy petition.
>
> Upon any termination: (a) all fees accrued through the effective date become immediately due;
> (b) prepaid fees are non-refundable to the extent work has commenced; (c) Client shall
> immediately cease use of any Deliverables for which payment has not been received in full; and
> (d) each party shall return or destroy the other's Confidential Information.

**Market:** Mutual convenience termination on 30 days' notice, mutual cure rights, pro-rata
refund of unearned prepaid fees.

**Soft:** Mutual convenience on 30 days, full refund of prepaid fees for work not yet performed.

**Trap:** A convenience-termination right in a master agreement will override an SOW's
non-refundability unless the SOW expressly says it controls. Include:
> Notwithstanding Section [X] of the Master Agreement, fees under this Statement of Work are
> earned upon commencement of work and are non-refundable regardless of the basis for termination.

---

## 5. Payment, Late Fees & Non-Refundability

> Client shall pay all invoices within [thirty (30)] days of the invoice date. Amounts not paid
> when due shall accrue interest at the lesser of one and one-half percent (1.5%) per month or
> the maximum rate permitted by applicable law, from the due date until paid. Client shall
> reimburse Provider for all costs of collection, including reasonable attorneys' fees. Provider
> may suspend performance and revoke access to any Deliverables upon [ten (10)] days' written
> notice of non-payment. All fees are exclusive of taxes; Client is responsible for all sales,
> use, VAT, and similar taxes other than taxes on Provider's net income. Client shall not
> withhold or offset any amounts due.
>
> All fees paid in advance are earned upon commencement of the applicable work and are
> non-refundable.

Check the maximum lawful interest rate in the governing jurisdiction — a usurious rate can void
the entire interest provision rather than reduce it, which is why "the lesser of" phrasing matters.

---

## 6. Chargeback Waiver

For anyone collecting through a card processor. Doesn't stop a chargeback, but converts one into
a documented breach and a fee-shifting claim.

> Client acknowledges that all payments are made voluntarily for services rendered and agrees
> not to initiate any chargeback, payment reversal, or dispute with any payment processor or
> financial institution with respect to any amount due under this Agreement. Client's sole
> remedy for any billing dispute is to notify Provider in writing within [ten (10)] days of the
> charge and pursue the dispute resolution process in Section [X]. Any chargeback initiated in
> breach of this Section constitutes a material breach, and Client shall reimburse Provider for
> the disputed amount plus all associated fees, costs, and reasonable attorneys' fees.

---

## 7. Confidentiality

> "Confidential Information" means any non-public information disclosed by one party to the
> other, whether orally, in writing, or by inspection, that is designated as confidential or
> that a reasonable person would understand to be confidential given its nature and the
> circumstances of disclosure. Confidential Information does not include information that:
> (a) is or becomes publicly available through no breach by the receiving party; (b) was
> rightfully known to the receiving party without restriction before disclosure; (c) is
> independently developed by the receiving party without use of or reference to the disclosing
> party's Confidential Information; or (d) is rightfully received from a third party without
> restriction.
>
> The receiving party shall use Confidential Information solely for the purposes of this
> Agreement, protect it with at least the same degree of care it uses for its own confidential
> information (and no less than reasonable care), and disclose it only to those personnel and
> advisors with a need to know who are bound by obligations no less protective. If compelled by
> law to disclose, the receiving party shall give prompt written notice (to the extent legally
> permitted) and cooperate in seeking protective treatment.
>
> Obligations survive [three (3)] years after termination, and with respect to trade secrets,
> for so long as the information qualifies as a trade secret under applicable law.

---

## 8. Non-Solicitation

Enforceable far more reliably than a non-compete, and usually gets the same commercial result.

> During the Term and for [twelve (12)] months thereafter, neither party shall directly or
> indirectly solicit for employment or engagement any employee or contractor of the other party
> who was materially involved in the performance of this Agreement, or induce any such person to
> terminate their relationship with the other party. This Section does not restrict general
> solicitations not targeted at such persons, or the hiring of any person who responds to such a
> general solicitation.

For client non-circumvention in referral and agency relationships, extend the same structure to
customers introduced during the term, with a defined tail.

---

## 9. Dispute Resolution

**Structured escalation with a collections carve-out** — the carve-out matters. Without it,
mandatory mediation blocks small-claims and direct collection on undisputed invoices, turning a
$4,000 unpaid bill into a $6,000 mediation.

> Any dispute arising out of or relating to this Agreement shall first be submitted to good-faith
> negotiation between senior representatives of the parties for [fifteen (15)] days. If
> unresolved, the parties shall submit the dispute to non-binding mediation in [COUNTY, STATE]
> before a mutually agreed mediator, with costs shared equally. If mediation does not resolve the
> dispute within [thirty (30)] days, either party may pursue any available remedy in the courts
> specified in Section [X].
>
> **Exceptions.** Notwithstanding the foregoing, either party may seek injunctive or equitable
> relief at any time to protect its intellectual property or Confidential Information, and
> Provider may at any time and without first engaging in negotiation or mediation pursue
> collection of undisputed amounts due, including in small claims court.

**Arbitration alternative** (use when confidentiality or speed outweighs cost): specify the
administering body and rules, seat, number of arbitrators (one, below a threshold), whether the
award is reasoned, fee allocation, and a class-action waiver. Note that arbitration is often
*more* expensive than court for small-dollar disputes — don't default to it reflexively.

---

## 10. Governing Law & Venue

> This Agreement shall be governed by and construed in accordance with the laws of the State of
> [STATE], without regard to its conflict-of-laws principles. The parties irrevocably consent to
> the exclusive jurisdiction and venue of the state and federal courts located in [COUNTY]
> County, [STATE], and waive any objection based on forum non conveniens. Each party waives any
> right to a trial by jury.

**Selection guidance:** default to the user's home state and county — home-court advantage is
worth more than the doctrinal elegance of Delaware for most commercial deals. Delaware makes
sense for entity and equity documents. Note that choice-of-law clauses get overridden by
protective statutes in employment, consumer, franchise, and construction contexts regardless of
what the contract says. Jury waivers are unenforceable in some states (notably California and
Georgia) — use arbitration there if a jury is the concern.

---

## 11. No Guarantee of Results

> Client acknowledges that the results of the Services depend on numerous factors outside
> Provider's control, including third-party platforms, algorithm changes, market conditions,
> Client's own operations, and the actions of third parties. Provider makes no representation,
> warranty, or guarantee regarding any specific outcome, result, revenue, ranking, placement, or
> performance metric. Any projections, estimates, or forecasts are illustrative only and do not
> constitute a commitment.

---

## 12. Independent Contractor / No Partnership

> The parties are independent contractors. Nothing in this Agreement creates a partnership, joint
> venture, agency, franchise, employment, or fiduciary relationship. Neither party has authority
> to bind the other or to incur obligations on the other's behalf. Each party is solely
> responsible for its own personnel, taxes, withholdings, insurance, and compliance with
> applicable law.

---

## 13. Survival, Assignment, Notices, Force Majeure

**Survival:**
> Sections [Confidentiality], [Intellectual Property], [Payment], [Indemnification],
> [Limitation of Liability], [Dispute Resolution], [Governing Law], and any other provision
> which by its nature should survive, shall survive termination or expiration of this Agreement.

**Assignment:**
> Neither party may assign this Agreement without the other's prior written consent, except that
> either party may assign in connection with a merger, acquisition, or sale of all or
> substantially all of its assets upon written notice. Any purported assignment in violation of
> this Section is void.

**Notices:**
> All notices must be in writing and delivered by personal delivery, nationally recognized
> overnight courier, certified mail return receipt requested, or email with confirmation of
> receipt, to the addresses set forth below or as updated by notice. Notices are effective upon
> receipt.

**Force majeure:**
> Neither party is liable for any delay or failure to perform (other than payment obligations)
> caused by events beyond its reasonable control, including acts of God, natural disaster, war,
> terrorism, civil unrest, labor disputes, governmental action, epidemic, or failure of
> third-party infrastructure or utilities. The affected party shall give prompt notice and use
> reasonable efforts to resume performance. If the event continues beyond [sixty (60)] days,
> either party may terminate on written notice.

Note the payment carve-out — without it, force majeure excuses the counterparty from paying.

---

## 14. Signature Blocks

```
IN WITNESS WHEREOF, the parties have executed this Agreement as of the Effective Date.

[PROVIDER LEGAL NAME], a [STATE] [ENTITY TYPE]


By: ______________________________
Name:
Title:
Date:


[CLIENT LEGAL NAME], a [STATE] [ENTITY TYPE]


By: ______________________________
Name:
Title:
Date:
```

Use exact legal entity names as registered, including "LLC," "Inc.," or "Ltd." A signature by an
individual without a title or entity designation can create personal liability — or fail to bind
the entity. If a personal guaranty is intended, it goes in a separate signature block with its
own operative language, never as an unadorned second signature line.
