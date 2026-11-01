---
draft: false
toc: true
title: "0.1 Original Framing Question"
description: "The questions that opened the design research: how to frame a system in which people, models and software collaborate on tasks. LLMs are treated as both probabilistic and generative, and some components may be people whose workflows the system augments. Two questions are left open: what counts as behavior in such a system, and whether to constrain selected aspects of the system, as Unix-style composition does by giving small components strict interfaces."
weight: "10"
linkTitle: "0.1 Original Framing Question"
---

Editorial context, 2026-04-20: The questions, constraints, proposals, disagreements, and caveats below are reformulated from the saved research discussion. LLM recommendations remain attributed proposals, not decisions by the author or independently verified findings. Technical examples and quoted source passages retain their original wording.

<!-- Navigation added during reassembly on 2026-03-30. Source arguments are retained with editorial wording, 2026-04-20; quoted source passages remain exact. -->

These initial questions concern collaboration among people, models, and software. Later analysis separates the proposed system from the [general research scope]({{< ref "ai/design-research/00-overview/06-research-scope-and-hierarchy" >}}).

## Initial questions and constraints


Open question: What approaches could frame the problem?

The existing sources discuss neuro-symbolic representations.

The system should be considered as several components, rather than a single component.

Open question: What counts as behavior in this system? One or more components could be people whose workflows the system augments. The components collaborate to solve one or more tasks, with human augmentation as a goal.

The initial framing treats current and possibly next-generation LLMs as both probabilistic and generative components that can generate possible scenarios. Intelligence is one capability among others.

Open question: Should the problem be framed by constraining selected aspects, as in programming or Unix-style composition?
