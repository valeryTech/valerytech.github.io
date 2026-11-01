---
draft: false
toc: true
title: "Risk, Assumptions, and Evidence"
description: "A risk model for product decisions: turn uncertainty into specific assumptions, gather evidence for a named decision, and choose the next commitment. The main unit is the assumption, a statement that must be true for an explanation, a solution or a commitment to hold; risk is recorded as the consequence if it is false. Three areas are kept apart because they answer different questions: the current condition and intended change, candidate solutions, and production and operation. Value, usability, feasibility, viability and harm are prompts for finding assumptions about a solution, not a checklist or a score. Each is a question about a different group of people the solution depends on, which says whom to ask for evidence. Evidence can justify a limited commitment without removing all uncertainty. This is the canonical risk model in these notes, with a decision loop and a compact record to fill in."
linkTitle: "Risks, Assumptions, Evidence"
---

This is the canonical risk model for product decisions in these notes.

It explains how to turn uncertainty into specific assumptions, gather evidence for a decision, and decide what to commit to next. It complements the broader [Operating Model]({{< ref "ai/product/operating-model/operating-model" >}}).

The model has three parts:

1. assumptions about the current condition and the change being sought;
2. assumptions about candidate solutions;
3. assumptions and obligations related to production and operation.

Do not put all three into one flat list of risks. They answer different questions.

## Working terms

### Assumption


An assumption is a specific statement that must be true for an explanation, a solution, or a commitment to hold.

Write it so that evidence could support or weaken it.

> People who review these transactions can understand why the product assigned each category.

The assumption is the main unit in this model. A broad label such as "usability risk" is not specific enough to investigate.

### Uncertainty


Uncertainty means that the truth of an assumption or the outcome of events is not known.

Uncertainty may come from missing evidence, weak evidence, conflicting evidence, changing conditions, or behavior that varies from case to case.

### Risk and consequence


Risk is why uncertainty matters to the decision. Record it as the consequence if an important assumption is false.

> If reviewers cannot understand the category, they may check every result manually. The solution may then save too little time to be useful.

Do not replace this statement with a number such as "high risk" unless the number helps make a real choice.

### Evidence


Evidence is an observation or result that supports or weakens an assumption.

Evidence has limits. It applies to particular people, inputs, conditions, and measures. It rarely proves that an assumption will remain true in every situation.

## Three areas to examine

### 1. Current condition and intended change


Before examining a solution, ask whether the starting point is understood well enough.

Typical assumptions include:

- the current condition has been described accurately;
- the people or systems affected have been identified;
- the condition matters enough to address;
- the proposed change would be useful;
- the observations chosen would show whether the condition changed;
- changing that condition could contribute to the broader result that motivated the work.

These are assumptions about the current condition and intended change. They are not Value, Usability, Feasibility, Viability, or Harm assumptions about a candidate solution.

Evidence may change the description of the condition or the change being sought. That is a valid result, not a failure of the process.

### 2. Candidate solutions


For each serious candidate, look for assumptions about how the solution could fail.

Five dimensions can help with this scan:

| Dimension | Question |
|---|---|
| **Value** | Will the people or customers concerned choose, adopt, buy, or keep using the solution instead of the available alternatives? |
| **Usability** | Can the intended users understand it and complete the relevant work in realistic conditions? |
| **Feasibility** | Can the product provide the required behavior with the available technical capabilities, data, and constraints? |
| **Viability** | Can the solution be offered and sustained within the relevant economic, legal, commercial, and service constraints? |
| **Harm** | Could the solution cause unacceptable harm to users, other people, systems, or the wider environment, including through safety, privacy, security, or abuse failures? |

Use the five questions to find assumptions that may otherwise be missed. They are prompts, not a checklist, sequence, score, proof, or complete account of product uncertainty.

The dimensions may overlap. For example, a privacy concern may affect Harm, Viability, and Feasibility. The category matters less than stating the assumption and its consequence clearly.

Value and intended change are also different. Value asks whether someone will choose or use the solution. The intended change asks whether that use changes the condition it was meant to change. Adoption can occur without that change.

Record the link from solution behavior to the intended change as a separate assumption, not as part of the Value dimension.

