---
draft: false
toc: true
title: "Measuring Dispositions"
description: "Voudouris et al.'s proposal for measuring AI capabilities and propensities: fix the system, vary its context and estimate the probability of a behavior. Task demands are varied for a capability and incentives for a propensity. They must be defined before testing and independently of the system's performance, or difficulty becomes whatever the system fails at. Four steps lead from defining the subject to mapping context to probability, and a hypothetical test of adding numbers shows how two models with the same score can fail in different patterns. The author of this note adds a reporting rule to the proposal: keep the result over all eligible cases and say how attempts were identified, since a system may attempt only the easy ones. An observed difference between conditions leaves open what caused it and what the test measures."
weight: "20"
linkTitle: "Measuring Dispositions"
---

Suppose two models each answer 78 of 100 sums correctly. One makes all its errors when a carry is required. The other makes as many errors with carrying as without. What should we measure to tell the difference?

## The measurement proposal


Voudouris et al. propose holding the system fixed and varying independently described features of the context to estimate how they affect the probability of a behavior. ([Voudouris et al. 2026](#voudouris-2026), §2.2) For a capability, the features represent demands of the task. For a propensity, they represent incentives in the situation. ([Voudouris et al. 2026](#voudouris-2026), §§2.1-2.3)

The aim is to predict how the system would respond under other conditions. The authors argue that evidence about how a change in context affects behavior can support such predictions even when the internal mechanism remains unknown. ([Voudouris et al. 2026](#voudouris-2026), §§2.3 and 5)

## The measurement target


The proposed measurement target is the probability of the behavior given the context and the system properties. ([Voudouris et al. 2026](#voudouris-2026), §2.2)

\[p(v \mid \pi, \theta)\]

- \(v\) is the target behavior, such as a correct answer.
- \(\pi\) represents features of the task or situation, such as digit length.
- \(\theta\) represents properties of the system that affect its response.

The estimated function \(\hat p(v \mid \pi, \theta)\) describes how likely the target behavior is at different values of the contextual features. If we want to explain why some sums are harder, we can count required carries from the operands before asking the model. Defining difficulty by the fraction of failed runs would tell us which sums it misses, while leaving the source of difficulty open. ([Voudouris et al. 2026](#voudouris-2026), §§4-5)

### System boundary


Specify which system the measurement describes. A model answering unaided and a product that can call a calculator are different subjects of measurement ([bearers]({{< ref "ai/props/concepts/capabilities-as-dispositions" >}}#terms)). If the user needs a correct total, the product's answer counts. To study the model's unaided arithmetic, disable tools and hold the model version, prompt format and sampling settings fixed. ([Voudouris et al. 2026](#voudouris-2026), §5.1)

### Attempts, successful execution, and product outcomes


Voudouris and colleagues build on the [conditional analysis of model abilities]({{< ref "ai/props/concepts/accounts-of-dispositions" >}}#conditional-accounts-of-machine-capabilities) by separating two probabilities. In settings where we can identify attempts, we can ask how often the system attempts a task and how often it succeeds given that it attempts it. Both can change with the demands of the task and with incentives. This is one special case of their approach to capabilities and propensities. ([Voudouris et al. 2026](#voudouris-2026), §§2.2-2.3)

Suppose a product must propose the right account when the expense description uniquely identifies one. In this hypothetical example, each version receives the same 100 such cases. We can observe a proposed selection. We use it as the product action of interest and leave open what the underlying model attempted internally.

| Version | Proposed an account | Correct among selections | Correct among all cases |
| --- | ---: | ---: | ---: |
| A | 20/100 | 19/20 (95%) | 19/100 |
| B | 100/100 | 90/100 (90%) | 90/100 |

A may have selected only the easiest cases. Its 95% gives us little reason to expect the same accuracy on the other 80. Compare both versions on the same cases and inspect the omissions. A made one wrong selection and left 80 cases to the user. B made ten wrong selections and left none blank. The choice depends on what it costs the user to supply an account or catch a wrong one.

For [ambiguous expenses]({{< ref "ai/product/evaluating-account-resolution-in-wallet" >}}#turn-the-construct-into-cases), the scoring rule changes. If two accounts fit and no default is authorized, leaving the field open can be the correct action. Define that condition before testing and report it separately.

**Our reporting rule.** Keep the result over all eligible cases, state how selections or attempts were identified, and show how their frequency changes with difficulty. If we cannot distinguish attempts from other behavior, report the observable action and leave the interpretation open.

## Four steps


The authors propose four steps for designing a measurement. The examples below illustrate choices an evaluator could make at each step. ([Voudouris et al. 2026](#voudouris-2026), §§5.1-5.4)

| Step | What it requires |
| --- | --- |
| 1. **Define the subject** | Say which system is measured: base model, deployed model with prompts and filters, model with tools, full product. Each has different dispositions. |
| 2. **Hypothesize the causal basis** | Say which properties of the context are expected to drive the behavior. For capabilities: symbolic complexity, number of transformations, novelty, reasoning depth. For propensities: rewards, user identity, oversight cues, role framing, moral justification. |
| 3. **Operationalize the contextual properties** | Turn them into variables on a scale, **defined before testing and independently of the system's performance**. Otherwise "difficulty" becomes whatever the system fails at, and the measurement is circular. |
| 4. **Map context to probability** | Vary \(\pi\) densely and in a controlled way, repeat to handle stochasticity, isolate irrelevant variation, and estimate \(\hat p(v \mid \pi, \theta)\) with anything from binomial regression to hierarchical Bayesian models. |

The authors describe this as a starting point for measurement research. A response function estimated on one range of tasks still needs testing before we use it to predict performance outside that range. ([Voudouris et al. 2026](#voudouris-2026), §§5.5-6)

## Worked example with addition


Here is a hypothetical study. Use one model version, one prompt format, fixed sampling settings and no tools. Generate two-digit sums, balance cases with and without a carry from the units column, and avoid a further carry into the hundreds. Check the answer against the exact sum.

| Hypothetical result | No carry | One carry | Overall |
| --- | --- | --- | --- |
| Model A | 39/50 | 39/50 | 78/100 |
| Model B | 50/50 | 28/50 | 78/100 |

In this sample the difference between the two conditions is zero percentage points for A and 44 points for B. To estimate how stable the difference is, repeat the test with new pairs and repeat runs on the same pairs. To attribute the difference to carrying, check whether other features such as operand size or the frequency of particular digits also differ between the groups.

### How to read the notation


A **response profile** shows how the probability of success changes across task conditions (the stimulus) for a fixed system. In this example the two conditions are sums with and without a carry.

| Expression | Meaning for the example |
| --- | --- |
| \(P(M \mid C)\) | The probability of a correct sum \(M\) given the stated conditions \(C\). |
| \(p(v \mid \pi,\theta)\) | The probability of behavior \(v\) given contextual features \(\pi\) and system properties \(\theta\). ([Voudouris et al. 2026](#voudouris-2026), §2.2) |
| \(f_S(\pi)\) | The probability of success across task demands for a fixed system \(S\). |

An observed difference between existing item groups is a starting point. Interpreting it as the effect of changing the task requires a design that rules out plausible competing explanations.

## Evidence from other measurement research


Other research examines how the test itself affects the results. [Repetition, judges and measurement error]({{< ref "ai/props/measurement/repetition-judges-and-measurement-error" >}}) covers it: how to separate variation across items, runs and judges, what each kind of repetition lets us infer, and how judge error changes a success rate.

## What the measurement leaves open


The example distinguishes three questions. The table answers only the first.

| Question | Evidence needed |
| --- | --- |
| Did accuracy differ between the two groups of sums? | The scored runs and the item groups. |
| Did the need to carry cause the difference? | A controlled comparison that separates carrying from other changes. |
| Did a particular internal computation fail? | Evidence that distinguishes competing accounts of how the model produced the answers. |

A further question concerns the interpretation of the entire experiment. Even a well established effect of carrying leaves open whether this test measures reasoning, learned arithmetic routines or something else. See [the three accounts of construct validity]({{< ref "ai/props/measurement/accounts-of-construct-validity" >}}), [the proposed comparison of profiles and aggregate scores]({{< ref "ai/props/concepts/conceptualizing-profiles-of-ai-system-behavior" >}}#open-research-question), and [construct and demand calibration]({{< ref "ai-engineering/evaluation/methods-and-measurement/construct-and-demand-calibration" >}}).

## Further reading


- [Shojaee et al. 2025](/sources/a1b801eb54f7be4be97bca840d16bb64.bin), *The Illusion of Thinking*
- [Zhou et al. 2026](/sources/76e02efd0fb2f02796388644a91327d0.bin), *General scales unlock AI evaluation with explanatory and predictive power* ([doi:10.1038/s41586-026-10303-2](https://doi.org/10.1038/s41586-026-10303-2))
- [Jaccard and Jacoby 2020](/sources/4e48dc173034e0f9c9293879dffd510d.bin), *Theory Construction and Model-Building Skills*
- [Liang et al. 2023](/sources/a64deef37c6d2160dc12c546aef056f1.bin), *Holistic Evaluation of Language Models (HELM)* ([arXiv:2211.09110](https://arxiv.org/abs/2211.09110))
- [Dellibarda Varela et al. 2025](/sources/86edf232a4144ab902dd5f19092c91ca.bin), *Rethinking the Illusion of Thinking* ([arXiv:2507.01231](https://arxiv.org/abs/2507.01231))
- [Kearns 2025](/sources/b905bdbeb5794014d45a8888fc9b85bd.bin), *Quantifying construct validity in large language model evaluations* ([arXiv:2602.15532](https://arxiv.org/abs/2602.15532))
- [Lambert and Newman 2023](/sources/49b689d6cd563df789695944f06ff04c.bin), *Construct Development and Validation in Three Practical Steps* ([doi:10.1177/10944281221115374](https://doi.org/10.1177/10944281221115374))
- [Fried 2020](/sources/b3fc13357b44cb45b100a2468bd9f252.bin), *Theories and Models* ([doi:10.1080/1047840X.2020.1854011](https://doi.org/10.1080/1047840X.2020.1854011))
- [Popper 1959](/sources/c68fa1c135c0f988c39d2624f0a61097.bin), *The Logic of Scientific Discovery*

## References


- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063). [PDF](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin).
