---
draft: false
toc: true
title: "Requirements and Evaluation for Task Assistants"
description: "What changes in requirements and evaluation when a product is framed as a task assistant instead of a dialogue system. Requirements must also say which domain objects can be inspected or changed, how much process control belongs to the model, when the system may initiate work and what the user must review. Evaluation adds correct target selection, authorization, unintended side effects, human correction effort, recovery and final application state to response quality and goal completion. A proposed naming scheme describes a concrete system by its authority, its execution control and its form of interaction."
weight: "60"
linkTitle: "Requirements and Evaluation"
---

[Reading map]({{< ref "ai/design/dialogue-approach/00-index" >}})

## Requirements


These ambiguities have concrete implications for requirements. "Build a dialogue system" encourages requirements such as supported utterances, dialogue states, fallbacks and response generation. "Build a task assistant" forces additional questions: **what user outcomes are supported; what domain objects can be inspected or changed; what actions exist; when are they valid; how much process control belongs to the model; when may the system initiate work; what must the user review; and which interaction surface is appropriate at each point?** Practitioner platforms increasingly expose exactly these concerns through actions, skills, tools, workflows, permissions and structured UI. ([Rasa](#rasa-calm))

## Evaluation


The same change affects evaluation. A dialogue-centred evaluation naturally focuses on understanding, response quality, turns, dialogue state and goal completion -- all established concerns in task-oriented dialogue research. ([Bang et al. 2023](#bang-2023)) A broader task assistant also needs evaluation of **correct target/resource selection, correctness of proposed state changes, authorisation, unintended side effects, human correction effort, visibility of state, confirmation behaviour, recovery, task duration, proactive-intervention quality and final application state**. Microsoft's insistence on explicit state and reviewable actions, and Rasa's insistence on inspectable business logic, are practitioner signals pointing in this direction. ([Microsoft](#microsoft-mcp-ui-guidelines))

## Describing a concrete system


Proposed naming:

> **Human-AI task assistance** as the conceptual area; **AI task assistant** as the system/product category; **informational, advisory, action-preparing, supervised-execution, or delegated** to describe authority; **workflow-based or agentic** to describe execution control; and **dialogue, direct UI, hybrid, or proactive** to describe interaction.

Under that terminology, the wallet example could be described precisely as a **mixed-initiative, workflow-based AI task assistant with supervised state-changing actions and a hybrid interface**. A Fuse-style read-only product could be an **informational task assistant with read-only domain access and a conversational interface**. Neither has to change category merely because one screen happens to use chat and another uses a form.

This is the reason for avoiding **"dialogue system" as the top-level term for this broader class**. The phrase remains valid within NLP and for conversation-centred products, but it makes the interaction mechanism sound like the defining purpose. The broader systems emerging in practice are better understood as systems for **human-AI coordination around tasks and state**, with dialogue available when it is a useful way to coordinate that work.

---

Related: [Terminology and taxonomy]({{< ref "ai/design/dialogue-approach/01-framing/03-terminology-and-taxonomy" >}}) · [Three-layer model for task assistance]({{< ref "ai/design/dialogue-approach/01-framing/02-three-layer-model" >}}) · [Action policy, readiness, and execution gates]({{< ref "ai/design/dialogue-approach/02-draft-pipeline/03-action-policy-and-execution-gates" >}}).

Original text: [dialogue-systems-obsidian-references.md](/ai/design/dialogue-approach/01-framing/06-requirements-and-evaluation.assets/dialogue-systems-obsidian-references.txt).

## References


- <span id="bang-2023"></span>Bang, N., Lee, J., & Koo, M.-W. (2023). [Task-Optimized Adapters for an End-to-End Task-Oriented Dialogue System](https://aclanthology.org/2023.findings-acl.464/). Findings of ACL 2023. [doi:10.18653/v1/2023.findings-acl.464](https://doi.org/10.18653/v1/2023.findings-acl.464).
- <span id="microsoft-mcp-ui-guidelines"></span>Microsoft. [User experience guidelines for MCP apps in declarative agents for Microsoft 365 Copilot](https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/declarative-agent-ui-widgets-guidelines). Microsoft Learn.
- <span id="rasa-calm"></span>Rasa. [Rasa CALM | High-Trust Conversational AI Without Hallucinations](https://rasa.com/calm).
