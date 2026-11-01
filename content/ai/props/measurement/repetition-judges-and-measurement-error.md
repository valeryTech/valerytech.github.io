---
draft: false
toc: true
title: "Repetition, Judges and Measurement Error"
description: "How much of a measured success rate belongs to the AI system, and how much to the sampled cases, the runs and the judge that scored them. Each kind of repetition supports a different inference: more cases help show whether a result transfers, fresh runs show variation within a case, and repeated judgments show only whether the judge reproduces its verdict. Repeating a judge can make an estimate more precise without removing the judge's bias, so its sensitivity and specificity have to be checked against independent assessments. Generalizability theory separates the sources of variation, and a simplified variance model shows how to divide an evaluation budget between runs and judgments. Findings from studies of repeated runs, LLM judges and prompt formats illustrate the distinctions, and nine statistics are listed to report when a claim concerns reliability."
weight: "30"
linkTitle: "Measurement Error"
---

Suppose a review agent identifies a known defect in 80% of its reviews, and the judge that scores those reviews reports a pass rate of 73%. Nothing is wrong with the arithmetic. The judge misses some real detections and passes a few reviews that found nothing. **How much of a measured result belongs to the system, and how much to the cases we sampled, the runs we happened to get and the judge that scored them?**

[Measuring dispositions]({{< ref "ai/props/measurement/measuring-dispositions" >}}) describes what to vary in order to estimate how a system's behavior depends on conditions. This note is about the error in those estimates.

