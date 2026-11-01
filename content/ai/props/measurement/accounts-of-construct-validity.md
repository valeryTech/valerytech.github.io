---
draft: false
toc: true
title: "Accounts of Construct Validity"
description: "What would justify calling a benchmark score a measure of reasoning, according to three accounts of validity from measurement theory. The causal account asks whether differences in the attribute caused the differences in scores, the inferential account whether evidence and assumptions support the proposed interpretation and use of the scores, and the nomological account whether results fit a theory that relates the construct to other constructs and observations. Freiesleben favors the third for LLM benchmarks and wants the network of relationships specified before the benchmark is designed, partly because the inferential account gives limited guidance while researchers disagree about what reasoning means for an LLM. A working vocabulary, from construct and operationalization to instrument, metric and score, helps to locate where a test fails. The readings listed cover benchmark design, measurement and validation."
weight: "10"
linkTitle: "Construct Validity"
---

A model answers 78 of 100 addition problems correctly. We can check the arithmetic behind the score. What would justify calling that score a measure of *reasoning*?

A **construct** is the theoretical concept we want to measure. Reasoning is one example. A test makes us choose tasks, scoring rules and a way to interpret the result. **Construct validity** concerns the connection between the test and the proposed construct. The [accounts of dispositions]({{< ref "ai/props/concepts/accounts-of-dispositions" >}}) ask what it means to have an ability. The accounts here ask what would make its measurement valid.

## From a construct to a measurement instrument

### What the authors mean by operationalization


