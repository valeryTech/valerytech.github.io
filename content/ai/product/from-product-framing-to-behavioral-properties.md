---
draft: false
toc: true
title: "From Product Framing to Behavioral Properties"
description: "Which properties of an AI product to investigate before asking anyone to rely on it, starting from the work people want to accomplish. What the product must be able to do depends on the proposed division of work. In the main example, an assistant helps editors check whether the citations in a manuscript support its claims. If it only opens the cited passage, the judgment stays with the editor; if it recommends a verdict, it has to tell support from contradiction and insufficient evidence. Three routes lead to a property worth investigating: starting from a problem people encounter, from something that has become possible, or from something the product did. Three claims then need different evidence: the design addresses a problem, the product has the relevant property, and giving people this help improves the outcome. The examples are hypothetical, and the three routes and three claims are the author's synthesis."
linkTitle: "Product Framing"
---

An editor checks a sentence in a manuscript. "The tool reduced review time by 25%." The cited study says that reviewers spent 25% less time **finding the relevant passages**. It says nothing about the time they spent reading them or deciding whether the claims were justified.

An assistant could find that passage in seconds and still endorse the sentence. Would we call that a success?

If the editor asked for the passage, the assistant did its job. If the editor asked whether the citation supports the sentence, it missed the very distinction the editor needed help with.

**Which properties should we investigate before asking someone to rely on a product?** Our starting point is the work people want to accomplish, the part we propose to give the product, and the consequences of getting that part wrong. The examples below are hypothetical.

## One problem, several ways to divide the work


Suppose editors spend hours checking citations before publication. Watch an editor work through a recent manuscript. Where does the time go? Which mistakes survive review? Which judgments does the editor want to keep?

| Proposed design | What the editor still does | What the product must be able to do |
| --- | --- | --- |
| Open the relevant passage beside each claim | Read the passage and judge support | Find the right source version and the passages bearing on the claim, including qualifications. |
| Highlight differences between the claim and the source | Decide whether each difference changes the meaning | Identify changes in who was studied, what was measured, or how broadly the result applies. |
| Recommend a verdict with reasons | Review the recommendation and decide what to publish | Distinguish support, contradiction and insufficient evidence, and explain the distinction using the source. |
| Recheck previously reviewed claims after a revision | Reopen affected decisions | Track which conclusions depend on the changed text and flag those that need another look. |

Suppose editors find the passages quickly but miss qualifications buried in a second paragraph. Improving search speed would do little for that problem. Highlighting the qualification might help even if the product cannot make a reliable publication recommendation.

The same choice arises in incident management. Showing two reports side by side gives an operator a chance to spot a duplicate. Merging them automatically gives the product responsibility for deciding whether they describe one incident. A false merge can hide a second fault. That design also needs a way to recover the original reports and undo the merge.

**A requirement depends on the proposed division of work.** We can change the design to remove a difficult judgment, give it to a person, or make it easier by collecting better information. This decision comes before [deriving capabilities from the tasks assigned to the system]({{< ref "ai/props/cases/deriving-capabilities-from-tasks" >}}).

## Three ways to find a property worth investigating

### Start with a problem people encounter


Look at a recent case, the alternative people used, and what happened after they finished. A shift handover may take only a few minutes to write. The next operator may spend an hour reconstructing which faults are still open. A useful question is whether a handover assistant can preserve unresolved work across conflicting updates. A measure of summary length would tell us very little about that.

The [catalogue of recurring jobs]({{< ref "ai/heuristics/b2b-job-families" >}}) helps identify whose work to examine. The [assessment of workflow steps]({{< ref "ai/heuristics/workflow-assessment" >}}) helps decide which part people would benefit from handing over and what review would cost.

### Start with something that has become possible


Suppose speech recognition has improved enough to make field dictation practical. Which parts of a technician's work could change? A transcript might save typing. Attaching a report to a specific asset could also save a search through a register. That second proposal gives us a new question. Can the product distinguish two nearby assets when a spoken identifier is incomplete?

To learn whether technicians need this help, give them accurate transcripts and observe what they still do by hand. If they already scan an asset tag, matching spoken names may add little. This is one way to [compare observed problems with newly practical abilities]({{< ref "ai/heuristics/finding-and-testing-ideas" >}}).

### Start with something the product did


Suppose an interview coach regularly praises leading questions. Inspect what interviewers asked, the transcript the coach received and the feedback they saw. Does the coach miss the assumption in the question? Does it identify the assumption when asked directly, yet omit the criticism when the interviewer expresses confidence?

These explanations suggest different tests. Keep the request for feedback fixed and vary how obvious the assumption is. Then keep the transcript fixed and vary the interviewer's self-assessment. A successful interaction can raise the same kind of question. If a user corrected a misleading suggestion, what helped them notice?