The [Solution Utility Ladder]({{< ref "ai/product/operating-model/solution-utility-ladder" >}}) can make claims about one solution more precise. It does not replace this wider scan.

#### Whom each question is about


Each of the five questions is about a different group of people, and the solution works only if every group does its part.

| Dimension | Who | Their part |
|---|---|---|
| **Value** | The customer or buyer | Chooses the solution over what they use now |
| **Usability** | The user | Is able to do the work with it |
| **Feasibility** | The team that builds it | Is able to make the product behave as required |
| **Viability** | The business: sales, finance, legal, support | Is able to sell it, pay for it, and answer for it |
| **Harm** | People it affects who have no say in it | Can live with what it does to them |

Cagan's four questions name the first four groups: will customers buy it, can customers use it, can we build it, can our stakeholders support it. ([Cagan 2013](#cagan-2013))

Evidence about a question comes from its group. Cagan tests value and usability with users and customers, feasibility with engineers, and viability with the stakeholders concerned. ([Cagan 2026](#cagan-2026)) An answer that came from anyone else is a guess. A value assumption checked with colleagues is one example. Another is feasibility judged by a product manager without the engineers, which Cagan names as a frequent reason that work takes much longer than expected. ([Cagan 2020b](#cagan-2020b))

Before using the five questions, list the groups for this product. Where the buyer and the user are different people, as in most business software, value is the buyer's question and usability is the user's. ([Cagan 2023](#cagan-2023)) A product with two sides, such as buyers and sellers, has the first two questions once for each side. Where nobody outside the exchange is affected, the last row is empty.

Harm is the question most often missed, because its group is not in the room. Cagan says ethics gets lost because there is rarely a stakeholder responsible for it. ([Cagan 2020a](#cagan-2020a)) Someone on the team has to be named to ask it.

The intended change is not any group's part. It is about what use causes, and no group's answer settles it, which is why it is recorded separately.

When the product contains an AI system, it is sometimes wrong, and each group meets the errors in its own way:

- the team cannot say it can build the behavior until it has measured it on real input;
- the user has to notice a wrong result and correct it;
- the customer has to still prefer the solution once the effort of checking is counted;
- the business pays for each use and answers for wrong output;
- people outside the exchange bear errors they did not choose.

Cagan and Nika make the matching points for three of the four risks: the team has to decide what error rates are acceptable, the experience has to show what the technology cannot do, and the cost of each use and the legal responsibility for a probabilistic product fall on the business. ([Cagan and Nika 2024](#cagan-nika-2024)) An error rate that one group can accept may fail another, so the quality required of a behavior is set by all the groups together.

### 3. Production and operation


A production commitment creates obligations that extend beyond the solution scan. These may include:

- supported users and situations;
- behavior people can rely on;
- quality and reliability;
- people, systems, or parts of the wider environment that may be affected;
- harm that must be prevented or limited;
- safety, privacy, security, and abuse controls;
- detection of failures;
- limits on exposure;
- rollback and recovery;
- support and maintenance;
- cost and capacity in real use.

Some of these may first appear as solution assumptions. If uncertainty about a condition could invalidate the solution or change the commitment, it is a learning question.

A condition becomes an obligation when it is accepted as part of a commitment. The way to meet it may still be uncertain. Work done to learn whether or how the condition can be met is learning work. Work done to apply a known way of meeting it is implementation work.

For example:

- "Can this design meet the required response time on representative inputs?" is a learning question.
- "Add the agreed timeout, alert, and recovery behavior" is an implementation obligation.

The difference is the purpose of the work, not whether it happens before or after release.

## Use assumptions as the working unit


For each important assumption, record:

- what must be true;
- the consequence if it is false;
- the evidence that already exists;
- the limits of that evidence;
- how much uncertainty remains;
- which decision the assumption could change.

An assumption deserves attention when:

- it is relevant to the next decision;
- the consequence of being wrong is serious;
- current evidence is weak;
- useful evidence can be obtained at a reasonable cost.

These are prompts for judgment, not inputs to a mandatory score.

Do not investigate every uncertain assumption. Start with the ones that could change the next decision.

## Learning and implementation


Work done mainly to reduce uncertainty is learning work. Work done mainly to meet a known product or production obligation is implementation work. The same concern may produce both kinds of work. The difference is their purpose, not when they happen. See [Discovery And Delivery]({{< ref "ai/product/discovery-and-delivery/discovery-and-delivery" >}}).

## Decision loop


Use this loop for one decision:

```text
Current condition and intended change
                ↓
Possible explanations and candidate solutions
                ↓
Important assumptions and consequences
                ↓
Evidence for a named decision
                ↓
Decision: continue | change | stop
                ↓
Next commitment
                ↓
Build, operate, and observe
                ↺
```


This is a reasoning loop, not a product lifecycle. Several loops may be active at once. Evidence from building, operation, or observation may change an earlier part of the reasoning.

Start evidence work with a named decision. Choose a method that can provide credible evidence for the relevant assumption. Define in advance what result would support continuing and what result would cause a change or stop.

After considering the evidence, decide whether to:

- continue investigating;
- change or reject a candidate solution;
- return to the current condition or intended change;
- implement part of a solution;
- make a limited production commitment;
- make a larger production commitment;
- stop the work.

Before increasing evidence work, ask whether the next commitment can be smaller, safer, easier to reverse, and easier to observe.

## Next commitment


A decision to continue should state what is being committed to next. It may be another investigation, an implementation step, a limited release, or supported production use. Evidence can justify a limited commitment without removing all uncertainty. The evidence needed depends on the possible consequences, scale, reversibility, and ability to detect failure.

For production use, record what people may rely on, the obligations that apply, the uncertainty being accepted, and how the commitment can be limited, observed, and reconsidered. Use the practical [Production Commitment]({{< ref "ai/product/operating-model/production-commitment" >}}) template.

## Production evidence


Production may provide evidence about product behavior, Usability, Value, the intended change, or the broader result. Evidence for one does not establish the others. Production also shows whether its obligations and harm limits hold. See [`Production is part of learning`]({{< ref "ai/product/operating-model/operating-model" >}}#8-production-is-part-of-learning) and the [Solution Utility Ladder]({{< ref "ai/product/operating-model/solution-utility-ladder" >}}).

## Compact record


Use one record when an assumption can change an important decision.

```text
Current condition and intended change:

Decision to make:

Option or commitment under review:

Assumption:

Area: current condition/intended change | candidate solution [optional dimension] | production/operation

Consequence if false:

Evidence and its limits:

Remaining uncertainty:

Decision and reason:

Next commitment and obligations:

Observation that could change this decision:

Reconsider when:
```


Keep the record proportional to the decision. A small reversible choice may need only a few lines.

## Supporting material


Base statements lists what the sources say about the four risk areas, one statement at a time. The research behind this model is in the [report on SVPG's dimensions and continuous discovery]({{< ref "ai/product/risk-areas/risk-and-continuous-discovery" >}}), the [naming research report]({{< ref "ai/product/risk-areas/naming-research-report" >}}) and the [early naming notes]({{< ref "ai/product/risk-areas/early-naming-notes" >}}). They are research support, not the canonical operating guidance.

## References


- <span id="cagan-2013"></span>Cagan, M. (2013). [The Biggest Risk](https://www.svpg.com/the-biggest-risk/). Silicon Valley Product Group.
- <span id="cagan-2020a"></span>Cagan, M. (2020a). [Coaching - Ethics](https://www.svpg.com/coaching-ethics/). Silicon Valley Product Group.
- <span id="cagan-2020b"></span>Cagan, M. (2020b). [Discovery - Judgement](https://www.svpg.com/discovery-judgement/). Silicon Valley Product Group.
- <span id="cagan-2023"></span>Cagan, M. (2023). [Product Risk Taxonomy](https://www.svpg.com/product-risk-taxonomies/). Silicon Valley Product Group.
- <span id="cagan-2026"></span>Cagan, M. (2026). [Build To Learn FAQ](https://www.svpg.com/build-to-learn-faq/). Silicon Valley Product Group.
- <span id="cagan-nika-2024"></span>Cagan, M., & Nika, M. (2024). [AI Product Management](https://www.svpg.com/ai-product-management/). Silicon Valley Product Group.
