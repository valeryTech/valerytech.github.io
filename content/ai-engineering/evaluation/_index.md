---
draft: false
toc: true
title: "Evaluating AI Products"
description: "How to find out what a complete AI product does across realistic situations, so that engineers and product managers can decide what to change, promise and ship. Code tests do a different job: they verify that mechanisms and safeguards are wired correctly. The section is organized in three layers: the conceptual framework (Framework v1) defines what evaluation is, its objects, goals and ownership; the methods and measurement layer turns that foundation into concrete instruments, qualitative error analysis, evaluator calibration, repeated-run experiments, harnesses and production sampling; and the theoretical methodology gives the formal statistical, fingerprinting and provenance specification for stochastic systems and judges. A table matches common situations to the corresponding notes."
linkTitle: "Evaluation"
sidebar:
  weight: 10
---

Code tests verify that mechanisms and safeguards are wired correctly; evaluation shows how the complete AI product actually behaves across realistic situations so engineers and product managers can decide what to change, what to promise, and what is ready to ship.

## Collections


- [Conceptual framework (Framework v1)]({{< ref "ai-engineering/evaluation/framework-v1" >}}) -- the conceptual and epistemological foundation: how product intent, AI systems, evidence, decision needs, feedback loops, and ownership connect, kept stable as originally written.
- [Methods and measurement]({{< ref "ai-engineering/evaluation/methods-and-measurement" >}}) -- the instrumental, methodological, and measurement layer: operationalizing hard gates vs. measured claims, case and fixture design, qualitative failure analysis, construct and demand calibration, evaluator calibration, repeated-run experiments, decoupled evaluation harnesses, and live production sampling.
- [Theoretical methodology]({{< ref "ai-engineering/evaluation/theoretical-methodology" >}}) -- the formal statistical and provenance specification for stochastic systems and LLM judges: `CIERO` planes, state fingerprinting, pre- vs. post-treatment slices, small-`n` and large-`n` estimation, paired and online experiments, and integrity-first change detection.

## Fast entry points


| Situation | Start with |
| --- | --- |
| Understand the conceptual model, boundaries, and goals of AI evaluation | [Conceptual framework (Framework v1)]({{< ref "ai-engineering/evaluation/framework-v1" >}}) |
| Choose the right method or instrument for a concrete evaluation task | [Methods and measurement router]({{< ref "ai-engineering/evaluation/methods-and-measurement" >}}) |
| Operationalize commitments into hard code gates, measured claims, and evaluable UX | [Operationalizing commitments, hard gates, and claims]({{< ref "ai-engineering/evaluation/methods-and-measurement/commitments-and-claims" >}}) |
| Look up operational schemas and how they bridge conceptual objects and formal `CIERO` specs | [Measurement and evidence schema reference]({{< ref "ai-engineering/evaluation/methods-and-measurement/evidence-model" >}}) |
| Build test cases, state fixtures, and tuple-driven synthetic coverage | [Cases, fixtures, and coverage]({{< ref "ai-engineering/evaluation/methods-and-measurement/cases-and-coverage" >}}) |
| Read traces, build a failure model, and separate root causes from operational checks | [Failure analysis and diagnostic methods]({{< ref "ai-engineering/evaluation/methods-and-measurement/failure-understanding" >}}) |
| Establish what a test set or benchmark measures, calibrate task demands, and build contrastive cases | [Construct and demand calibration]({{< ref "ai-engineering/evaluation/methods-and-measurement/construct-and-demand-calibration" >}}) |
| Write criteria, build code checks or narrow LLM judges, and calibrate TPR/TNR and \(\kappa\) | [Criteria, evaluators, and calibration]({{< ref "ai-engineering/evaluation/methods-and-measurement/evaluators-and-judgment" >}}) |
| Design pre-committed experiments, handle repeated runs, and apply finding rules | [Experiments, repeats, and finding rules]({{< ref "ai-engineering/evaluation/methods-and-measurement/experiments-and-findings" >}}) |
| Architect a decoupled evaluation harness, workbench, execution planes, and CI tiers | [Evaluation harness, execution planes, and CI]({{< ref "ai-engineering/evaluation/methods-and-measurement/harness-and-ci" >}}) |
| Sample live production traffic, capture UX signals, and diagnose post-release shifts | [Production sampling and live measurement]({{< ref "ai-engineering/evaluation/methods-and-measurement/production-measurement" >}}) |
| See an illustrative end-to-end template of schemas, traces, judge prompts, and repeat tables | [Illustrative walkthrough (synthetic template)]({{< ref "ai-engineering/evaluation/methods-and-measurement/worked-example" >}}) |

## Companion collections


- [Evaluation concepts]({{< ref "ai-engineering/concepts/evaluation" >}}) -- practitioner and literature terminology (open/axial coding, Cohen's kappa, LLM judge biases, TPR/TNR bias correction, CI and online monitoring) in the words of the cited sources.
- [Shared definitions]({{< ref "ai-engineering/shared-definitions" >}}) -- the two forms of a requirement (hard properties vs. measured claims), acceptance records, the five-field claim form, counterfactual support, and assurance levers.
- [Product operating model]({{< ref "ai/product/operating-model" >}}) -- concurrent discovery and delivery, the [solution utility ladder]({{< ref "ai/product/operating-model/solution-utility-ladder" >}}), and [production commitments]({{< ref "ai/product/operating-model/production-commitment" >}}).
- [Phased]({{< ref "projects/phased" >}}) -- the working prototype (built on general-ledger audit planning) where immutable `name@version` registries, decoupled execution/judging/analysis, repeated-run spread, and narrow LLM judges were tested in code.
- Modeling experiment executions -- working notes on trials, repeated SUT and evaluator runs, variant comparisons, and analysis graphs.
- [Capabilities]({{< ref "ai/props" >}}) -- why a benchmark average is not a capability claim, and how to evaluate dispositions along declared task demands.
