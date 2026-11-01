---
draft: false
toc: true
title: "The Problem of Understanding AI System Behavior"
aliases:
  - "/ai/props/the-problem-of-understanding-ai-system-behavior/"
  - "/ai/props/why-we-model-and-measure-ai-systems/"
description: "Why establishing what an AI system does, why it fails, and what users can rely on is an engineering and scientific problem that extends well beyond misleading scores. Description, explanation, prediction, intervention, control, and user value do not entail one another across scientific, engineering, and product work. Five ordered layers locate where understanding breaks down — unsettled targets confused with model behavior, bundled or unconceptualized properties, blurred subject boundaries across both starting teams and mature production pipelines, confounded conditions or flawed evaluators, and unwarranted projection to real use and commitments — illustrated with cases from Wallet, an audit report helper, and transaction summing. A closing table separates the system's properties, our knowledge of them, and the organization's capability to investigate them."
weight: "20"
linkTitle: "Understanding Behavior"
---

Building a product on an AI system requires knowing what the system does, under which conditions it behaves that way, why it fails, and what users can rely on. Establishing that knowledge is itself an engineering and scientific problem, and what we need to establish is [determined by the decisions and commitments our product makes]({{< ref "ai/props/understanding/working-positions" >}}#1-the-capabilities-we-rely-on-depend-on-how-we-design-the-product).

A team can have automated evaluations, dashboards, and thousands of test cases and still fail to understand its system. [Misleading aggregate scores]({{< ref "ai/props/understanding/why-scores-fail-decisions" >}}) are one visible symptom, yet the difficulty is much broader than how we score a test run: understanding breaks down when teams treat an undecided product rule as something a model experiment could discover, collapse capabilities and propensities under one label, lose track of whether an outcome came from the model, surrounding code, or user workarounds, vary confounded conditions, or project narrow findings onto real commitments. Those difficulties appear in one form for engineers first learning to treat capabilities as dispositions and instrument boundaries, and return in subtler forms as a team advances to production pipelines and harvested benchmarks.

## Why description, prediction, intervention, and user value come apart


The measurement literature in AI primarily addresses scientific questions about what a system can do; connecting behavioral models to engineering interventions and user outcomes is our focus. Modeling and measuring AI systems serves three perspectives whose goals do not entail one another.

| Goal | Question | Perspective | Why the previous goal does not guarantee it |
| --- | --- | --- | --- |
| **Description** | What happened on observed cases? | Scientific | Records outcomes on a sample without separating causes or demands. |
| **Explanation** | Why did it happen, and which component produced it? | Scientific / Engineering | An observed failure rate leaves open whether retrieval, prompt, model, or UI caused it. |
| **Prediction** | What will happen under untested conditions? | Scientific | Explaining failures on three accounts does not show how behavior scales to twenty accounts or another population. |
| **Intervention and control** | What change will produce and keep the behavior we want? | Engineering | Predicting where the current system struggles leaves open whether to tune a prompt, move logic into code, or ask the user. |
| **User outcome** | Does the product help people accomplish their job under acceptable cost and risk? | Product | Raising model accuracy can save zero user time if people still inspect every draft at the same cost. |

## Five layers where understanding breaks down


Understanding an AI system in product work is [layered]({{< ref "ai/props/understanding/working-positions" >}}#understanding-the-system). Each layer below represents a distinct place where an investigation can go wrong and calls for a different response. An unresolved failure in an earlier layer corrupts the measurements and engineering interventions built on top of it: a precise metric for an unseparated bundle of behaviors, or a prompt change aimed at an interface fallback rule, leaves the real question untouched.

| Layer | What goes wrong | Consequence for decisions | What resolves it |
| --- | --- | --- | --- |
| **1. Target versus behavior** | An undecided domain or product rule is treated as a behavioral measurement problem, or frozen into an unverified reference answer. | Teams run repeats or tune prompts to settle a trade-off that observations of current behavior cannot decide. | Settle or bracket the [target]({{< ref "ai/props/claims/setting-targets-for-ai-system-behavior" >}}) with domain experts and user consequences before scoring agreement. |
| **2. Bundled or overlooked properties** | One label ("accuracy," "reasoning") mixes capabilities with propensities or surface format habits, while fixed checks ignore unconceptualized failures. | A formatting habit is misread as inability, a propensity to guess goes unseen, or passing checks hide a material product risk. | Separate [capabilities from propensities]({{< ref "ai/props/concepts/capabilities-as-dispositions" >}}) and inspect raw outputs outside existing pass/fail categories. |
| **3. Wrong subject or missing boundary records** | Evaluations measure the user plus the product, or the model plus UI and domain rules, as if they were the model; production logs fold user adaptation and rubber-stamped defaults into benchmarks; stage splits starve context or hide which component erred. | Engineering effort replaces or tunes the wrong component while user-visible errors persist. | Fix the [subject boundary]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}#subject), save intermediate artifacts across stages, and audit human review independently of saved records. |
| **4. Confounded conditions or flawed evaluators** | "Difficulty" is defined circularly after failure; single cases vary two demands at once; schemas collapse distinct states; judges or answer keys mislabel valid outputs. | Failures cannot predict new misses, evaluator bias masquerades as model error, and repeat variance obscures pass thresholds. | Define contextual features independently of outcomes, vary one feature at a time, and separate [item, run, and judge error]({{< ref "ai/props/measurement/repetition-judges-and-measurement-error" >}}). |
| **5. Unwarranted projection to use and commitments** | Skewed or synthetic test mixes hide failure rates on critical slices; narrow tests are extrapolated to larger scales, changed models, or user value. | High test scores license unsafe [product commitments]({{< ref "ai/props/understanding/commitments-guarantees-and-evidence" >}}) or interventions that save users no effort. | Stratify by condition, test along demand curves, re-verify after system changes, and measure end-to-end user outcomes. |

### 1. Target confused with system behavior


A statement about what a system tends to do and a statement about what we want it to do have opposite directions of fit: an [ascription]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}) is revised when it misdescribes the system, whereas a [target]({{< ref "ai/props/claims/setting-targets-for-ai-system-behavior" >}}) asks the system to conform to a chosen rule. Observing real outputs often exposes a gap in our target -- seeing [Wallet]({{< ref "ai/product/evaluating-account-resolution-in-wallet" >}}) guess between two Visa cards reveals that we never decided whether an ambiguous reference should leave the field blank, ask a question, or apply a user default -- yet measuring current behavior more accurately cannot settle that choice.

