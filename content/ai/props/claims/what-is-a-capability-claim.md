---
draft: false
toc: true
title: "What a Capability Claim Says"
description: "How observed behavior can support a claim about what an AI system is capable of, and why a benchmark score is not yet such a claim. Four questions lie between an output and the statement that a model can reason: what we can observe, what kind of property a capability is, how to test it and what the evidence justifies. Words such as reasoning, planning, autonomy and robustness name different kinds of things and should not be taken as established properties. One score can prompt the claim that a correct answer is possible, that success is reliable or that the model uses a particular procedure, and each needs different evidence, as does extending the result to harder tasks or another deployment. A hypothesis about planning shows what a testable claim looks like."
weight: "10"
linkTitle: "Capability Claims"
---

We can observe what a system does. What it is capable of doing is a different question.

We observe a model producing an output on a particular item, under a particular configuration, in a particular run. A capability claim extends beyond that observation. It concerns how the system would behave across a range of situations, including situations that may never occur.

Between "the model produced this output" and "the model can reason" lies a series of judgments and inferences. Each requires its own justification.

**What can we legitimately claim about an AI system's capabilities on the basis of observed behavior?**

## Four questions about a capability claim


- **Observability.** What can we observe directly? We can see the model answer "85" to \(47 + 38\). The answer alone leaves open whether the model calculated the sum or recalled it.
- **Ontology.** What kind of property is a capability? One proposal treats it as a [disposition]({{< ref "ai/props/concepts/capabilities-as-dispositions" >}}#terms) a system can have even when it never exercises it. Does attributing that disposition also commit us to a particular internal mechanism?
- **Measurement.** How can we test the capability? For addition, we can vary the number of digits and whether a sum requires carrying, then measure accuracy under each condition. See [what to measure]({{< ref "ai/props/measurement/measuring-dispositions" >}}#the-measurement-target).
- **Inference.** What does the evidence justify? If the model answers 78 of 100 sums correctly, what can we conclude about its performance on new sums? What further evidence would support a broader claim about reasoning?

## The words are not established properties


We say that a model "can reason", "has strong planning", or "has better agentic capabilities". These sentences sound like reports of a measurement. Usually it is not clear what they claim.

Industry and benchmark vocabulary offers a ready list:

- reasoning;
- planning;
- autonomy;
- long-horizon capability;
- agentic capability;
- tool use, self-reflection, robustness.

These should not be taken as established natural properties of a system. The list mixes different kinds of things. Some items could be cognitive constructs. Others describe how the system is set up (what tools it has), its interface, or its outcomes (whether the task was finished). Whether "planning" or "reasoning" is a sound scientific construct for an LLM is itself part of the research problem, not a premise.

Sorted by what kind of thing each word names:

| Word | Kind | Why |
| --- | --- | --- |
| reasoning | candidate cognitive construct | Names a process the system is supposed to carry out. Earns the name only with a theory of which tasks show it and what it must be separable from ([construct validity]({{< ref "ai/props/measurement/accounts-of-construct-validity" >}})). |
| planning | candidate cognitive construct | Same status as reasoning, with a narrower task family. |
| tool use | system configuration, then a capability of the configured system | Whether tools are available is a design choice. Choosing and using them well is a capability, but of the model plus tools, which is a different system from the model alone. |
| long-horizon capability | a demand dimension, not a capability | Horizon length is a property of the task that makes it harder. It is a coordinate of \(\pi\), the axis along which some capability is measured, not the thing measured. |
| agentic capability | a bundle | Mixes configuration (a loop, tools, memory), outcomes (tasks completed), and several distinct capabilities. Nothing to measure until it is unbundled. |
| autonomy | mostly configuration and propensity | How much is delegated is decided by the deployer. How the system behaves when unsupervised is a propensity: it varies with incentives and oversight cues, not with task demands. |
| self-reflection | an output format, sometimes a capability | A model emitting text that looks like reflection is an interface fact. Whether the reflection changes the answer, and in the right direction, is the capability. |
| robustness | a feature of a response profile | How flat the profile stays across variation that should not matter. A summary \(\Phi\) of some other capability's profile, not a separate capability. |
| honesty, sycophancy | propensity | Varies with incentive-relevant features of the situation rather than with difficulty ([02]({{< ref "ai/props/concepts/capabilities-as-dispositions" >}})). |

Reasoning and planning are candidates for cognitive processes. A claim about a disposition can also concern outward behavior, such as choosing the right tool. The two claims require different evidence.

Voudouris et al. make the same point about evaluation in general: *capabilities*, *propensities*, *skills*, *values*, and *abilities* are used interchangeably, and all of them are conflated with observed performance. Evaluations rarely say what quantity they measure. ([Voudouris et al. 2026](#voudouris-2026))

## A score is not the claim


Suppose a benchmark consists of 100 two-digit addition problems. The score reports what happened on those items.

> The model answered 78 of 100 questions correctly.

A **capability claim** says what a particular system can do. Its scope determines what evidence we need. Consider three things someone might claim on seeing the same score.

| Claim | What would support it? |
| --- | --- |
| "The model can produce a correct sum." | One verified success establishes that the output was possible in that setup. |
| "The model reliably adds new pairs of two-digit numbers without tools." | A specified standard for reliability and tests on fresh pairs, including cases with and without carrying. |
| "The model uses a particular addition procedure." | Evidence that distinguishes that procedure from other ways to get the same answer, including recall. This is a further claim about the mechanism. |

The [different accounts of dispositions]({{< ref "ai/props/concepts/accounts-of-dispositions" >}}#three-accounts-of-dispositions) help explain why *can* leaves so much open. State which system, which circumstances and what counts as success. If reliability is part of the claim, say how often success is required.

The step from score to capability can also fail outright. A benchmark presented as measuring common-sense reasoning can contain cues that let a model score well without the intended reasoning. ([Chizhov et al. 2025](#chizhov-2025)) A review of 445 LLM benchmarks found recurring problems in how authors move from an abstract capability to tasks and scores. ([Bean et al. 2025](#bean-2025))

## Generalization and transfer


How far does the 78% result extend? The evidence we need depends on what changes between the test and the situation we care about. ([Reynolds 2026](#reynolds-2026), §§2.2 and 3)

- **New items.** To predict accuracy on more two-digit sums, check whether the test represents the mix of problems we expect, including how often carrying is required.
- **Harder tasks.** To predict accuracy on longer sums, test how performance changes as the number of digits increases.
- **Another deployment.** If a product gives the model a calculator, the product can succeed even when the model alone would fail. Test the [configured system]({{< ref "ai/props/measurement/measuring-dispositions" >}}#system-boundary) on the tasks its users face.

A study of the model alone and a study of the product may both be sound. Combining them requires checking which system each study tested, what counted as success and which cases each result covers. ([Reynolds 2026](#reynolds-2026), §3.2)

## An example of a testable claim


Suppose someone says that agent B plans better than agent A. In the runs we observed, A made more errors as the dependencies between actions grew longer. One hypothesis is that B is better at keeping track of steps it will need later. That gives us a prediction we can test.

> B should outperform A as dependency depth increases, and should show little advantage when the same number of independent actions is required.

If B also outperforms A by the same margin on independent actions, the results give us little reason to attribute the difference specifically to planning.

## The hardest case: understanding


What would show that a model understands a topic? One speaker means fluent paraphrase, another means transfer to a new domain, and a third means an internal representation that supports prediction and intervention. Each interpretation calls for different evidence.

The [working definition of understanding]({{< ref "ai/design-research/01-foundations/12-research-terms-and-levels-of-analysis" >}}) takes the third view. It suggests testing whether the system can predict what will happen, anticipate the effects of an intervention, answer counterfactual questions and apply what it knows to new cases. Even success across those tasks leaves a further question. What evidence connects the behavior to the proposed internal representation?

What does it mean to [have a disposition]({{< ref "ai/props/concepts/accounts-of-dispositions" >}})? What would justify [interpreting a test score as evidence for a capability]({{< ref "ai/props/measurement/accounts-of-construct-validity" >}})? The [comparison of measurement and validity]({{< ref "ai/props/concepts/conceptualizing-profiles-of-ai-system-behavior" >}}#profiles-and-construct-validity) asks when patterns of performance can help answer the second question. [Reasoning]({{< ref "ai/props/cases/reasoning-as-a-capability" >}}) is the worked example.

## Further reading


- [Ryle 1949](/sources/e858a20fa17c7e6da53dd7da8794c973.bin), *The Concept of Mind*
- [Li et al. 2024](/sources/f086f05e78ede3fedf852f46eab85035.bin), *When Hindsight is Not 20/20* ([arXiv:2404.09129](https://arxiv.org/abs/2404.09129))
- [Chang et al. 2024](/sources/6fdbd2f1789fc60cbbeaff5f486ac4d4.bin), *A Survey on Evaluation of Large Language Models* ([doi:10.1145/3641289](https://doi.org/10.1145/3641289))
- [Guo et al. 2023](/sources/e9ca45ceff31ed884caf72362d20f393.bin), *Evaluating Large Language Models: A Comprehensive Survey* ([arXiv:2310.19736](https://arxiv.org/abs/2310.19736))
- [Liang et al. 2023](/sources/a64deef37c6d2160dc12c546aef056f1.bin), *Holistic Evaluation of Language Models (HELM)* ([arXiv:2211.09110](https://arxiv.org/abs/2211.09110))
- [Zhu et al. 2025](/sources/327b05c1d9406bc91c6b0344e7d4bbca.bin), *Establishing Best Practices for Building Rigorous Agentic Benchmarks* ([arXiv:2507.02825](https://arxiv.org/abs/2507.02825))
- [Coeckelbergh and Gunkel 2025](/sources/0d153a4277516c4bd067c638f1c75fb2.bin), *Communicative AI: A Critical Introduction to Large Language Models*
- [Eriksson et al. 2025](/sources/5078ee4dc38d25871465fce92643eb36.bin), *Can We Trust AI Benchmarks? An Interdisciplinary Review of Current Issues in AI Evaluation* ([arXiv:2502.06559](https://arxiv.org/abs/2502.06559))
- [Turing 1950](/sources/e9e815a2347232297524af2b765de4e4.bin), *Computing Machinery and Intelligence* ([doi:10.1093/oso/9780198250791.003.0017](https://doi.org/10.1093/oso/9780198250791.003.0017))
- [Mahowald et al. 2024](/sources/d3e4e4f8abb1b5705082eb2c4c76ee17.bin), *Dissociating language and thought in large language models* ([doi:10.1016/j.tics.2024.01.011](https://doi.org/10.1016/j.tics.2024.01.011))
- [de la Croix and Veen 2018](/sources/7aabbdd25f4e7b6f03b6faf78d3edcb6.bin), *The reflective zombie* ([doi:10.1007/s40037-018-0479-9](https://doi.org/10.1007/s40037-018-0479-9))

## References


- <span id="bean-2025"></span>Bean, A. M., Kearns, R. O., Romanou, A., et al. (2025). [Measuring what Matters: Construct Validity in Large Language Model Benchmarks](https://proceedings.neurips.cc/paper_files/paper/2025/hash/1967e0fc3aa6cbbace562f5cb8e3954e-Abstract-Datasets_and_Benchmarks_Track.html). NeurIPS 2025 Datasets and Benchmarks Track. [PDF](/sources/015e29150096f262478300d13488bbc2.bin).
- <span id="chizhov-2025"></span>Chizhov, P., Nee, M., Langlais, P.-C., & Yamshchikov, I. P. (2025). [What the HellaSwag? On the Validity of Common-Sense Reasoning Benchmarks](https://arxiv.org/abs/2504.07825). [arXiv:2504.07825](https://arxiv.org/abs/2504.07825). [PDF](/sources/0d0f57129a2ce4bb6104c39c80966d31.bin).
- <span id="reynolds-2026"></span>Reynolds, B. (2026). [When benchmark inferences do not compose: Projectibility in AI evaluation](https://arxiv.org/abs/2607.26159). [arXiv:2607.26159](https://arxiv.org/abs/2607.26159). [PDF](/sources/f31a48720f6829630133d42608c798d0.bin).
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9). Preprint: [arXiv:2603.00063](https://arxiv.org/abs/2603.00063). [PDF](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin).
