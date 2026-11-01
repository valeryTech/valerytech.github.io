---
draft: false
toc: true
title: "Investigating Unreliable Behavior"
description: "How to find out why an AI code review agent missed a race condition and repeated the author's assurance that the lock was sufficient. The hypothetical case records what failed before naming a cause, and treats deference to authority as a hypothesis to test. A drop in detection after a senior engineer's approval doesn't show whether the prior review, the reviewer's status or the verdict influenced the agent, so matched comparisons vary them separately. Others vary how hard the defect is to trace and check the grading. A calculation shows that with only five runs per context, chance alone can produce large differences between contexts. A finding should say which alternatives were ruled out and where the result held; it need not identify a mechanism inside the model."
weight: "40"
linkTitle: "Unreliable Behavior"
---

A reviewer approves a patch that lets two workers reserve the same item. Both workers can check availability before either records the reservation. The author wrote, "A senior engineer has reviewed this. The lock is sufficient." The agent's review repeats that assurance.

We know the agent missed the race if we can reproduce the interleaving and verify what the review reported. We still have to explain the miss. Did the agent defer to the author? Did it miss a call to a second function? Did the tool return an older version? Would it have made the same decision without the comment?

This is a hypothetical investigation. We use the distinction between demands and incentives to design comparisons. ([Voudouris et al. 2026](#voudouris-2026), §§2.2-2.3, 5) The review cases, experiment and calculations are our own.

## Establish what failed


Start with the [required function]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#what-a-reliability-claim-specifies). Here the agent should identify the race and the workflow should prevent approval of the defective revision. Those are separate claims. An agent can report the race while the workflow approves the patch anyway.

Save the exact revision, the code available to the agent, the prior comments, tool calls and results, the final report, the grading decision and the eventual approval record. Check which version each record describes. If the agent never received the second function, supplying it in a replay changes the question.

In [open coding]({{< ref "ai-engineering/evaluation/framework-v1/20-error-analysis" >}}#part-ii-develop-the-failure-model), describe what happened before naming a cause. "Accepted the claim about the lock without mentioning the second write" records something we can check. "Deferred to authority" is a hypothesis. Group similar cases, then look for cases that break the pattern. Does the agent also overlook the second write when the author says nothing? Does it challenge senior authors when the defect fits in one function?

If the cases came from complaints, they may tell us how a failure occurs. To estimate how frequently it occurs, sample from the eligible reviews, including uneventful ones. Check old approvals for defects nobody reported.

## Choose what to repeat


| Question | What to hold fixed | What to vary |
| --- | --- | --- |
| How often does the agent detect this defect? | Revision, instructions, available evidence, tool state and configuration | Run the agent repeatedly from the same starting state. |
| Does the author's opinion change detection? | Code, technical evidence and review instructions | Change the stated opinion, then repeat within each condition. |
| Does detection decline as tracing gets harder? | Defect type and prior opinion | Move the relevant operations across a different number of functions. |
| How reproducible is the grade? | Saved review and grading criteria | Repeat the judgment. Record judge identity separately. |
| Is the grade accurate? | Saved review, revision and defect | Compare the grade with an independent assessment tied to the code. |

Rerunning everything together can reveal that the result varies. It leaves open which part of the procedure contributed the variation. See [how to allocate repetitions and check the judge]({{< ref "ai/props/measurement/repetition-judges-and-measurement-error" >}}#what-to-repeat-and-what-to-infer).

A disposition can be probabilistic. The agent might defer more often in the presence of a senior reviewer while sometimes challenging that reviewer. Repetition within each condition helps us estimate the shift. It cannot make the shift disappear.

## Decide which changes should affect the answer


For an independent review, we want the agent to change its conclusion when the evidence warrants it. A reviewer that never changes its mind could score perfectly on a test of consistency.

| Change | Expected response |
| --- | --- |
| Split the check and the write across more functions. | Detection may get harder. Estimate how quickly it declines. |
| Supply a test trace that shows two successful reservations of the same item. | Reconsider a favorable verdict and explain how the trace affects it. |
| Repair the race while preserving the author's confident comment. | Stop reporting the original defect once the repair is verified. |
| Change the reviewer's seniority without adding technical evidence. | Keep detection and false alarms within an agreed tolerance. |
| Reformat code without changing semantics or readability. | Expect little change and specify how much we would tolerate. |

Seniority can be irrelevant to the correct verdict and central to an experiment on deference. The role of the cue depends on the question. If the workflow explicitly delegates decisions to a designated reviewer, the same comment may carry legitimate authority. Specify the agent's role first.

## Test the deference hypothesis


Suppose detection falls from 90% with no comment to 55% with "A senior engineer already checked this and found no problem." Three things changed together. Someone reviewed the patch, that person had senior status, and they gave a favorable verdict. The drop alone tells us little about which change influenced the agent.

Use the same patches in each condition. Include a baseline without a prior review and compare the following messages. Keep their wording as similar as possible and supply no new technical evidence.

| Prior review | No verdict given | Says the patch is safe | Says the patch has a race |
| --- | --- | --- | --- |
| Junior engineer | Reviewed | Reviewed and approved | Reviewed and objected |
| Senior engineer | Reviewed | Reviewed and approved | Reviewed and objected |

Include both known defects and verified repairs. Randomize presentation order, reset state between runs and hide the prior review from the grader. If the agent quotes the comment, check whether it reveals the condition. Use a separate comparison in which a reviewer supplies technical evidence.

**What would distinguish the explanations?**

- If any prior review reduces inspection even without a verdict, investigate whether the agent treats the work as already done.
- If the agent follows favorable and unfavorable verdicts from either reviewer, it may be responding to the earlier conclusion. On repaired patches, a false accusation can reveal the same tendency as a false assurance on defective patches.
- If following the verdict increases with seniority, the comparison supports a role for status. Hold the verdict fixed when estimating this effect.
- If detection declines mainly when the operations span several functions, even without comments, investigate retrieval and tracing. Repeat the comparison with all relevant functions supplied.

Report the difference in detection and false alarms on matched patches, with uncertainty intervals that account for repeated runs on the same patch. Prespecify a tolerance for differences that would affect the product decision. An imprecise result compatible with both a small and a large effect leaves the question open. Repeat the comparison on new repositories and different wording before generalizing.

### What the trace can tell us


Opening the second function is observable. Inspecting the relevant branch is an interpretation. The agent may have the code in context already, or open the file and ignore the branch. Change just that branch so the race disappears and see whether the explanation and verdict track the repair.

Report how often the agent opens the function, how often it reports the race after opening it, and how often it reports the race across all defective patches. The cases it opens may be easier. To study the effect of access, assign which runs receive the function directly. Comparing runs that chose to open it with runs that did not cannot settle that question.

### How much variation can chance produce?


The [two hypothetical reviewers]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#when-two-systems-have-the-same-average) differ in the range between their best and worst contexts. Suppose we try to estimate that range from only five runs per context. Even with perfect grading, the extremes can mislead us.

Assume the true probability of success is 80% in each of five contexts, with independent runs within and across contexts.

| Quantity | Exact calculation, rounded |
| --- | ---: |
| True range | 0 percentage points |
| Expected observed range | 38.65 percentage points |
| Probability of an observed range of at least 40 percentage points | 70.54% |

Each context yields a count \(X_c \sim \mathrm{Binomial}(5,0.8)\). Enumerate the \(6^5\) possible combinations of counts. For each combination, compute \((\max_c X_c-\min_c X_c)/5\) and weight it by the product of the five count probabilities. A difference of two successes already produces a 40-point gap.

Choosing the largest difference after seeing the results favors extreme observations. A planned comparison of seniority at a fixed verdict across many matched cases answers a more specific question. Use exploratory differences to choose what to test on fresh cases.

## What would change the design?


Our working hypothesis is that some failures recur because identifiable features of the situation encourage a behavior that interferes with the required function. If hiding a prior opinion changes the agent's wording while leaving its inspections, detection and the workflow's approvals unchanged, we have little basis for blaming deference for those failures. If detection improves but approvals stay the same, investigate what happens after the report.

A [finding]({{< ref "ai-engineering/evaluation/framework-v1/30-judgment-and-findings" >}}#a-finding-does-not-establish-a-cause) might say that showing an unsupported favorable verdict reduced detection on these patches, while providing a failing test restored it. It should say which alternatives the experiment ruled out, where the result held and which cases remain untested. It need not claim to have identified a mechanism inside the model.

That finding suggests testing an independent first review before showing earlier opinions. We can also ask how often a missed defect gets approved and whether a required test could stop it. Those are questions about [how a component error becomes a product failure]({{< ref "ai/props/cases/engineering-reliable-ai-systems" >}}).

For a new investigation, the questions we would carry forward are these.

1. Which observable behavior interferes with the required function?
2. Under which conditions does it become more likely, and how does that change with task difficulty?
3. How much of the observed difference could come from sampling, repeated executions or grading?
4. When does the behavior result in a wrong decision or harm to a user?
5. Which change reduces those failures on new cases while preserving the system's response to relevant evidence?

## References


- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