Other research examines how the test itself affects the results. A review of experimental methods from psychology discusses which methods can be adapted to LLMs and the limits of that analogy. ([Hagendorff et al. 2026](#hagendorff-2026))

## The reliability of the evaluation


Three questions are easy to run together. The examples come from [a code review workflow]({{< ref "ai/props/cases/engineering-reliable-ai-systems" >}}).

| Question | Example |
| --- | --- |
| System reliability | Would the workflow prevent approval of a defective revision? |
| Measurement reliability | Would comparable evaluations give similar estimates of that prevention rate? |
| Validity | Does the recorded result tell us whether the workflow actually prevented approval? |

A grader could label every warning correctly while the product allows users to merge despite the warning. We could measure the warning rate very precisely and still have no evidence about enforcement. To answer the product question, inspect the approval record for the same revision. See [repeated executions, repeated judgments and scoring error](#what-to-repeat-and-what-to-infer).

## Repetition, judges, and measurement error


Consider the mean grade across a sample of tasks. To understand why it varies, we have to separate which items we sampled, what the system produced on each run and how the judge scored each saved output. Repeating a judgment tells us little about how the agent would behave on a new task.

**Generalizability theory** separates sources of variation such as items, runs, prompts and judges. A generalizability study estimates their contributions. A decision study uses those estimates to compare measurement designs. ([Monteiro et al. 2019](#monteiro-2019))

Here is a simplified model for a balanced design. Use \(N\) independently sampled items, \(R\) runs per item and \(J\) calls to a fixed judge configuration per saved output. Let \(Y_{irj}\) be a score. Assume independent, zero-mean random effects for the item, the run within an item and the judgment within a run, each with its own variance.

\[Y_{irj} = \mu + a_i + b_{ir} + \epsilon_{irj}, \qquad \operatorname{Var}(\bar Y) = \frac{\sigma^2_{\text{item}}}{N} + \frac{\sigma^2_{\text{run}}}{NR} + \frac{\sigma^2_{\text{judge}}}{NRJ}.\]

This expression describes uncertainty in the mean grade under those assumptions. If the target is the mean for exactly these fixed items, there is no uncertainty about which items were selected for that target. If we vary judge models or prompts, retain their identities and investigate their effects and interactions with the items. Three different judges who grade the same outputs can each have a persistent preference.

Several studies illustrate the differences.

- **Runs.** In a study of eight models on a math benchmark, one run reversed at least one pairwise ranking in 10 of 12 slices relative to a three-run majority. A second run removed about 83% of those reversals. ([Alvarado Gonzalez et al. 2025](#alvarado-gonzalez-2025))
- **Judges.** LLM judges give different scores to the same output across runs. ([Haldar and Hockenmaier 2025](#haldar-2025)) In 50 identical repetitions, pairwise preferences flipped 13.6% of the time on average; a majority vote needed 11 trials to recover the 50-trial verdict with 95% probability, 15 for high-variance questions, and deterministic decoding reduced the flips without removing them. ([Yagubyan 2026](#yagubyan-2026))
- **Judge model and prompt.** Messing's total evaluation error framework adds the variance from judge-model choice and prompt phrasing, which the usual standard errors leave out; in his applications the naive standard errors were 53 to 70% too small, and the gap grows with more data. ([Messing 2026](#messing-2026)) CyclicJudge decomposes benchmark variance into scenario, generation, judge, and residual parts, and assigns judges round-robin, which cancels the judges' average offsets at the cost of a single judge. ([Zhu et al. 2026](#zhu-2026)) A fully crossed G-study of LLM annotators found item difficulty dominant (66.5 to 88.5% of variance), the item-by-evaluator interaction the main nuisance, and temperature contributing almost nothing. ([Liu 2026](#liu-2026))
- **Judge bias.** A judge with imperfect sensitivity and specificity biases the score. Lee et al. correct it with a human-labeled calibration set and build confidence intervals that include the uncertainty of both sets. ([Lee et al. 2026](#lee-2026))

Three points connect this to dispositions:

1. **Reliability is not validity.** In Kumar et al.'s audit, verdicts changed across identical replications even at temperature zero, and the most consistent judge was consistent because it repeated wrong verdicts: it agreed with ground truth 51% of the time. ([Kumar et al. 2026](#kumar-2026)) Whether a stable score measures the intended property is the question of [construct validity]({{< ref "ai/props/measurement/accounts-of-construct-validity" >}}).
2. **Systematic error can persist across runs.** For a binary decision, if independent runs have the same probability of being correct and that probability is below one half, a majority vote becomes increasingly likely to be wrong as the number of runs grows.
3. **Irrelevant context is a facet too.** Meaning-preserving changes to prompt format moved few-shot accuracy by up to 76 points for one model, and Sclar et al. recommend reporting the range across plausible formats. ([Sclar et al. 2024](#sclar-2024)) CheckList turns such expectations into invariance tests. ([Ribeiro et al. 2021](#ribeiro-2021)) Task design is a facet in the same way: when seven LLMs labeled 3,000 tweets for offensive language and hate speech, repeating one model and design agreed almost perfectly (median Fleiss' κ 0.91), changing the design for the same tweets lowered agreement (median Cohen's κ 0.76), and design and model choice inflated the variance of the estimated prevalence by factors of about 77 to 111 over sampling variance alone; confidence scores did not reveal the problem. Reiter et al. call this instrument uncertainty and note that it can be measured only by comparing defensible designs. ([Reiter et al. 2026](#reiter-2026)) When the claim assumes that wording should make little difference, test that assumption by varying the wording. ([Voudouris et al. 2026](#voudouris-2026), §2.3)

## What to repeat and what to infer


The following examples are our application of these distinctions. Start with the decision the measurements should inform.

| Question | Observation to add | What it helps estimate |
| --- | --- | --- |
| Will the result transfer to other cases? | More independently sampled cases from the intended population | Variation across items and how often each type of case occurs |
| Does the agent miss the same defect repeatedly? | Fresh runs on each fixed case | Variation within the case |
| Will the same judge reproduce its verdict? | New judgments of a saved output with the same judge and prompt | Variation across calls to that judge |
| Would changing the instrument change the conclusion? | Matched judgments using other defensible judges, prompts or rubrics | Dependence on the instrument |
| Does the judge detect actual errors? | Independent reference judgments on both successes and failures | Sensitivity, specificity and systematic errors |

### At least one success or every trial


The \(\mathrm{pass}^k\) measure asks whether all \(k\) trials of a task succeed. ([Yao et al. 2024](#yao-2024)) For independent runs with the same probability \(p\) on a fixed task, the probability of success on all runs is \(p^k\). The probability of at least one success, often called pass@k, is \(1-(1-p)^k\).

If \(p=0.9\), five runs give a 99.999% chance of at least one success and a 59.049% chance of five successes. A user who needs one correct fix benefits from retries only if the workflow can identify and deliver a correct fix. A service required to handle every request faces a different test. Specify [what stays fixed and what changes between trials]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#when-two-systems-have-the-same-average) before interpreting either number. A retry that uses feedback from the previous failure may change the success probability.

### How judge error changes a success rate


Suppose a judge marks a review as a pass if it identifies a known defect. Let \(p\) be the probability that the review really identifies it, \(s\) the probability of a passing grade when it does (sensitivity), and \(t\) the probability of a failing grade when it does not (specificity). Conditioning on the two possible outcomes gives

\[P(\text{judge passes review}) = ps + (1-p)(1-t).\]

With \(p=0.8\), \(s=0.9\) and \(t=0.95\), the expected pass rate is 73%. Repeating the same judge can give a more precise estimate of that 73%. To estimate actual detection, check the judge against independent assessments. Test whether its error rates change with the review's length, wording or experimental condition. A judge that favors a confident explanation can make a change in writing style look like better detection. ([Lee et al. 2026](#lee-2026))

### How to allocate an evaluation budget


One illustrative pilot uses 100 cases, five runs per case and three judge models making three judgments per output. That produces 500 outputs and 4,500 judgments. The counts illustrate the cost of this design. They establish no minimum sample size. Keep case, system version, run, output, judge, prompt version and judgment identifiers so that a saved output can be graded again. Pair system versions on the same cases.

For a fixed set of cases and one judge configuration, the simplified variance model gives a way to compare more runs with more judgments. Let \(c_r\) be the cost of one system run and \(c_j\) the cost of one judgment. With budget \(B=NR(c_r+Jc_j)\) and positive costs and variances, the part of the variance we can change is \((\sigma^2_{\text{run}}+\sigma^2_{\text{judge}}/J)(c_r+Jc_j)/B\). Minimizing this expression over continuous \(J\) gives

\[J^*=\sqrt{\frac{c_r\,\sigma^2_{\text{judge}}}{c_j\,\sigma^2_{\text{run}}}}.\]

If one run costs ten times as much as a judgment and the judge variance is twice the run variance, the result is \(\sqrt{20}\approx4.47\). Compare feasible integer designs around four and five, with at least one judgment per output. Revisit the estimate after the pilot. Shared errors, systematic bias, a need for more independent cases or a decision about rare failures can change what is worth paying for.

## Statistics to report on reliability


These are the quantities we report when a claim concerns reliability. The list holds under either [reading of reliability]({{< ref "ai/props/concepts/is-reliability-a-disposition" >}}#two-readings).

1. The overall success rate across all eligible cases, with uncertainty intervals and the case mix stated explicitly.
2. Per-case pass probabilities from repeated runs, plus the shares of cases that always pass, always fail or vary across runs.
3. The variance-components split between run-to-run variation within cases and variation across cases, adjusted for finite-repeat sampling noise and judge variance.
4. For the \(k\) named by the requirement, the observed share of cases passing all \(k\) runs (\(\mathrm{pass}^k\)) alongside \(\hat p^k\) to check run independence, and the share passing at least once where verified retries are permitted.
5. Conditional rates across declared task demands and cues, highlighting the worst supported condition.
6. For operational sequences over time, the observed probability of a failure-free exposure compared against what independent failures at the same marginal rate would produce.
7. Evaluator sensitivity, specificity and repeat-grading disagreement so judge error is not misread as system unreliability.
8. Distinct output counts per case under an explicit output-equivalence rule (consistency apart from correctness).
9. Failure distributions by category, and for graded outcomes the full grade distribution per case together with [the threshold cut named by the requirement]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#when-an-outcome-is-more-than-pass-or-fail).

Our reliability notes illustrate several of these quantities. Items 2, 3 and 8 and the independence check in item 4 come from [the analysis of repeated-run series]({{< ref "ai/props/concepts/is-reliability-a-disposition" >}}#what-a-series-shows-that-one-run-cannot). See [what to repeat and what to infer](#what-to-repeat-and-what-to-infer) for choosing run and judge repetitions within a budget.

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
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063). [PDF](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin).
- <span id="yagubyan-2026"></span>Yagubyan, A. (2026). [The Coin Flip Judge? Reliability and Bias in LLM-as-a-Judge Evaluation](https://arxiv.org/abs/2606.13685). [arXiv:2606.13685](https://arxiv.org/abs/2606.13685). [PDF](/sources/46a3d9b52dedd43b9c06db45c2292258.bin).
- <span id="yao-2024"></span>Yao, S., Shinn, N., Razavi, P., & Narasimhan, K. (2024). [τ-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains](https://arxiv.org/abs/2406.12045). [arXiv:2406.12045](https://arxiv.org/abs/2406.12045). [PDF](/sources/271cbb826296fcfb4c240f8c381566ad.bin).
- <span id="zhu-2026"></span>Zhu, Z., Tieleman, O., Bukhtiyarov, A., & Chen, J. (2026). [CyclicJudge: Mitigating Judge Bias Efficiently in LLM-based Evaluation](https://arxiv.org/abs/2603.01865). [arXiv:2603.01865](https://arxiv.org/abs/2603.01865). [PDF](/sources/7676341699833817993e23e09d897317.bin).
