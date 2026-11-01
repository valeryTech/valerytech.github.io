---
draft: false
toc: true
title: "1.11 Comments on Participant Profiles and Work Allocation"
description: "Codex's review of a proposal to divide work among people, LLMs and software using tables that profile the typical properties of each. The profiles summarize proposed tendencies, not properties that hold in every case. Allocating work still needs the actual task, the configured participant and evidence of its competence. Being able to generate an action is not permission to execute it, stored state is not proof of learning, and handing verification to another participant does not prove that the verifier is correct or that errors are independent. A section by Claude adds that the table rows do not name the system or conditions they describe, and that they differ in kind: some state a capability (what a system can do), some a propensity (what it tends to do), and some, such as authority, are assigned by the configuration or organization. A later version should state each row's kind, because an allocation that makes up for a missing capability differs from one that counters a propensity."
weight: "111"
linkTitle: "1.11 Comments"
---

Editorial context, 2026-04-20: Wording in this review and the linked research discussion has been edited for standalone reading. References to preserved or unchanged source wording describe the earlier reassembly; the review's judgments remain attributed commentary, not accepted decisions.

New commentary by Codex, added on 2026-04-01. The [profile note]({{< ref "ai/design-research/01-foundations/11-participant-profiles-and-work-allocation" >}}) retains the original questions and LLM proposals with editorial wording. The comments explain placement and unresolved definitions, rather than treating the profiles as verified facts.

## Why the initial and revised models stay together


The opening dialogue asks whether participant properties can provide a basis for deriving design approaches. Its comparisons of humans, LLMs, and software lead to augmentation, delegation, verification, constrained generation, mixed initiative, escalation, and reversible autonomy.

The final reply revises the profiles and expands the dimensions. Keeping the complete revisions with the first model makes the changes visible, including the more symmetrical account of human fallibility and the separation of capability, competence, grounding, agency, and authority.

The intervening [framing dialogue]({{< ref "ai/design-research/02-human-ai-collaboration/01-augmenting-human-work" >}}#from-conversational-interfaces-to-collaborative-work) and [practices guide]({{< ref "ai/design-research/02-human-ai-collaboration/08-collaborative-system-design-practices" >}}) remain separate because they concern the product's design approach and practical questions.

The existing [participant-neutral architecture]({{< ref "ai/design-research/01-foundations/04-participant-neutral-system-model" >}}) describes shared state and checked contributions. A profile can inform that architecture without making the profile and architecture the same model.

## Profiles depend on tasks and conditions


The tables summarize proposed tendencies. They do not supply measurements showing that every human, LLM, or software component has those properties under every condition.

A later allocation needs the actual task, participant configuration, available information, and evidence of competence. Statements about cheap processing, high precision, social judgment, or reliability should not replace task-specific evaluation.

The revised description acknowledges human errors, while conventional software's reliability depends on its specification and inputs. Assigning verification to a different participant can address some failure modes without proving that the verifier is correct or that errors are independent.

The proposed dimension lists are not a validated scale. Adding dimensions does not show that the list is complete, and some dimensions overlap or require further definitions.

## Participant properties and assigned authority


The revised reply distinguishes capabilities from authority and accountability. The ability to generate an action is different from permission to execute it.

Authority depends on the role and policy in the configured system. The accountability rows describe proposed human and organizational responsibilities, rather than establishing a legal conclusion about every participant or use.

The source also moves between an isolated model invocation and a participant embedded in persistent software. A later specification should state which unit is being described, since state, tools, triggers, and permissions can be supplied by the surrounding system.

## Dictionary context and autonomy


A matching dictionary dialogue (archived source 005) was read as context. It separates task performance, understanding, grounding, agency, and autonomy. The source does not name a path or version, so the matching note is not confirmed as the exact document supplied during the original exchange.

The dictionary uses autonomy to discuss where regulation of continued activity originates. The practices use autonomy to discuss how much action can proceed without another approval. A system can permit unattended execution without settling the dictionary's stronger question.

The source's generation and generativity terms concern constructing representations and candidates. The [constrained-generativity note]({{< ref "ai/design-research/01-foundations/01-constrained-generativity" >}}) develops a separate constraint-and-composition argument. The shared word does not establish a common measure.

## Grounding, common ground, persistence, and learning


The profile's grounding concerns how a representation connects to what it represents. The collaboration model's common ground concerns sufficient shared understanding between participants. Access to the same evidence can support both questions without making them identical.

The revised dimensions group learning and persistence. Storing state preserves information, while a learning claim concerns changes in future behavior or competence. A design should state which property it needs instead of treating memory as proof of learning.

## From profiles to design approaches


The derivations are proposed reasons for allocating work. They do not prove that a specific allocation improves the combined outcome or that deterministic constraints establish the correctness of generated content.

The [collaboration evaluation framework]({{< ref "ai/design-research/06-research-reports/11-human-ai-collaboration-evaluation" >}}) supplies related testing questions. No implementation or study is selected by the split, and empirical claims in the dialogue remain unverified.

The mapping log records the original ranges and reconstruction checks. The source placeholders and heading marked for rewriting are preserved in the split rather than treated as instructions to rewrite the dialogue.

## A reading from the property notes


This section was added by Claude on 2026-12-22 at the user's request. The full reading is in [the comments from the property notes]({{< ref "ai/design-research/00-comments-from-the-property-notes" >}}#participant-profiles-as-ascriptions).

The comments above say that the profiles depend on tasks and conditions. The [property notes]({{< ref "ai/props" >}}) give that dependence a form. Each row of a profile table is an [ascription]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}#the-parts-of-an-ascription) that needs a subject at a stated level, a behavior, conditions and a force. The rows are also of different kinds. Some state a capability and some a propensity, one treats reliability as a trait, and several (authority, accountability, persistence) are assigned by the configuration or the organization. An allocation that answers a capability shortfall differs from one that answers a propensity, so a later version of the profiles should say which kind each row is. The verification rule about a participant's weakest property concerns two participants together, and no single profile supports it.

[Allocating work among people, models and software]({{< ref "ai/props/understanding/allocating-work-among-people-models-and-software" >}}) restates the profiles in these terms, and [working position 6]({{< ref "ai/props/understanding/working-positions" >}}#6-we-decide-what-to-guarantee-and-what-to-leave-as-a-disposition) links to it for the step from an uncertain behavior to an allocation of work.
