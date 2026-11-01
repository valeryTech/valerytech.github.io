---
draft: false
toc: true
title: "AI Evaluation: Methods and Measurement"
description: "The instrumental, methodological, and measurement layer for evaluating AI products, building on the conceptual framework (Framework v1) and bridging to the formal statistical specification (Theoretical Methodology). It covers how to turn production commitments into hard code gates and measured claims, design cases and state fixtures, conduct qualitative failure analysis, calibrate what construct and task demands a test actually measures, build and calibrate deterministic and LLM evaluators, run pre-committed repeated-run experiments, architect decoupled evaluation harnesses across execution planes, and measure behavior in live production. Organized around four pillars—operational framing and evaluability, probing and qualitative inquiry, measurement instruments and calibration, and experimental and operational instrumentation—with a question router to each note."
linkTitle: "Methods and Measurement"
---

This collection is the **instrumental, methodological, and measurement layer** of AI evaluation. It sits between two companion layers:

- **Conceptual foundation:** [Evaluation Framework v1]({{< ref "ai-engineering/evaluation/framework-v1" >}}) and [Shared definitions]({{< ref "ai-engineering/shared-definitions" >}}) define *what* evaluation is, its epistemological boundaries, requirement forms, and ownership.
- **Formal specification:** [Theoretical methodology]({{< ref "ai-engineering/evaluation/theoretical-methodology" >}}) formalizes `CIERO` planes, `ExecutionKey` vs. `EvaluationKey` provenance, pre- vs. post-treatment slices, small-`n` and large-`n` estimators, and integrity-first change detection.

This layer translates that foundation into concrete engineering instruments, inquiry methods, calibration procedures, and measurement workflows.

> **An evaluation system is not attached to a model, prompt, or feature. It is attached to the product behavior covered by a commitment -- so teams can swap models, rewrite prompts, and change architecture while knowing what users can actually rely on.**

An AI product's behavior comes from the whole configured system: models, prompts, retrieval, tools, permissions, state, and UI. Unit and integration tests establish whether code mechanisms and hard safeguards work; evaluation examines recorded whole-system behavior in defined situations so product managers and engineers can make grounded decisions. ([Huyen 2025](#huyen-2025))

## Discovery and delivery use evaluation differently


[Discovery and delivery]({{< ref "ai/product/discovery-and-delivery/discovery-and-delivery" >}}) are concurrent kinds of work distinguished by their purpose and obligations, not sequential project phases:

| Dimension | Discovery (*build to learn*) | Delivery (*build to earn*) |
| --- | --- | --- |
| **Main question** | What happens, where does this approach break, and is our assumption plausible enough for the next step? | Can users rely on this bounded behavior across supported situations as models, prompts, and data change? |
| **Role of variance** | Helpful when exploring alternatives and exposing unexpected failure surfaces | Operational risk that must be bounded by code controls or measured across repeated runs |
| **Evaluation basis** | Provisional claims and domain judgment applied directly to traces | Explicit [production commitments]({{< ref "ai/product/operating-model/production-commitment" >}}), hard code invariants, and criteria with pre-set required levels |
| **Typical setup** | Small purposeful probe set or live probes sized to the question, full trace capture, manual review by PM/domain owner and engineer | Held-out comparison and regression sets, repeated runs per case sized to required precision, calibrated code checks and narrow LLM judges, CI and live sampling |
| **When a check fails** | Revise the problem framing, narrow the candidate workflow, fix an ambiguous prompt, or drop the option | Fix the implementation, block or roll back the change, tighten a runtime gate, or narrow the commitment |

Crossing from an exploratory prototype into behavior that real users or systems depend on is a **commitment gate**, regardless of whether the code lives in a notebook or a production repo. Any live test that can affect real users or records requires a bounded commitment -- supported scope, hard safety gates, observation, and a way to stop or undo it -- sized to its blast radius.

## Start with the smallest useful pass


Do not build an evaluation platform, a large dataset, or automated LLM judges before inspecting real behavior:

1. **Name the decision and next commitment.** Write down what choice waits on this evaluation (e.g., *commit a sprint to a retrieval redesign*, or *open a reversible internal pilot*) and what could go wrong if you guess badly.
2. **Split hard gates from measured claims.** Put rules that must hold *every time* (permissions, confirmation before writes, schema validity, idempotency) into application code and unit-test them; reserve evaluation for behavior that code alone cannot decide.
3. **Assemble a small set of purposeful cases with real fixtures.** Include clear baseline requests, ambiguous or missing inputs, multi-step state, and boundary conditions where a failure hurts.
4. **Run the complete system and capture full traces.** Log versions, inputs, fixtures, retrieved context, tool calls and payloads, state before/after, latency, and cost -- not just the final chat reply.
5. **Read the traces together.** Have the PM or domain expert and engineer inspect every trace, separate prompt/spec bugs (fix immediately) from generalization failures, and check whether the intended behavior itself makes sense.
6. **Write a scoped finding, then decide.** Record what passed, what failed, what evidence was missing (`NOT JUDGEABLE`), and what remains unknown -- keeping the finding separate from the product decision.

