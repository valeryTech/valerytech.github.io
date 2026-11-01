---
draft: false
toc: true
title: "Allocating Work Among People, Models and Software"
description: "How to read a profile, a list of what people, models or software do well, when deciding which of them gets each step of a task. A line of a profile ascribes a strength to a whole kind of participant, so it is a conjecture to start from, until a particular participant, such as a model with its instructions and tools, has been observed doing the task. Capability (what a participant can do), propensity (what it tends to do) and reliability are learned by observing, while authority and accountability are decided. Where a capability falls short, a design can lower the demand or give the step to another participant. Where a propensity is the trouble, the design can change what the participant is shown or remove the choice. Giving a step to a model relies on a strength ascribed to it, and giving it to code replaces that reliance with a guarantee for the properties the code checks. An allocation is therefore a choice of dependencies, revisited when the participant or the conditions change."
weight: "60"
linkTitle: "Allocating Work"
---

A design gives each step of a task to a person, a model or a piece of software. The usual basis is a profile: a list of what each kind of participant does well. Lipenkova lists the strengths of AI and of people and calls the division that follows from them a *labor distribution*. ([Lipenkova 2025](#lipenkova-2025), ch. 3.3.2) [Assessing workflow steps for AI]({{< ref "ai/heuristics/workflow-assessment" >}}#dividing-the-work-between-people-and-ai) reproduces those lists, and a [retained dialogue in the design research]({{< ref "ai/design-research/01-foundations/11-participant-profiles-and-work-allocation" >}}) builds longer tables of the same kind. This note says what a line of such a profile claims, in the vocabulary of [ascription]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}), and what an allocation relies on. It adds no profile of its own.

## A profile is a set of ascriptions


**A line of a profile names a kind of participant and a strength.** Lipenkova's lists include consistent predictions for AI and an understanding of the surrounding context for people. ([Lipenkova 2025](#lipenkova-2025), ch. 3.3.2) An ascription has [five parts]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}#the-parts-of-an-ascription), and such a line gives a behavior and a subject that is too wide. It leaves out which model, with which instructions, tools and context, under which conditions, and how strongly. The fuller statement is about one configured participant on one type of task. A code review agent, given the whole change and no comment from its author, flags a race condition in changes of a stated size at some rate.

**A profile of a kind is where we start.** Under [the postulate of incomplete knowledge]({{< ref "ai/props/understanding/how-behavioral-concepts-develop" >}}#the-postulate) it is a conjecture that opens the work. [Sandbox-first capability discovery]({{< ref "ai-engineering/agents/sdlc/bottom-up-approach" >}}#sandbox-first-capability-discovery) says the same of agents, whose capabilities are not fully known in advance. What replaces the line is found by doing the task with that participant.

## Four kinds of line


**The lines of a profile are of four kinds, and three of them concern dispositions.** Voudouris and colleagues separate a capability, which concerns how successfully a system executes a behavior as *task demands* vary, from a propensity, which concerns what it tends to do as *incentives* vary. ([Voudouris et al. 2026](#voudouris-2026), §2) A line about processing large amounts of data concerns a capability. A line about agreeing with a confident author concerns a propensity. A line about consistency or dependability across trials concerns behavioral stability and [operational reliability]({{< ref "ai/props/concepts/is-reliability-a-disposition" >}}#how-the-exposure-functional-reconciles-both-readings), whose sequence kernel belongs to the configured participant and whose deployment expectation also depends on the cases and external conditions that arrive. The fourth kind is no disposition. [Participants and substrates]({{< ref "ai-engineering/agents/sdlc/participants-and-substrates" >}}#capability-authority-and-accountability) separates capability, which is what a participant can do, from authority, which the system grants and enforces, and from accountability, which stays with a person. We learn the first three kinds by observing, and we decide the fourth.

**The kind decides what a design can do about a shortfall.** Where a capability falls short, we lower the demand, with a smaller input or a narrower step, or we give the step to another participant. Where a propensity is the trouble, we change what the participant is shown or we remove the choice. In [engineering reliable AI systems]({{< ref "ai/props/cases/engineering-reliable-ai-systems" >}}) the agent's review stays as it was, and a required test takes the approval out of its hands. [Investigating unreliable behavior]({{< ref "ai/props/cases/investigating-unreliable-behavior" >}}) tells the two apart first, by asking whether a missed defect came from task difficulty, missing evidence or a prior opinion.

## What an allocation relies on


**Giving a step to a participant is a commitment made on an ascription.** The participants note names four responsibilities: supplying information, doing the work, judging the result and committing it. Giving a model the work relies on a capability. Giving a participant the judging relies on its capability to detect an error and on its propensity to approve. Giving a step to code replaces the reliance with a guarantee, for the properties the code checks. [Working position 6]({{< ref "ai/props/understanding/working-positions" >}}#6-we-decide-what-to-guarantee-and-what-to-leave-as-a-disposition) gives the reason: some features of a model cannot be excluded, so the system is built around them. For each design choice we ask which dependency changes and what still needs checking. An allocation is a choice of dependencies.

**How much the ascription has to carry depends on what a miss costs.** The levels of [what the model may change]({{< ref "ai/heuristics/what-llms-are-good-at" >}}#what-the-model-may-change) and of [autonomy for agent roles]({{< ref "ai-engineering/agents/sdlc/participants-and-substrates" >}}#autonomy-and-triggers-for-agent-roles) go higher when a result is easy to check and a mistake can be undone. In the terms of [the life of a claim]({{< ref "ai/props/claims/the-life-of-a-claim-about-ai-system-behavior" >}}#four-statements-between-a-score-and-a-decision), a level is the size of a commitment, and what supports it is an ascription about this participant on this type of task. The participants note says, "An agent's own confidence never raises the level." A report of confidence is not an observation of the behavior.

**A second participant helps only where it fails differently.** The code review case illustrates this with three candidate tests that each catch 90 of 100 defects. What they add to the agent's review runs from nothing to everything, [depending on which defects both miss]({{< ref "ai/props/cases/engineering-reliable-ai-systems" >}}#which-errors-does-the-second-check-catch). No profile of the checker alone says this. It is a fact about two participants on the same cases, and it has to be observed there.

**A person is a participant with dispositions too.** An approval records that someone agreed. Whether a review took place depends on the load and on how the proposal is shown: frequent trivial flags can train editors to click past warnings. The property notes define capability and propensity for AI systems, so reading a person's review habits as propensities is an extension. The difference that remains is accountability, which no ascription gives a model.

## An allocation is revisited


An ascription concerns one version of a participant under stated conditions. A new model, a changed prompt or a longer input gives a new subject or leaves the stated conditions, and the allocation built on the old ascription becomes a conjecture again. This is the last phase in [the life of a claim]({{< ref "ai/props/claims/the-life-of-a-claim-about-ai-system-behavior" >}}#revisit-or-retire). [Guarantee-driven partitioning]({{< ref "ai/design-research/guarantee-driven-partitioning-and-relational-pushdown" >}}) describes the direction for one project: run the whole task in the model first, then move into code the steps that need zero variance or degrade as tables grow. The participants note puts it in one line: levels move up or down with evidence.

## Open questions


- How can we describe what two participants miss together without testing every pair on the same cases?
- How far does an ascription about a participant on one type of task carry to another type?
- Which evidence about a person's review habits can a team properly collect?

## References


- <span id="lipenkova-2025"></span>Lipenkova, J. (2025). [The Art of AI Product Development: Delivering Business Value](https://www.manning.com/books/the-art-of-ai-product-development). Manning. PDF; full text in the Lipenkova note.
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9). Preprint: [arXiv:2603.00063](https://arxiv.org/abs/2603.00063). [PDF](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin).
