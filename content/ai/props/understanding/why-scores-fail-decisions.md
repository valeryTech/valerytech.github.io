---
draft: false
toc: true
title: "Why Passing Scores Fail Engineering Decisions"
description: "Why high aggregate pass rates and uncalibrated benchmarks fail to measure capabilities or settle engineering and product decisions. A hypothetical 95% account-matching score in Wallet fails both a preselection policy decision and a model-upgrade decision because aggregates hide opposite behaviors on ambiguous cases, scores can reflect user behavior or surrounding code across both early and mature pipelines, and current behavior cannot settle an undecided requirement. Voudouris et al.'s cup-of-tea and response-function examples, Jo and Wilson's critique of implicit capability theories, and Freiesleben's nomological validity requirement show why neither an uncalibrated percentage nor a yes-or-no ascription suffices to characterize a disposition."
weight: "30"
linkTitle: "Why Scores Fail Decisions"
---

Suppose [Wallet]({{< ref "ai/product/evaluating-account-resolution-in-wallet" >}}), an application for recording expenses in natural language, matches the saved payment account on 95% of 1,000 test cases. The team has to make two decisions: should Wallet preselect an account when a user writes "paid with Visa" and holds both a personal Visa and a business Visa, and should the team switch to a larger model to close the remaining 5% gap?

That 95% score answers neither question, even if the test harness ran without errors.

