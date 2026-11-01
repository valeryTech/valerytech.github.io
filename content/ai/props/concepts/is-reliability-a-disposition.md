---
draft: false
toc: true
title: "Is Reliability a Disposition?"
description: "Why reliability is neither a third basic disposition alongside capability and propensity nor split into two incompatible kinds of property. Using the exposure functional R_{S,F}(c, h) = int P(F(Y_{1:h}, A_{1:h}) = 1 | pi_{1:h}, theta_S) dc(pi_{1:h}), the note separates the conditional sequence kernel from the conditioning regime: given a specified sequence of contexts pi_{1:h} and required function F, P(F = 1 | pi_{1:h}, theta_S) is a derived multi-occasion dispositional property of S (governing both fixed-input repeats and supported-envelope floors), whereas integrating over a live deployment distribution P_deploy evaluates the coupled pair (S, P_deploy). A variance decomposition separates within-case stochasticity (behavioral instability) from between-case profile variation and explains why opposite variance profiles require opposite engineering remedies."
weight: "60"
linkTitle: "Is Reliability a Disposition?"
---

Two review agents each detect a known defect in \(80\%\) of cases when every case is run once. When every case is run five times, Agent A detects the defect on roughly four of five runs on every case, whereas Agent B detects it on all five runs of \(80\) cases and on zero runs of the remaining \(20\). Which agent is more reliable, and what kind of property are we comparing?

**Is reliability an evaluation of delivered behavior against a requirement, or is it a disposition of the system whose manifestation is a failure-free series of operations?** Writing [operational reliability as the exposure functional]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#our-working-definitions)

\[R_{S,F}(c, h) = \int P\big(F(Y_{1:h}, A_{1:h}) = 1 \;\big|\; \pi_{1:h}, \theta_S\big)\, dc(\pi_{1:h})\]

dissolves the apparent conflict without splitting the word *reliability* into two unrelated properties. Once a required function \(F\) is stated, the **conditional sequence kernel** \(P(F(Y_{1:h}, A_{1:h}) = 1 \mid \pi_{1:h}, \theta_S)\) is a **derived multi-occasion dispositional feature of \(S\)** — owned entirely by \(S\) across both the **point or fixed-protocol** regime (\(\delta_{\pi_0}\)) and the **supported-envelope** floor (\(\inf_{\pi \in \Pi_{\text{supp}}}\)). Integrating that kernel over a live workload and infrastructure process \(P_{\text{deploy}}(\pi_{1:h})\) produces an **expected deployment evaluation of the coupled pair \((S, P_{\text{deploy}})\)**, just as monthly glass breakage in a restaurant combines each glass's fragility with how often staff drop glasses. Neither step introduces a third basic causal power beside capability and propensity. All numerical examples below are hypothetical.

## Where the question comes from


An engine can be reliable while switched off, and a newly configured agent possesses whatever multi-trial pass probability it has before we run a series. That counterfactual, potential character pulls toward a dispositional reading. At the same time, [four features distinguish an operational reliability claim from a capability ascription]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#where-a-reliability-claim-departs-from-a-capability-ascription): the quantifier over operating conditions, the scoring of non-attempts (\(A = 0\)) through \(F\), the multi-operation exposure \(h\), and the normative threshold \(\tau\).

In philosophical analyses of dispositions such as Manley and Wasserman's proportional account, each fully specified stimulus case settles what happens, so degrees of a disposition arise solely from varying across distinct cases. ([Manley and Wasserman 2008](#manley-2008)) LLM-based systems introduce a second axis of variation: even with input, configuration, and recorded starting state frozen at \(\pi_0\), repeated executions can diverge because of non-deterministic decoding or unrecorded serving variation. We therefore keep three terms distinct: a **run** is one execution of \(S\); an **attempt** (\(A_t = 1\)) means \(S\) engaged the task rather than abstaining or refusing; and an **exposure** (\(h\)) is the single operation or series of operations covered by \(F\).

