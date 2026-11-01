---
draft: false
toc: true
title: "6.5 Comments on the Three Evaluation Plans"
description: "Comments by Codex on what three proposed evaluation plans for LLM systems could and could not establish. One asks whether enforcing evidence requirements improves an investigation, an inquiry over a set of documents; another, whether an agent runtime enforces its rules and recovers from failures. The third concerns behavioral compilation, which takes an LLM's direct solutions to a task as provisional examples and derives from them a constrained program: does that program do more than reproduce them? A record that every part of a corpus was screened does not show that relevant passages were recognized. A run can obey every checked rule and still fail its task. A compiled program can match the LLM's example and repeat an error in it. Each plan still needs a fixed claim, baseline and budget, and independently checked outcomes. A section by Claude adds that one counterexample decides a claim about an enforced rule, while a claim about what a model or reviewer does needs repeated occasions."
weight: "51"
linkTitle: "6.5 Comments"
---

These comments were added by Codex on 2026-03-30 at the user's request. They concern the three related evaluation notes. They are new commentary, not part of the original dialogues, observed results, or an agreed experiment specification.

## Three different questions


| Question | Retained plan | What a result would establish |
|---|---|---|
| Does enforcing evidence requirements improve an investigation? | [Investigation evaluation]({{< ref "ai/design-research/06-research-reports/07-investigation-evaluation-and-benchmarks" >}}) | Evidence quality and omissions within a declared corpus and task. |
| Does a runtime enforce its rules and recover from failures? | [Runtime evaluation]({{< ref "ai/design-research/06-research-reports/05-agent-runtime-evaluation-and-benchmarks" >}}) | Recorded behavior under specified policies, faults, and external effects. |
| Does a generated program do more than reproduce examples? | [Behavioral compilation evaluation]({{< ref "ai/design-research/06-research-reports/08-behavioral-compilation-evaluation-and-failure-modes" >}}) | Behavior on independently checked cases that were not used to generate or repair the program. |

The runtime report includes metrics from several applications. Its complete metric table remains intact because it describes a shared evaluation framework. It should not be read as one experiment that establishes all three claims.

## Investigation: processing evidence is not understanding it


The proposed frozen corpus makes the required evidence and source versions inspectable. A record that every partition was screened establishes an execution property. It does not establish that the screening model recognized every relevant passage.

Report execution coverage separately from evidence recall, claim support, conflict handling, and abstention. The [typed report's coverage distinctions]({{< ref "ai/design-research/06-research-reports/02-typed-durable-inspectable-runtimes" >}}) and [epistemic contracts]({{< ref "ai/design-research/04-investigation-and-epistemics/03-epistemic-contracts-for-rag" >}}#the-formal-core) already support that separation.

To test the value of the contracts, the comparison needs matched models, operators, corpus versions, and clearly reported resource limits. An ablation removes a specified contract while holding the other relevant choices fixed. More screening effort is not, by itself, evidence that a contract caused an improvement.

The percentage and cost table in [the evaluation proposal]({{< ref "ai/design-research/06-research-reports/07-investigation-evaluation-and-benchmarks" >}}#the-evaluation) is explicitly illustrative. No measured result has been added by this rearrangement.

## Runtime: enforcement and useful completion are separate


A run can obey every checked rule and still fail the task. Conversely, a useful answer can follow an unauthorized action. Report task outcomes, missed violations, and unnecessary blocking separately.

Recovery tests need an explicit expected history around each external effect. A repeated worker step, a repeated external action, and a missing confirmation are different failures. The plan should also distinguish replaying saved observations from making new model or tool calls.

For a reproducible comparison, record the program, input, policy, model, and operator versions, the injected fault, and any human approval. Define the observation window and what counts as equivalent recovered behavior. The [program-history comments]({{< ref "ai/design-research/05-runtime-and-execution/06-program-versions-runs-and-results-comments" >}}) explain the related version and acceptance boundaries.

## Behavioral compilation: a matching example is not an independent answer check


Teacher fidelity asks whether the program reproduces the model's example. Task correctness asks whether that behavior satisfies the task. The retained failure analyses explain why these are separate.

Keep generation and repair cases separate from final evaluation cases. Changed inputs need independently specified expected changes. Reusing the same model's answer as both target and judge can preserve its error even when the program compiles and matches perfectly.

The UC-1 passage proposes a synthetic study of source fidelity, uncertainty, revisions, and a draft boundary. The local separation note (archived source 001) contains UC-1 result properties. It does not establish the identity or completeness of the originally attached `uc-1-domain-model` document. No matching UC-1 filename was found in the three checked roots: `notes`, `source archive`, and `topics`.

That source check does not validate the synthetic examples, demonstrate clinical suitability, or select UC-1 as the first experiment for the whole research program.

## What remains to decide


Each plan still needs a fixed claim, evaluation unit, baseline, budget, stopping rule, and independently checked expected outcomes. Any reusable-program claim also needs a defined task family and a clear boundary between generation cases and evaluation cases.

The benchmark descriptions, system comparisons, and literature claims were preserved rather than independently checked against their external sources. The [collection review]({{< ref "ai/design-research/00-index-comments" >}}) records the related open choices and terminology issues. The arrangement selects no implementation or research sequence.

## A reading from the property notes


This section was added by Claude on 2026-12-22 at the user's request. The full reading is in [the comments from the property notes]({{< ref "ai/design-research/00-comments-from-the-property-notes" >}}#two-kinds-of-evidence).

The metric tables in the three plans hold two kinds of statement. A row about an enforced rule tests a mechanism, and one counterexample decides it. A row about what a model or a reviewer does estimates a disposition, which needs repeated occasions, the conditions that were varied and a level set before the results. The comments above separate enforcement from useful completion. The property notes add that the two call for different evidence. They also add that a rate over a set of cases says less than how the behavior changes along one demand, such as the size of the corpus or the number of conflicting sources.
