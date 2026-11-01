---
draft: false
toc: true
title: "Understanding AI System Behavior"
description: "Six starting notes connecting behavioral concepts and measurement to engineering design, work allocation, and product commitments. They set out the author's working positions, trace five layers where understanding breaks down, and explain why aggregate pass rates fail engineering decisions. They then show how behavioral concepts are justified by use and revised from surprises, how teams choose among code guarantees, containment, and measured dispositions, and what allocating steps among people, models, and software relies on. Start with Working Positions."
weight: "10"
linkTitle: "Understanding"
---

These six notes introduce the [Properties]({{< ref "ai/props" >}}) collection by connecting behavioral conceptualization and measurement to engineering design, work allocation, and product commitments.

- [Working positions on understanding AI systems]({{< ref "ai/props/understanding/working-positions" >}}) states our four starting premises, seven positions with the misunderstanding each one answers, and one open terminological question.
- [The problem of understanding AI system behavior]({{< ref "ai/props/understanding/the-problem-of-understanding-ai-system-behavior" >}}) shows why description, explanation, prediction, intervention, and user value do not entail one another, traces five ordered layers where understanding breaks down across early and mature teams, and separates the system's properties from our knowledge and organizational capability.
- [Why passing scores fail engineering decisions]({{< ref "ai/props/understanding/why-scores-fail-decisions" >}}) explains why high aggregate pass rates and uncalibrated benchmarks fail to measure capabilities or settle product and model-selection decisions.
- [How behavioral concepts develop from use]({{< ref "ai/props/understanding/how-behavioral-concepts-develop" >}}) distinguishes incomplete knowledge from mistaken belief, derives behavioral distinctions from what downstream steps and users depend on, and follows how surprises force concept revision.
- [Commitments, guarantees, and required evidence]({{< ref "ai/props/understanding/commitments-guarantees-and-evidence" >}}) sets out the three-way design fork -- guarantee in code, contain the cost of a miss, or rely on a measured disposition -- shows how human review behaves as a coupled disposition, and compares how stronger product commitments raise the evidence bar.
- [Allocating work among people, models and software]({{< ref "ai/props/understanding/allocating-work-among-people-models-and-software" >}}) reads a profile of what each kind of participant does well as a set of ascriptions and says what a design relies on when it gives a step of work to one of them.

## Related notes in adjacent sections


- [Triaging divergent runs in an audit helper]({{< ref "ai/props/cases/triaging-divergent-audit-helper-runs" >}}) applies these distinctions to three repeated runs of an Accounts Payable helper that call for three different responses: clarifying a domain concept, investigating reviewer attention, and enforcing a schema boundary in code.
- [Understanding that we do not understand]({{< ref "ai-engineering/teams-and-practice/understanding-that-we-do-not-understand" >}}) separates three orders of not knowing, explains why looking inward cannot expose second-order unknowns, and sets out the conditions for a result to surprise us.
- [Evaluating AI engineering practices as hypotheses]({{< ref "ai-engineering/approach/evaluating-engineering-practices" >}}) asks how to test whether our conceptual and evaluation practices actually improve decisions across projects.
