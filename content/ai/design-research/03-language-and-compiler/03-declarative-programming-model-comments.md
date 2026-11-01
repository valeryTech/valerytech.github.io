---
draft: false
toc: true
title: "3.3 Comments on Declarative Programming Model"
description: "Comments by Codex on a proposal that people and LLMs write a shared declarative program of goals and constraints, which a trusted engine then executes. They ask what stays undefined when review, delegation and shared reasoning are expressed as constraints in such a program. Restricting which actions may occur does not establish that the task will finish, and the proposal does not say what happens when the constraints leave no way to the goal. Its review example requires that an architect can inspect a decision proposed by an AI, but does not define whether the inspection took place. A later specification should identify the authorized person and the exact revision accepted, define acceptance separately from permission for an external action, and say which version of the program governs work in progress when participants amend it."
weight: "31"
linkTitle: "3.3 Comments"
---

Editorial context, 2026-04-20: Wording in this review and the linked research discussion has been edited for standalone reading. References to preserved or unchanged source wording describe the earlier reassembly; the review's judgments remain attributed commentary, not accepted decisions.

New commentary by Codex, added on 2026-04-01. The [programming-model note]({{< ref "ai/design-research/03-language-and-compiler/03-declarative-programming-model" >}}) retains the earlier arguments and new pattern passage with editorial wording, while preserving the captured article text exactly. The comments focus on the imported pattern passage and its relation to the earlier model. They do not independently verify the earlier source claims.

## Why the pattern examples belong here


The imported [pattern passage]({{< ref "ai/design-research/03-language-and-compiler/03-declarative-programming-model" >}}#collaboration-patterns-as-declarative-constraints) describes rules for permissible contributions and commitments. The earlier dialogue already describes a set of permitted executions instead of a fixed sequence, so the examples provide a concrete application of the model.

Proposal/review, delegation, and shared reasoning remain together with the argument that connects them. The [research-routes note]({{< ref "ai/design-research/00-overview/07-collaboration-framework-research-routes" >}}) retains the surrounding comparison and proposed investigation plan. The captured article section remains after the import, with its original ending intact.

## Permitted behavior and successful completion


Restricting which actions may occur does not establish that the task will finish. The reply does not provide a planning algorithm, completion conditions, or a response when the constraints leave no way to achieve the goal.

A later implementation should state how it reports missing information, impossible requirements, and exhausted resources. The ability to interrupt a delegated task also needs a defined effect on work already in progress.

## Review, authority, and commitment


The proposal/review example requires that an architect can inspect the proposal and explicitly commit it. The example does not define whether inspection actually occurred or whether sufficient evidence was reviewed. The distinction should remain visible when the proposed rule is formalized.

A later specification should identify the authorized person and exact proposal revision being accepted. Acceptance of a contribution and permission to cause an external action need separate definitions. The [verification and acceptance note]({{< ref "ai/design-research/01-foundations/09-verification-and-acceptance" >}}) and [trusted effect boundaries]({{< ref "ai/design-research/05-runtime-and-execution/05-trusted-effect-boundaries" >}}) provide related discussions.

The shared-reasoning example permits both participants to challenge a contribution. It does not define how a challenge affects commitment or how a remaining disagreement is recorded.

## Changing a specification during execution


The earlier model treats the program as a shared artifact that participants can refine. A later implementation should define who may accept an amendment and which specification version governs work already in progress.

Adding a constraint may remove every permitted completion. The reply's progressively refined behavior sets should therefore be treated as a model to develop, rather than evidence that every refinement preserves a usable plan.

The [routes comments]({{< ref "ai/design-research/00-overview/07-collaboration-framework-research-routes-comments" >}}) distinguish proposed build strategies from completed research. The mapping log records the new import and exact preservation of all earlier programming-model bytes.
