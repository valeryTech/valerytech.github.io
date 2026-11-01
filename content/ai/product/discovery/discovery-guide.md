---
draft: false
toc: true
title: "Product Discovery: Guide to the Notes"
description: "Not knowing what to build comes in two kinds, and the notes on discovery are in two groups to match. In the first kind nothing can be tested yet, because nobody can say what would count as working; the notes on exploratory design inquiry are for that. In the second a claim can be stated, one behavior in one situation at one bar, and the uncertainty ladder asks which of five things is still unknown about it. The two groups share more than the word discovery. Neither describes a whole project by one state, both choose the next piece of work by what is unclear and what is cheap, both keep a made thing apart from what is known, and both tie what is treated as settled to evidence. Three points are not settled between these notes and the notes on discovery and delivery: when work moves from one to the other, what a commitment is, and how much the word discovery covers. The last section says which note to read first and how far each can be relied on."
linkTitle: "Guide"
---
## Two kinds of not knowing


"I want a better way to search my notes" and "the assistant drafts replies to billing-dispute tickets that support agents send with light edits" are both things somebody does not yet know how to get. They are not the same kind of not knowing.

Nothing in the first says what would count as working. Better search could mean a ranked list of passages, a view of what the notes say about a topic, or help in developing an idea, and these are different systems. No test can settle it, because there is nothing definite to test.

The second names one behavior. Add a situation and a bar (English billing tickets; at least 70% of drafts sent with light edits, and no draft with a wrong refund amount) and it becomes a claim that a test can settle.

The notes are in two groups, one for each kind.

[Operation Model]({{< ref "ai/product/discovery/design-inquiry/analysis-or-operation-model" >}}) and the notes around it are for the first. They call the work exploratory design inquiry. What develops in it is the person's model of the situation: the ways of framing it, what has been observed, the questions, the possible directions, and what is treated as settled for now. A prototype is one way to change that model, next to research, reframing, a sketch or a comparison.

[Uncertainty Ladder]({{< ref "ai/product/discovery/uncertainty-ladder/uncertainty-ladder" >}}) and its two companion notes are for the second. For one claim, the ladder asks which of five things is still unknown: whether it can be done at all (possibility), whether there is a repeatable method (approach), whether the method holds under the constraints (feasibility), whether it survives the real environment (operation), and whether it is chosen over the alternative and changes what it was meant to change (value).

One does not simply come before the other. Inquiry is what produces claims worth testing. Work on the ladder can send a claim back: one allowed result of a possibility probe is a reformulated claim, and the bar that defines "possible" comes from value, that is, from what the result has to be for anyone to want it.

## What the two groups share


Neither group describes a whole project by one state. The inquiry notes follow a model of a situation that changes with each move. The ladder says that "Which rung are we on?" cannot be answered for a whole undertaking, and asks it per claim. [Discovery and Delivery in Short]({{< ref "ai/product/discovery-and-delivery/discovery-and-delivery-in-short" >}}) takes the same position when it says that work moves to delivery one behavior at a time.

The next piece of work is chosen by what is unclear and by what is cheap. The Operation Model says to use the cheapest action that can produce useful information about what is currently unclear. The ladder says to work the open rung whose result could change the next decision, and among those the one that is cheapest to probe, which is often not the lowest. In both, a piece of work is worth doing if its result could change what is done next.

A made thing is kept apart from what is known. The Operation Model warns that an early artifact can make one direction feel inevitable simply because it is concrete. The ladder lists as a mistake treating a demonstration on favorable instances as evidence of possibility, and describes demos that look like progress and close no rung. The notes on discovery and delivery start from the same hazard: a prototype that looks finished while nobody knows how it behaves on real input.

What is treated as settled depends on evidence and stays open to revision. The Operation Model says to commit in proportion to accumulated understanding and evidence, and to keep the path from observation to interpretation to commitment. The ladder records each closed rung with its evidence and its date, says that a verdict expires when the means change, and promises dates only for claims closed through feasibility.

Both groups ask what a piece of evidence is evidence of. [LLM Roles]({{< ref "ai/product/discovery/design-inquiry/discovery-llm-roles" >}}) keeps general knowledge, a proposed interpretation and something observed in this situation apart, because they give different grounds for a conclusion. [Relations and Proposed Edits]({{< ref "ai/product/discovery/discovery-relations-and-proposed-changes" >}}) adds that a model's explanation of a run is an interpretation, and that a fix that helped one case supports a claim about that case only. The ladder treats the evaluation as a claim with its own open rungs, because a weak evaluation can look like deep uncertainty.