Use [known patterns of model behavior]({{< ref "ai/heuristics/llm-features" >}}#using-these-labels) to suggest explanations. Check the product's records before attributing a pattern to the model.

Some observations change the original division of work. If the product can judge a claim once but fails to notice later changes to its source, we might leave ongoing review with the editor. See [how new observations can change a product commitment]({{< ref "ai/product/discovering-behavioral-properties-and-making-product-commitments" >}}).

## From a catalogue entry to a testable claim


The word *capability* does several jobs in product discussions. Consider [investigating evidence across documents]({{< ref "ai/heuristics/llm-capabilities" >}}#c12-investigating-questions-and-reviewing-evidence-across-a-document-corpus).

| Statement | What it tells us |
| --- | --- |
| "An application could review evidence across documents." | A family of possible uses. We can look for similar work in other domains. |
| "Our citation assistant should flag claims that extend a result beyond the population studied." | A requirement for a particular design. We can dispute whether editors need this help. |
| "This version flags those extensions even when the population is specified only in the methods section." | A claim about what a specified system would do. We can construct cases that might refute it. |

The [operations on information]({{< ref "ai/heuristics/llm-primitives" >}}#primitives) help us imagine how the product might do the work. It could retrieve a passage, compare it with the claim and decide whether the evidence suffices. A list of these operations leaves open whether the configured product performs them well. It also leaves open which operations need a model, which ordinary software can perform and which decisions a person should keep. See [how much authority to give the product]({{< ref "ai/heuristics/what-llms-are-good-at" >}}#what-the-model-may-change).

## Three claims that require different evidence


Suppose we're deciding whether to add a verdict to an interface that already shows the passage.

| Claim | How we could investigate it | What would change our decision? |
| --- | --- | --- |
| **The proposed design addresses a problem.** Editors need help noticing when a claim goes beyond its source. | Reconstruct recent corrections and missed errors. Find out when editors had the right passage in front of them and still missed a qualification. | Most errors arose because editors couldn't obtain the cited version. We should investigate access first. |
| **The product has the relevant property.** It distinguishes a narrower finding from a broader claim across the cases editors encounter. | Vary the claim and the location of the qualification. Inspect the verdict before the editor corrects it. | It accepts any claim that repeats the number in the source. |
| **Giving people this help improves the outcome.** More errors are caught at an acceptable cost. | Compare the same interface with and without verdicts. Count missed errors, unnecessary edits and time spent checking suggestions. | The assistant catches errors, but editors defer to its mistaken approvals and miss errors they previously caught. |

Comparing two versions isolates the contribution of the proposed feature when the rest of the workflow stays the same. Comparing the complete product with the [current way of doing the work]({{< ref "ai/product/operating-model/solution-utility-ladder" >}}) tests whether adopting it is worthwhile. The two comparisons can lead to different decisions.

## What we take from existing work


- Lipenkova examines the value, feasibility and desirability of helping with a workflow step and how people and AI might divide the work. ([Lipenkova 2025](#lipenkova-2025), §§3.3.2, 10.1.1)
- Husain and Shankar recommend inspecting actual interactions and grouping failures to decide where a targeted evaluation would help. ([Husain and Shankar 2026](#husain-shankar-2026))
- Harding and Sharadin ask which cases give a model the opportunity to exercise an ability and what would count as success. ([Harding and Sharadin 2024](#harding-2024), §§2.2-2.4)
- Voudouris and colleagues specify a subject of measurement and investigate how its behavior varies with task demands and incentives. ([Voudouris et al. 2026](#voudouris-2026), §§2, 5)

The three routes to a hypothesis and the three product claims are our synthesis. For the next design decision, we should be able to say **what the person will rely on, under which conditions, and what result would make us give the work back to the person or change the design**.

Continue with [defining and evaluating product-specific properties]({{< ref "ai/product/defining-and-evaluating-product-specific-properties" >}}). The [Wallet investigation]({{< ref "ai/product/evaluating-account-resolution-in-wallet" >}}) applies both notes to an editable expense draft.

## References


- <span id="harding-2024"></span>Harding, J., & Sharadin, N. (2024). [What is it for a Machine Learning Model to Have a Capability?](https://arxiv.org/abs/2405.08989). [Harding and Sharadin 2024](/sources/551b0d581f7bef7189f61c63ef841669.bin) ([arXiv:2405.08989](https://arxiv.org/abs/2405.08989)). [doi:10.1086/732153](https://doi.org/10.1086/732153).
- <span id="husain-shankar-2026"></span>Husain, H., & Shankar, S. (2026). [AI Evals: Everything You Need to Know](https://hamel.dev/blog/posts/evals-faq/). Saved guide.
- <span id="lipenkova-2025"></span>Lipenkova, J. (2025). [The Art of AI Product Development: Delivering Business Value](https://www.manning.com/books/the-art-of-ai-product-development). Manning. Book text.
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