Scale repeatability -- larger datasets, repeated runs for spread, calibrated LLM judges, release gates, and production sampling -- only as repeated comparisons and bigger commitments demand it.

## Map of methods and instruments

### Pillar 1. Operational framing and schema


| Question | Note |
| --- | --- |
| How do we translate commitments into hard code gates, five-field measured claims, evaluable product UX, and feedback routes? | [Operationalizing Commitments, Hard Gates, and Claims]({{< ref "ai-engineering/evaluation/methods-and-measurement/commitments-and-claims" >}}) |
| Where is the schema reference for cases, executions, traces, repeats, labels, and how they map to `framework-v1` and `theoretical-methodology` (`CIERO`)? | [Measurement and Evidence Schema Reference]({{< ref "ai-engineering/evaluation/methods-and-measurement/evidence-model" >}}) |

### Pillar 2. Probing and qualitative inquiry


| Question | Note |
| --- | --- |
| How do we choose situations, pair inputs with state fixtures, test multi-turn flows, and fill gaps with tuple-driven synthetic data? | [Cases, Fixtures, and Coverage]({{< ref "ai-engineering/evaluation/methods-and-measurement/cases-and-coverage" >}}) |
| How do we inspect traces, build a failure taxonomy and failure model, pick operational failure modes, and separate symptoms from root causes? | [Failure Analysis and Diagnostic Methods]({{< ref "ai-engineering/evaluation/methods-and-measurement/failure-understanding" >}}) |

### Pillar 3. Measurement instruments and calibration


An evaluation instrument has two distinct halves to calibrate: **what property and task demands the cases and scoring rule together measure** (`I × R`) and **how accurately the evaluator judges each captured trace** (`R-plane`).

| Question | Note |
| --- | --- |
| How do we establish what property a test set or benchmark actually measures, partition demands (\(D\)), cues (\(I\)), and invariance noise (\(N\)) independently of failures, design contrastive cases that rule out shortcuts, and appraise external or harvested benchmarks? | [Construct and Demand Calibration]({{< ref "ai-engineering/evaluation/methods-and-measurement/construct-and-demand-calibration" >}}) |
| How do we write criteria, choose between code checks, reference checks, narrow LLM judges, and human review, and calibrate evaluators on fixed traces (TPR/TNR, \(\kappa\), Rogan-Gladen)? | [Criteria, Evaluators, and Calibration]({{< ref "ai-engineering/evaluation/methods-and-measurement/evaluators-and-judgment" >}}) |

### Pillar 4. Experimental method and operational instrumentation


| Question | Note |
| --- | --- |
| How do we run single-arm checks and repeated-run comparisons, track pass shares (`k` of `n`) and post-treatment applicability, pre-commit finding rules with latency/cost budgets, and route decisions? | [Experiments, Repeats, and Finding Rules]({{< ref "ai-engineering/evaluation/methods-and-measurement/experiments-and-findings" >}}) |
| How do we architect a decoupled Run -> Judging -> Analysis harness, versioned SUT runner, workbench, execution planes, and CI tiers? | [Evaluation Harness, Execution Planes, and CI]({{< ref "ai-engineering/evaluation/methods-and-measurement/harness-and-ci" >}}) |
| How do we sample live production traffic, separate the five post-release questions, capture implicit UX signals, and diagnose live metric shifts? | [Production Sampling and Live Measurement]({{< ref "ai-engineering/evaluation/methods-and-measurement/production-measurement" >}}) |

### Concrete artifacts and real implementation


| Question | Note |
| --- | --- |
| What do concrete schemas, traces, narrow LLM judge prompts, and repeat tables look like end to end (synthetic template)? | [Illustrative Walkthrough: Expense-Capture Workflow]({{< ref "ai-engineering/evaluation/methods-and-measurement/worked-example" >}}) |
| How do these mechanisms look inside a real runnable repository with `name@version` registries, SHA-256 provenance, and real model runs? | [Case Study: Phased Prototype]({{< ref "projects/phased" >}}) |

## References


- <span id="huyen-2025"></span>Huyen, C. (2025). [AI Engineering: Building Applications with Foundation Models](/sources/faff32abd78cc0963d6a4a913c8c129e.bin). O'Reilly.
