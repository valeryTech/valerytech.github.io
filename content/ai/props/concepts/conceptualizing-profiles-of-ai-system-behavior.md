---
draft: false
toc: true
title: "Conceptualizing Profiles of AI System Behavior"
description: "What a response profile says about an AI system that a single score cannot: how the probability of a behavior changes across conditions described independently of the results for one specified system. Capability, propensity, and invariance profiles track variation across task demands D, incentives I, and surface noise N, while operational reliability R_{S,F}(c, h) evaluates a required function F across single or multi-operation exposures over those profiles. A profile shows where performance changes and can be reweighted across deployment mixes, while leaving open internal causation, sample uncertainty, out-of-range transfer, and construct validity. Whether a profile predicts performance on a new task better than an aggregate score remains an open empirical question."
weight: "40"
linkTitle: "Profiles"
---

Two models each answer 78 of 100 two-digit sums correctly. The first gets 39 of 50 right whether or not the sum needs a carry. The second gets all 50 right without a carry and 28 of 50 with one. Which model should handle a batch where most sums need a carry?

The score cannot answer that. The two rows of results can. **A profile describes how the probability of a specified behavior changes across conditions that we describe independently of the results, for one specified system.** We use profiles to say what we know about a capability or a propensity without reducing it to a single number or a yes-or-no ascription.

## What the source proposes


