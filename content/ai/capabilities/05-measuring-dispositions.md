---
draft: false
toc: true
title: "Measuring Dispositions"
aliases:
  - "/ai/capabilities/04-dispositions-as-response-profiles/"
description: "How Voudouris and colleagues propose measuring dispositions, illustrated with addition problems. How to distinguish item variation, repeated runs and scoring error."
weight: "50"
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


Specify which system the measurement describes. A model answering unaided and a product that can call a calculator are different subjects of measurement. If the user needs a correct total, the product's answer counts. To study the model's unaided arithmetic, disable tools and hold the model version, prompt format and sampling settings fixed. ([Voudouris et al. 2026](#voudouris-2026), §5.1)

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


A **response profile** shows how the probability of success changes across task conditions for a fixed system. In this example the two conditions are sums with and without a carry.

| Expression | Meaning for the example |
| --- | --- |
| \(P(M \mid C)\) | The probability of a correct sum \(M\) given the stated conditions \(C\). |
| \(p(v \mid \pi,\theta)\) | The probability of behavior \(v\) given contextual features \(\pi\) and system properties \(\theta\). ([Voudouris et al. 2026](#voudouris-2026), §2.2) |
| \(f_S(\pi)\) | The probability of success across task demands for a fixed system \(S\). |

An observed difference between existing item groups is a starting point. Interpreting it as the effect of changing the task requires a design that rules out plausible competing explanations.

## Evidence from other measurement research


Other research examines how the test itself affects the results. A review of experimental methods from psychology discusses which methods can be adapted to LLMs and the limits of that analogy. ([Hagendorff et al. 2026](#hagendorff-2026))

### Repetition, judges, and measurement error


Step 4 says to repeat. Repetition matters because an estimate of \(\hat p(v \mid \pi, \theta)\) usually passes through two random processes: the system's own sampling, and often an LLM judge that scores the output. Both add variance, and neither is the disposition.

**Generalizability theory** (G-theory) from psychometrics does the bookkeeping. A G-study splits score variance into facets such as items, runs, judges, and prompts; a D-study then works out how many observations of each facet a target reliability needs. ([Monteiro et al. 2019](#monteiro-2019)) For \(N\) items, \(R\) runs per item, and \(J\) judge calls per output, with independent random effects,

\[Y_{irj} = \mu + a_i + b_{ir} + \epsilon_{irj}, \qquad \operatorname{Var}(\bar Y) = \frac{\sigma^2_{\text{item}}}{N} + \frac{\sigma^2_{\text{run}}}{NR} + \frac{\sigma^2_{\text{judge}}}{NRJ}.\]

More judge calls shrink only the last term; more items shrink all three.

Both kinds of variance turn out to be large:

- **Runs.** Alvarado Gonzalez et al. re-ran eight models three times on a math benchmark: in 10 of 12 slices a single run inverted at least one pairwise ranking relative to the three-run majority, and a second run removed about 83% of these inversions. ([Alvarado Gonzalez et al. 2025](#alvarado-gonzalez-2025)) τ-bench's pass^k, the chance that all \(k\) independent trials of a task succeed, reports reliability directly instead of averaging it away. ([Yao et al. 2024](#yao-2024))
- **Judges.** LLM judges give different scores to the same output across runs. ([Haldar and Hockenmaier 2025](#haldar-2025)) In 50 identical repetitions, pairwise preferences flipped 13.6% of the time on average; a majority vote needed 11 trials to recover the 50-trial verdict with 95% probability, 15 for high-variance questions, and deterministic decoding reduced the flips without removing them. ([Yagubyan 2026](#yagubyan-2026))
- **Judge model and prompt.** Messing's total evaluation error framework adds the variance from judge-model choice and prompt phrasing, which the usual standard errors leave out; in his applications the naive standard errors were 53 to 70% too small, and the gap grows with more data. ([Messing 2026](#messing-2026)) CyclicJudge decomposes benchmark variance into scenario, generation, judge, and residual parts, and assigns judges round-robin, which cancels the judges' average offsets at the cost of a single judge. ([Zhu et al. 2026](#zhu-2026)) A fully crossed G-study of LLM annotators found item difficulty dominant (66.5 to 88.5% of variance), the item-by-evaluator interaction the main nuisance, and temperature contributing almost nothing. ([Liu 2026](#liu-2026))
- **Judge bias.** A judge with imperfect sensitivity and specificity biases the score. Lee et al. correct it with a human-labeled calibration set and build confidence intervals that include the uncertainty of both sets. ([Lee et al. 2026](#lee-2026))

Three points connect this to dispositions:

1. **Reliability is not validity.** In Kumar et al.'s audit, verdicts changed across identical replications even at temperature zero, and the most consistent judge was consistent because it repeated wrong verdicts: it agreed with ground truth 51% of the time. ([Kumar et al. 2026](#kumar-2026)) Whether a stable score measures the intended property is the question of [construct validity]({{< ref "ai/capabilities/04-accounts-of-construct-validity" >}}).
2. **Systematic error can persist across runs.** For a binary decision, if independent runs have the same probability of being correct and that probability is below one half, a majority vote becomes increasingly likely to be wrong as the number of runs grows.
3. **Irrelevant context is a facet too.** Meaning-preserving changes to prompt format moved few-shot accuracy by up to 76 points for one model, and Sclar et al. recommend reporting the range across plausible formats. ([Sclar et al. 2024](#sclar-2024)) CheckList turns such expectations into invariance tests. ([Ribeiro et al. 2021](#ribeiro-2021)) Task design is a facet in the same way: when seven LLMs labeled 3,000 tweets for offensive language and hate speech, repeating one model and design agreed almost perfectly (median Fleiss' κ 0.91), changing the design for the same tweets lowered agreement (median Cohen's κ 0.76), and design and model choice inflated the variance of the estimated prevalence by factors of about 77 to 111 over sampling variance alone; confidence scores did not reveal the problem. Reiter et al. call this instrument uncertainty and note that it can be measured only by comparing defensible designs. ([Reiter et al. 2026](#reiter-2026)) When the claim assumes that wording should make little difference, test that assumption by varying the wording. ([Voudouris et al. 2026](#voudouris-2026), §2.3)

## What the measurement leaves open


The example distinguishes three questions. The table answers only the first.

| Question | Evidence needed |
| --- | --- |
| Did accuracy differ between the two groups of sums? | The scored runs and the item groups. |
| Did the need to carry cause the difference? | A controlled comparison that separates carrying from other changes. |
| Did a particular internal computation fail? | Evidence that distinguishes competing accounts of how the model produced the answers. |

A further question concerns the interpretation of the entire experiment. Even a well established effect of carrying leaves open whether this test measures reasoning, learned arithmetic routines or something else. See [the three accounts of construct validity]({{< ref "ai/capabilities/04-accounts-of-construct-validity" >}}) and [the proposed comparison of profiles and aggregate scores]({{< ref "ai/capabilities/06-dispositional-measurement-and-construct-validity" >}}).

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


- <span id="alvarado-gonzalez-2025"></span>Alvarado Gonzalez, M. A., Bruno Hernandez, M., Peñaloza Perez, M. A., Lopez Orozco, B., Cruz Soto, J. T., & Malagon, S. (2025). [Do Repetitions Matter? Strengthening Reliability in LLM Evaluations](https://arxiv.org/abs/2509.24086). [arXiv:2509.24086](https://arxiv.org/abs/2509.24086). [PDF](/sources/ffa6d3c57514f5aceb6a48f5eb832f0d.bin).
- <span id="hagendorff-2026"></span>Hagendorff, T., Dasgupta, I., Binz, M., Chan, S. C. Y., Lampinen, A., Wang, J. X., Akata, Z., & Schulz, E. (2026). [Machine psychology for language models](https://www.science.org/doi/10.1126/sciadv.aec1912). Science Advances, 12, eaec1912. [doi:10.1126/sciadv.aec1912](https://doi.org/10.1126/sciadv.aec1912). [PDF](/sources/a9d9effeb4e4d363408a7d7bdde27279.bin).
- <span id="haldar-2025"></span>Haldar, R., & Hockenmaier, J. (2025). [Rating Roulette: Self-Inconsistency in LLM-As-A-Judge Frameworks](https://aclanthology.org/2025.findings-emnlp.1361/). Findings of EMNLP 2025. [doi:10.18653/v1/2025.findings-emnlp.1361](https://doi.org/10.18653/v1/2025.findings-emnlp.1361). [PDF](/sources/236dfd4849d537c380c541c6392fa03f.bin).
- <span id="kumar-2026"></span>Kumar, V., Rathore, D., & Moitra, A. (2026). [All Verdicts are Not Equal: Rethinking LLM Judge Reliability](https://aclanthology.org/2026.aacl-long.207/). AACL 2026. [PDF](/sources/2cbfe339ae072fc34e5e0346e82ff34f.bin).
- <span id="lee-2026"></span>Lee, C., Zeng, T., Jeong, J., Sohn, J.-y., & Lee, K. (2026). [How to Correctly Report LLM-as-a-Judge Evaluations](https://proceedings.mlr.press/v306/lee26bl.html). ICML 2026, PMLR 306. [PDF](/sources/078a50a952607292925e9ee2078b7d26.bin).
- <span id="liu-2026"></span>Liu, J. (2026). [Generalizability Theory for LLM-as-Evaluator Reliability: Univariate and Multivariate Variance Decomposition Across Models, Prompts, and Temperatures in Text Classification](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6432598). SSRN. [PDF](/sources/ead588d427058f6c1d1b411a512c3a59.bin).
- <span id="messing-2026"></span>Messing, S. (2026). [Hidden Measurement Error in LLM Pipelines Distorts Annotation, Evaluation, and Benchmarking](https://arxiv.org/abs/2604.11581). [arXiv:2604.11581](https://arxiv.org/abs/2604.11581). [PDF](/sources/8a88fb84bb6055ec04945c8b9f80ade3.bin); [supplementary information](https://solomonmg.github.io/pdf/totalevalerror_si.pdf), [PDF](/sources/d3eb1caab8609ddb6fa8a702216098f2.bin).
- <span id="monteiro-2019"></span>Monteiro, S., Sullivan, G. M., & Chan, T. M. (2019). [Generalizability Theory Made Simple(r): An Introductory Primer to G-Studies](https://pmc.ncbi.nlm.nih.gov/articles/PMC6699529/). Journal of Graduate Medical Education, 11(4), 365-370. [doi:10.4300/JGME-D-19-00464.1](https://doi.org/10.4300/JGME-D-19-00464.1). [PDF](/sources/d119ee7ada4fe40fe7fd57ddc8f164ad.bin).
- <span id="reiter-2026"></span>Reiter, T., Kern, C., Miasnikov, F., Nikolenko, S., Chew, R., Eckman, S., & Kreuter, F. (2026). [Reliable but Design-Sensitive: Instrument Uncertainty in LLM Annotation](https://aclanthology.org/2026.uncertainlp-main.20/). Proceedings of the Third Workshop on Uncertainty-Aware NLP (UncertaiNLP), 312-327. [PDF](/sources/11cd9e0d242e71b28bbd96096a633863.bin).
- <span id="ribeiro-2021"></span>Ribeiro, M. T., Wu, T., Guestrin, C., & Singh, S. (2021). [Beyond Accuracy: Behavioral Testing of NLP Models with CheckList (Extended Abstract)](https://www.ijcai.org/proceedings/2021/659). IJCAI-21. [PDF](/sources/06cae6e0a3de18ca0d28df0cc7eecf7f.bin).
- <span id="sclar-2024"></span>Sclar, M., Choi, Y., Tsvetkov, Y., & Suhr, A. (2024). [Quantifying Language Models' Sensitivity to Spurious Features in Prompt Design or: How I learned to start worrying about prompt formatting](https://proceedings.iclr.cc/paper_files/paper/2024/hash/6c0e99d736da621403018ca7b32b1a4d-Abstract-Conference.html). ICLR 2024. [PDF](/sources/0ca7e350521a889aaffacbcf6adfb8ef.bin).
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063). [PDF](/sources/a7b1db57e43f6200e8de28a3f4e6e12d.bin).
- <span id="yagubyan-2026"></span>Yagubyan, A. (2026). [The Coin Flip Judge? Reliability and Bias in LLM-as-a-Judge Evaluation](https://arxiv.org/abs/2606.13685). [arXiv:2606.13685](https://arxiv.org/abs/2606.13685). [PDF](/sources/46a3d9b52dedd43b9c06db45c2292258.bin).
- <span id="yao-2024"></span>Yao, S., Shinn, N., Razavi, P., & Narasimhan, K. (2024). [τ-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains](https://arxiv.org/abs/2406.12045). [arXiv:2406.12045](https://arxiv.org/abs/2406.12045). [PDF](/sources/271cbb826296fcfb4c240f8c381566ad.bin).
- <span id="zhu-2026"></span>Zhu, Z., Tieleman, O., Bukhtiyarov, A., & Chen, J. (2026). [CyclicJudge: Mitigating Judge Bias Efficiently in LLM-based Evaluation](https://arxiv.org/abs/2603.01865). [arXiv:2603.01865](https://arxiv.org/abs/2603.01865). [PDF](/sources/7676341699833817993e23e09d897317.bin).
