---
draft: false
toc: true
title: "2.7 Comments on Collaboration Patterns Synthesis"
description: "How far to rely on an LLM-written report that classifies the ways people and AI divide work and judgment: commentary by Codex. The report proposes six modes, which describe how information, work and judgment are distributed; transitions such as handoff, which move responsibility; and mechanics, such as shared understanding and review, which every mode needs. The commentary reads this classification as a proposal and leaves open whether it should govern a later design. The report records no reproducible search. Its sources range from decision-support studies and teamwork accounts to interface guidelines and product examples, so similar terms do not establish identical definitions or a common empirical basis. Product examples illustrate the categories without showing that the described controls give effective oversight, and figures such as the share of permission prompts that users of a coding agent approved remain the report's claims until the original studies are checked."
weight: "71"
linkTitle: "2.7 Comments"
---

New commentary by Codex, added on 2026-04-01. The [synthesis note]({{< ref "ai/design-research/02-human-ai-collaboration/07-collaboration-patterns-research-synthesis" >}}) retains original LLM text. The comments explain placement and questions for later work, rather than adopting the source's findings.

## Why the report is split


The executive summary describes the report as a whole, so it stays with the complete original bibliography. The [pattern catalog and selection guidance]({{< ref "ai/design-research/02-human-ai-collaboration/06-human-ai-collaboration-patterns" >}}#practitioner-and-research-synthesis) extend the existing pattern note. The [general mechanics and concluding model]({{< ref "ai/design-research/02-human-ai-collaboration/05-joint-activity-and-collaboration-model" >}}#research-synthesis-of-collaboration-mechanics) extend the existing joint-activity note.

The [evaluation framework]({{< ref "ai/design-research/06-research-reports/11-human-ai-collaboration-evaluation" >}}) concerns whether a person and AI can work together under the stated conditions. It has a separate note because interaction tests differ from the runtime and evidence checks elsewhere in the collection. Each catalog entry still contains its own suggested tests.

The complete workflow stays with the concluding model. Removing individual steps to place them under separate patterns would obscure the example's purpose, which is to show how responsibility can change within one task.

## A proposed synthesis rather than a settled taxonomy


The report separates modes, transitions, and mechanics. The proposed six modes describe how information, work, and judgment are distributed. Handoff and escalation describe changes in responsibility.

The earlier dialogue lists handoff alongside the other patterns. Both versions remain in the collection, and the [pattern comments]({{< ref "ai/design-research/02-human-ai-collaboration/06-human-ai-collaboration-patterns-comments" >}}#later-report-taxonomy) explain the change. Reassembly does not establish which classification should govern a future design.

The report compares a decision-support taxonomy, creative collaboration research, teamwork accounts, interface guidelines, and product examples. The sources do not necessarily study the same tasks or use the same unit of analysis. Similar terms therefore do not establish identical definitions or a common empirical basis.

The source's claims about a dominant interaction pattern, the number of reviewed papers, and agreement across traditions have not been checked against the cited works. The report does not record a reproducible search and coding procedure for its own synthesis.

## Product examples and empirical claims


Product descriptions illustrate the report's proposed categories. They do not demonstrate that every use of a product follows that category, or that the described controls provide effective oversight.

Descriptions of plans, permissions, review gates, autonomy, and interruptions may depend on a product version or setting. The reported percentages and observations remain source claims, rather than measurements confirmed during this editing session. A later verification pass should check the original study conditions as well as current product behavior.

The report's references are retained for inspection. Their presence does not verify publication details, URL availability, or support for each nearby claim.

## Citation preservation


The original bibliography is moved once into the synthesis note. Clearly labelled local copies provide definitions for the unchanged footnote labels in the other destinations. The citation index in the synthesis note refers to all original entries, including entries cited only elsewhere.

The mapping log distinguishes those reference copies from original moved text. The copies do not represent additional sources or independent confirmation.

## Relation to the design system


The material could help describe who performs a task, who supplies information, and who can judge or authorize a contribution. It does not select an implementation or establish a complete theory of complex systems.

A later design needs definitions for the task, current allocation, authority boundary, and conditions for changing that allocation. The arrangement makes no research or implementation decision.