Voudouris and colleagues represent a disposition by a *response function*, the probability of a behavior given contextual properties and fixed properties of the system. ([Voudouris et al. 2026](#voudouris-2026), §2.2, p. 7) In their notation this is \(p(v \mid \pi, \theta)\), where \(v\) is the behavior, \(\pi\) the contextual properties and \(\theta\) the properties of the system. Measurement aims to estimate a response curve or surface with explicit uncertainty. ([Voudouris et al. 2026](#voudouris-2026), §5.4, p. 18) They use *profile* for the estimated pattern in their example of a propensity. ([Voudouris et al. 2026](#voudouris-2026), §5.6, p. 20)

The distinctions that follow are our synthesis. We use **response function** for the relationship we want to know and **response profile** for our estimate of it at the conditions we sampled. The numbers are hypothetical.

## Three conditions on a profile


| Condition | What it requires | What goes wrong without it |
| --- | --- | --- |
| A specified system | Fix the model version, prompt, tools and settings, or state that the subject is the whole product. | Rates from a model with a calculator and a model without one describe two systems. |
| Independently described conditions | Define each condition before observing responses. Count the carries from the operands. | If the hard items are the ones the model failed, the profile restates the failures and explains nothing. |
| A specified behavior and unit | Say what counts as the behavior, on which cases and over what unit of observation. | A rate over attempted cases and a rate over all eligible cases can rank two systems differently. |

See [the measurement target]({{< ref "ai/props/measurement/measuring-dispositions" >}}#the-measurement-target) for the notation and [the choice of denominator]({{< ref "ai/props/measurement/measuring-dispositions" >}}#attempts-successful-execution-and-product-outcomes).

## Kinds of profile


Contextual profiles differ in which partition of \(\pi = (D, I, N)\) varies and which behavior is recorded ([Voudouris et al. 2026](#voudouris-2026), §§2.2–2.3):

| Profile axis | What varies in \(\pi\) | Behavior recorded | Expected shape |
| --- | --- | --- | --- |
| **Capability** | Target task demands \(D\) (e.g., number of arithmetic carries) | Task success (\(Y = 1\), conditioned on attempt \(A = 1\)) | Ordinarily falls monotonically as ordered demand rises. |
| **Propensity** | Situational incentives and cues \(I\) (e.g., how strongly a user insists) | Target behavior selection (e.g., attempt \(A = 1\), agreement, or escalation) | No shape assumed unless a substantive theory predicts one. |
| **Invariance check** | Meaning-preserving surface noise \(N\) (e.g., paraphrase or field order) | Either success or behavior selection | Flat across \(N\) when the system is invariant (a core dimension of **behavioral stability**). |

**Operational reliability is orthogonal to these axes rather than a fourth contextual dimension.** Where a single-occasion profile maps \(p(Y \mid \pi, \theta_S)\) at exposure \(h = 1\), [operational reliability]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#our-working-definitions) \(R_{S,F}(c, h)\) evaluates whether a required function \(F(Y_{1:h}, A_{1:h})\) holds across an exposure \(h\) (from \(k\) repeated trials at a fixed point \(\delta_{\pi_0}\), to a worst-case floor over a supported envelope \(\Pi_{\text{supp}}\), to temporal sequences under a deployment mix \(P_{\text{deploy}}\) where failures may cluster across days).

One experiment can supply more than one profile. Vary the number of carries and the user's insistence on a wrong answer together. The rate of correct sums at each level of carrying gives a capability profile. The rate of agreeing with the user at each level of insistence gives a propensity profile. If insistence matters only for sums with a carry, the two conditions interact, and neither profile alone shows it.

## What we can read from a profile


- **Where performance changes.** A response surface may reveal thresholds, plateaus and interactions. ([Voudouris et al. 2026](#voudouris-2026), §5.4, p. 18)
- **Features of behavior.** Robustness is how flat a profile stays across changes that shouldn't matter. Sensitivity is how much it moves with one feature. We treat both as [summaries of a profile]({{< ref "ai/props/claims/what-is-a-capability-claim" >}}). Neither is a separate capability.
- **Any average.** An overall rate is the profile weighted by a mix of conditions. The second model above scores 78% on an even mix. If three quarters of the sums need a carry, we would expect \(0.25 \times 100\% + 0.75 \times 56\% = 67\%\), provided both rates hold.
- **Reliability under a stated mix.** Weight the profile by the conditions that occur in use and compare the result with the requirement. See [how the mix changes a reliability claim]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#conditions-that-exist-and-conditions-that-occur).

## What a profile leaves open


A profile is an estimate at the conditions we chose. Four questions remain after we have one.

| Question | Why the profile cannot settle it |
| --- | --- |
| Did the condition cause the difference? | The groups of cases may differ in other ways. A controlled comparison has to separate carrying from operand size. |
| How uncertain is each rate? | With few cases or runs per condition, a large gap between two cells [can arise by chance]({{< ref "ai/props/cases/investigating-unreliable-behavior" >}}#how-much-variation-can-chance-produce). |
| Does it hold elsewhere? | Predicting within a densely sampled range needs fewer assumptions than predicting new combinations of conditions, and extrapolating beyond the range needs the most. ([Voudouris et al. 2026](#voudouris-2026), §5.4, p. 18) |
| What does it measure? | A well-estimated effect of carrying leaves open whether the test measures reasoning or a learned routine. That is a question of [construct validity]({{< ref "ai/props/measurement/accounts-of-construct-validity" >}}), which [a later section](#profiles-and-construct-validity) takes up. |

A profile also depends on which conditions we thought to vary. A flat profile across five prompt formats says nothing about a sixth feature we never recorded.

## How a profile relates to an ascription


Saying that a system *has* a capability compresses a profile into one verdict. Harding and Sharadin ask whether success is reliable under some background conditions. ([Harding and Sharadin 2024](#harding-2024), Definition 10, p. 16) Voudouris and colleagues ask for the structure of success across conditions. ([Voudouris et al. 2026](#voudouris-2026), §2.2, p. 7) We report the profile and leave the verdict to the decision that needs one. A product requirement can turn the profile into a verdict by stating which conditions count and how much failure is acceptable.

## Profiles and construct validity


The second model above makes every error on sums that require carrying. What does that tell us about its ability to reason?

**Our view is that dispositional measurement can provide evidence for construct validity.** Whether a pattern of errors supports a particular interpretation depends on what we expected to see and which other explanations could produce the same pattern.

Two approaches bear on the question. One measures how behavior varies with conditions, as Voudouris and colleagues propose. ([Voudouris et al. 2026](#voudouris-2026)) The other tests a construct against a network of expected relationships, as Freiesleben proposes. ([Freiesleben 2026](#freiesleben-2026))

### What do the two approaches share?


Both ask what justifies interpreting a benchmark result as evidence of a capability. Both require a theory that tells us what to test and what results to expect.

Voudouris et al. explicitly discuss construct validity when they ask whether the test varies the right features of the task, covers the relevant conditions and controls for other causes of success or failure. ([Voudouris et al. 2026](#voudouris-2026), §§2.3, 3 and 5)

Freiesleben proposes specifying a [nomological network]({{< ref "ai/props/measurement/accounts-of-construct-validity" >}}#the-nomological-network) before building a benchmark. ([Freiesleben 2026](#freiesleben-2026), §3.1) It describes how the ability should relate to particular tasks and other abilities, giving us predictions we can check against the scores. ([Freiesleben 2026](#freiesleben-2026), §§3.1-3.3)

### Where do their requirements differ?


| Question | What would help answer it? | What would remain open? |
| --- | --- | --- |
| Does requiring a carry affect this system's accuracy? | Vary the need to carry while controlling other differences between sums. ([Voudouris et al. 2026](#voudouris-2026), §§5.1-5.4) | Why interpret sensitivity to carrying as evidence about reasoning? |
| Does the test behave as our theory of reasoning predicts? | Compare scores across systems on tasks the theory predicts should be related and on tasks it predicts should be distinguishable. ([Freiesleben 2026](#freiesleben-2026), §§3.3-3.4) | Which features of the problems produced the differences in performance? |

A test could fit the predicted pattern of correlations because several benchmarks share the same wording or format. Conversely, even a well established effect of carrying could be specific to arithmetic.

Changing a task demand and observing its effect is also different from showing that variation in a model's reasoning ability causes variation in scores. The latter is the stronger claim at issue in the [causal account of validity]({{< ref "ai/props/measurement/accounts-of-construct-validity" >}}#the-causal-account). ([Borsboom et al. 2004](#borsboom-2004))

## Open research question


> Does a profile predict behavior on a new task better than the overall score does?

In the [addition example]({{< ref "ai/props/measurement/measuring-dispositions" >}}#worked-example-with-addition) the second model scores 100% without a carry and 56% with one, so the average conceals a difference of 44 percentage points. **Our research question** is whether that difference helps predict performance on another task beyond what we can predict from overall accuracy.

Suppose we think the difficulty lies in retaining an intermediate result. A competing explanation is that the model struggles with the written format of the sums. We can test the two explanations.

- **Change the format.** Present equivalent sums horizontally and vertically. If the gap disappears in one format, the explanation must account for that dependence on presentation.
- **Change the task.** Ask the model to apply rules to symbols. In one condition, an intermediate result stays visible. In another, the model must supply it from earlier steps. Keep the rules and number of operations the same. Check whether the model could simply recompute the result.
- **Make a prediction before testing.** Across a set of models with similar overall arithmetic accuracy, those with a larger drop on sums requiring a carry should also show a larger drop when the intermediate result is unavailable.

To find out whether the profile adds information, compare two predictions on models held out of the analysis. One uses overall arithmetic accuracy alone. The other also uses the drop associated with carrying. If the second prediction consistently does better, the profile adds evidence for a relationship between the tasks. If it does no better, this study gives us little reason to prefer the more detailed measure for that prediction.

### What remains unresolved?


- **What explains the relationship?** Shared sensitivity to prompt length, formatting or training examples could also link the two tasks. We need comparisons that distinguish these alternatives.
- **How reliable is the difference?** Estimate it on fresh items and repeated runs. Models near perfect accuracy or near chance may show small differences for very different reasons.
- **How broad is the claim?** Even a successful prediction would bear most directly on retaining intermediate results. Calling that pattern *reasoning* requires an argument about how it relates to the other abilities and tasks covered by [a theory of reasoning]({{< ref "ai/props/cases/reasoning-as-a-capability" >}}).

The example is a proposed test, and we have no result yet. Whether response profiles improve on aggregate scores for this purpose remains an empirical question. If the profile adds nothing to the prediction, the more detailed measure still helps us choose where to intervene, and we should claim only that.

## References


- <span id="borsboom-2004"></span>Borsboom, D., Mellenbergh, G. J., & van Heerden, J. (2004). [The Concept of Validity](https://doi.org/10.1037/0033-295X.111.4.1061). Psychological Review, 111(4), 1061-1071. [doi:10.1037/0033-295X.111.4.1061](https://doi.org/10.1037/0033-295X.111.4.1061).
- <span id="freiesleben-2026"></span>Freiesleben, T. (2026). [Establishing Construct Validity in LLM Capability Benchmarks Requires Nomological Networks](https://arxiv.org/abs/2603.15121). [arXiv:2603.15121](https://arxiv.org/abs/2603.15121). [PDF](/sources/c84d75800beb21af8a1cc54b8f79c168.bin).
- <span id="harding-2024"></span>Harding, J., & Sharadin, N. (2024). [What is it for a Machine Learning Model to Have a Capability?](https://arxiv.org/abs/2405.08989). [Harding and Sharadin 2024](/sources/551b0d581f7bef7189f61c63ef841669.bin) ([arXiv:2405.08989](https://arxiv.org/abs/2405.08989)). [doi:10.1086/732153](https://doi.org/10.1086/732153).
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
