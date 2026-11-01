---
draft: false
toc: true
title: "Is Reliability a Disposition?"
description: "AI reliability can be read as an evaluation against a requirement or as a disposition, a property a system can have even if it never shows in its behavior. On the second reading it would show in a series of uses without failure, and it follows from the success rate of single uses and any dependence among them. The answer differs by level. On a fixed input or a fixed test protocol the second reading fits, because the probability of passing belongs to the specified system. In live use the first fits, because the figure also depends on which inputs users submit and on external services. Repeated runs matter because a system that fails on some runs of every case and one that always fails on the same cases can have the same average and need opposite remedies. Neither reading makes reliability a third basic kind beside capability and propensity. One question stays open: whether treating the system together with its deployment as the bearer of a disposition would change anything we do."
linkTitle: "Is Reliability a Disposition?"
---

Two review agents each detect a known defect in about 80% of cases when we run every case once. We run every case five times. The first agent detects the defect on some runs of every case. The second detects it on every run of 80 cases and on no run of the other 20. Which agent is more reliable, and what kind of property are we comparing?

**Is reliability an evaluation of how a system behaves over an exposure against a requirement, or is it a disposition of its own whose manifestation is a series of uses without failure?** Both levels of reliability come in degrees before we apply a threshold, so the choice between the two readings turns on what owns the variation. Our answer [assigns one reading to each level](#one-reading-for-each-level): the second on a [fixed input]({{< ref "ai/props/conceptualizing-reliability-in-ai-systems" >}}#reliability-on-a-fixed-input-and-reliability-in-use) or a fixed test protocol, and the first in live use. One narrower question about live use [stays open](#what-would-help-us-decide-the-remaining-question).

All numerical examples are hypothetical. The comparison of the two readings is our synthesis.

## Where the question comes from


Our note on reliability argues that reliability introduces no third basic kind of behavioral disposition beside capability and propensity. It sets out [four differences between a reliability claim and a capability ascription]({{< ref "ai/props/conceptualizing-reliability-in-ai-systems" >}}#where-a-reliability-claim-departs-from-a-capability-ascription): the operating conditions, the inclusion of non-attempts, the series unit and the requirement's threshold.

An engine can be reliable while switched off. We are making a claim about how it would perform if used. This gives reliability a dispositional interpretation, even if we can account for its performance entirely through properties of its parts and their arrangement.

In ordinary language we could describe a reliable reviewer as having a tendency to get reviews right. Our narrower use of *propensity* directs attention to the behavior the reviewer selects as cues change. We can ask all of the following questions about the same agent reviewing the same kind of code.

| Concept | Question about the reviewer |
| --- | --- |
| Capability | Can it detect a race condition as the relevant operations spread across more functions? |
| Propensity | Does it follow a senior developer's verdict more often than a junior developer's when both give the same evidence? |
| Reliability | In a day of assigned reviews, how likely is the agent to report every critical race within the deadline? |
| Consistency | Does it give the same verdict on repeated reviews from the same starting state? |
| Robustness | Does detection hold up when we reformat the code without changing its meaning or readability? |
| Predictability | Can we identify, before approval, the cases in which a review is likely to fail? |
| Recoverability | Can the agent correct its earlier verdict when a failing test arrives? How long does that take? |

Two observations reopen the dispositional question.

- **A reliability claim concerns a series.** One run cannot establish that a system is reliable. The claim covers repeated runs of a case, many distinct cases or a period of service.
- **The property is a potential.** A system possesses whatever degree of reliability it has before we run any series, much as a glass is fragile before anyone drops it. The series we observe is evidence for that potential.

In philosophical accounts such as Manley and Wasserman's proportional analysis, each fully specified case settles what happens, so degrees of a disposition come solely from varying across different cases. ([Manley and Wasserman 2008](#manley-2008)) Systems built on language models add a second source of variation: even with the input, configuration and recorded starting state held fixed, repeated runs can differ because of stochastic decoding or unrecorded variation in how the model is served. That creates a series even on a single input, alongside series across cases and series across operational time.

Three terms keep these series distinct. A **run** is one execution of the specified system. An **attempt** means the system tried to perform the task rather than refusing, abstaining or producing unreadable output, matching the usage in our capability notes. An **exposure** is the amount of use a reliability claim covers, such as one review, five runs of the same patch, ten requests in a day or a month of service. An exposure of more than one operation is a series.

## What a series shows that one run cannot


Take 100 defective patches and the two review agents from the opening.

| | Agent A | Agent B |
| --- | ---: | ---: |
| Probability of detection on each case | 0.8 on every case | 1.0 on 80 cases and 0 on 20 cases |
| Expected detections with one run per case | 80 of 100 | 80 of 100 |
| All five runs of a case succeed | 32.8% | 80% |
| At least one of five runs succeeds | 99.97% | 80% |

For A the two five-run probabilities are \(0.8^5\) and \(1-0.2^5\), assuming repeated runs of a case are conditionally independent. For B the case itself settles every run. Requiring every trial to succeed follows the \(\mathrm{pass}^k\) measure. ([Yao et al. 2024](#yao-2024))

Conditional independence across runs of a fixed input is an empirical assumption rather than a guarantee. Fresh random sampling satisfies it; in a hosted service or tool-using workflow, provider batching, prompt caches, rate limits or shared external state can correlate consecutive runs of the exact same input. Comparing the observed share of cases passing all \(k\) runs against what independent trials would predict tests that assumption directly.

One run per case cannot separate the two agents. Repeated runs do, and they point to opposite remedies. Running A again helps whenever a developer or downstream test can recognize a valid defect report. Running B again changes nothing; improving B requires finding what distinguishes the 20 blind-spot cases.

The variance of a single run's binary outcome across the population of cases splits into two parts. Let \(p_i\) be the true probability of success on case \(i\) and \(\bar p\) its mean across cases.

\[\bar p(1-\bar p) = \overline{p_i(1-p_i)} + \mathrm{Var}(p_i)\]

The first term measures run-to-run variation within cases; the second measures case-to-case variation across the test set. Both agents have total variance \(0.8 \times 0.2 = 0.16\). For A all of it sits within cases; for B all of it sits between cases. In practice we observe sample pass rates \(\hat p_i\) over \(R\) runs per case rather than the true \(p_i\). With small \(R\), Binomial run noise inflates the naive sample variance among cases by \(\overline{p_i(1-p_i)}/R\) (for Agent A with \(R=5\), sample case rates have expected variance \(0.032\) even though true \(\mathrm{Var}(p_i)=0\)). Estimating the split accurately requires separating item variance from run and judge variance, as in [our note on measurement error]({{< ref "ai/props/repetition-judges-and-measurement-error" >}}#repetition-judges-and-measurement-error).

Rabanser and colleagues evaluate whether an agent consistently succeeds or fails across repeated executions of the same task, dividing reliability into consistency, robustness, predictability and safety and proposing twelve metrics designed to be independent of raw accuracy. ([Rabanser et al. 2026](#rabanser-2026), pp. 2-3) In our vocabulary, the per-case probabilities \(p_i\) belong to the [response profile]({{< ref "ai/props/conceptualizing-profiles-of-ai-system-behavior" >}}), estimated through repeated runs. Across heterogeneous cases, the series average \(\overline{p_i^k}\) tells us strictly more than the single-run average \(\bar p\) because \(\overline{p_i^k} \neq \bar p^k\) whenever \(p_i\) varies across cases (\(80\%\) versus \(32.8\%\)). Once the full per-case profile is known and runs are independent, \(\overline{p_i^k}\) follows from that profile. Where even the per-case profile falls short is when failures depend on one another across a sequence of operations.

### Three kinds of series


| Series | What stays fixed | What it shows |
| --- | --- | --- |
| Repeated runs of one case | The input, configuration and recorded starting state | Consistency, and with a criterion of success, reliability on that input |
| Many cases | The specified system and the declared conditions under study | How per-case success and consistency vary across cases and task demands |
| Use over time | The system operating in its deployment | Whether failures cluster, persist or cascade across consecutive operations |

Each series answers a different question. Consistency asks only whether repeated runs agree under a stated equivalence rule, without asking whether the agreed output is right: an agent that approves the same defective patch on every run is completely consistent and completely unreliable on that input. Adding a success criterion turns repeated runs of one case into [reliability on that input]({{< ref "ai/props/conceptualizing-reliability-in-ai-systems" >}}#reliability-on-a-fixed-input-and-reliability-in-use), giving both the single-run success probability and the joint probability across \(k\) runs. Notice too that raw outputs, pass-fail verdicts and ordered quality grades can each agree or diverge at different rates on the same runs.

## Two readings


In [our working definitions]({{< ref "ai/props/conceptualizing-reliability-in-ai-systems" >}}#our-working-definitions), reliability is a degree (the probability of fulfilling a required function without failure over an exposure under stated conditions) and a **reliability requirement** is the separate statement setting the acceptable threshold. Keeping degree and threshold distinct under both readings lets us compare what the two accounts actually disagree about.

### Reading 1. An evaluation of behavior in an operating context against a requirement


Under the first reading, *reliability* evaluates what a system delivers over an exposure in a stated deployment context against a required function. Its underlying behavioral basis consists of the system's capabilities and propensities together with how failures depend on one another and which conditions occur.

- **The outcome depends on more than the system.** Changing [the mix of requests that arrive]({{< ref "ai/props/conceptualizing-reliability-in-ai-systems" >}}#conditions-that-exist-and-conditions-that-occur) or the health of external services changes the failure rate over an exposure even when nothing in the system changed.
- **The required function sets the failure boundary.** The requirement defines which inputs are eligible, whether recovery within a deadline counts as success, which cut on a graded scale passes and what target rate is acceptable. ([Conceptualizing reliability]({{< ref "ai/props/conceptualizing-reliability-in-ai-systems" >}}#our-working-definitions))
- **With everything held fixed, no extra internal power appears.** Once the system's response profile and failure dependencies are stated, no further internal mechanism is needed to account for the figure.
- **It guards against reification.** Saying a service was unreliable summarizes where it fell short of required performance rather than explaining why its failures happened.

### Reading 2. A derived disposition whose manifestation is a series without failure


Under the second reading, *reliability* names a gradable disposition of a specified bearer (subject) under stated conditions, whose manifestation is performing the required function without failure throughout an exposure.

- **It has the marks of a disposition.** A system possesses that degree while idle, just as an engine can be reliable while switched off; the claim is counterfactual, comes in degrees and can be masked by external interference.
- **Its manifestation is distinct from a single success.** On Vetter's account, a disposition is individuated by its manifestation. ([Vetter 2015](#vetter-2015), ch. 3) "Fulfills the function throughout an exposure of \(k\) operations" is a different manifestation from "succeeds on this operation." See [the three accounts of dispositions]({{< ref "ai/props/accounts-of-dispositions" >}}#three-accounts-of-dispositions).
- **Engineering standards treat it as a property of the item.** Dependability standards define reliability as an item's ability to perform a required function without failure for a given interval under given conditions. ([IEC 2015](#iec-2015-dependability), 192-01-24)
- **It evaluates the sequence jointly.** Proportional accounts of dispositions already look across many cases, asking in what share of them the manifestation occurs. ([Manley and Wasserman 2008](#manley-2008)) That still takes cases one by one, whereas reliability asks for the joint outcome of an entire exposure.

Three qualifications keep this reading modest.

- **The disposition is derived.** A coin's tendency to land heads ten times in a row is distinct from its tendency to land heads once, and no extra causal power produces the run of ten. The series disposition follows from single-operation probabilities and any dependence among operations, just as Voudouris and colleagues treat thresholds, slopes and robustness as derived features of a response function. ([Voudouris et al. 2026](#voudouris-2026), §2.2, p. 7)
- **What a series adds depends on what varies.** On one fixed input with independent runs, the \(k\)-run probability \(p^k\) is fixed by the single-run probability \(p\). Across heterogeneous cases, repeated runs add information that a single-run average conceals because \(\overline{p_i^k}\) separates uniform stochastic noise from case-specific blind spots. Over operational time, a sequence adds information even beyond every per-case probability whenever failures cluster: [a service that fails on every request one day in ten]({{< ref "ai/props/conceptualizing-reliability-in-ai-systems" >}}#2-how-failures-occur-over-time-and-repeated-use) matches the per-request rate of random 10% failures while giving a very different chance of a failure-free day.
- **It introduces no third basic kind beside capability and propensity.** Capabilities and propensities differ in which features of the situation vary; reliability changes the unit of manifestation from one case to an exposure, so it applies across both.

| | One case at a time | A series taken together |
| --- | --- | --- |
| **Task demands vary** (capability) | How likely is detection as the racing operations spread across more functions? | How likely is the agent to detect every critical race across twenty multi-file reviews? |
| **Incentives vary** (propensity) | How likely is the agent to defer when told a senior engineer approved the patch? | How likely is the agent to complete twenty such reviews without deferring on a defective patch? |

## Where the readings agree and where they differ


Both readings rely on the same measurements, separate the estimated degree from the requirement's threshold, recognize that the arrival mix shapes live outcomes and reject treating reliability as a third basic disposition beside capability and propensity. The measurements are listed in [the statistics to report on reliability]({{< ref "ai/props/repetition-judges-and-measurement-error" >}}#statistics-to-report-on-reliability).

| Question | Reading 1 | Reading 2 |
| --- | --- | --- |
| What is the subject of the claim? | Delivered behavior across an exposure in a deployment, judged against a required function. | A gradable potential of a specified bearer under stated conditions, prior to any target threshold. |
| Is it a disposition? | It admits counterfactual statements without attributing a single disposition to the system alone. | Yes, as a derived disposition whose manifestation is a failure-free exposure. |
| Where does it sit in [our vocabulary]({{< ref "ai/props/conceptualizing-reliability-in-ai-systems" >}}#where-reliability-belongs-in-our-vocabulary)? | Among the engineering quality properties. | Derived from behavioral dispositions and summarized alongside consistency, sensitivity and robustness. |
| What is the main pitfall? | Treating reliability as historical bookkeeping and forgetting that claims about untested exposures are counterfactual. | Reification: mistaking "the system is unreliable" for a causal explanation of why it failed. |

## One reading for each level


A concrete record from an evaluation project helped settle how the two readings divide. In [the mixed case from Empirical]({{< ref "ai/props/cases/describing-the-empirical-evaluation-in-dispositional-terms" >}}#what-does-a-mixed-case-show), one fixed ledger input was executed twelve times under identical recorded settings, succeeding nine times and failing three times in two distinct ways. (Those records were edited to test the analysis pipeline, so they illustrate the structure of the measurement rather than a finding about a model.) Nine successes in twelve runs estimates a property of that specified system on that input before any workload mix exists and before we apply the project's 0.8 pass-rate gate.

- **On a fixed input (or a fixed multi-turn test protocol), Reading 2 fits.** No external arrival distribution enters. The specified system owns the probability of passing one run or \(k\) runs on that input, and we can still compare that derived degree against a per-case gate afterward.
- **In live use, Reading 1 fits.** Reliability over a day or a month of service depends jointly on the system, on which inputs users submit and on external dependencies such as network and tool availability, judged against a product requirement. Because shifting the user workload changes the figure while the system stays identical, reliability in use is not a disposition of the system alone.
- **The warning against reification holds at both levels.** Nine passes in twelve runs tells us how often the system succeeded on that input, not whether its three misses came from date validation, boundary comparison or output formatting.

## What would help us decide the remaining question


One question about stateful systems needed untangling before we could state what truly remains open. When an agent carries conversation history, memory or scratchpad state across turns, an early error can corrupt later steps in the same session. **That internal error cascade already belongs to the specified system**: we can measure it in controlled multi-turn evaluations as a sequence response profile across fixed interaction protocols, where Reading 2 already applies.

Even after we know a stateful system's sequence profile, however, its reliability **in live use** still depends on which session trajectories users initiate, how long sessions run and whether external tools fail. The open question is therefore narrower: *does treating the coupled system-in-deployment as the bearer of a disposition change anything we would do?* Applying the pragmatic test from [our note on behavioral properties]({{< ref "ai/props/conceptualizing-the-behavioral-properties-of-ai-systems" >}}#our-current-position), we ask when the two readings would diverge in practice.

- **When operations are independent and the workload mix is known, both readings yield identical predictions.** Reweighting the single-case profile across the mix determines the exposure reliability, leaving only a choice of phrasing.
- **When failures correlate across operations, both readings require sequence measurements.** Whether correlation comes from session state or external outages, single-case averages misstate the chance of a failure-free exposure and must be replaced by sequence data.
- **Attribution separates system state from environmental shocks.** When carried session state drives failure clustering, redesign targets context management or state resets inside the system; when a shared tool outage drives clustering, redesign targets external fallbacks, timeouts and circuit breakers. Keeping the system's sequence dispositions separate from environmental availability makes that diagnostic split explicit rather than bundling both into one deployment disposition.
- **Threshold-free comparison across matched workloads.** When comparing two candidate builds under the same fixed workload model before choosing an operational target, engineers speak naturally of build B being more reliable than build A as a matter of degree, which our separation of reliability degree from reliability requirement already accommodates under Reading 1.

## References


- <span id="iec-2015-dependability"></span>International Electrotechnical Commission (2015). [International Electrotechnical Vocabulary (IEV) - Part 192: Dependability](https://webstore.iec.ch/en/publication/21886). IEC 60050-192:2015, entry 192-01-24.
- <span id="manley-2008"></span>Manley, D., & Wasserman, R. (2008). [On Linking Dispositions and Conditionals](https://academic.oup.com/mind/article-abstract/117/465/59/1210809). Mind, 117, 59-84. [doi:10.1093/mind/fzn003](https://doi.org/10.1093/mind/fzn003).
- <span id="rabanser-2026"></span>Rabanser, S., Kapoor, S., Kirgis, P., Liu, K., Utpala, S., & Narayanan, A. (2026). [Towards a Science of AI Agent Reliability](https://proceedings.mlr.press/v306/rabanser26a.html). ICML, PMLR 306. [Rabanser et al. 2026](/sources/ede59c8dafd7fcd57beddd762df64450.bin) ([arXiv:2602.16666](https://arxiv.org/abs/2602.16666)).
- <span id="vetter-2015"></span>Vetter, B. (2015). [Potentiality: From Dispositions to Modality](https://academic.oup.com/book/26364). Oxford University Press. [doi:10.1093/acprof:oso/9780198714316.001.0001](https://doi.org/10.1093/acprof:oso/9780198714316.001.0001).
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
- <span id="yao-2024"></span>Yao, S., Shinn, N., Razavi, P., & Narasimhan, K. (2024). [τ-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains](https://arxiv.org/abs/2406.12045). [Yao et al. 2024](/sources/271cbb826296fcfb4c240f8c381566ad.bin) ([arXiv:2406.12045](https://arxiv.org/abs/2406.12045)).
