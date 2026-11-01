---
draft: false
toc: true
title: "Commitments, Guarantees, and Required Evidence"
aliases:
  - "/ai/props/how-product-commitments-shape-what-we-need-to-understand/"
description: "How engineering design choices and product commitments determine what we must guarantee in code and what we must establish empirically about an AI system and its users. Facing uncertain model behavior, a team chooses among three moves — eliminate reliance with a code guarantee, contain the cost of a miss through drafts, abstention, or undo, or rely on a measured disposition — under two distinct evidence regimes, where one counterexample refutes a guarantee while dispositions require repeated runs across varied conditions. Human review is modeled as a coupled disposition whose silent-acceptance trap requires auditing unchanged drafts, and three Wallet designs (editable draft, automatic save, automatic payment) show how stronger commitments raise the evidence bar across product risks and discovery versus delivery."
weight: "50"
linkTitle: "Commitments and Guarantees"
---

Suppose a user records an expense in Wallet by typing "Lunch 18.50 and 3 tip." Wallet proposes 18.50. The user corrects it to 21.50 and confirms the expense.

Did the review step work? For this user, on this occasion, it did. Can we now rely on review to catch mistakes like this one? Would people still save time if they had to check every total? Could we safely skip review for some expenses?

Each question calls for different evidence. **How much we need to understand about an AI system depends on what we intend to rely on it for and the consequences of being wrong.**

The Wallet project record describes a proposal to let people record expenses in their own words, review an editable draft and confirm it. The decision to build and operate it is still open. The examples below are hypothetical. We use automatic saving and payment to compare the consequences of the same error.

## What we can know about one feature


