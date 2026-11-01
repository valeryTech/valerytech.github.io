---
draft: false
toc: true
title: "Why We Model and Measure AI Systems"
aliases:
  - "/ai/capabilities/00-the-inference-ladder/"
description: "How modeling and measuring behavior helps us understand failures, predict what an AI system will do under other conditions, and decide what to build and release."
weight: "1"
linkTitle: "Why Model and Measure"
---

Why do we need to conceptualize, model, and measure the properties of AI systems in the first place? What does knowing that a system has a particular capability enable us to do?

**Our starting point** is that we model and measure AI systems to develop knowledge about their behavior that extends beyond individual observations. This knowledge helps us explain failures, anticipate behavior under different conditions, design interventions, and make engineering and product decisions. From a pragmatic perspective, its ultimate purpose is to help us build products that reliably satisfy user needs.

## What the authors propose

### Measuring how behavior varies with conditions


Voudouris and colleagues treat capabilities and propensities as dispositions of a specified system. ([Voudouris et al. 2026](#voudouris-2026), §2.1) They ask how the probability of success changes as task demands vary and how the probability of selecting a behavior changes as incentives vary. ([Voudouris et al. 2026](#voudouris-2026), §§2.1–2.2)

**The aim is to predict how the system would respond under other conditions.** The authors propose identifying features of the situation that might affect behavior, defining them independently of the system's performance, and varying them in controlled tests. Evidence about the effects of those changes can support predictions even when the internal mechanism remains unknown. Predicting behavior outside the tested range requires stronger assumptions and further checks. ([Voudouris et al. 2026](#voudouris-2026), §§2.3, 5.1–5.4)

See [Measuring dispositions]({{< ref "ai/capabilities/05-measuring-dispositions" >}}) for a worked example in which two models get the same score on addition but respond differently when a sum requires carrying.

### Establishing what a benchmark measures


Freiesleben asks what would justify interpreting a benchmark score as evidence of a capability such as reasoning. ([Freiesleben 2026](#freiesleben-2026), §2.3) He proposes specifying the expected relationships among the capability, particular tasks, and other capabilities before building the benchmark. Researchers can then test whether the scores show the expected relationships and whether the measures distinguish abilities that the theory treats as distinct. ([Freiesleben 2026](#freiesleben-2026), §§2.3, 3.1–3.4)

See [Accounts of construct validity]({{< ref "ai/capabilities/04-accounts-of-construct-validity" >}}) for the alternatives and [Dispositional measurement and construct validity]({{< ref "ai/capabilities/06-dispositional-measurement-and-construct-validity" >}}) for our analysis of where the two proposals overlap.

## Our synthesis for engineering and product work


The papers primarily address scientific questions. The connection to engineering decisions and user outcomes is our proposal. We distinguish seven goals. The examples use the hypothetical [Wallet expense capture workflow]({{< ref "ai/capabilities/09-capabilities-and-propensities-of-ai-products" >}}).

### 1. Conceptualize the system


We introduce concepts such as capabilities, propensities, robustness, and consistency to describe properties of a system that we consider relevant.

This gives us a language for reasoning about behavior beyond individual observations.

Suppose we collect hundreds of instances where Wallet selected the wrong account. We might hypothesize that the system has difficulty distinguishing accounts with similar names and a tendency to guess when information is insufficient.

We can now formulate separate questions about these properties. Can Wallet distinguish two similar accounts when the user supplies the decisive detail? When that detail is missing, does it ask for clarification or guess?

### 2. Understand the system


We want to establish how the system behaves, what affects its behavior, and where its limitations are.

- Under which conditions does it succeed?
- What makes a task difficult for it?
- Which changes in context affect its behavior?
- Which properties explain recurring failures?
- How do different components contribute to the observed behavior?

This is where we develop a **behavioral model of the system**. It describes how we expect behavior to vary with the conditions the system encounters.

We might achieve useful understanding without knowing the internal computational mechanisms responsible for the behavior. For example, we might establish that removing the last four digits of a card number makes account selection less accurate while knowing little about how the model represents those digits internally.

### 3. Design measurements and evaluations


Our conceptualization and hypotheses guide the construction of empirical investigations. They help us determine the following.

- What to measure.
- Which cases to include in a test set.
- Which conditions to vary and control.
- Which behaviors to observe.
- What constitutes success or failure.
- Which alternative explanations to investigate.
- Which results would challenge our assumptions.

Benchmarks, test sets, evaluation datasets, controlled experiments, and production observations are instruments we use for these purposes.

For Wallet, we could vary the similarity of account names and the availability of identifying information independently. If the user supplies enough information, selecting the matching account counts as success. If two accounts fit equally well, asking for clarification may be the desired behavior. A test that always rewards selecting an account could reward guessing.

Our understanding informs evaluation design, and evaluation results revise our understanding. If Wallet struggles even when the names are distinct, we need to investigate what else could explain the failures.

### 4. Predict behavior


We cannot test every possible situation the system will encounter. We need to make justified predictions about situations we haven't observed.

| Prediction | Practical question |
| --- | --- |
| New instances | How will the system perform on tomorrow's transactions? |
| Different task demands | What happens when a user has twenty accounts? |
| Different contexts | What happens when the user provides incomplete information? |
| Different populations | Will the system work for customers in another country? |
| Different operating conditions | What happens when transaction history is unavailable? |

Each prediction requires evidence appropriate to the change in conditions. A test with two to five accounts per user may help us anticipate tomorrow's transactions for similar users. Predicting what will happen with twenty accounts requires us to check whether the pattern continues as the number of accounts grows.

This is one of the principal reasons to develop a model of behavior. It allows us to generalize beyond the particular observations we have collected.

### 5. Intervene and improve the system


From an engineering perspective, prediction alone is insufficient. We also want to know **what we can change to produce a desired behavior**.

Suppose we've established that Wallet frequently selects incorrect accounts when several accounts have similar names. We could make any of the following changes.

- Change the model.
- Provide additional account information.
- Introduce deterministic matching.
- Ask the user for clarification.
- Change the interaction design.
- Restrict automatic selection to unambiguous cases.

Understanding the conditions associated with failure helps us propose interventions. Experiments help us establish whether those interventions work. Predicting that the current version will struggle with similar names leaves open whether a different model or a different interaction would help more.

| Goal | Question |
| --- | --- |
| Description | What happens? |
| Explanation | Why does it happen? |
| Prediction | What would happen under other conditions? |
| Intervention | What would happen if we changed something? |
| Control | How can we keep behavior within acceptable limits? |

These are related goals, but achieving one doesn't guarantee the others.

### 6. Make engineering and product decisions


Ultimately, we need this knowledge to make decisions under uncertainty.

- Which model should we use?
- Which architecture should we implement?
- What should we automate?
- Where should we require human confirmation?
- Which use cases can we support?
- Is the system ready for release?
- Where should we invest further engineering effort?
- Which limitations are acceptable?

Evaluation reduces uncertainty around these decisions. Its value depends partly on whether the resulting evidence can improve them.

### 7. Deliver a product that satisfies user needs


This is the ultimate goal from a pragmatic product perspective.

A user doesn't need Wallet to possess an abstract reasoning capability. They want to record an expense quickly, accurately, and without losing control over their financial records.

Even a substantial improvement in a measured capability might have no effect on that outcome. For example, Wallet could select the right account more often while users still spend just as long checking every suggestion.

We therefore need to investigate whether improvements in system properties translate into improvements in user outcomes. For Wallet, we could compare time to complete an entry, errors remaining in saved records, and whether users can spot and correct a wrong suggestion before confirming it.

## How these goals fit together


The diagram shows our view of how the goals inform one another.

```mermaid
flowchart TD
    A["User needs and product goals"]
    B["Required system behavior"]
    C["Conceptualization and behavioral modeling"]
    D["Measurement and evaluation"]
    E["Understanding and explanation"]
    F["Prediction"]
    G["Engineering and product decisions"]
    H["Design and implementation"]
    I["Product behavior in use"]
    J["User outcomes"]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> C
    E --> F
    D --> F
    E --> G
    F --> G
    G --> H
    H --> I
    I --> J
    I --> D
    J --> A
```


There is no mandatory sequence. We can begin with observed failures, develop hypotheses, revise our conceptualization, and discover that our original product requirements were inadequate. For instance, investigating wrong account selections might lead us to replace a requirement to always select an account with a requirement to ask when the evidence is insufficient.

## How this connects the capabilities series to product work


Three groups of questions give the discussion of capabilities, dispositions, measurement, and validity its purpose.

| Perspective | Central question |
| --- | --- |
| Scientific | How can we understand, explain, and predict AI system behavior? |
| Engineering | How can we design, modify, and control that behavior? |
| Product | How can we use that behavior to satisfy user needs under acceptable costs and risks? |

The series begins with [what a capability claim says]({{< ref "ai/capabilities/01-what-is-a-capability-claim" >}}). It returns to product work by asking [which capabilities a task requires]({{< ref "ai/capabilities/08-deriving-capabilities-from-tasks" >}}) and [what users can rely on a product to do]({{< ref "ai/capabilities/09-capabilities-and-propensities-of-ai-products" >}}).

## References


- <span id="freiesleben-2026"></span>Freiesleben, T. (2026). [Establishing Construct Validity in LLM Capability Benchmarks Requires Nomological Networks](https://arxiv.org/abs/2603.15121). [Freiesleben 2026](/sources/c84d75800beb21af8a1cc54b8f79c168.bin) ([arXiv:2603.15121](https://arxiv.org/abs/2603.15121)).
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/a7b1db57e43f6200e8de28a3f4e6e12d.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