Progress is counted in something other than features, and here the two groups seem to disagree. The inquiry notes say that a good move can leave more uncertainty visible than before. The ladder says that the unit of progress is uncertainty reduced on a named claim. They describe different moments. Finding that "better search" means several different things reduces uncertainty about no claim; it produces the claims. Once a claim is named, progress is what has been learned about it.

## Where the notes meet discovery and delivery


The definition in [Discovery and Delivery]({{< ref "ai/product/discovery-and-delivery/discovery-and-delivery" >}}) tells the two kinds of work apart by purpose: discovery mainly reduces uncertainty that matters to a decision, and delivery mainly builds and operates behavior intended for production use. The ladder connects to it in one sentence: work on an open rung is discovery, and work to meet an obligation on a closed one is delivery.

The ladder's record for a claim is a ready form for working one behavior at a time. It holds the claim, the situation and the bar, each rung as open or closed with its evidence and date, the next probe, the result that would change the decision, and when to reconsider.

Three points are not settled between these notes and the notes on discovery and delivery.

The first is when work moves from discovery to delivery. The ladder says that a concern moves when its rung closes. Discovery and Delivery in Short says that it moves when a promise is made, that is, when someone starts to rely on the behavior. The ladder's own table also says that a production commitment does not close the operation rung: it accepts the remaining uncertainty within limits and states what will be observed. [Ladder Applied to Cases]({{< ref "ai/product/discovery/uncertainty-ladder/uncertainty-ladder-applied" >}}) adds that no prototype closes operation, and that only limited real use with observation does. So for operation and value the promise has to come before the rung can close, and the sentence about a rung closing can hold only for the first three rungs.

The second is what a commitment is. In the Operation Model a commitment is how much of one's current model is treated as settled enough to build on. It lives in one person's understanding, and early on it is cheap to reverse. In the notes on discovery and delivery a commitment is something other people rely on, and it brings obligations: who and what is supported, what happens when the system cannot provide the behavior, and how failures are detected and handled. The same rule applies to both, that a commitment should not run ahead of the evidence. What differs is who pays when it turns out wrong.

The third is how much the word discovery covers. "Reduces uncertainty that matters to a decision" fits the ladder, where the decision can be named. It does not fit the first kind of not knowing, where inquiry may be what shows what the decision is about, and where a good move can leave more uncertainty visible than before. Relations and Proposed Edits proposes keeping uncertainty about the situation apart from uncertainty about the behavior of a proposed system. The definition as written covers the second.

## Which notes to read


For the first kind of not knowing, read the Operation Model. It is the statement of the approach, it is marked provisional, and it gives no procedure: the mechanics of an iteration are left until there have been several real ones. [Research Synthesis]({{< ref "ai/product/discovery/design-inquiry/inquiry-research-synthesis" >}}) gives the theory behind it, with claims and references that were not re-verified. [Prototyping Research Notes]({{< ref "ai/product/discovery/design-inquiry/discovery" >}}) are the longer material the synthesis was organized from. [Structuring Inquiry]({{< ref "ai/product/discovery/design-inquiry/discovery-analysis" >}}) is an earlier outline of the same model, with four questions where the Operation Model has five. [Vocabulary]({{< ref "ai/product/discovery/design-inquiry/dictionary" >}}) and LLM Roles are short and usable on their own. All of these notes work through one example, searching one's own notes for the term DSL.

For a claim, read the Uncertainty Ladder. It defines its terms, gives three tests that separate the first four rungs, works one example and lists what it leaves open. Ladder Applied to Cases fills in the record for Wallet and for Still and places eleven more cases in a table; the placements are readings of other notes and have not been confirmed. [Ladder Sources]({{< ref "ai/product/discovery/uncertainty-ladder/uncertainty-ladder-sources" >}}) is an earlier draft that places a whole initiative on one rung, which the working note says cannot be done.

Three notes are for finding one's way. [Document Map]({{< ref "ai/product/discovery/design-inquiry/map" >}}) is a reading guide to the inquiry notes and to related notes elsewhere, written in April 2026. [Directions and Recall Audit]({{< ref "ai/product/discovery/discovery-directions-and-recall-audit" >}}) is an inventory from the same month of five directions in which the notes on discovery run. Relations and Proposed Edits says how those directions relate and proposes edits to several notes; the edits it proposes for the Operation Model and for LLM Roles have not been made.