Our [starting assumption]({{< ref "ai/props/understanding/working-positions" >}}#the-postulate-we-start-from) is that our understanding of an AI system remains partial and fallible throughout its life. It is also uneven. Here is what we might know about Wallet at one point in its development.

| Claim | What we might know |
|---|---|
| Wallet saves an expense only after explicit confirmation. | We can guarantee this by design if every path that writes an expense enforces the rule. |
| Wallet copies a single unambiguous amount into the draft correctly. | Experiments give us an estimate for the kinds of descriptions, system version and conditions we tested. |
| Wallet interprets several related amounts correctly. | We understand some cases involving tips and have little evidence about taxes, discounts or fees. |
| Wallet recognizes when the total is ambiguous. | We are still working out when a description permits several readings and when Wallet should ask the user. |
| Wallet reduces the effort of recording expenses. | This remains an assumption until we compare the whole task, including checking and correcting the draft, with the way people record expenses today. |

Each claim calls for a different judgment. We can maintain the confirmation rule in production while we are still discovering how people interpret a draft. Calling the whole project "in delivery" would hide what remains open. Calling it "in discovery" would hide what people already depend on.

## Three design responses and two kinds of evidence


When a step of work cannot be trusted to a model as-is, [our design position]({{< ref "ai/props/understanding/working-positions" >}}#6-we-decide-what-to-guarantee-and-what-to-leave-as-a-disposition) and [the comments connecting properties to design guarantees]({{< ref "ai/design-research/00-comments-from-the-property-notes" >}}#what-a-mechanism-does-to-a-reliance) separate three engineering responses, which demand two different kinds of evidence.

| Design move | What it does to reliance | Example in Wallet | Evidence required |
| --- | --- | --- | --- |
| **1. Guarantee in code** | Eliminates reliance on the model for the checked property. | Only a confirmed, schema-valid, idempotent command writes to the ledger; code sums supplied numbers. | Boundary and fault-injection tests across every execution path. **One counterexample refutes a guarantee.** |
| **2. Contain a miss** | Leaves the model's judgment in place while lowering the cost of error -- and creates a new reliance on the person or recovery path. | Optimistic interpretation, pessimistic execution: the model fills a reversible draft, or leaves ambiguous fields open, and a person confirms. | Evidence about **both** participants: which errors the model makes and how reliably reviewers catch them or undo them within acceptable effort. |
| **3. Rely on a disposition** | Accepts direct dependence on what the configured system tends to do under stated conditions. | Preselecting an account or interpreting whether a tip is additional without human intervention. | Repeated runs across independently varied task demands and cues, compared against a [target fixed in advance]({{< ref "ai/props/claims/setting-targets-for-ai-system-behavior" >}}). |

Putting the hard boundary right before the side effect lets the model interpret messy language generously while keeping ledger invariants strict. Yet a mechanism guarantees only what it checks: deterministic addition guarantees the sum of two numbers without establishing that the tip should have been added.

## What changes when Wallet acts on the amount?


Hold the model, its output and our evidence about its accuracy fixed. Change only what the product does with the proposed amount.

| Product design | Consequence of omitting the tip | What we need to establish |
|---|---|---|
| Show an editable draft. | A user who catches the mistake spends time correcting it. A missed error can still enter the ledger. | Do people notice and correct wrong totals? How much effort does review take? |
| Save the expense automatically. | The ledger immediately understates spending by 3. A report may use that figure before anyone notices. | Which cases qualify for automatic saving? How soon can people detect and correct a wrong record, including its effects on reports? |
| Initiate a payment automatically. | The recipient may receive 3 too little. An error in the other direction could cost the payer money. | What independently establishes the authorized amount? Can we prevent a wrong payment, and what can we recover if one occurs? |

## Human review is a coupled disposition


For an editable draft, the ability to edit an amount is a software feature we can build, whereas the expectation that users will notice an error is an ascription about people under real load. Compare two hypothetical versions of Wallet on the same 100 expense descriptions, where intended totals are established independently and users save all 100 drafts without altering correct amounts.

| Observation | Version A | Version B |
| --- | ---: | ---: |
| Correct drafts | 95 | 95 |
| Incorrect drafts | 5 | 5 |
| Errors users notice and correct | 4 | 1 |
| Incorrect expenses ultimately recorded | 1 | 4 |

Both versions have identical 95% draft accuracy, yet four times as many wrong amounts enter the ledger under Version B because its errors look plausible at a glance. And if we later remove user review to save expenses automatically, the evidence that users caught four of five errors in Version A no longer protects the new design.

This coupling creates a **silent-acceptance trap** in production monitoring: a low edit rate can mean either that drafts are accurate or that users confirm plausible mistakes without checking. Inspecting edited drafts alone cannot separate the two explanations; we have to audit a sample of drafts confirmed unchanged against independently established totals. See [allocating work among people, models and software]({{< ref "ai/props/understanding/allocating-work-among-people-models-and-software" >}}).

## Which product risks depend on the same error?


The [risk model]({{< ref "ai/product/risk-areas/risk-areas-model" >}}#working-terms) gives us a way to connect what we know to a decision. Suppose we are deciding whether to show a proposed total when a description contains several amounts.

| Term | What it means for this decision |
|---|---|
| Assumption | For review to protect the ledger, users must notice and correct wrong totals often enough to keep errors within the limits we accept. |
| Uncertainty | We don't know how often people catch a plausible wrong total when recording expenses in a hurry. |
| Risk | If they miss it, they may confirm an incorrect record and later rely on an inaccurate balance. |
| Evidence | A correction shows one mistake was caught. To estimate how often people miss mistakes, we also need drafts whose intended totals we can establish independently, including drafts people accepted unchanged. |
| Commitment | We decide which expenses we support, what users can rely on, what Wallet does when it cannot determine the total and how we will detect and handle failures. |

The assumption above concerns usability. The same error raises questions across all five [dimensions of a candidate solution]({{< ref "ai/product/risk-areas/risk-areas-model" >}}#2-candidate-solutions). Each points us toward different evidence.

| Dimension | Question | Evidence we would seek |
|---|---|---|
| Feasibility | Can Wallet interpret expenses accurately enough within the available time and cost? | Compare drafts with intended totals across representative descriptions and repeated runs, recording response time and cost. |
| Usability | Can users recognize and correct mistakes? | Observe people reviewing drafts with known errors, including plausible ones. |
| Value | Will people prefer Wallet once they have experienced the effort of checking it? | Give people a choice between Wallet and their usual method over repeated use. |
| Viability | Can we sustain the cost of inference, retries and support for incorrect records? | Estimate costs from usage and support cases at the expected volume. |
| Harm | Who could be affected by a wrong amount, and how seriously? | Follow a wrong amount into shared records, reports or payments and examine who can detect or reverse the effects. |

These questions concern the proposed solution. We can also be wrong about the problem we set out to solve or our ability to operate the solution. People might delay recording expenses because they lack receipts. Faster entry would do little for that problem. People might prefer Wallet and still record expenses no sooner. Even if the interaction saves time, a model update could change which errors users have to catch.

This connects [why we care about a capability]({{< ref "ai/props/understanding/working-positions" >}}#1-the-capabilities-we-rely-on-depend-on-how-we-design-the-product) with [why we design an evaluation for the product]({{< ref "ai/props/understanding/working-positions" >}}#4-we-design-evaluations-around-the-decisions-and-commitments-they-must-inform). An extraction error rate helps us estimate the frequency of one event. To decide whether it is acceptable, we also need to know which errors occur, who catches them, what correction costs and what happens to errors that pass through.

## How this joins the product frameworks


| Framework | Question it answers | Application to Wallet |
|---|---|---|
| [Three levels of incomplete understanding]({{< ref "ai/props/understanding/how-behavioral-concepts-develop" >}}#three-levels-of-incomplete-understanding) | What is missing from our behavioral account? | Distinguishing missing estimates, overlooked multi-amount inputs, and revising "extraction" when totals must be derived. |
| [Uncertainty ladder]({{< ref "ai/product/discovery/uncertainty-ladder/uncertainty-ladder" >}}#the-five-rungs) | For a stated claim, which kind of unknown remains open? | Separating whether a behavior is possible at all from repeatable feasibility, operational verification, and user value. |
| [Risk model]({{< ref "ai/product/risk-areas/risk-areas-model" >}}) | Why does the uncertainty affect a decision, and what evidence could change it? | Connecting a wrong total to who bears the harm and whether to leave unclear totals blank. |
| [Discovery and delivery]({{< ref "ai/product/discovery-and-delivery/discovery-and-delivery" >}}) | Which work reduces open uncertainty, and which fulfills an accepted obligation? | Studying how people review tips while maintaining the guarantee that only confirmed expenses are saved. |

## What changes when we make a commitment?


[Position 7]({{< ref "ai/props/understanding/working-positions" >}}#7-we-separate-discovery-and-delivery) distinguishes discovery and delivery by their purpose. A production commitment is a decision about what we accept responsibility for. Making it changes our obligations even if we learn nothing new about the system that day.

**What do we need to learn in discovery?** A prototype can help us decide whether to pursue the idea. Building every safeguard for a prototype we may discard could be expensive. Offering that prototype as a finished product could leave users depending on behavior we have barely tested. If a test involves people or their records, we still need to specify what they can rely on, limit what the test can affect, observe what happens and provide a way to stop it.

**Do we have enough evidence to make a production commitment?** We consider the limits of the evidence, the consequences of an error, how many people it could affect, how easily we could detect and reverse it and what remains uncertain. A possible [limited commitment for Wallet]({{< ref "ai/product/operating-model/production-commitment" >}}#state-the-limits) would be to offer editable drafts for common expenses, leave unclear totals for the user to enter and save a transaction only once, after confirmation and ledger checks.

**How do we keep that commitment in delivery while uncertainty remains?** We enforce the confirmation rule, test retries for duplicate entries, evaluate interpretation after model changes and monitor whether users confirm wrong totals. If we find that the review step fails for tips, we can stop proposing those totals, help users correct affected records and investigate which part of the interaction failed.

The same finding can therefore call for two kinds of work at once. We owe current users a way to correct a wrong record. Whether a different way of showing the tip would prevent the next mistake remains a question for discovery.
