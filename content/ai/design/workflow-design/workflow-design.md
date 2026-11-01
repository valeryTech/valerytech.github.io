---
draft: false
toc: true
title: "Progressive Autonomy in AI Workflows"
description: "An AI workflow can gain autonomy in three levels: the agent recommends, then acts with human approval, then takes low-risk actions inside explicit limits. Before an uncertain decision is automated, such as choosing retrieval candidates or assembling context, it is exposed as an artifact people can inspect. Their feedback is kept as traces, and stable patterns become evaluation criteria, operational controls or automated policies. Sensitive actions should keep an approval mechanism: prompt injection and data leakage become material risks once an agent can access confidential systems and call external tools."
linkTitle: "Progressive Autonomy"
---

An interaction-point design approach exposes uncertain workflow decisions as inspectable artifacts before automating them. These decisions include retrieval candidates, context assembly, validation, review judgments, and failure labels. This supports comparison of variants, captures domain feedback as traces, and turns stable patterns into evaluation criteria, operational controls, or automated policies.

## Augmentation


**Augmentation** is about helping a human perform the work better or faster. The AI may draft, summarize, recommend, retrieve, classify, or prepare options, while the human remains the actor.

## Example of progressively increasing autonomy


Excerpt attributed in these notes to `copilot.money`:

This is the beginning of a longer arc. Our vision is an assistant that earns autonomy incrementally -- asking more and acting less early on, and gradually earning the right to handle more on its own as it proves its judgment. The boundary between "suggests" and "acts" will move over time, but always at your pace and under your control.

## Progressive autonomy


Use three release levels:

**Level 1 -- Read and recommend**

The agent retrieves information, prepares plans and drafts actions. Humans execute them.

**Level 2 -- Approved execution**

The agent prepares structured actions. Humans approve sensitive calls such as launching campaigns, contacting audiences or creating expensive commitments.

**Level 3 -- Bounded autonomy**

The agent executes low-risk actions inside explicit limits, such as booking appointments below a threshold, updating CRM fields or replying to standard questions.

Sensitive actions should retain an approval mechanism. Prompt injection and data leakage become material risks when agents can access confidential systems and invoke external tools. Official agent guidance recommends approval flows for sensitive operations and adversarial testing before deployment.
