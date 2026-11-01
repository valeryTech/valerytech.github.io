---
draft: false
toc: true
title: "AI Engineering"
description: "Practical AI engineering: using models inside systems that generate candidates, obtain evidence, evaluate outcomes and improve through feedback. The unit of interest is usually the whole job and its outcome, not an isolated model output. Start with the working assumptions, which give the current view behind these notes, and the shared definitions, which fix terms such as acceptance, claim and support. The sections then cover the author's approach to AI behavior as an engineering responsibility, how teams and companies understand the work, the terms and concepts of the field, retrieval design, engineering work with agents, evaluation, investigating failed customer tasks, and delivery from problem framing to operation. One more section keeps earlier copies that are no longer maintained. Questions about what to build and why belong to the separate AI collection."
linkTitle: "AI Engineering"
---
This section is for practical AI engineering work: using models inside systems that generate candidates, obtain evidence, evaluate outcomes, and improve through feedback. The relevant unit is usually the whole job and its outcome, not an isolated model output.

Start with [Working Assumptions]({{< ref "ai-engineering/working-assumptions" >}}) for the current view that guides these notes, and [shared definitions]({{< ref "ai-engineering/shared-definitions" >}}) for the two forms of a requirement, acceptance, the form of a claim, support, and the assurance an acceptance needs.

## Sections


- [Approach]({{< ref "ai-engineering/approach" >}}) -- how I treat AI behavior as an engineering responsibility, and the goals behind it.
- [Teams and practice]({{< ref "ai-engineering/teams-and-practice" >}}) -- the people who build AI systems: how teams and companies understand the work, where that understanding fails, shared language, and the skills people bring.
- [Concepts]({{< ref "ai-engineering/concepts" >}}) -- terms, concepts, and processes of AI engineering, grouped by area, starting with evaluation.
- [Context]({{< ref "ai-engineering/context" >}}) -- retrieval design for the consuming task.
- [Agents]({{< ref "ai-engineering/agents" >}}) -- project ownership, the environment a repository gives agents, how harnesses build a session, AGENTS.md, and AI-assisted development.
- [Evaluation]({{< ref "ai-engineering/evaluation" >}}) -- cases, evidence, judgments, findings, and the empirical methodology behind them.
- [Causal stack]({{< ref "ai-engineering/causal-stack" >}}) -- investigating failed customer tasks through cases, claims, and checks.
- [Delivery]({{< ref "ai-engineering/delivery" >}}) -- the delivery lifecycle from problem framing to operation, production readiness, data flywheels, and shared platform patterns.
- [Drafts and restored copies]({{< ref "ai-engineering/other" >}}) -- earlier copies kept for reference and no longer maintained: four layer notes from the earlier causal stack and two early evaluation notes on observability.

For questions about what to build and why, see [AI]({{< ref "ai" >}}).
