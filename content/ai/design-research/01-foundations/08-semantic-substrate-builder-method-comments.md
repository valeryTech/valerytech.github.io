---
draft: false
toc: true
title: "1.8 Comments on Semantic Substrate Builder Method"
description: "Comments by Codex on a passage of the builder method, a proposed procedure for designing the shared rules of a system, starting from the guarantees it must keep. The passage takes a profile that describes a task by ten dimensions of complexity and derives system requirements from them. Codex reads this mapping as design reasoning, not a set of proven consequences. Structural complexity can motivate dependency tracking without showing that parallel execution is appropriate, and three of the ten dimensions (state, consequence and resource) have no mapping. Saved state alone does not guarantee correct recovery. The rest of the method is not reviewed. A later section by Claude adds two points. First, the method's list of behaviors that can violate a guarantee starts as a conjecture, because most of it is found by observing the system at work. Second, when a component is a model or a person, the guarantee still relies on what that participant tends to do."
weight: "81"
linkTitle: "1.8 Comments"
---

Editorial context, 2026-04-20: Wording in this review and the linked research discussion has been edited for standalone reading. References to preserved or unchanged source wording describe the earlier reassembly; the review's judgments remain attributed commentary, not accepted decisions.

New commentary by Codex, added on 2026-04-01. The comments concern the newly imported [work-complexity passage]({{< ref "ai/design-research/01-foundations/08-semantic-substrate-builder-method" >}}#deriving-requirements-from-work-complexity), not an independent review of every source in the builder-method note. The original proposal is retained with editorial wording.

## Why the requirements example belongs here


The passage moves from properties of the work to candidate requirements and mechanisms. The existing note develops the subsequent design question of which constraints can preserve chosen guarantees. Keeping the complete mapping and checkpointing example here connects the two questions without scattering their rows across runtime and collaboration notes.

The profile, all three task examples, and the broader work-model hierarchy remain in [Complexity and work structure]({{< ref "ai/design-research/01-foundations/10-complexity-and-work-structure" >}}). Its sibling [comments]({{< ref "ai/design-research/01-foundations/10-complexity-and-work-structure-comments" >}}) review the profile and continuity definition.

## Candidate requirements are not proven consequences


The arrows in the imported passage should be read as proposed design reasoning. Structural complexity can motivate dependency tracking, but it does not establish that parallel execution is appropriate. A designer still needs to examine the actual dependencies and required outcomes.

First, describe the work and its failure conditions. Second, state the required property. Third, choose constraints and enforcement that can provide the property under explicit assumptions. The imported mapping does not replace the existing method's checks for composition, substitution, or paths that bypass enforcement.

## The mapping is incomplete


The profile lists ten dimensions, while the mechanism mapping covers seven. State, consequence, and resource complexity have no separate mappings. Their omission does not show that they need no design response.

Possible follow-up questions concern which state must remain consistent, which effects are reversible, and which budgets must be enforced. The questions are new review suggestions, not missing text to insert into the original reply.

## Durability and recovery need explicit conditions


The checkpointing example explains a possible requirement to retain accumulated work after failure. Persistence alone does not guarantee correct recovery. The designer must also consider partial effects and which operations can safely be retried.

The [runtime discussion]({{< ref "ai/design-research/05-runtime-and-execution/01-generalized-agent-runtime" >}}#durable-runtimes-open-source-systems-and-industry-practice) distinguishes replaying recorded observations from making new model calls. Checkpoints, replay, and idempotence address related but different problems; they should not be treated as interchangeable labels for reliability.

## Automatic derivation remains a proposal


The closing suggestion to derive behavior from a work profile remains in the foundation note. No compiler, planning procedure, or theorem is supplied by the imported passage. The split chooses neither a framework API nor a first experiment.

The mapping log distinguishes all retained source bytes from new navigation and commentary. Plain-writing (archived source 003) guided the new prose only.

## A reading from the property notes


This section was added by Claude on 2026-12-22 at the user's request. The full reading is in [the comments from the property notes]({{< ref "ai/design-research/00-comments-from-the-property-notes" >}}#the-order-of-work).

The method begins from a desired guarantee and the behaviors that can violate it. Under [the postulate of incomplete knowledge]({{< ref "ai/props/starting-from-incomplete-knowledge-of-ai-system-behavior" >}}#the-postulate) that list is a conjecture at the start, and most of it is found by observing the system at work. [Guarantee-driven partitioning]({{< ref "ai/design-research/guarantee-driven-partitioning-and-relational-pushdown" >}}) applies the method in that order, moving a step into code once an observed disposition gives a reason. [The article captured in the same note]({{< ref "ai/design-research/01-foundations/08-semantic-substrate-builder-method" >}}#the-limits-of-upfront-specification) says the same of a specification, which it treats as a first hypothesis.

The comments above ask for explicit failure conditions before a mechanism is derived from a work profile. The property notes say where such conditions come from. The table under [choosing enforcement]({{< ref "ai/design-research/01-foundations/08-semantic-substrate-builder-method" >}}#choose-enforcement-according-to-the-property) already has a column for what a mechanism does not establish by itself. Where the component is a model or a person, that column is where a disposition stands: the guarantee still relies on what that participant tends to do once the mechanism is in place.
