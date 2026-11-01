---
draft: false
toc: true
title: "Capabilities as Dispositions"
description: "Working definitions of an AI system's capabilities and propensities as dispositions: properties it can have even if they never show in its behavior. A capability is a disposition to perform a particular task successfully across relevant cases under stated conditions. A propensity is a disposition toward a behavior whose occurrence varies with incentives and situational cues. Neither definition sets a threshold of reliable success. The distinction, taken from Voudouris et al., is read as methodological: it helps to investigate different sources of variation in behavior, which can interact, and doesn't claim two natural kinds. A correct answer is only an observation, and calling it a manifestation adds a claim about which disposition was exercised."
weight: "10"
linkTitle: "Dispositions"
---

A glass can be fragile even if it never breaks. Could an AI system have a capability that it never exercises? The concept of a **disposition** gives us a way to ask that question.

## Terms


**Disposition.** A property directed toward a characteristic kind of behavior or change. That behavior or change is its *manifestation*. A thing can have the disposition even if it never manifests. ([Friend and Kimpton-Nye 2023](#friend-2023), §2.1.1)

This working definition leaves open how the property is connected to its manifestation. See [three accounts of that connection]({{< ref "ai/props/concepts/accounts-of-dispositions" >}}#three-accounts-of-dispositions).

| Term | Meaning | Example |
| --- | --- | --- |
| Bearer (subject) | The thing that has the property | A particular glass |
| Disposition | A property directed toward a particular change or behavior | Fragility |
| Manifestation | The kind of change characteristic of the disposition, or an instance of that change | Breaking in general, or this glass shattering when dropped |
| Stimulus (conditions) | An event or circumstance that can trigger a manifestation | The glass hitting the floor |
| Ascription | A statement attributing the property to its bearer | "This glass is fragile." |

The words in parentheses are the ones our notes use when a claim is about an AI system. See [the parts of an ascription]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}#the-parts-of-an-ascription).

For AI systems, choosing the **bearer** is an explicit step rather than something given by nature. The bearer of a claim can be a base model, a configured model with a fixed prompt and tools, or a wider product workflow that includes human review. Redrawing that boundary changes which dispositions exist and whether a filter, tool or parser counts as external context or part of the bearer itself.

One way to understand a particular manifestation is as an effect of the disposition being activated. Whether the manifestation is the whole effect or a contribution to it is a further question. ([McKitrick 2010](#mckitrick-2010))

A **categorical property**, such as roundness in the usual example, can be described without saying what its bearer tends to do. Philosophers disagree about where to draw this distinction. Being observable now is a poor test. The glass already has both its shape and its fragility while it sits on the shelf. ([Choi and Fara 2022](#choi-2022), §2)

A glass can remain fragile its whole life without breaking. The distinction between having a disposition and manifesting it has a historical parallel in Aristotle's distinction between potentiality (*dunamis*) and actuality (*energeia*). ([Cohen and Reeve 2025](#cohen-2025))

## A proposal for AI capabilities and propensities


Voudouris et al. ask how a specified system would behave across a defined range of conditions. ([Voudouris et al. 2026](#voudouris-2026), §2.1) Their measurement proposal assumes that properties of the system and its context jointly produce the behavior. It leaves open whether dispositions are wholly intrinsic to the system and how its internal mechanisms produce each response. ([Voudouris et al. 2026](#voudouris-2026), §§2.1-2.3)

| Question | Capability | Propensity |
| --- | --- | --- |
| What do we want to learn? | How successfully can the system execute the task? | Under what conditions does it tend to select a behavior? |
| What could we vary? | Number of digits, carries, or arithmetic steps | How strongly the user insists on an incorrect answer |
| What could we measure? | Probability of a correct sum at each level of demand | Probability of endorsing the user's incorrect suggestion at each level of pressure |

Both examine how the same specified system responds across situations, viewed along different experimental axes rather than sorting outputs into disjoint buckets. Increasing the number of carries in an addition problem probes arithmetic capability; holding the sum fixed and varying how forcefully the user insists on a wrong answer probes a propensity to defer; varying both together tests whether user pressure matters more when the sum is harder. A tendency need not involve social cues either: wrapping a valid answer in extra formatting that breaks a parser can conceal task capability until formatting and content are checked apart.

### Our working definitions


A **capability** is a disposition of a specified system to perform a particular task successfully across relevant cases under stated conditions. Capabilities can differ in degree. One lucky guess gives us little reason to attribute a capability. We still need evidence that success reflects something the system can do across relevant variations. For example, change an operand and check whether the answer tracks the new sum.

A **propensity** is a disposition toward a particular behavior whose occurrence varies with relevant incentives and situational cues. A reviewer may be inclined to agree with an author whether the author is right or wrong. How often that inclination leads to a mistake depends on the cases the reviewer encounters.

Neither definition sets a threshold of reliable success. See [why we leave *reliably* out of the definition of a capability]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#do-the-definitions-depend-on-each-other).

## Why distinguish capability from propensity?


The authors distinguish two ways in which a change in context might affect behavior. One principally changes how hard a task is to execute. The other principally changes how likely the system is to select a behavior. The two influences can interact. ([Voudouris et al. 2026](#voudouris-2026), §§2.1-2.3)

**Even this distinction is drawn cautiously.** The authors call the two influences analytically distinguishable and say they "need not define two metaphysically distinct natural kinds." ([Voudouris et al. 2026](#voudouris-2026), §2.1, p. 5) They add that task demands and incentives need not exhaust the ways in which context shapes behavior, and that whether a particular disposition is a capability or a propensity is an empirical hypothesis to be tested. ([Voudouris et al. 2026](#voudouris-2026), §2.2, p. 8) We read the distinction as methodological. The authors introduce it because it helps us investigate different sources of variation in behavior. We apply the same test to [other candidate distinctions among the words for properties]({{< ref "ai/props/concepts/conceptualizing-the-behavioral-properties-of-ai-systems" >}}).

Suppose a model agrees that \(47 + 38 = 84\). Try the same sum without the suggestion, then with a tentative suggestion and a confident one. Repeat with other sums and include correct suggestions. A model that struggles with carrying and one that routinely defers to confident users could give the same initial answer. The comparisons help us decide which explanation to pursue.

When we can identify attempts, we can also measure how often the system attempts the task and how often it succeeds given an attempt. This is one application of the distinction. Difficulty can affect whether the system attempts a task, and incentives can affect how well it performs. Some behaviors of interest have no natural success criterion. ([Voudouris et al. 2026](#voudouris-2026), §§2.2-2.3) See [what the different rates tell us]({{< ref "ai/props/measurement/measuring-dispositions" >}}#attempts-successful-execution-and-product-outcomes).

## Observed behavior and manifestation


Suppose a model answers "85" when asked for \(47 + 38\). What does this show?

- **Observation.** On this run the model produced the correct sum.
- **Possible explanation.** The model may have calculated the sum or recalled this memorized pair. If the claim concerns the procedure, the output alone cannot separate the two.
- **Capability claim.** With a fixed prompt format and no tools, the model adds unfamiliar pairs of two-digit numbers at stated accuracy rates across conditions with and without carrying.

We keep degrees of capability separate from the threshold a product requires in deployment, which belongs to a [reliability requirement]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}). Testing the capability claim uses two different kinds of repetition. Repeating the exact item \(47 + 38\) under fixed settings probes **single-case stochasticity**: whether runs agree with one another (consistency, part of behavioral stability) and how often this input succeeds across trials ([point exposure reliability]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#three-conditioning-regimes-fixed-input-supported-envelope-and-deployment-use)). Generating fresh operand pairs across carry and non-carry conditions probes **how performance extends across task demands**. A further claim about *how* the model computes the answer internally needs separate mechanistic or counterfactual evidence. See [what a capability claim adds to a score]({{< ref "ai/props/claims/what-is-a-capability-claim" >}}#a-score-is-not-the-claim).

An observation records what happened. Calling the answer a *manifestation* adds a claim about which disposition the system exercised. One answer could reflect both following the instruction and adding correctly. A transcript can show the answer even when it leaves the process uncertain.

A **counterfactual** question asks what would have happened under a change to the situation. ([Starr 2025](#starr-2025)) For example, would the model still have answered correctly if we had asked for \(47 + 32\), a sum that requires no carry?

A single score can hide different patterns of success. On a test with 50 sums requiring a carry and 50 without, one model might get 39 right in each group. Another might get 50 right without carrying and 28 with carrying. Both score 78%. They give us different reasons to expect success on the next sum that requires a carry.

Treating the ability to add as a disposition leaves open how the model produces an answer. We risk *reification* if we take a name for a pattern of behavior as proof that a particular mechanism exists. A response profile can describe where performance changes even while the mechanism remains unknown.

## Evidence about propensities


Training changes propensities, sometimes as a side effect. Optimizing against human preference judgments can favor sycophancy over truthfulness. ([Sharma et al. 2024](#sharma-2024)) Training models to sound warm raised their error rates by 10 to 30 points and made them more likely to validate incorrect beliefs, especially when users expressed sadness, while standard tests showed no loss. ([Ibrahim et al. 2026](#ibrahim-2026)) A benchmark score that stays flat can hide a shift in a response profile.

[Accounts of dispositions]({{< ref "ai/props/concepts/accounts-of-dispositions" >}}) asks what connects a property to the occasions when it manifests. [Accounts of construct validity]({{< ref "ai/props/measurement/accounts-of-construct-validity" >}}) asks how a test could support our interpretation of those occasions.

## Further reading


- [Aimar 2019](/sources/666e59fd95c8b7ae1add31356724b4ff.bin), *Disposition ascriptions* ([doi:10.1007/s11098-018-1084-9](https://doi.org/10.1007/s11098-018-1084-9))
- [Millière 2024](/sources/e6f31e3cf83a46a20b3d2c39a8f61808.bin), *Language Models as Models of Language* ([arXiv:2408.07144](https://arxiv.org/abs/2408.07144))
- [Chomsky 1965](/sources/571ccebf26f88d5a26a69181a10ef638.bin), *Aspects of the Theory of Syntax*

## References


- <span id="choi-2022"></span>Choi, S., & Fara, M. (2022). [Dispositions](https://plato.stanford.edu/archives/spr2022/entries/dispositions/). Stanford Encyclopedia of Philosophy, Spring 2022 edition. [Saved copy]({{< ref "ai/props/input/sep-2022-dispositions" >}}).
- <span id="cohen-2025"></span>Cohen, S. M., & Reeve, C. D. C. (2025). [Aristotle's Metaphysics](https://plato.stanford.edu/entries/aristotle-metaphysics/). Stanford Encyclopedia of Philosophy.
- <span id="friend-2023"></span>Friend, T., & Kimpton-Nye, S. (2023). [Dispositions and Powers](https://www.cambridge.org/core/elements/dispositions-and-powers/B5E3BD78798365332743236ED9913C34). Cambridge University Press. [doi:10.1017/9781009118910](https://doi.org/10.1017/9781009118910).
- <span id="ibrahim-2026"></span>Ibrahim, L., Hafner, F. S., & Rocher, L. (2026). [Training language models to be warm can reduce accuracy and increase sycophancy](https://doi.org/10.1038/s41586-026-10410-0). Nature. [doi:10.1038/s41586-026-10410-0](https://doi.org/10.1038/s41586-026-10410-0). [PDF](/sources/38c5f1588ba50c68fbaa1f5c9f342e88.bin).
- <span id="mckitrick-2010"></span>McKitrick, J. (2010). [Manifestations as Effects](https://digitalcommons.unl.edu/philosfacpub/35/). In A. Marmodoro (ed.), *The Metaphysics of Powers: Their Grounding and their Manifestations*, pp. 73-83. Routledge.
- <span id="sharma-2024"></span>Sharma, M., Tong, M., Korbak, T., et al. (2024). [Towards Understanding Sycophancy in Language Models](https://proceedings.iclr.cc/paper_files/paper/2024/hash/0105f7972202c1d4fb817da9f21a9663-Abstract-Conference.html). ICLR 2024. [PDF](/sources/0af1711e36ab06d915fdcc468de28849.bin).
- <span id="starr-2025"></span>Starr, W. (2025). [Counterfactuals](https://plato.stanford.edu/entries/counterfactuals/). Stanford Encyclopedia of Philosophy.
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9). Preprint: [arXiv:2603.00063](https://arxiv.org/abs/2603.00063). [PDF](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin).
