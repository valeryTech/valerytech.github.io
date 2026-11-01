---
draft: false
toc: true
title: "Discipline in AI Product Work: Where to Read"
aliases:
  - "/ai-engineering/approach/discipline/"
description: "A possible common thread through the notes on AI product work, from a problem and a concrete assumption to evidence, a decision, and the next step. A short table says where to read about each part, from hypotheses and what makes an experiment disciplined to evaluation and a concrete working loop. An experiment is run when it can resolve an important uncertainty, and its result leads the team to continue, change, or stop. This view comes from the AI product operating model, the author's principles for reasoning about product work when it is not yet known which solution will work or how well it will behave. A closing remark contrasts the model with an older piece that argues for experiment-led roadmaps. In the model, a small reversible step may need less evidence than a costly production obligation. A separate, longer page, the annotated reading map, says what the notes on discipline contain and where they overlap."
linkTitle: "Discipline Thread"
---

A possible common thread through the notes is:

**Problem and outcome -> concrete assumption -> evidence needed for a decision -> experiment when needed -> interpret the result -> continue, change, or stop.** Production use then supplies evidence for the next decision.

### Best places to read


|Topic|Note and relevant passage|
|---|---|
|**Hypotheses and risk**|[Operating model]({{< ref "ai/product/operating-model/operating-model" >}}#3-turn-uncertainty-into-concrete-assumptions) separates an assumption, its evidence, remaining uncertainty, and the consequence of being wrong. Its [decision section]({{< ref "ai/product/operating-model/operating-model" >}}#4-gather-evidence-for-a-named-decision) asks what result would change the next action _before_ collecting evidence.|
|**What makes an experiment disciplined**|[Development approaches]({{< ref "ai-engineering/delivery/df-development-approach" >}}#experimentation-approach) connects a hypothesis, controlled change, representative conditions, evaluation method, expected evidence, and decision. It says experimentation is a mode used for material uncertainty, rather than a mandatory phase.|
|**Moving fast within discovery and delivery**|[Discovery and delivery]({{< ref "ai/product/discovery-and-delivery/discovery-and-delivery" >}}#frame-before-acting-learn-after-acting) describes a short loop: frame the decision, act within justified limits, inspect, and revise the next commitment.|
|**Evaluation as part of the discipline**|[Conceptual Model for AI Evaluation]({{< ref "ai-engineering/evaluation/framework-v1/conceptualization" >}}#what-evaluation-connects) distinguishes the method for deciding what evidence means from the people, cases, tools, and routines that produce it. Findings inform decisions; they do not make product decisions by themselves.|
|**Why observation is necessary**|[AI Systems Require Behavioral Evidence]({{< ref "ai-engineering/approach/behavioral-evidence" >}}) explains why inspecting an AI system's implementation cannot establish its behavior across realistic conditions.|
|**A concrete working loop**|[AI Products Need Evals, Not Just Tests]({{< ref "ai-engineering/approach/evals-not-just-tests" >}}#the-working-delivery-loop) lays out baseline -> evals -> failure inspection -> targeted change -> regression check -> release and production feedback. It also has a [small experiment-record template]({{< ref "ai-engineering/approach/evals-not-just-tests" >}}#2-feasibility-and-solution-discovery).|

### Related pieces


- [Disciplined AI Experimentation]({{< ref "ai-engineering/approach/experimentation" >}}) is the most direct note about the _discipline_: making iteration controlled, observable, reproducible, and useful for decisions. It is a rougher draft than the operating model.
- [Development approaches: roadmap management]({{< ref "ai-engineering/delivery/df-development-approach" >}}#roadmap-management) mixes hypotheses and experiments with capability milestones, product increments, and production readiness as uncertainty changes. [Decision records for uncertainty]({{< ref "ai/product/product-model/decision-records" >}}) proposes how to retain the reasoning behind changing or abandoning an approach.
- Organizational principles (line 9) extends hypothesis-driven work to **the team's methods themselves**, as well as the AI product.

**One distinction for the later perspective refactor:** the older ["experiments vs. features" piece]({{< ref "ai/product/product-model/experiments-vs-features" >}}#6-ai-roadmaps-should-count-experiments-not-features) argues strongly for experiment-led roadmaps. The newer operating model is more precise: run an experiment when it can resolve an important uncertainty for a decision, and scale the evidence to the next commitment. [Operating model]({{< ref "ai/product/operating-model/operating-model" >}}#5-match-commitment-to-evidence-consequences-and-reversibility), [development approaches]({{< ref "ai-engineering/delivery/df-development-approach" >}})
