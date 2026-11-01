---
draft: false
toc: true
title: "Theoretical Methodology Framework"
description: "Specifications for evaluating and improving LLM and agentic systems when the system, the LLM judge and the serving environment can all vary between calls. They form an early, experimental methodology, revised in December 2026 with six lessons from Phased, the author's public prototype that builds an AI product together with its evaluation subsystem. Among the lessons: keep running the system apart from judging its traces, so that kept traces can be judged again without new runs; treat an LLM judge as a second stochastic system; and conclude supported, contradicted, inconclusive or undetermined, so that an interval too wide to decide is not confused with a broken measurement. Twelve specifications are listed in reading order, starting with Methodology Principles for the vocabulary and Foundations for the comparability assumptions. A critique of the methodology closes the list, and the Usage subfolder adds guides and adoption proposals."
linkTitle: "Framework"
---

A specification set for evaluating and improving stochastic LLM and agentic systems where both the **system under test (SUT)** and **model-based evaluators (rulers)** vary across calls, serving environments shift behind unversioned names, and offline test sets start small (`1–20` cases) long before online traffic exists.

Revised on 2026-12-01 to incorporate six structural lessons proven in [Phased]({{< ref "projects/phased" >}}):

1. **Decouple execution from judging (`ExecutionKey` vs. `EvaluationKey`):** running `(C, I, E)` produces an immutable **Trace** gated by a capture contract; applying a ruler `R` to kept traces produces **Results** at zero SUT cost.
2. **Model LLM judges as second stochastic systems `(C_R, I_R, E_R, O_R)`:** an LLM judge has its own prompt, model, ask count (`m`), pluggable settlement rule (`unanimous`, `majority`), serving metadata, `DISAGREED` status (distinct from broken `NOT JUDGEABLE`), ruler-health counters, and `TPR`/`TNR` alignment against human sets.
3. **Define "chance" by provenance, and keep non-determinism apart from fragility:** chance is whatever still varies when recorded fingerprints and digests match; repeated calls on fixed inputs test *non-determinism*, whereas perturbed twin inputs test *behavioral fragility*.
4. **Never assume `temperature = 0` is deterministic:** GPU batching and provider wrappers still vary unless repeats verify determinism on that serving setup.
5. **Support small-`n`, heterogeneous-repeat offline designs beside large-`n` online traffic:** keep registry identity (`TestSet`, `EvaluatorSet`) free of execution budgets, schedule per-case repeats (`CasePolicy`) and ask overrides (`AskPolicy`) in manifests via Inversion of Control, standardize `pass^k` across unequal `K_c` with the unbiased hypergeometric estimator, and pair cases with Newcombe-Wilson and deterministic sign-flip/seeded intervals.
6. **Use four-way conclusions (`supported`, `contradicted`, `inconclusive`, `undetermined`) and separate gating conditions from diagnostics:** distinguish "interval straddles margin `δ`" (`inconclusive`) from "missing trace, broken call, or unhealthy ruler" (`undetermined`).

## Specifications in reading order


| Specification | What it defines |
|---|---|
| [Methodology Principles]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework/methodology-principles" >}}) | Canonical vocabulary, CIERO planes and their limits, the two-stage trace/result model, ruler doctrine, and core engineering patterns |
| [Foundations v1.3]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework/foundations-v1-3" >}}) | Comparability assumptions (`A1–A6`), validity threats, non-determinism vs. fragility, and why ruler self-agreement is reliability rather than validity |
| [Framework Factors v1.3]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework/framework-factors-v1-3" >}}) | Failure drivers in multi-step LLM pipelines, acceptable vs. material variation, and component vs. episode attribution |
| [State Definition v1.1]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework/state-definition-v1-1" >}}) | `ExecutionKey` vs. `EvaluationKey`, `Trace` vs. `StateEstimate`, `E_fixed` vs. `E_observed`, and ruler state `(C_R, I_R, E_R, O_R)` |
| [Fingerprinting v1.3]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework/fingerprinting-spec-v1-3" >}}) | Canonical hashing (`sha256`), content digests beside human versions, and expanding resolved defaults into records |
| [Slices v1.1]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework/slices-definition-v1-1" >}}) | Input-defined (pre-treatment) vs. trace-defined (post-treatment) slices, and avoiding `NOT APPLICABLE` selection bias |
| [Instrumentation v1.2]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework/instrumentation-v1-2" >}}) | Capture contracts, provider reports (`model`, `finish_reason`, tokens), monotonic timing, and online sampling |
| [Estimation v1.2]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework/estimation-v1-2" >}}) | Case-unit aggregation, `pass^1` / `pass^k` / unbiased hypergeometric `pass^k`, Newcombe-Wilson & paired-case intervals, and ruler-health gates |
| [Experimental Design v1.1]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework/experimental-design-v1-1" >}}) | Offline paired + scheduled repeats (`1–20` cases, `CasePolicy`, `AskPolicy`), online A/B, switchbacks, TOST margins `δ`, and 4-way conclusions |
| [Change Detection v1.2]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework/change-detection-v1-2" >}}) | Integrity-first (Stage 0) attribution order (`R -> Capture -> I -> E -> C`) for regressions and longitudinal drift |
| [Optimization v1.2]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework/optimization-v1-2" >}}) | Multi-fidelity screening-to-confirmation search and anti-Goodhart holdout discipline |
| [Schema Pack v1.3]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework/schema-pack-v1-3" >}}) | Data contracts for traces, execution/evaluation keys, estimates, deltas, and gate reports |
| [Methodology Critique]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework/usage/_critique-v1" >}}) | Assessment of operational costs, failure modes, and what the Phased prototype revised |
