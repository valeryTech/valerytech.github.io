---
draft: false
toc: true
title: "2.1 Comments on Augmenting Human Work"
description: "Limits of a proposal to design AI products around people and AI working toward a shared goal, not around prompts and answers: comments by Codex. The proposal comes from a saved LLM dialogue in the note on augmenting human work (2.1). A chat interface does not show that a system lacks durable state or progress toward a goal, and calling AI a participant does not establish agency, human-like intent or accountability. Augmentation is an intended combined benefit, and the dialogue gives no measurements of quality, learning, time or cost. The commented note ends with a sketch that extends a text rewriter into a shared writing workspace. On that sketch, the comments separate preserving a claim from developing it: better terminology can also change a claim's meaning, scope or certainty, so a later design should show such changes and let the writer accept or reject them. The literature and product claims of the commented note are not verified."
weight: "11"
linkTitle: "2.1 Comments"
---

New commentary by Codex, added on 2026-04-01. The comments primarily explain the newly imported [framing dialogue]({{< ref "ai/design-research/02-human-ai-collaboration/01-augmenting-human-work" >}}#from-conversational-interfaces-to-collaborative-work). They do not independently verify the earlier note's literature or product claims.

## Why the framing belongs here


The imported question asks how to name a change from isolated prompts and answers to ongoing work among participants. The reply distinguishes collaboration, an active AI role, and augmentation.

The existing note already concerns allocation of work, human decision points, shared state, and combined outcomes. The new passage extends that framing without requiring another standalone note for a short question and reply.

The preceding [participant model and its later revision]({{< ref "ai/design-research/01-foundations/11-participant-profiles-and-work-allocation" >}}) remain together elsewhere. The complete [practices dialogue]({{< ref "ai/design-research/02-human-ai-collaboration/08-collaborative-system-design-practices" >}}) remains a separate guide. The new links preserve the order of the original exchange.

## The shifts are proposed design choices


Conversation can still be part of collaborative work. A chat interface does not establish that the underlying system lacks durable state, coordination, or useful progress toward a goal.

An active AI role requires defined tasks, triggers, and permission. Giving a role a participant label does not establish independent agency, human-like intent, or accountability.

Augmentation describes an intended combined benefit. The passage does not supply measurements showing that a particular allocation improves quality, learning, time, or cost.

The [collaboration evaluation framework]({{< ref "ai/design-research/06-research-reports/11-human-ai-collaboration-evaluation" >}}) provides related testing questions. The selected outcome and baseline remain open.

## Source preservation


The original heading marked "first part (to rewrite)" and the placeholder remain intact within the imported dialogue. They are part of the source, not instructions followed during reassembly.

All pre-stage bytes of the augmentation note remain an unchanged prefix. A new line terminator and navigation separate that text from the imported passage. The mapping log records the boundary and all original ranges.

The new comments and arrangement select no implementation or experiment.

## Co-writer meaning and collaboration


The [new passage]({{< ref "ai/design-research/02-human-ai-collaboration/01-augmenting-human-work" >}}#from-rewriting-prompts-to-a-shared-writing-workspace) proposes meaning requirements and then describes communication support through a shared workspace. The related [writing case]({{< ref "ai/design-research/interactive-systems/14-collaborative-writing-and-text-assembly" >}}) keeps the earlier workflow and complete examples together.

The saved sketch contains no speaker labels. The phrase "If left blank" has no explicit field definition in the retained source, so the missing definition is not supplied during reassembly.

### Preserving a claim and developing a claim differ


The proposed prompt distinguishes faithful rewrites from alternatives that extend an idea. Improving terminology can also change the meaning, scope, or certainty of a claim.

A later design should show proposed changes in meaning and let the writer accept or reject them. If the writer deliberately changes the claim, the resulting revision should remain distinguishable from a rewrite of the earlier claim.

Preserving intended meaning does not establish factual correctness. The requirement to avoid invented facts states desired behavior, but the sketch provides no evaluation showing that the requirement is met.

### Task context can change during writing


The sketch proposes modelling the user and names several writing tasks. It does not define the information to retain about the writer or how the writer can correct an inferred domain.

The examples describe intent and required context as changing during collaboration. A later design should distinguish an accepted change in intent from an unsupported assumption by the model.

The [language-intent note]({{< ref "ai/design-research/interactive-systems/07-language-intent-and-hybrid-interaction" >}}) concerns interpreting requests for computation. The writing case concerns what a text means to its writer and intended reader, so the related problems should remain distinguishable.

### The workspace proposal does not select an implementation


The Matrix statement and closing reflection describe a possible interface and a change in product framing. They do not establish that Matrix is required, that the AI has authority to publish text, or that the combined process improves writing.

The audit records unchanged source text and the original absence of a final newline.
