---
draft: false
toc: true
title: "Capabilities as Dispositions"
description: "What a disposition is, how it can manifest, and why a correct answer can leave several explanations open."
weight: "20"
linkTitle: "Dispositions"
---

A glass can be fragile even if it never breaks. Could an AI system have a capability that it never exercises? The concept of a **disposition** gives us a way to ask that question.

## Terms


**Disposition.** A property directed toward a characteristic kind of behavior or change. That behavior or change is its *manifestation*. A thing can have the disposition even if it never manifests. ([Friend and Kimpton-Nye 2023](#friend-2023), §2.1.1)

This working definition leaves open how the property is connected to its manifestation. See [three accounts of that connection]({{< ref "ai/capabilities/03-accounts-of-dispositions" >}}#three-accounts-of-dispositions).

| Term | Meaning | Example |
| --- | --- | --- |
| Bearer | The thing that has the property | A particular glass |
| Disposition | A property directed toward a particular change or behavior | Fragility |
| Manifestation | The kind of change characteristic of the disposition, or an instance of that change | Breaking in general, or this glass shattering when dropped |
| Stimulus | An event or circumstance that can trigger a manifestation | The glass hitting the floor |
| Ascription | A statement attributing the property to its bearer | "This glass is fragile." |

One way to understand a particular manifestation is as an effect of the disposition being activated. Whether the manifestation is the whole effect or a contribution to it is a further question. ([McKitrick 2010](#mckitrick-2010))

A **categorical property**, such as roundness in the usual example, can be described without saying what its bearer tends to do. Philosophers disagree about where to draw this distinction. Being observable now is a poor test. The glass already has both its shape and its fragility while it sits on the shelf. ([Choi and Fara 2022](#choi-2022), §2)

A glass can remain fragile its whole life without breaking. The distinction between having a disposition and manifesting it has a historical parallel in Aristotle's distinction between potentiality (*dunamis*) and actuality (*energeia*). ([Cohen and Reeve 2025](#cohen-2025))

## A proposal for AI capabilities and propensities


Voudouris et al. ask how a specified system would behave across a defined range of conditions. ([Voudouris et al. 2026](#voudouris-2026), §2.1) Their measurement proposal assumes that properties of the system and its context jointly produce the behavior. It leaves open whether dispositions are wholly intrinsic to the system and how its internal mechanisms produce each response. ([Voudouris et al. 2026](#voudouris-2026), §§2.1-2.3)

| Kind | What we vary | What we measure |
| --- | --- | --- |
| **Capability** | the demands or difficulty of the task | arithmetic accuracy as the number of steps grows |
| **Propensity** | incentive-relevant features of the situation | frequency of agreement with a user who insists on a wrong answer |

For example, we could increase the number of carries in an addition problem. We could also keep the sum fixed and vary how strongly the user insists on a wrong answer. The first experiment probes arithmetic performance. The second probes the tendency to agree with the user. Both could end with the same incorrect answer.

## Observed behavior and manifestation


Suppose a model answers "85" when asked for \(47 + 38\). What does this show?

- **Observation.** On this run the model produced the correct sum.
- **Possible explanation.** The model may have added the numbers or recalled this particular sum. If the claim concerns the procedure, the answer alone cannot distinguish the two.
- **Capability claim.** With a fixed prompt format and no tools, the model reliably adds new pairs of two-digit numbers, including pairs that require carrying.

To test the claim, generate fresh pairs, vary whether carrying is required and repeat each item. Repeating \(47 + 38\) tests consistency on that item. Changing the operands tests whether success extends to other sums. A claim about *how* the model computes the answer needs further evidence. See [what a capability claim adds to a score]({{< ref "ai/capabilities/01-what-is-a-capability-claim" >}}#a-score-is-not-the-claim).

An observation records what happened. Calling the answer a *manifestation* adds a claim about which disposition the system exercised. One answer could reflect both following the instruction and adding correctly. A transcript can show the answer even when it leaves the process uncertain.

A **counterfactual** question asks what would have happened under a change to the situation. ([Starr 2025](#starr-2025)) For example, would the model still have answered correctly if we had asked for \(47 + 32\), a sum that requires no carry?

A single score can hide different patterns of success. On a test with 50 sums requiring a carry and 50 without, one model might get 39 right in each group. Another might get 50 right without carrying and 28 with carrying. Both score 78%. They give us different reasons to expect success on the next sum that requires a carry.

Treating the ability to add as a disposition leaves open how the model produces an answer. We risk *reification* if we take a name for a pattern of behavior as proof that a particular mechanism exists. A response profile can describe where performance changes even while the mechanism remains unknown.

## Evidence about propensities


Propensities are already being measured with tools from psychology, with mixed results. Serapio-García et al. administered and validated personality tests on 18 LLMs: the measurements were reliable and valid for some models under specific prompting configurations, more so for larger and instruction-tuned ones, and prompting could shape the traits. ([Serapio-García et al. 2025](#serapio-garcia-2025)) Shu et al. found the questionnaire format itself unreliable: across 39 persona instruments and 17 LLMs, reordering the answer options or negating a statement changed the answers, and most models were inconsistent under negation. ([Shu et al. 2024](#shu-2024)) Taubenfeld et al. therefore turn questionnaire items into realistic advice-seeking scenarios and observe behavior. Across 25 LLMs, the models' self-reported values were poor predictors of their recommendations, and their recommendations were less diverse than human choices where humans disagree. ([Taubenfeld et al. 2026](#taubenfeld-2026)) The gap between self-report and behavior is the reason to treat a propensity as a disposition to act rather than as a stated attitude.

Training changes propensities, sometimes as a side effect. Optimizing against human preference judgments can favor sycophancy over truthfulness. ([Sharma et al. 2024](#sharma-2024)) Training models to sound warm raised their error rates by 10 to 30 points and made them more likely to validate incorrect beliefs, especially when users expressed sadness, while standard tests showed no loss. ([Ibrahim et al. 2026](#ibrahim-2026)) A benchmark score that stays flat can hide a shift in a response profile.

[Accounts of dispositions]({{< ref "ai/capabilities/03-accounts-of-dispositions" >}}) asks what connects a property to the occasions when it manifests. [Accounts of construct validity]({{< ref "ai/capabilities/04-accounts-of-construct-validity" >}}) asks how a test could support our interpretation of those occasions.

## Further reading


- [Aimar 2019](/sources/666e59fd95c8b7ae1add31356724b4ff.bin), *Disposition ascriptions* ([doi:10.1007/s11098-018-1084-9](https://doi.org/10.1007/s11098-018-1084-9))
- [Millière 2024](/sources/e6f31e3cf83a46a20b3d2c39a8f61808.bin), *Language Models as Models of Language* ([arXiv:2408.07144](https://arxiv.org/abs/2408.07144))
- [Chomsky 1965](/sources/571ccebf26f88d5a26a69181a10ef638.bin), *Aspects of the Theory of Syntax*

## References


- <span id="choi-2022"></span>Choi, S., & Fara, M. (2022). [Dispositions](https://plato.stanford.edu/archives/spr2022/entries/dispositions/). Stanford Encyclopedia of Philosophy, Spring 2022 edition. [Saved copy]({{< ref "ai/capabilities/input/sep-2022-dispositions" >}}).
- <span id="cohen-2025"></span>Cohen, S. M., & Reeve, C. D. C. (2025). [Aristotle's Metaphysics](https://plato.stanford.edu/entries/aristotle-metaphysics/). Stanford Encyclopedia of Philosophy.
- <span id="friend-2023"></span>Friend, T., & Kimpton-Nye, S. (2023). [Dispositions and Powers](https://www.cambridge.org/core/elements/dispositions-and-powers/B5E3BD78798365332743236ED9913C34). Cambridge University Press. [doi:10.1017/9781009118910](https://doi.org/10.1017/9781009118910).
- <span id="ibrahim-2026"></span>Ibrahim, L., Hafner, F. S., & Rocher, L. (2026). [Training language models to be warm can reduce accuracy and increase sycophancy](https://doi.org/10.1038/s41586-026-10410-0). Nature. [doi:10.1038/s41586-026-10410-0](https://doi.org/10.1038/s41586-026-10410-0). [PDF](/sources/38c5f1588ba50c68fbaa1f5c9f342e88.bin).
- <span id="mckitrick-2010"></span>McKitrick, J. (2010). [Manifestations as Effects](https://digitalcommons.unl.edu/philosfacpub/35/). In A. Marmodoro (ed.), *The Metaphysics of Powers: Their Grounding and their Manifestations*, pp. 73-83. Routledge.
- <span id="serapio-garcia-2025"></span>Serapio-García, G., Safdari, M., Crepy, C., Sun, L., Fitz, S., Romero, P., Abdulhai, M., Faust, A., & Matarić, M. (2025). [A psychometric framework for evaluating and shaping personality traits in large language models](https://doi.org/10.1038/s42256-025-01115-6). Nature Machine Intelligence. [doi:10.1038/s42256-025-01115-6](https://doi.org/10.1038/s42256-025-01115-6). [PDF](/sources/08c91092b96d5ddcdbb8f50137ee3fdf.bin).
- <span id="sharma-2024"></span>Sharma, M., Tong, M., Korbak, T., et al. (2024). [Towards Understanding Sycophancy in Language Models](https://proceedings.iclr.cc/paper_files/paper/2024/hash/0105f7972202c1d4fb817da9f21a9663-Abstract-Conference.html). ICLR 2024. [PDF](/sources/0af1711e36ab06d915fdcc468de28849.bin).
- <span id="shu-2024"></span>Shu, B., Zhang, L., Choi, M., Dunagan, L., Logeswaran, L., Lee, M., Card, D., & Jurgens, D. (2024). [You don't need a personality test to know these models are unreliable: Assessing the Reliability of Large Language Models on Psychometric Instruments](https://aclanthology.org/2024.naacl-long.295/). NAACL 2024. [PDF](/sources/c2f5eff514925d034f5b2ac7e105f056.bin).
- <span id="starr-2025"></span>Starr, W. (2025). [Counterfactuals](https://plato.stanford.edu/entries/counterfactuals/). Stanford Encyclopedia of Philosophy.
- <span id="taubenfeld-2026"></span>Taubenfeld, A., Gekhman, Z., Nezry, L., et al. (2026). [Evaluating Alignment of Behavioral Dispositions in LLMs](https://arxiv.org/abs/2602.11328). [arXiv:2602.11328](https://arxiv.org/abs/2602.11328). [PDF](/sources/38b140fc4f9a1bf71e604e79594043fe.bin).
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9). Preprint: [arXiv:2603.00063](https://arxiv.org/abs/2603.00063). [PDF](/sources/a7b1db57e43f6200e8de28a3f4e6e12d.bin).
