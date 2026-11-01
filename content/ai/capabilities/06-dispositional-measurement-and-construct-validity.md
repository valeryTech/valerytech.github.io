---
draft: false
toc: true
title: "Dispositional Measurement and Construct Validity"
description: "Can patterns of performance across task conditions help us test whether a benchmark measures the ability we claim it measures?"
weight: "60"
linkTitle: "Measurement and Validity"
---

Two models score 78% on the same addition test. One makes every error on sums that require carrying. What does that tell us about its ability to reason?

**Our view is that dispositional measurement can provide evidence for construct validity.** Whether a pattern of errors supports a particular interpretation depends on what we expected to see and which other explanations could produce the same pattern.

## What do the two approaches share?


Both ask what justifies interpreting a benchmark result as evidence of a capability. Both require a theory that tells us what to test and what results to expect.

Voudouris et al. explicitly discuss construct validity when they ask whether the test varies the right features of the task, covers the relevant conditions and controls for other causes of success or failure. ([Voudouris et al. 2026](#voudouris-2026), §§2.3, 3 and 5)

Freiesleben proposes specifying a [nomological network]({{< ref "ai/capabilities/04-accounts-of-construct-validity" >}}#the-nomological-network) before building a benchmark. ([Freiesleben 2026](#freiesleben-2026), §3.1) It describes how the ability should relate to particular tasks and other abilities, giving us predictions we can check against the scores. ([Freiesleben 2026](#freiesleben-2026), §§3.1-3.3)

## Where do their requirements differ?


| Question | What would help answer it? | What would remain open? |
| --- | --- | --- |
| Does requiring a carry affect this system's accuracy? | Vary the need to carry while controlling other differences between sums. ([Voudouris et al. 2026](#voudouris-2026), §§5.1-5.4) | Why interpret sensitivity to carrying as evidence about reasoning? |
| Does the test behave as our theory of reasoning predicts? | Compare scores across systems on tasks the theory predicts should be related and on tasks it predicts should be distinguishable. ([Freiesleben 2026](#freiesleben-2026), §§3.3-3.4) | Which features of the problems produced the differences in performance? |

A test could fit the predicted pattern of correlations because several benchmarks share the same wording or format. Conversely, even a well established effect of carrying could be specific to arithmetic.

Changing a task demand and observing its effect is also different from showing that variation in a model's reasoning ability causes variation in scores. The latter is the stronger claim at issue in the [causal account of validity]({{< ref "ai/capabilities/04-accounts-of-construct-validity" >}}#the-causal-account). ([Borsboom et al. 2004](#borsboom-2004))

## Can response profiles provide evidence for construct validity?


A **response profile** describes how a system's performance varies with the conditions of a task. In the [hypothetical addition test]({{< ref "ai/capabilities/05-measuring-dispositions" >}}#worked-example-with-addition), model A scores 78% both with and without carrying. Model B scores 100% without carrying and 56% with carrying. The average conceals a 44 percentage point difference for B.

**Our research question** is whether that difference helps predict performance on another task beyond what we can predict from overall accuracy.

Suppose we think the difficulty lies in retaining an intermediate result. A competing explanation is that the model struggles with the written format of the sums. We can test the two explanations.

- **Change the format.** Present equivalent sums horizontally and vertically. If the gap disappears in one format, the explanation must account for that dependence on presentation.
- **Change the task.** Ask the model to apply rules to symbols. In one condition, an intermediate result stays visible. In another, the model must supply it from earlier steps. Keep the rules and number of operations the same. Check whether the model could simply recompute the result.
- **Make a prediction before testing.** Across a set of models with similar overall arithmetic accuracy, those with a larger drop on sums requiring a carry should also show a larger drop when the intermediate result is unavailable.

To find out whether the profile adds information, compare two predictions on models held out of the analysis. One uses overall arithmetic accuracy alone. The other also uses the drop associated with carrying. If the second prediction consistently does better, the profile adds evidence for a relationship between the tasks. If it does no better, this study gives us little reason to prefer the more detailed measure for that prediction.

## What remains unresolved?


- **What explains the relationship?** Shared sensitivity to prompt length, formatting or training examples could also link the two tasks. We need comparisons that distinguish these alternatives.
- **How reliable is the difference?** Estimate it on fresh items and repeated runs. Models near perfect accuracy or near chance may show small differences for very different reasons.
- **How broad is the claim?** Even a successful prediction would bear most directly on retaining intermediate results. Calling that pattern *reasoning* requires an argument about how it relates to the other abilities and tasks covered by [a theory of reasoning]({{< ref "ai/capabilities/07-reasoning-as-a-capability" >}}).

The example is a proposed test. Whether response profiles improve on aggregate scores for this purpose remains an empirical question.

## References


- <span id="borsboom-2004"></span>Borsboom, D., Mellenbergh, G. J., & van Heerden, J. (2004). [The Concept of Validity](https://doi.org/10.1037/0033-295X.111.4.1061). Psychological Review, 111(4), 1061-1071. [doi:10.1037/0033-295X.111.4.1061](https://doi.org/10.1037/0033-295X.111.4.1061).
- <span id="freiesleben-2026"></span>Freiesleben, T. (2026). [Establishing Construct Validity in LLM Capability Benchmarks Requires Nomological Networks](https://arxiv.org/abs/2603.15121). [arXiv:2603.15121](https://arxiv.org/abs/2603.15121). [PDF](/sources/c84d75800beb21af8a1cc54b8f79c168.bin).
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063). [PDF](/sources/a7b1db57e43f6200e8de28a3f4e6e12d.bin).