- **The aggregate hides opposite behaviors on the cases that matter.** In this hypothetical split, if 950 test cases identify a unique account and 50 are ambiguous, scoring 950/950 on clear cases and 0/50 on ambiguous ones yields 95%, and so does 900/950 on clear cases and 50/50 on ambiguous ones. Even a 50/50 match on ambiguous cases can reflect lucky guesses that happened to agree with the card the user picked.
- **The score can measure user behavior or surrounding software rather than the model.** On an early team where user edits overwrite the draft record in place or accuracy is read off completed ledger entries, users who fixed wrong preselected cards before confirming make Wallet look accurate -- and if a dropdown defaults an empty field to the first card whenever the model abstains, replacing the model leaves user-facing behavior unchanged. Even on a more advanced team that logs pre-edit snapshots and harvests test cases from confirmed production expenses through the draft API, hurried users who rubber-stamped wrong prefilled cards taint the reference labels, repeat users who learned to type `"Visa 9087"` skew the inputs, and service-level recency defaults or currency checks override what the model returned. See [wrong subject or missing boundary records]({{< ref "ai/props/understanding/the-problem-of-understanding-ai-system-behavior" >}}#3-wrong-subject-or-missing-boundary-records).
- **Better measurements of current behavior cannot settle an undecided requirement.** Even if the team knew exactly how often Wallet picks each card, it would still have to decide whether an unsupported preselection helps users or slips wrong accounts past review. See [target confused with system behavior]({{< ref "ai/props/understanding/the-problem-of-understanding-ai-system-behavior" >}}#1-target-confused-with-system-behavior).

![Three opposite behaviors behind the same 95.0% pass rate](why-scores-fail-decisions.assets/aggregate-95-three-systems.svg)

A high pass rate is tempting because it compresses an evaluation into one number for a release review or model comparison. Yet a single percentage neither characterizes what the system is disposed to do nor resolves [the wider problems of establishing how an AI system behaves]({{< ref "ai/props/understanding/the-problem-of-understanding-ai-system-behavior" >}}).

## Why a passing score is not an account of behavior


When someone says that a model "can reason" or "understands expenses," two people who agree on every answer it gave yesterday can still disagree on whether it will handle longer inputs, survive unfamiliar phrasing, or recognize when essential information is missing.

Voudouris and colleagues trace this difficulty to conceptual looseness in how AI systems are discussed: words such as *capability*, *ability*, *skill*, *competence*, and *trait* are used interchangeably and routinely conflated with benchmark scores. ([Voudouris et al. 2026](#voudouris-2026), §1) Following [Harding and Sharadin (2024)](#harding-2024), they treat capabilities and propensities as *dispositions* -- counterfactual properties concerning how a specified system would behave across a range of situations, including ones it has not yet met. ([Voudouris et al. 2026](#voudouris-2026), §§1-2.1)

Two of their examples show why neither a single pass rate nor a binary yes-or-no verdict suffices to characterize a disposition.

**Conflating an evidential correlate with a calibrated measurement (62.5% on MATH and the cup of tea).** Suppose a model scores 62.5% on the 12,500-problem MATH benchmark: under suitable sampling assumptions that aggregate estimates expected accuracy on the benchmark's item distribution and may correlate with performance on similar math sets, yet it does not show why the model succeeds or fails, whether items probe one skill or a mixture, or how performance changes as problem properties such as reasoning depth, operand length, novelty, or phrasing vary. ([Voudouris et al. 2026](#voudouris-2026), §3) To expose the fallacy, Voudouris and colleagues imagine measuring the temperature of a cup of tea with no theory of thermal expansion, using eight arbitrary binary indicators -- several glass tubes filled with unknown liquids and marked at arbitrary heights, a piece of chocolate, and two people testing by touch -- where five respond and yield a "temperature" of 62.5%. ([Voudouris et al. 2026](#voudouris-2026), §3) Hotter tea triggers more indicators, so the percentage is an *evidential correlate*, not a calibrated measurement instrument: without identifying which property varies with thermal energy and calibrating indicators on an independent scale, swapping two tubes shifts the percentage while the tea stays at the same temperature, and the reading gives no basis for extrapolating beyond the tested items. ([Voudouris et al. 2026](#voudouris-2026), §3)

Jo and Wilson identify the same gap as an **implicit theory of capability**: reading an aggregate accuracy as a direct measurement of ability silently commits the evaluator to Classical Test Theory (\(\phi_i = \theta_i + \epsilon_i\)), which averages over items as though they were exchangeable and treats errors \(\epsilon_i\) as random, mean-zero, ability-independent noise. ([Jo and Wilson 2026](#jo-2026), §§1-2.1) AI systems systematically violate that assumption because performance shifts non-randomly with item phrasing or structure \(s(x_i)\), hyperparameters \(r(h)\), and context \(g(c)\) (\(\phi_i = \theta_i + s(x_i) + r(h) + g(c) + \epsilon_i\)), while hand-curated benchmarks sample convenience items and single phrasings with correlated stylistic biases rather than drawing independently from the space of natural phrasings. ([Jo and Wilson 2026](#jo-2026), §§3.2, 4.1; [Voudouris et al. 2026](#voudouris-2026), §3) Percentage correct is therefore a valid tally on a fixed item collection, but turning it into a measurement of capability requires an explicit theory of what varies across tasks, independently calibrated demand scales, and accounting for systematic sources of variation. ([Voudouris et al. 2026](#voudouris-2026), §§3, 5.3; [Jo and Wilson 2026](#jo-2026), §§1, 5) See [what a capability claim says]({{< ref "ai/props/claims/what-is-a-capability-claim" >}}) and [accounts of construct validity]({{< ref "ai/props/measurement/accounts-of-construct-validity" >}}).

![Evidential correlate versus calibrated measurement scale](why-scores-fail-decisions.assets/cup-of-tea-calibration.svg)

**Ascribing a disposition versus measuring its response function.** Even moving beyond a raw pass rate to a principled yes-or-no *ascription* -- such as checking under Harding and Sharadin's Conditional Analysis of Model Abilities (CAMA) that a system reliably succeeds when it tries, rather than getting lucky or memorizing -- still abstracts away how behavior changes across contexts. ([Harding and Sharadin 2024](#harding-2024), §4; [Voudouris et al. 2026](#voudouris-2026), §2.2) Voudouris and colleagues formulate quantitative measurement as estimating a **response function**, \(p(Y = y \mid \pi, \theta_S)\), which maps contextual properties \(\pi\) and fixed properties of a specified system \(\theta_S\) to the probability of an observable behavioral outcome \(Y = y\). ([Voudouris et al. 2026](#voudouris-2026), §2.2) They partition \(\pi\) into task-demand variables \(D\), incentive-relevant variables \(I\), and irrelevant noise variables \(N\); when attempting the behavior (\(A = 1\)) can be separated from executing it successfully (\(Y = 1\)), this splits into a **capability response function**, \(p(Y = 1 \mid A = 1, D, I, N, S)\), and a **propensity response function**, \(p(A = 1 \mid D, I, N, S)\). ([Voudouris et al. 2026](#voudouris-2026), §§2.2-2.3)

Framed in these terms, two systems \(S_A\) and \(S_B\) can both satisfy CAMA for multi-step arithmetic on problems requiring up to four steps (\(D \le 4\)), earning the same yes-or-no capability ascription ("can do multi-step arithmetic"), yet have very different response functions \(p(Y = 1 \mid A = 1, D, N, S)\) once the task space is extended: \(S_A\) retains high accuracy through \(D = 10\) steps and then degrades gradually, whereas \(S_B\) fails sharply beyond \(D = 4\) and proves highly sensitive to paraphrasing \(N\). ([Voudouris et al. 2026](#voudouris-2026), §2.2) The same holds for propensities: two assistants \(S_1\) and \(S_2\) may both produce sycophantic responses (\(Y = 1\)), earning the same label ("sycophantic"), while their response functions \(p(Y = 1 \mid I, \theta_S)\) diverge sharply -- \(S_1\) endorses the user's view only when the user expresses a strong preference, whereas \(S_2\) does so across a broad range of social cues in \(I\). ([Voudouris et al. 2026](#voudouris-2026), §2.2) Saying *that* a system has a disposition is a different task from mapping its response function -- over what range of demands \(D\) or cues \(I\) the behavior occurs, how steeply its probability changes, and how sensitive it is to irrelevant perturbations \(N\). ([Voudouris et al. 2026](#voudouris-2026), §2.2) See [measuring dispositions]({{< ref "ai/props/measurement/measuring-dispositions" >}}) and [ascribing dispositions to AI systems]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}).

![Same disposition ascription, diverging capability and propensity response functions](why-scores-fail-decisions.assets/diverging-behavior-profiles.svg)

Freiesleben approaches the same gap from construct validity: before building a benchmark for a capability, we have to specify how that capability is expected to relate to narrower tasks and to neighboring capabilities, or we have no basis for reading a score as evidence of the construct. ([Freiesleben 2026](#freiesleben-2026), §§2.3, 3.1-3.4) This **construct underdetermination** -- where a score is repeatable and accurately tallied yet leaves undecided which capability, propensity, shortcut, or item-mix artifact produced it -- is a separate problem from judge noise or sample size; see [profiles and construct validity]({{< ref "ai/props/concepts/conceptualizing-profiles-of-ai-system-behavior" >}}#profiles-and-construct-validity) and the operational workflow in [construct and demand calibration]({{< ref "ai-engineering/evaluation/methods-and-measurement/construct-and-demand-calibration" >}}).

![Aggregate benchmark bag versus a construct's nomological network](why-scores-fail-decisions.assets/nomological-construct-network.svg)

## What replacing a single score still leaves open


Replacing one pass rate with disaggregated measures across independently varied conditions -- as [Wallet's account-resolution evaluation]({{< ref "ai/product/evaluating-account-resolution-in-wallet" >}}) does by counting unique matches, wrong selections, unnecessary blanks, unsupported guesses on ambiguity, and no-match substitutions separately -- is necessary to see what a system does, yet still only part of what a decision needs. Even without a misleading aggregate score, teams have to bridge scientific description, causal explanation, engineering intervention, and user value across the five diagnostic layers in [the problem of understanding AI system behavior]({{< ref "ai/props/understanding/the-problem-of-understanding-ai-system-behavior" >}}), and weigh the resulting evidence against the product's design guarantees and risk tolerance in [commitments, guarantees, and required evidence]({{< ref "ai/props/understanding/commitments-guarantees-and-evidence" >}}).

```mermaid
flowchart LR
    subgraph Evidence["Disaggregated Evidence and Policy Inputs"]
        M1["Raw model output on high-demand clear slices (noise, 15+ accounts)"]
        M2["Model-vs-service diff (reducer defaults and currency checks isolated)"]
        M3["Ambiguous-slice profile (unsupported guess vs abstention rate)"]
        M4["Human review observation (silent-acceptance rate on wrong prefill)"]
        P1["Product commitment (cost of blank field vs silent ledger error)"]
    end

    D1{"Decision 1: Preselect on ambiguous 'Visa'?"}
    D2{"Decision 2: Switch to a larger model?"}

    M3 --> D1
    M4 --> D1
    P1 --> D1

    M1 --> D2
    M2 --> D2
```

## References


- <span id="freiesleben-2026"></span>Freiesleben, T. (2026). [Establishing Construct Validity in LLM Capability Benchmarks Requires Nomological Networks](https://arxiv.org/abs/2603.15121). [Freiesleben 2026](/sources/c84d75800beb21af8a1cc54b8f79c168.bin) ([arXiv:2603.15121](https://arxiv.org/abs/2603.15121)).
- <span id="harding-2024"></span>Harding, J., & Sharadin, N. (2024). [What is it for a Machine Learning Model to Have a Capability?](https://arxiv.org/abs/2405.08989). [Harding and Sharadin 2024](/sources/551b0d581f7bef7189f61c63ef841669.bin) ([arXiv:2405.08989](https://arxiv.org/abs/2405.08989)).
- <span id="jo-2026"></span>Jo, N., & Wilson, A. (2026). Position: AI Evaluations Should be Grounded on a Theory of Capability. Proceedings of the 43rd International Conference on Machine Learning (ICML 2026), PMLR 306.
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