Imagine assessing whether a person can distinguish genuine Ming vases from forgeries. We could have them classify individual vases with known origins. We could also ask them to describe the features that distinguish a genuine vase. Someone could explain the signs and fail to recognize a forgery. The choice of task changes what a successful performance establishes. ([Harding and Sharadin 2024](#harding-2024), §2.2)

Harding and Sharadin call the specification of how to generate cases and what counts as success on each an *operationalisation construct*. Footnote 7 identifies this as an operationalization of a construct. For a behavioral test the success condition can concern the output. A claim about a particular computation may require a condition on internal processing. ([Harding and Sharadin 2024](#harding-2024), §2.2, pp. 4-5)

In [chapter 2 of *Experimentology*](https://experimentology.io/002-theories.html), operationalization covers both what we measure and what we manipulate. For example, a study can vary the size of a cash gift and measure happiness with a self-rating. We need reasons to believe that the intervention changes what we intend and that the response measures what we care about. ([Frank et al. 2025](#frank-2025), §§2.1.1, 9.2)

### Our working vocabulary


Suppose we want to know whether a model can add unfamiliar pairs of two-digit integers without tools. To investigate the effect of carrying, we vary the need for a carry while keeping other demands as similar as possible.

| Term | What it specifies | Addition example |
| --- | --- | --- |
| **Construct** | The theoretical concept we want to investigate | Ability to add unfamiliar two-digit numbers |
| **Operationalization** | How we make the concept testable through a measure or manipulation | Sample fresh pairs with and without a carry. Count a response as correct when its final numerical answer equals the sum. |
| **Query** | One instance of the task, independent of how we present it | The pair \((47, 38)\) to be added |
| **Input** | What we actually present to the model | "What is 47 + 38?" or "Add 47 and 38." |
| **Background conditions** | The conditions under which the specified system faces the query | Prompt template, decoding settings, and tool access, where these lie outside the system being assessed |
| **Success condition** | What has to hold for this case to count as successful | The final answer denotes 85. This condition leaves the method of calculation open. |
| **Measurement instrument** | The concrete procedure and materials used to obtain observations and scores | A set of items, instructions, response collection procedure, and scoring rules |
| **Instrumentation** | How we implement and check that procedure | Code that presents items, records raw responses, extracts final answers, and checks them against an independent calculation |
| **Metric** | The rule for summarizing observations | Correct answers divided by all assigned items, reported separately by carry condition |
| **Score** | The value obtained by applying that rule to particular observations | 39 of 50 correct on sums requiring a carry |

We use *instrumentation* here for the engineering work. The distinction between an instrument and its implementation helps locate failures. If the parser rejects "The sum is 85" despite the stated rule, fix the parser. If the parser works perfectly but the task can be solved by copying a supplied answer, revisit the design. Neither fix establishes that this test measures general reasoning.

A **benchmark** makes a particular operationalization reusable through a dataset or generator and a performance metric. A gap can remain between what it tests and what a deployment requires. A benchmark of isolated sums omits the work of deciding which amounts on an invoice belong in the sum. ([Harding and Sharadin 2024](#harding-2024), §§2.3-2.4)

### What needs validation?


- **The measure.** Does the score support the intended interpretation? Would a different addition task give comparable evidence? Could the model succeed by [following a copying instruction]({{< ref "ai/props/concepts/accounts-of-dispositions" >}}#what-would-distinguish-the-explanations)? See [chapter 8, especially §8.2 on validity](https://experimentology.io/008-measurement.html). ([Frank et al. 2025](#frank-2025), §§8.1-8.2)
- **The manipulation.** Did we isolate the feature we meant to vary? If sums requiring a carry also have larger operands, either feature might explain a difference. See [chapter 9, §9.2 on choosing a manipulation](https://experimentology.io/009-design.html). ([Frank et al. 2025](#frank-2025), §9.2)

An initial check of the scoring procedure, a comparison of two task conditions, and an argument that the result bears on a broader construct answer different questions. The accounts below concern that last question.

## Three accounts in measurement theory


| Account | What has to be justified? | Question for the addition test |
| --- | --- | --- |
| Causal | The attribute exists and differences in it cause differences in test outcomes. ([Borsboom et al. 2004](#borsboom-2004)) | Did differences in reasoning ability cause the score differences? |
| Inferential | Evidence and assumptions support the proposed interpretation and use of the scores. ([Messick 1989](#messick-1989); [Kane 2013](#kane-2013)) | Can the score support a prediction about fresh sums? Can it support choosing a model for a different task? |
| Nomological | A theory connects the construct to other constructs and observations through testable relationships. The results should fit those expectations. ([Cronbach and Meehl 1955](#cronbach-1955)) | If the test measures reasoning, how should performance relate to deduction, memory and knowledge? |

### The causal account


Borsboom and colleagues ask what produces variation in test results. ([Borsboom et al. 2004](#borsboom-2004)) Suppose two models differ in their exposure to the exact sums on the test. If that explains the entire score difference, the comparison gives us little reason to attribute it to differences in reasoning. A causal account needs evidence for the role of the attribute. It does not require the attribute to occupy a single physical location.

### The inferential account


The interpretation of a score and the decision made with it can each be challenged. A validation argument identifies the assumptions each inference needs, then examines their support. ([Messick 1989](#messick-1989); [Kane 2013](#kane-2013))

For example, representative items and consistent scoring might support a prediction about similar sums. Selecting a model to check invoices introduces further assumptions about reading documents, identifying amounts and handling missing entries. The arithmetic result alone leaves those assumptions open.

### The nomological network


A **nomological network** specifies how a construct relates to observable results and to other constructs. These relationships help define the construct and generate predictions that can fail. ([Cronbach and Meehl 1955](#cronbach-1955))

Consider two explanations of success on familiar sums. If recall dominates, accuracy might fall sharply on unfamiliar combinations even when digit length and carrying stay comparable. If the system applies a general procedure, performance should transfer more readily. This example illustrates how competing interpretations can lead to different tests.

## Why Freiesleben favors the nomological account


Freiesleben argues that the causal account places a burden on LLM researchers who want to attribute a human cognitive ability to a model. ([Freiesleben 2026](#freiesleben-2026), §2.1) Even identifying a circuit that affects answers leaves open why the circuit should count as an instance of reasoning. ([Freiesleben 2026](#freiesleben-2026), §2.1)

He sees a different limit in the inferential account. Defending an interpretation of a score requires some prior understanding of the proposed construct. When researchers disagree about what *reasoning* means for an LLM, the account offers limited guidance for developing that concept. He sees a continuing role for it when researchers evaluate a particular use of a score. ([Freiesleben 2026](#freiesleben-2026), §§2.2-2.3)

His recommendation is to specify the network **before designing the benchmark**. In the [worked example in Figure 1](https://arxiv.org/pdf/2603.15121#page=9), a theory of human cognitive abilities supplies initial hypotheses about LLMs. The relationships can change if the evidence calls them into question. ([Freiesleben 2026](#freiesleben-2026), §§3.1-3.4)

| Part of the reasoning example | What the paper proposes |
| --- | --- |
| Task families | Include sequence continuation, logical syllogisms and multistep search as tasks related to reasoning. ([Freiesleben 2026](#freiesleben-2026), §3.1) |
| Task benchmarks | Justify item selection and scoring. Check coverage, agreement with other measures of the task and, when relevant, prediction of performance in use. ([Freiesleben 2026](#freiesleben-2026), §3.2) |
| Relationships between scores | Form weighted scores and test predicted associations across systems. Figure 1 illustrates a positive association with working memory and an expectation of independence from emotional intelligence. ([Freiesleben 2026](#freiesleben-2026), §3.3 and Fig. 1) |
| Conflicting evidence | Inspect the tests and the proposed relationships. Either can need revision. ([Freiesleben 2026](#freiesleben-2026), §3.4) |

The relationships in the figure are illustrative hypotheses. Freiesleben lists reasoning, theory of mind and morality as examples of constructs without assigning them a common level in a hierarchy. ([Freiesleben 2026](#freiesleben-2026), §§1 and 3.1) Whether success on belief attribution tasks depends on general reasoning, for instance, is a question we could investigate.

## How this relates to measurement


A statistical model can capture a pattern shared by several scores even when the pattern reflects vocabulary, familiarity with the tasks or a mixture of skills. Voudouris et al. question what we can learn about task demands when difficulty is inferred from the very failures we want to explain. ([Voudouris et al. 2026](#voudouris-2026), §4)

[Measuring dispositions]({{< ref "ai/props/measurement/measuring-dispositions" >}}) presents their proposal for studying variation within a task. [Profiles and construct validity]({{< ref "ai/props/concepts/conceptualizing-profiles-of-ai-system-behavior" >}}#profiles-and-construct-validity) asks whether that variation helps us test predictions about other tasks, and [construct and demand calibration]({{< ref "ai-engineering/evaluation/methods-and-measurement/construct-and-demand-calibration" >}}) turns these checks into an engineering evaluation workflow.

## Reading


Harding and Sharadin cite the 2023 online version of *Experimentology* and point to §8.2 for an introduction to validity. ([Harding and Sharadin 2024](#harding-2024), §2.2) The [book's title page](https://experimentology.io/) gives 2025 as the citation year for the edition linked here. ([Frank et al. 2025](#frank-2025))

The following readings cover benchmark design, measurement and validation.

1. **Freiesleben (2026)**, construct validity for LLM benchmarks through nomological networks; covers content, convergent, discriminant, concurrent, and criterion validity. ([Freiesleben 2026](#freiesleben-2026))
2. **Bean et al. (NeurIPS 2025)**, *Measuring What Matters*: a review of 445 LLM benchmarks with eight recommendations. ([Bean et al. 2025](#bean-2025))
3. **Zhou et al. (2026)** apply 18 demand scales across 63 tasks and 15 LLMs, an example of independently specified demands. ([Zhou et al. 2026](#zhou-2026))
4. **Cronbach and Meehl (1955)**, *Construct Validity in Psychological Tests*, the origin of the nomological network. ([Cronbach and Meehl 1955](#cronbach-1955))

Failure cases and critiques:

- **Chizhov et al. (2025)**, *What the HellaSwag?*: a common-sense benchmark that can be solved through cues. ([Chizhov et al. 2025](#chizhov-2025))
- **Reynolds (2026)**, projectibility: why the inferences from benchmark to claim do not compose. ([Reynolds 2026](#reynolds-2026))

Measurement practice from psychology and the organizational sciences:

- **Clark and Watson (2019)**, *Constructing Validity*: scale construction. ([Clark and Watson 2019](#clark-2019))
- **Lambert and Newman (2023)**, construct development in three steps: define, operationalize, validate. ([Lambert and Newman 2023](#lambert-2023))

Applied to LLMs:

- **Kearns (2025)**, quantifying construct validity in LLM evaluations. ([Kearns 2025](#kearns-2025))
- **Cui et al. (2026)**, *Measuring the Unmeasurable*: latent cognitive capabilities of LLMs. ([Cui et al. 2026](#cui-2026))
- **Pita (2026)**, *Correct codes for the wrong reasons?*: validating LLMs as measurement instruments for theoretical constructs. ([Pita 2026](#pita-2026))

## Further reading


- [Zhu et al. 2025](/sources/327b05c1d9406bc91c6b0344e7d4bbca.bin), *Establishing Best Practices for Building Rigorous Agentic Benchmarks* ([arXiv:2507.02825](https://arxiv.org/abs/2507.02825))
- [Wilhelm and Engle 2005](/sources/2375228c6a7957a1808fc25b83be9a33.bin), *Handbook of Understanding and Measuring Intelligence*
- [Mahowald et al. 2024](/sources/d3e4e4f8abb1b5705082eb2c4c76ee17.bin), *Dissociating language and thought in large language models* ([doi:10.1016/j.tics.2024.01.011](https://doi.org/10.1016/j.tics.2024.01.011))
- [Fried 2020](/sources/b3fc13357b44cb45b100a2468bd9f252.bin), *Theories and Models* ([doi:10.1080/1047840X.2020.1854011](https://doi.org/10.1080/1047840X.2020.1854011))
- [Chang et al. 2024](/sources/6fdbd2f1789fc60cbbeaff5f486ac4d4.bin), *A Survey on Evaluation of Large Language Models* ([doi:10.1145/3641289](https://doi.org/10.1145/3641289))
- [Fedorenko et al. 2024](/sources/b973412a112912a6d83e065823e98424.bin), *Language is primarily a tool for communication rather than thought* ([doi:10.1038/s41586-024-07522-w](https://doi.org/10.1038/s41586-024-07522-w))
- [Hanna et al. 2025](/sources/7d99051e9c9171b66ec427609a4106f6.bin), *Are formal and functional linguistic mechanisms dissociated in language models?* ([arXiv:2503.11302](https://arxiv.org/abs/2503.11302))
- [Trochim et al. 2016](/sources/95c4dfddb0a330d19ccec7a9579c993f.bin), *Research Methods: The Essential Knowledge Base*
- [Jaccard and Jacoby 2020](/sources/4e48dc173034e0f9c9293879dffd510d.bin), *Theory Construction and Model-Building Skills*

## References


- <span id="bean-2025"></span>Bean, A. M., Kearns, R. O., Romanou, A., et al. (2025). [Measuring what Matters: Construct Validity in Large Language Model Benchmarks](https://proceedings.neurips.cc/paper_files/paper/2025/hash/1967e0fc3aa6cbbace562f5cb8e3954e-Abstract-Datasets_and_Benchmarks_Track.html). NeurIPS 2025 Datasets and Benchmarks Track. [PDF](/sources/015e29150096f262478300d13488bbc2.bin).
- <span id="borsboom-2004"></span>Borsboom, D., Mellenbergh, G. J., & van Heerden, J. (2004). [The Concept of Validity](https://doi.org/10.1037/0033-295X.111.4.1061). Psychological Review, 111(4), 1061-1071. [doi:10.1037/0033-295X.111.4.1061](https://doi.org/10.1037/0033-295X.111.4.1061).
- <span id="chizhov-2025"></span>Chizhov, P., Nee, M., Langlais, P.-C., & Yamshchikov, I. P. (2025). [What the HellaSwag? On the Validity of Common-Sense Reasoning Benchmarks](https://arxiv.org/abs/2504.07825). [arXiv:2504.07825](https://arxiv.org/abs/2504.07825). [PDF](/sources/0d0f57129a2ce4bb6104c39c80966d31.bin).
- <span id="clark-2019"></span>Clark, L. A., & Watson, D. (2019). [Constructing Validity: New Developments in Creating Objective Measuring Instruments](https://doi.org/10.1037/pas0000626). Psychological Assessment, 31(12). [doi:10.1037/pas0000626](https://doi.org/10.1037/pas0000626). [PDF](/sources/7fc85943e4bd06680a1aaf4f357404b6.bin).
- <span id="cronbach-1955"></span>Cronbach, L. J., & Meehl, P. E. (1955). [Construct validity in psychological tests](https://doi.org/10.1037/h0040957). Psychological Bulletin, 52(4), 281-302. [doi:10.1037/h0040957](https://doi.org/10.1037/h0040957).
- <span id="cui-2026"></span>Cui, D., Jiang, S., Wang, K., et al. (2026). *Measuring the Unmeasurable: Unveiling Latent Cognitive Capabilities of LLM*. AAAI-26. [PDF](/sources/c0787e6b002b3193a564d0d985b75f62.bin).
- <span id="frank-2025"></span>Frank, M. C., Braginsky, M., Cachia, J., Coles, N. A., Hardwicke, T. E., Hawkins, R. D., Mathur, M. B., & Williams, R. (2025). [Experimentology: An Open Science Approach to Experimental Psychology Methods](https://experimentology.io/). Stanford University. [doi:10.25936/3JP6-5M50](https://doi.org/10.25936/3JP6-5M50).
- <span id="freiesleben-2026"></span>Freiesleben, T. (2026). [Establishing Construct Validity in LLM Capability Benchmarks Requires Nomological Networks](https://arxiv.org/abs/2603.15121). [arXiv:2603.15121](https://arxiv.org/abs/2603.15121). [PDF](/sources/c84d75800beb21af8a1cc54b8f79c168.bin).
- <span id="harding-2024"></span>Harding, J., & Sharadin, N. (2024). [What is it for a Machine Learning Model to Have a Capability?](https://arxiv.org/abs/2405.08989). [Harding and Sharadin 2024](/sources/551b0d581f7bef7189f61c63ef841669.bin) ([arXiv:2405.08989](https://arxiv.org/abs/2405.08989)). [doi:10.1086/732153](https://doi.org/10.1086/732153).
- <span id="kane-2013"></span>Kane, M. T. (2013). [Validating the Interpretations and Uses of Test Scores](https://doi.org/10.1111/jedm.12000). Journal of Educational Measurement, 50(1), 1-73. [doi:10.1111/jedm.12000](https://doi.org/10.1111/jedm.12000).
- <span id="kearns-2025"></span>Kearns, R. O. (2025). [Quantifying construct validity in large language model evaluations](https://arxiv.org/abs/2602.15532). MSc thesis, University of Oxford. [arXiv:2602.15532](https://arxiv.org/abs/2602.15532). [PDF](/sources/b905bdbeb5794014d45a8888fc9b85bd.bin).
- <span id="lambert-2023"></span>Lambert, L. S., & Newman, D. A. (2023). [Construct Development and Validation in Three Practical Steps: Recommendations for Reviewers, Editors, and Authors](https://doi.org/10.1177/10944281221115374). Organizational Research Methods, 26(4). [doi:10.1177/10944281221115374](https://doi.org/10.1177/10944281221115374). [PDF](/sources/49b689d6cd563df789695944f06ff04c.bin).
- <span id="messick-1989"></span>Messick, S. (1989). [Meaning and Values in Test Validation: The Science and Ethics of Assessment](https://doi.org/10.3102/0013189X018002005). Educational Researcher, 18(2), 5-11. [doi:10.3102/0013189X018002005](https://doi.org/10.3102/0013189X018002005).
- <span id="pita-2026"></span>Pita, M. (2026). [Correct codes for the wrong reasons? Validating LLMs as measurement instruments for theoretical constructs](https://arxiv.org/abs/2606.28574). [arXiv:2606.28574](https://arxiv.org/abs/2606.28574). [PDF](/sources/e927379435f1073f97f490f01b8bffcf.bin).
- <span id="reynolds-2026"></span>Reynolds, B. (2026). [When benchmark inferences do not compose: Projectibility in AI evaluation](https://arxiv.org/abs/2607.26159). [arXiv:2607.26159](https://arxiv.org/abs/2607.26159). [PDF](/sources/f31a48720f6829630133d42608c798d0.bin).
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063). [PDF](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin).
- <span id="zhou-2026"></span>Zhou, L., Pacchiardi, L., Martínez-Plumed, F., et al. (2026). [General scales unlock AI evaluation with explanatory and predictive power](https://doi.org/10.1038/s41586-026-10303-2). Nature, 652. [doi:10.1038/s41586-026-10303-2](https://doi.org/10.1038/s41586-026-10303-2). [Open access](https://pmc.ncbi.nlm.nih.gov/articles/PMC13043289/). [PDF](/sources/76e02efd0fb2f02796388644a91327d0.bin).