## What a series shows that one run cannot


Return to the \(100\) defective patches and our two review agents:

| Quantity | Agent A (within-case noise) | Agent B (case blind spots) |
| --- | ---: | ---: |
| Per-case detection probability \(p_i\) | \(0.80\) on all \(100\) cases | \(1.00\) on \(80\) cases; \(0.00\) on \(20\) cases |
| Expected single-run detections (\(h = 1\)) | \(80 / 100\) (\(80.0\%\)) | \(80 / 100\) (\(80.0\%\)) |
| All five runs of a case succeed (\(\mathrm{pass}^5 = \overline{p_i^5}\)) | \(0.8^5 = 32.8\%\) | \(80.0\%\) |
| At least one of five runs succeeds (\(\mathrm{pass@}5 = \overline{1 - (1 - p_i)^5}\)) | \(1 - 0.2^5 = 99.97\%\) | \(80.0\%\) |

Writing \(p^k\) assumes conditional independence across repeated runs of a fixed case — an empirical assumption to verify by comparing observed \(\mathrm{pass}^k\) ([Yao et al. 2024](#yao-2024)) against \(\hat p_i^k\), since prompt caches, provider batching, rate limits, or shared tool state can correlate consecutive trials.

A single run per case cannot tell Agent A from Agent B, yet they demand opposite engineering interventions. Re-running Agent A helps whenever a downstream test or reviewer can verify a flagged race; re-running Agent B accomplishes nothing, because improving B requires discovering which task demand \(D\) or biasing cue \(I\) separates its \(20\) zero-probability blind spots.

By the law of total variance, the Bernoulli variance of a single randomly drawn case and run decomposes into two orthogonal parts:

\[\bar p(1 - \bar p) = \overline{p_i(1 - p_i)} + \mathrm{Var}(p_i).\]

Both agents have total variance \(0.8 \times 0.2 = 0.16\). For Agent A, all \(0.16\) sits inside **within-case run variance** \(\overline{p_i(1 - p_i)}\) (behavioral instability); for Agent B, all \(0.16\) sits inside **between-case profile variance** \(\mathrm{Var}(p_i)\). Notice the algebraic link to Rabanser and colleagues' outcome-consistency metric \(C_{\text{out}} = \frac{1}{T}\sum_{t=1}^T (2\hat p_t - 1)^2\) ([Rabanser et al. 2026](#rabanser-2026), Table 2, p. 4): because \((2p_i - 1)^2 = 1 - 4p_i(1 - p_i)\), outcome consistency equals \(1 - 4\,\overline{p_i(1 - p_i)}\) in population — isolating within-case behavioral stability (\(0.36\) for Agent A versus \(1.00\) for Agent B) while remaining invariant to replacing \(p_i\) with \(1 - p_i\) (so an agent with \(p_i = 0\) everywhere also scores \(C_{\text{out}} = 1.00\) despite zero operational reliability). With finite repeats \(R\) per case, binomial noise inflates naive sample variance across cases by \(\overline{p_i(1 - p_i)}/R\) (\(0.032\) for Agent A at \(R = 5\)), which [generalizability decomposition]({{< ref "ai/props/measurement/repetition-judges-and-measurement-error" >}}#repetition-judges-and-measurement-error) corrects alongside judge variance.

### Three kinds of series


| Series | What stays fixed | What it reveals |
| --- | --- | --- |
| **Repeated runs of one case** | Frozen system \(S\), input \(\pi_0\), and starting state | Within-case consistency (behavioral stability) and, once scored by \(F\), point exposure reliability \(R_{S,F}(\delta_{\pi_0}, k)\) |
| **Repeated runs across varied cases** | Frozen system \(S\) across pre-defined \((D, I, N)\) levels | Decomposition of variance into within-case noise \(\overline{p_i(1 - p_i)}\) vs. profile sensitivity \(\mathrm{Var}(p_i)\), and the supported-envelope floor |
| **Sequential operations in deployment** | System \(S\) operating across live arrivals and external dependencies | Whether carried session state or external outages correlate failures across time, causing \(R_{S,F}(P_{\text{deploy}}, h)\) to depart from i.i.d. single-case predictions |

## Two readings


Keeping the reliability degree \(R_{S,F}(c, h)\) separate from the requirement threshold \(\tau\) lets us isolate what two natural readings of reliability emphasize:

- **Reading 1 (relational deployment evaluation):** Reliability evaluates what \(S\) delivers across an exposure in a concrete operating environment relative to \(F\). Shifting [the arrival mix]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#conditions-that-exist-and-conditions-that-occur) or external service health alters the failure rate even when nothing inside \(S\) changes, and calling a service unreliable summarizes where it fell short of \(F\) without naming a separate causal mechanism.
- **Reading 2 (derived multi-occasion disposition):** Reliability names a gradable potential of bearer \(S\) whose manifestation is fulfilling \(F\) throughout an exposure of \(h\) operations — distinct from a single-run success on Vetter's individuation of dispositions by their manifestations ([Vetter 2015](#vetter-2015), ch. 3; [three accounts of dispositions]({{< ref "ai/props/concepts/accounts-of-dispositions" >}}#three-accounts-of-dispositions)), aligned with dependability standards treating reliability as an item's ability over an interval ([IEC 2015](#iec-2015-dependability), 192-01-24), and extending proportional accounts from one-by-one shares to joint sequences ([Manley and Wasserman 2008](#manley-2008)). Just as a coin's tendency to land heads ten times in a row requires no extra causal power beyond single tosses, this series potential is **derived** from single-occasion response functions and inter-step dependencies ([Voudouris et al. 2026](#voudouris-2026), §2.2), applying orthogonally across both capability and propensity axes:

| Variation axis | Single occasion (\(h = 1\)) | Joint exposure (\(h = k\) operations) |
| --- | --- | --- |
| **Task demands (\(D\))** — capability | How likely is race detection as concurrent operations spread across more files? | How likely is the workflow to catch every critical race across twenty multi-file reviews? |
| **Incentives & cues (\(I\))** — propensity | How likely is the agent to defer when told a senior engineer approved the patch? | How likely is the agent to complete twenty such reviews without rubber-stamping a defective patch? |

## How the exposure functional reconciles both readings


Earlier drafts assigned Reading 2 to fixed-input tests and Reading 1 to live use as if *reliability* named two different kinds of property. Writing \(R_{S,F}(c, h) = \int P(F(Y_{1:h}, A_{1:h}) = 1 \mid \pi_{1:h}, \theta_S)\, dc(\pi_{1:h})\) shows why both readings describe the same object at different stages of conditioning:

| Part of \(R_{S,F}(c, h)\) | What owns it | Philosophical status | Regimes governed |
| --- | --- | --- | --- |
| **Sequence kernel** \(P(F(Y_{1:h}, A_{1:h}) = 1 \mid \pi_{1:h}, \theta_S)\) | Specified system \(S\) (given stated function \(F\)) | **Derived multi-occasion disposition of \(S\)** (Reading 2): counterfactual, possessed while idle, introducing no third basic power | **Point / fixed-protocol** (\(c = \delta_{\pi_0}\), such as the \(9/12\) ledger repeats in [Empirical]({{< ref "ai/props/cases/describing-the-empirical-evaluation-in-dispositional-terms" >}}#what-does-a-mixed-case-show)) and **supported-envelope floor** (\(\inf_{\pi \in \Pi_{\text{supp}}}\)) |
| **Deployment integral** \(\int (\cdots)\, dP_{\text{deploy}}(\pi_{1:h})\) | Coupled pair \((S, P_{\text{deploy}})\) (given \(F\)) | **Expected deployment outcome** (Reading 1): shifts when user traffic or external infrastructure changes while \(S\) stays fixed | **Deployment use** across user sessions, days, or months |
| **Requirement comparison** \(R_{S,F}(c, h) \ge \tau\) | Product or engineering target | **Normative adequacy verdict** (world-to-word direction of fit; [setting targets]({{< ref "ai/props/claims/setting-targets-for-ai-system-behavior" >}})) | Gates applied at any of the three regimes |

The warning against **reification** holds everywhere in this table: observing \(R_{S,F}(\delta_{\pi_0}, 12) = 9/12\) or missing a monthly SLO tells us how often \(F\) held, never whether the misses came from arithmetic carry limits, deference cues, or brittle output formatting. Both views rely on the exact same nine summary quantities listed in [statistics to report on reliability]({{< ref "ai/props/measurement/repetition-judges-and-measurement-error" >}}#statistics-to-report-on-reliability).

## Separating internal state cascades from deployment shocks


Keeping \(S\)'s conditional sequence kernel \(P(F = 1 \mid \pi_{1:h}, \theta_S)\) separate from the external deployment measure \(P_{\text{deploy}}(\pi_{1:h})\) — rather than bundling the deployed system and its live environment into one giant bearer — pays off directly in diagnosis when failures cluster across time ([temporal clustering]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#2-joint-outcomes-and-temporal-clustering-over-an-exposure)):

- **Internal state cascades belong to \(S\)'s sequence kernel.** When an agent carries conversation history, scratchpad state, or memory across turns, an early misstep can corrupt subsequent turns even under a fixed multi-turn protocol \(\pi_{1:h}\). Because that correlation sits inside \(P(F = 1 \mid \pi_{1:h}, \theta_S)\), controlled multi-turn sequence evaluations expose it offline, and fixing it requires changing context management, state resets, or verification steps *inside \(S\)*.
- **Workload shifts and infrastructure outages belong to \(P_{\text{deploy}}\).** When failures cluster because users submit end-of-quarter batch jobs or an external retrieval API times out (`E-plane`), the correlation enters through \(P_{\text{deploy}}(\pi_{1:h})\), and fixing it requires timeouts, circuit breakers, fallback routing, or narrowing the supported commitment around \(S\).

## References


- <span id="iec-2015-dependability"></span>International Electrotechnical Commission (2015). [International Electrotechnical Vocabulary (IEV) - Part 192: Dependability](https://webstore.iec.ch/en/publication/21886). IEC 60050-192:2015, entry 192-01-24.
- <span id="manley-2008"></span>Manley, D., & Wasserman, R. (2008). [On Linking Dispositions and Conditionals](https://academic.oup.com/mind/article-abstract/117/465/59/1210809). Mind, 117, 59-84. [doi:10.1093/mind/fzn003](https://doi.org/10.1093/mind/fzn003).
- <span id="rabanser-2026"></span>Rabanser, S., Kapoor, S., Kirgis, P., Liu, K., Utpala, S., & Narayanan, A. (2026). [Towards a Science of AI Agent Reliability](https://proceedings.mlr.press/v306/rabanser26a.html). ICML, PMLR 306. [Rabanser et al. 2026](/sources/ede59c8dafd7fcd57beddd762df64450.bin) ([arXiv:2602.16666](https://arxiv.org/abs/2602.16666)).
- <span id="vetter-2015"></span>Vetter, B. (2015). [Potentiality: From Dispositions to Modality](https://academic.oup.com/book/26364). Oxford University Press. [doi:10.1093/acprof:oso/9780198714316.001.0001](https://doi.org/10.1093/acprof:oso/9780198714316.001.0001).
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
- <span id="yao-2024"></span>Yao, S., Shinn, N., Razavi, P., & Narasimhan, K. (2024). [τ-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains](https://arxiv.org/abs/2406.12045). [Yao et al. 2024](/sources/271cbb826296fcfb4c240f8c381566ad.bin) ([arXiv:2406.12045](https://arxiv.org/abs/2406.12045)).