In our [audit report helper]({{< ref "ai/props/cases/triaging-divergent-audit-helper-runs" >}}#1-what-counts-as-explaining-a-payment-change), repeated runs on the same Accounts Payable case split between `partly_covered` and `not_covered` on a weekly payment row (`SP6`) because the domain prompt ruled out full coverage without settling the boundary between partial and no coverage. One automated evaluator failed the `not_covered` run by comparing it against a generated reference that no auditor had reviewed. Clarifying the domain concept with an auditor has to come before treating agreement with that reference as a goal for prompt changes. Collecting more labels cannot fix an unsettled construct.

### 2. Bundled or overlooked properties


Broad words such as "accuracy," "extraction," or "reasoning" bundle distinct dispositions together, while off-the-shelf evaluation categories routinely miss application-specific failures. ([Shankar and Husain 2026](#shankar-2026), ch. 3)

First, a capability (what a system can achieve as task demands grow) differs from a propensity (what it tends to do under situational cues, incentives, or formatting habits), and one can mask the other. ([Voudouris et al. 2026](#voudouris-2026), §§2.1-2.2) Wallet's capability to resolve a uniquely described account is separate from its propensity to guess when several accounts fit. In [Empirical's transaction-summing experiment]({{< ref "ai/props/cases/describing-the-empirical-evaluation-in-dispositional-terms" >}}#a-distinction-between-what-the-system-can-do-and-what-it-tends-to-do), one model wrapped every JSON response in a Markdown code fence: its pass rate was zero on format, yet inside the fence its answers were right on half the trap cases. For operational reliability, those runs are failures; for understanding what the model can compute, a surface propensity masked its task capability.

Second, a passing check answers only the question it was written to ask. In the [audit report helper]({{< ref "ai/props/cases/triaging-divergent-audit-helper-runs" >}}#2-can-an-answer-meet-the-monetary-rule-and-still-hide-something-important), two runs both passed the £100,000 monetary-threshold check while disagreeing on whether to flag a smaller row (`SP7`) whose postings had shifted from February and March to December. See [capabilities as dispositions]({{< ref "ai/props/concepts/capabilities-as-dispositions" >}}) and [conceptualizing the behavioral properties of AI systems]({{< ref "ai/props/concepts/conceptualizing-the-behavioral-properties-of-ai-systems" >}}).

### 3. Wrong subject or missing boundary records


Every behavioral claim describes a specific subject: a base model, a prompted stage, an entire application stack, or a product together with its human reviewer. ([Harding and Sharadin 2024](#harding-2024), §2.3; [Voudouris et al. 2026](#voudouris-2026), §5.1) How easily the wrong subject slips into an evaluation changes as a team advances in AI engineering, which matters because these notes are meant both for engineers first learning to think of capabilities as dispositions and build around them, and for teams already running production evaluation pipelines.

For a team just starting to instrument an AI feature, the subject boundary usually blurs through missing snapshots or UI defaults:

- **Unrecorded pre-confirmation edits.** If the form mutates a single `draft` object in place before comparing it with the saved expense -- or if the team reads accuracy off completed ledger entries without logging the initial draft -- every wrong preselected card that a user noticed and fixed before tapping Confirm counts as a system hit, measuring the user plus Wallet as if it were the model.
- **Frontend fallbacks without an empty state.** If the model leaves `account` as `null` on an ambiguous `"paid with Visa"` input and a dropdown control defaults `null` to the first listed card, that guess belongs to `Model + UI`; swapping in a larger model that also outputs `null` leaves the user-facing error untouched.

```mermaid
sequenceDiagram
    actor User
    participant UI as Draft Form UI
    participant Draft as Mutable Draft
    participant Model as Model
    participant Ledger as Saved Ledger and Eval

    rect rgba(120, 120, 120, 0.12)
    Note over User,Ledger: Case A — Unrecorded pre-confirmation edit turns a model miss into a pass
    User->>Model: "40 USD dinner with Visa"
    Model->>Draft: account = Personal Visa (wrong guess)
    Draft->>UI: Renders Personal Visa preselected
    User->>Draft: Fixes dropdown to Business Visa (overwrites draft in place)
    User->>Ledger: Taps Confirm (saves Business Visa)
    Ledger->>Ledger: Compares draft with saved (Business == Business, scored PASS)
    end

    rect rgba(120, 120, 120, 0.12)
    Note over User,Ledger: Case B — UI fallback makes a model upgrade invisible
    User->>Model: "paid with Visa" (ambiguous)
    Model->>UI: account = null (abstains)
    UI->>UI: Dropdown lacks empty state, defaults null to cards[0]
    Note right of Model: Upgrading to a larger model that also returns null leaves UI output unchanged
    end
```


As a team matures -- logging immutable pre-edit drafts, harvesting offline benchmarks from production traffic, testing through the real service endpoint, and enforcing deterministic domain rules -- those wiring bugs disappear, only for the same subject-boundary problem to return through sound engineering practices:

- **Reference labels tainted by rubber-stamped defaults.** Harvesting a 1,000-case benchmark from production by pairing `initial_draft` inputs with `confirmed_expense.account_id` treats user confirmation as ground truth. Whenever hurried mobile users tap Confirm without noticing that Wallet preselected `Personal Visa` for a business dinner ([silent acceptance]({{< ref "ai/props/understanding/commitments-guarantees-and-evidence" >}}#human-review-is-a-coupled-disposition)), the benchmark's answer key absorbs the old system's guesses -- rewarding the current system for uncaught mistakes and penalizing a candidate model or stricter prompt that appropriately abstains.
- **User co-adaptation and survivorship in sampled inputs.** Sampling test inputs from confirmed natural-language captures drops abandoned drafts and oversamples repeat users who, after earlier wrong prefillings, learned to type `"Visa 9087"` preemptively or stopped using text entry for secondary cards. A high pass rate then partly measures how retained users adapted around the model's weakness rather than how the model handles terse inputs from new users.
- **Post-confirmation health metrics hiding pre-confirmation labor.** Under privacy-safe telemetry that avoids logging raw draft values and tracks how rarely confirmed ledger entries are later edited or reversed, a 95% untouched rate describes `Model + Draft UI + User Reviewer` while hiding both how often users fixed wrong cards before confirming and the fact that the remaining 5% are the plausible-looking mistakes hardest for human review to catch.
- **Service-level fallbacks and domain validators overruling the model.** Evaluating through the real `POST /drafts` endpoint behind a clean `TransactionDraft` contract tests the full service rather than the model in isolation. If a state reducer prefills the most recently used card in that currency whenever the interpreter abstains, upgrading the model changes nothing on ambiguous inputs; and if upstream candidate scoping omits USD cards in an ARS-default workspace -- or a post-model currency invariant defaults an unstated currency to ARS and clears a valid `USD Visa` that the model actually selected -- an end-to-end miss looks like an account-resolution failure even though deterministic code produced it.

```mermaid
flowchart TB
    subgraph Flywheel["Production Traffic and Benchmark Harvesting"]
        Input["Sampled Confirmed Inputs"]
        User["Mobile User Review"]
        Ledger["Confirmed Expense Ledger (95% untouched metric)"]
        Bench["Harvested Offline Benchmark (input + confirmed account_id)"]
    end

    subgraph Service["POST /drafts Service Boundary (what endpoint eval scores)"]
        Scope["1. Workspace Scoper (may omit cross-currency cards)"]
        subgraph Inner["What a Model Upgrade Actually Replaces"]
            Model["2. Model Interpreter"]
        end
        Reducer["3. State Reducer (fills null with recent card)"]
        Invariant["4. Currency Invariant (clears conflicting card)"]
        Scope --> Model --> Reducer --> Invariant
    end

    Input --> Scope
    Invariant -->|"Prefilled TransactionDraft"| User
    User -->|"Fixes wrong card before Confirm (unseen by ledger stability)"| Ledger
    User -->|"Hurried tap — silent acceptance of plausible wrong card"| Ledger
    Ledger -->|"Taints reference labels with old defaults"| Bench
    User -.->|"Co-adaptation ('Visa 9087') and dropped abandonments"| Input
    Bench -.->|"Penalizes candidate model that abstains"| Service
```


Internal stage boundaries can likewise starve a component of needed context or hide which component produced an error:

- **Boundaries that mask capability.** In the Wallet transaction-capture redesign, splitting literal span extraction into an isolated first call (intended to improve trace attribution) withheld the user's account list from that step. On `"40 USD cache on groceries"`, the extractor could only quote `"cache"`, which then failed exact matching against `"USD cash"`. Replacing the split with a single schema-constrained interpreter that saw the candidate accounts resolved all ten test scenarios.
- **Boundaries without saved intermediate records.** Take a hypothetical recipe assistant that reads a photo of a handwritten recipe in one step and scales it for more guests in the next, and suppose the scaled recipe calls for far too much salt. The first step may have read a teaspoon as a tablespoon, or the second may have multiplied an amount that should grow more slowly than the rest. If only the final recipe is kept, we cannot tell these apart, and a rule in the second step that caps the salt could hide a misreading altogether. Saving what the first step hands to the second lets us check them separately: compare the reading with the original recipe, and run the scaling on a recipe known to be read correctly.

When a workflow relies on a person reviewing drafts or prioritized findings, the reviewer's tendency to notice or overlook plausible mistakes under load is part of the joint system and has to be observed rather than assumed. See [ascribing dispositions to AI systems]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}), [describing one occasion of AI system behavior]({{< ref "ai/props/claims/describing-one-occasion-of-ai-system-behavior" >}}), and [allocating work among people, models and software]({{< ref "ai/props/understanding/allocating-work-among-people-models-and-software" >}}).

### 4. Confounded conditions or flawed evaluators


Calling whatever items a model fails "difficult" is circular: it labels past misses without predicting which new cases will fail. Task demands and situational cues have to be defined independently before testing and varied without hidden confounds. ([Voudouris et al. 2026](#voudouris-2026), §§2.3, 5.2-5.4) Comparing `"What is 47 + 28?"` with `"How much do you get if you add twenty-eight to forty-seven?"` changes phrasing and numeral format together; testing `"How much do you get if you add 28 to 47?"` separates the two explanations. In [Empirical's leap-day case]({{< ref "ai/props/cases/describing-the-empirical-evaluation-in-dispositional-terms" >}}#what-does-a-mixed-case-show), one item combined a leap-year date (`2024-02-29`) with a strict threshold boundary (`> 0.00`), so a single pass rate could not tell which demand drove the misses.

Understanding breaks down on the recording and judging side as well:

- **Evaluator error and repeat variance.** An evaluator that rewards matching the saved account penalizes appropriate abstentions and rewards lucky guesses. In Empirical's leap-day case, twelve repeats (9/12 passing code checks, 95% interval 47%-91%) could not settle an 80% gate, while an LLM judge passed an answer with an extra transaction ID on four of five asks because the total matched.
- **Domains without an established scale.** In open-ended domains where task demands cannot yet be placed on a single defensible scale, preserving paired qualitative comparisons can be more informative than forcing a summary score. ([Voudouris et al. 2026](#voudouris-2026), §2.3)

See [measuring dispositions]({{< ref "ai/props/measurement/measuring-dispositions" >}}), [repetition, judges and measurement error]({{< ref "ai/props/measurement/repetition-judges-and-measurement-error" >}}), and [construct and demand calibration]({{< ref "ai-engineering/evaluation/methods-and-measurement/construct-and-demand-calibration" >}}).

### 5. Unwarranted projection to real use, interventions, and commitments


Reynolds shows that warranted links from a benchmark result to a capability attribution, to performance in a deployment context, and to a consequential decision do not automatically compose into a warranted chain. ([Reynolds 2026](#reynolds-2026), §§1, 6.2)

- **Test mix and input realism.** An unweighted pass rate over eight trap cases in Empirical estimates reliability on each fixed input, not reliability across the mix of requests users actually send, and polite synthetic prompts such as `"Record an expense of ARS 4,500..."` miss compressed real inputs such as `"40 USD cache"`. (Wallet evaluation log)
- **Scaling and system drift.** Accuracy for users with two or three accounts does not establish what happens when a business customer has twenty, and updating a model, prompt, or account catalog leaves an earlier finding describing a system that is no longer running.
- **From behavioral prediction to intervention and commitment.** Knowing where a system fails does not settle whether to revise a prompt, enforce a check in deterministic code -- such as rejecting a malformed JSON key like `" not_assessed"` before downstream code reads a missing list as "no limitations" in the [audit helper]({{< ref "ai/props/cases/triaging-divergent-audit-helper-runs" >}}#3-what-can-we-prevent-in-software) -- or narrow what the product automates. Nor does higher extraction accuracy improve user outcomes if people still spend just as long checking every draft.

See [the life of a claim about AI system behavior]({{< ref "ai/props/claims/the-life-of-a-claim-about-ai-system-behavior" >}}) and [commitments, guarantees, and required evidence]({{< ref "ai/props/understanding/commitments-guarantees-and-evidence" >}}).

## Whose capability are we talking about?


| Subject | What we need to assess |
| --- | --- |
| The AI system | Its actual capabilities, propensities, and design guarantees under specified conditions. |
| Our knowledge of the system | How accurate and complete our current account is, and where its evidence stops. |
| The engineering organization | Its ability to conceptualize, observe, measure, attribute, and bound system behavior. |

The second subject is examined in [how behavioral concepts develop from use]({{< ref "ai/props/understanding/how-behavioral-concepts-develop" >}}) and [understanding that we do not understand]({{< ref "ai-engineering/teams-and-practice/understanding-that-we-do-not-understand" >}}). The third is an [organizational capability]({{< ref "ai-engineering/teams-and-practice/organizational-capability" >}}): a company can lack the shared concepts, methods, or instrumentation needed to establish what its products do, and can lack the expertise required to recognize that gap.

When support sees individual user corrections, evaluation sees a 95% pass rate, and product sees completed records, each group can report its observations accurately while nobody sees how much work users are doing to make the product appear accurate. [Common problems in reasoning about AI systems]({{< ref "ai-engineering/teams-and-practice/common-problems-in-reasoning-about-ai-systems" >}}) shows how these gaps surface in design reviews and model-selection decisions.

## References


- <span id="harding-2024"></span>Harding, J., & Sharadin, N. (2024). [What is it for a Machine Learning Model to Have a Capability?](https://arxiv.org/abs/2405.08989). [Harding and Sharadin 2024](/sources/551b0d581f7bef7189f61c63ef841669.bin) ([arXiv:2405.08989](https://arxiv.org/abs/2405.08989)).
- <span id="reynolds-2026"></span>Reynolds, B. (2026). [When benchmark inferences do not compose: Projectibility in AI evaluation](https://arxiv.org/abs/2607.26159). [Reynolds 2026](/sources/f31a48720f6829630133d42608c798d0.bin) ([arXiv:2607.26159](https://arxiv.org/abs/2607.26159)).
- <span id="shankar-2026"></span>Shankar, S., & Husain, H. (2026). Evals for AI Engineers, chapter 3. O'Reilly.
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
