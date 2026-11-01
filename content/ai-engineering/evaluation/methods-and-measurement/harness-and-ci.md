---
draft: false
toc: true
title: "Evaluation Harness, Execution Planes, and CI"
description: "How to stage an AI evaluation harness, decouple running from judging and analysis, place checks across offline and online execution planes, and run continuous integration and model-upgrade checks. The evaluation subsystem includes people and practices alongside software and should start small and grow only when repeated evidence needs demand it. Separating Run, Judging, and Analysis stages lets teams re-judge saved traces without re-running the product. Checks go offline, in the synchronous request path, or asynchronously beside live traffic according to their latency and state-mutation constraints. For post-release sampling and drift diagnosis, see Production Sampling and Live Measurement. Part of the Methods and Measurement layer for AI evaluation."
linkTitle: "Harness and CI"
---

An **evaluation subsystem** is the people, operating practices, datasets, and software that produce, inspect, judge, compare, and preserve evidence about AI product behavior. A prompt-runner script is not a complete subsystem, and neither is a score dashboard detached from the cases, traces, criteria, and limits behind its numbers. ([Moshkovich et al. 2025](#moshkovich-2025); [Yehudai et al. 2025](#yehudai-2025)) This note covers the offline harness, versioned execution, workbench, execution planes, and CI; for post-release traffic sampling and live shift diagnosis, see [Production sampling and live measurement]({{< ref "ai-engineering/evaluation/methods-and-measurement/production-measurement" >}}).

## Start with the minimum viable subsystem


Grow infrastructure only when repeated evidence needs demand it, not from an abstract platform maturity checklist. A minimal starting subsystem needs eight pieces: (1) a named question and commitment context, (2) an explicit basis or provisional expectation, (3) a small purposeful set of cases + fixtures in version control, (4) a runner that executes a pinned configuration, (5) saved JSONL/SQLite traces satisfying a [capture contract]({{< ref "ai-engineering/evaluation/methods-and-measurement/evidence-model" >}}#capture-contract), (6) a human trace-review ritual (spreadsheet or lightweight viewer), (7) a short written finding with stated limits, and (8) a folder or table that retains confirmed regression cases.

Every step must preserve lineage IDs from `question -> basis@ver -> dataset@ver / sample_rule -> execution + sut_manifest -> trace -> criterion@ver + evaluator@ver -> label -> measurement / finding -> decision`, while enforcing access, PII redaction, and retention controls on captured customer data. ([Chen et al. 2025](#chen-2025); [Dong et al. 2024](#dong-2024))

## Harness and wider workspace


Keep two layers conceptually distinct even when one repository or tool hosts both: the **evaluation harness** (controlled case/fixture loading, candidate execution, trace capture, and evaluator invocation) and the **wider workspace** (dataset/evaluator registries, side-by-side trace diffs, human annotation and adjudication queues, cluster search, and production monitors).

### Decouple run, judging, and analysis records


Architect the harness as **three separate stages** linked by immutable IDs -- corresponding to `ExecutionKey` vs. `EvaluationKey` in [State Definition]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework/state-definition-v1-1" >}}) and implemented in [Phased]({{< ref "projects/phased" >}}) ([`docs/evaluation/run-model.md`](https://github.com/valery-judah/phased/blob/main/docs/evaluation/run-model.md)):

1. **Run stage:** executes a pinned SUT manifest across a dataset (with scheduled repeats) and writes raw trace records only -- no pass/fail logic baked in.
2. **Judging stage:** runs a versioned set of code checks and LLM judges over saved trace files, emitting raw evaluator results and `disagreed` flags.
3. **Analysis stage:** summarizes repeats per case (pass shares `k` of `n` alongside `all pass`, `mixed`, `all fail`, `incomplete`), pairs sub-trace items by input record, compares arms against the pre-committed `experiment` spec, and evaluates the `finding rule`.

Decoupling these three stages pays off immediately: when you discover a rubric flaw or add a new deterministic check, you **re-run Judging and Analysis on existing traces in seconds** without burning time or tokens re-executing the SUT -- and you can test sensitivity to a finding rule without re-running judges.

### Versioned system under test and replay limits


Run the product as a versioned **system under test (SUT)** driven by a declarative manifest pinning model snapshot, prompts, temperature/decoding settings, workflow code commit, tool schemas, retrieval index snapshot, and policy rules -- ideally accompanied by canonical content digests (`sha256`; [Fingerprinting]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework/fingerprinting-spec-v1-3" >}})) -- so every trace identifies what produced it. ([O'Reilly AI Agent Platforms](#oreilly-ai-agent-platform)) Treat exact replay honestly: live external APIs, shifting databases, wall-clock timestamps, model-provider updates, and GPU batching limit byte-for-byte reproducibility -- record what was pinned vs. live rather than promising perfect determinism.

### Workbench for domain experts


An **AI workbench** puts the SUT runner, trace viewer, annotation panel, and arm-comparison table in front of domain experts and PMs alongside engineers, collapsing feedback loops from days to minutes:

1. Edit a declarative configuration (e.g., prompt `v2`, chunking rule, or tool schema).
2. Execute the configured SUT across the target dataset for scheduled repeats and capture full component/tool traces.
3. Run the evaluator suite over each trace (whole-trace and step-level checks).
4. Inspect case-by-case diffs (pass shares and `all pass` / `mixed` / `all fail` readings), drill directly from any metric cell into the underlying trace spans, and turn newly spotted failures into narrow evaluators ([Failure analysis]({{< ref "ai-engineering/evaluation/methods-and-measurement/failure-understanding" >}}); [Experiments and findings]({{< ref "ai-engineering/evaluation/methods-and-measurement/experiments-and-findings" >}})).

## Where evaluation runs


Place checks across **three execution planes** defined by their relationship to live users, live state, and real-world side effects -- not by project phase (replaying last night's production traces against a candidate branch is still offline). ([Huyen 2022](#huyen-2022); [Murphy and Underwood 2025](#murphy-2025))

| Execution plane | Relationship to live request | What belongs here | Main constraint |
| --- | --- | --- | --- |
| **Offline** | Zero live user or state impact (CI, local workbench, trace replay, shadow runs) | Exploratory probes, multi-repeat candidate comparisons, regression suites, and evaluator \(\text{TPR}\)/\(\text{TNR}\) calibration | Coverage ceiling -- can only test situations represented in your cases and fixtures |
| **Online synchronous** *(in the request path)* | Runs before an output is shown or a tool mutates state | Hard code gates (permissions, confirmation tokens, schema/SQL parsers, PII/safety filters) and fast classifiers triggering fallback | Strict p99 latency, availability, and false-block (`TPR`) budgets; hard code gates enforce invariants directly rather than measuring them |
| **Online asynchronous** *(outside the request path)* | Runs alongside or after live interactions on sampled traces | Narrow LLM judges, Rogan-Gladen prevalence estimates, drift alerts, human review queues, and linking downstream user outcomes ([Production measurement]({{< ref "ai-engineering/evaluation/methods-and-measurement/production-measurement" >}})) | Delayed intervention -- cannot block an irreversible write that already executed |

### Continuous integration and model upgrades


Split automated offline runs into two tiers so CI stays fast and trustworthy ([Shankar and Husain 2026](#shankar-2026)):

- **Fast commit / PR tier:** run unit tests on all hard code gates, prompt-leakage checks, and fast deterministic or reference checks on a curated smoke/regression set (pinning any LLM judge to a fixed model snapshot).
- **Pre-release / scheduled tier:** run the full held-out comparison and commitment sets with repeated runs sized to required precision, calibrated LLM judges, and latency/cost non-regression budgets ([Experiments and findings]({{< ref "ai-engineering/evaluation/methods-and-measurement/experiments-and-findings" >}})).

**Model-upgrade & cost-down playbook.** When a provider ships a newer, faster, or cheaper model -- or deprecates a snapshot -- run a pre-committed comparison arm swapping *only* the SUT model ID first (keeping the judge model pinned!), inspect case-by-case regressions and latency/cost deltas, fix prompt assumptions coupled to the old model's quirks, and **re-validate your LLM judges against the held-out human validation set** before upgrading the judge's own model ID.

## Who owns what


| Role | Owns in harness, planes, and CI |
| --- | --- |
| **PM / Commitment owner** | Approving what belongs on synchronous hard gates vs. offline CI release gates, reviewing case-by-case diffs in the workbench, and setting latency/cost/harm ceilings for model upgrades |
| **AI engineer** | Maintaining versioned SUT manifests, decoupled run/judging/analysis storage, PII/access rules, CI smoke vs. multi-repeat comparison pipelines, and model-upgrade checks |

## References


- <span id="oreilly-ai-agent-platform"></span>[Building AI Agent Platforms](https://learning.oreilly.com/library/view/building-ai-agent/0642572243906/) (early release, chapters 1-7). O'Reilly. Local copy.
- <span id="chen-2025"></span>Chen, X., Li, Y. and Wang, X. (2025). [Design Principles and Guidelines for LLM Observability: Insights from Developers](https://doi.org/10.1145/3706599.3719914). doi:10.1145/3706599.3719914. [PDF](/sources/8ad3e7f30bf91ca5f6dd6608262e24df.bin).
- <span id="dong-2024"></span>Dong, L., Lu, Q. and Zhu, L. (2024). [AgentOps: Enabling Observability of LLM Agents](https://arxiv.org/abs/2411.05285). arXiv:2411.05285. [PDF](/sources/2552a2fb5a7298b4623ed4e0cf224f1e.bin).
- <span id="huyen-2022"></span>Huyen, C. (2022). [Designing Machine Learning Systems: An Iterative Process for Production-Ready Applications](/sources/5bbe42519087c94b06ff1a96c39c6566.bin). O'Reilly.
- <span id="moshkovich-2025"></span>Moshkovich, D. et al. (2025). [Beyond Black-Box Benchmarking: Observability, Analytics, and Optimization of Agentic Systems](https://arxiv.org/abs/2503.06745). arXiv:2503.06745. [PDF](/sources/8c072306d90aa736730074efc3876e0a.bin).
- <span id="murphy-2025"></span>Murphy, N. and Underwood, T. (2025). [Unsolved Problems in MLOps](/sources/ef367e86799f257cbc6954868ca0c06f.bin). ACM Queue 23, 47-65.
- <span id="shankar-2026"></span>Shankar, S. and Husain, H. (2026). Evals for AI Engineers, chapters 1 and 9. O'Reilly.
- <span id="yehudai-2025"></span>Yehudai, A. et al. (2025). [Survey on Evaluation of LLM-based Agents](https://arxiv.org/abs/2503.16416). arXiv:2503.16416. [PDF](/sources/c2f29c376a7d18e6da7473c763e892e3.bin).
