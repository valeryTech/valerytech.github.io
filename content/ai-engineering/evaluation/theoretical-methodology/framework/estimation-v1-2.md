---
draft: false
toc: true
title: "Estimation v1.2: Production Discipline for LLM Systems"
description: "Turning traces from an LLM system into metric estimates, and differences between versions, with enough stated uncertainty to support a decision. Repeated runs of one case and repeated judge answers on one trace vary for different reasons: the first is part of product behavior, the second is measurement error. Each case is summarized before cases are combined, so that every case counts equally. For small offline sets the specification proposes intervals for a single case and for paired differences across cases, and an unbiased estimate of the chance that several runs all pass, even when cases were repeated unequally. For live traffic it resamples by user or session. It also lists how production estimates go wrong, among them late data, shifting input mix and judge drift, with controls for each. It is part of an early, experimental methodology."
linkTitle: "Estimation v1.2"
---

**AI Systems Framework**

This document refactors and extends the existing estimation guidance into a **production-ready estimation discipline**: how to turn instrumented episode traces into **state snapshots** and **delta reports** that are decision-grade, comparable, and robust to LLM stochasticity, dependency interference, and measurement drift.

It is derived from the current `estimation.md` (concepts, estimator choices, and MVP cookbook).

This v1.2 adds:

- production failure modes and "estimation incidents,"
- phased rollout (small, verifiable increments),
- decision factors for what to estimate and when,
- cost controls (sampling, stratification, and multi-fidelity),
- and an explicit mapping to the schema contracts (`state_estimate_v1.3.json`, `state_delta_v1.3.json`).

## 0. Scope and operational definition


**Estimation** is the process that converts per-episode measurements into:

- `StateEstimate`: metric estimates + uncertainty (global, Tier-1 slices, key regimes) with coverage/missingness and ruler health.
- `StateDeltaReport`: controlled deltas between two states (offline paired or online unpaired) with uncertainty and comparability status.

Estimation is "good" when:

1. Gate decisions are stable (PASS/FAIL/INCONCLUSIVE) under repeated runs on the same data window.
2. Monitoring confirmation matches incident reality more often than not.
3. Attribution is supported by driver deltas and regime conditioning.

## 1. Estimands (the estimation targets)


Estimands are expectations or quantiles under a target distribution, and deltas between configurations.

### 1.1 Core estimands (single variant)


- **Rate / expectation**: success, groundedness, violation, tool success
  \[
  \mu = \mathbb{E}[m]
  
\]
- **Slice-conditional expectation**
  \[
  \mu_s = \mathbb{E}[m \mid s=1]
  
\]
- **Quantiles** (latency/cost tails): \(q_{0.5}, q_{0.95}, q_{0.99}\)

### 1.2 Delta estimands (comparisons)


- **Offline paired delta** (same inputs through A and B):
  \[
  \Delta = \mathbb{E}[m_B - m_A]
  
\]
- **Online unpaired delta** (A/B split traffic):
  \[
  \Delta = \mathbb{E}[m \mid B] - \mathbb{E}[m \mid A]
  
\]

### 1.3 Derived estimands (ratios and composites)


- ratios (e.g., cost/success) and composites (e.g., success@budget) should be treated as first-class estimands and bootstrapped directly.

## 2. Estimation pipeline (end-to-end)


The estimation pipeline enforces an explicit production contract at each stage.

1. **Extract** per-episode features:
	- outcomes (judge/validators), latency/cost, termination, tool/retrieval summaries, slice flags, regimes.
2. **Validate integrity**:
	- schema validity, join completeness, exclusion counters, ruler health.
3. **Define target regime**:
	- offline dataset version OR online time window with eligibility criteria and assignment unit.
4. **Choose estimators** per metric type and comparison mode.
5. **Compute uncertainty** + record `n`, method, assumptions.
6. **Assemble artifacts**:
	- `StateEstimate` and/or `StateDeltaReport` with comparability metadata and references.
7. **Finalize window**:
	- apply late-arrival policies and backfill rules (see §6.3).

## 3. Production problems to expect (and controls)


This is the main addition: estimation commonly fails due to non-obvious integrity issues.

### 3.1 Late arrivals and backfills (metrics change after "final")


**Symptoms**

- yesterday's success rate changes today
- gate verdict flips after backfill
- monitoring "recovers" without any system change

**Controls**

- define *finalization windows* (e.g., compute "provisional" in near-real-time; "final" after 24h)
- include `window_finalized_at` and `provisional_flag` in state metadata (extension field)
- treat non-final windows as lower-confidence for gates and incidents

### 3.2 Join failures (outcomes not matched to traces)


**Symptoms**

- judge availability drops
- slice metrics show sudden missingness spikes
- deltas become INCONCLUSIVE due to missing labels

**Controls**

- explicit counters: `judge_availability_rate`, exclusion counts by reason
- refuse to compute decision-grade gates if join completeness is below threshold
- "missingness policy id" recorded and governed

### 3.3 Simpson's paradox / input mix shifts


**Symptoms**

- global metrics improve while Tier-1 slices regress
- online experiment differs from offline replay

**Controls**

- always report Tier-1 slices and key regimes in `StateEstimate`
- for online: post-stratify by stable strata (intent/language/tool-required) before forming global rollups when needed

### 3.4 Dependence / clustering (invalid confidence)


**Symptoms**

- extremely narrow CIs that don't replicate
- p-values look "too good"
- small changes appear significant

**Controls**

- declare the analysis unit explicitly (user/session/request)
- use cluster bootstrap or cluster-robust SEs for online
- for switchbacks, bootstrap over blocks

### 3.5 Heavy tails and censoring (latency/cost)


**Symptoms**

- quantiles unstable
- "mean latency" dominated by rare long runs
- timeouts break the latency distribution

**Controls**

- treat timeouts as a separate **rate constraint**
- gate tails with persistence and sufficient n
- use bootstrap quantile CIs; consider log transforms only with explicit documentation of estimand changes

### 3.6 Ruler drift / judge instability (measurement incident)


**Symptoms**

- broad shifts across variants without deploys
- anchor scoring shifts; disagreement spikes
- label distributions change abruptly

**Controls**

- include ruler health in every state snapshot
- if ruler unhealthy: mark deltas INCONCLUSIVE and/or re-score under a frozen ruler
- audit a subset and monitor judge error/disagreement rates

### 3.7 Multiple comparisons (false alarms)


**Symptoms**

- dozens of "significant" slice regressions per day
- alert fatigue; people ignore gates

**Controls**

- Tiered slices: gate only Tier-1; use Tier-2 for diagnostics
- confirmation step for monitoring before action (delta + uncertainty vs baseline)

## 4. Estimator choices (pragmatic defaults)


These defaults tie the estimator choices to explicit output contracts.

### 4.1 Rates (binary outcomes)


- Point estimate: \(\hat{p} = k/n\)
- CI default: **Wilson** for single rates
- For deltas:
	- offline paired: paired bootstrap over per-input differences (preferred)
	- online unpaired: cluster bootstrap by assignment unit (user/session)

### 4.2 Paired deltas (offline)


- Default: **paired bootstrap** for:
	- mean differences
	- rate differences
	- quantile differences
	- ratios/composites (bootstrap the derived metric)

### 4.3 Means (continuous)


- Default: arithmetic mean + bootstrap CI
- If heavy-tailed: report mean but gate on:
	- timeout rate, and
	- p95/p99 with sufficient n and persistence

### 4.4 Quantiles (p95 latency, p99 cost)


- Default: empirical quantile + bootstrap quantile CI
- Gate policy should set conservative minimum n thresholds

### 4.5 Ratios and composites


- Default: bootstrap the ratio/composite directly (paired where applicable)
- Never compute "CI numerator" and "CI denominator" separately and combine informally

## 5. Stochasticity, repeats, asks, and small-`n` offline estimation


Setting `temperature = 0` does **not** make live LLM endpoints deterministic: server batching, GPU floating-point reductions, and provider wrappers still produce different outputs across calls (`Atil et al. 2024`). Treat determinism as verified only for scripted fixtures or when repeated runs on that exact serving stack confirm zero spread.

### 5.1 Two distinct sources of repeat variance


1. **SUT repeats (`K_c` runs per case):** variation across repeats of one case is **part of product behavior**, never measurement noise around a single true output. Collapse each case first into a `CaseSummary` before aggregating across `n` cases (`Miller 2024`), so every case weighs `1 / n` rather than pooling raw traces.
   - **Single-run expected rate (`pass^1`):** \(\hat{p}_c = X_c / K_c\).
   - **Strict multi-run reliability (`pass^k`):** \(p_c^k\), the probability that all \(k\) independent runs pass (`Yao et al. 2024`). Passing `3 of 3` still leaves single-run failure rates up to `63%` unruled-out at 95% confidence (`26%` at `K = 10`, `10%` at `K = 30`).
   - **Standardizing `pass^k` across unequal `K_c`:** when `CasePolicy` assigns a baseline floor \(K_{\text{base}}\) across the test set and higher \(K_c \ge K_{\text{base}}\) to mixed or critical cases, raw `"all pass"` (\(X_c = K_c\)) mixes exponents and penalizes cases observed more often. Standardize every case to target horizon \(k_0 \le K_{\text{base}}\) via the **minimum-variance unbiased hypergeometric estimator** (`Chen et al. 2021`):
     \[
     \widehat{\text{pass}}^{k_0}_c = \frac{\binom{X_c}{k_0}}{\binom{K_c}{k_0}}
     
\]
     which equals `0` or `1` when \(K_c = k_0\) and gives an unbiased, lower-variance estimate when \(K_c > k_0\).
2. **Judge asks (`m` asks per fixed trace):** variation across asks on the *same* trace is **measurement error**. Keep all raw `asks` on disk, separate `DISAGREED` (readable asks split) from `NOT JUDGEABLE` (unreadable SUT output or broken judge call), and pair non-unanimous settlement (`majority` on odd `m >= 3`) with a **ruler-health gate** (`disagreement_rate` and `judge_error_rate` below predeclared bounds) so a noisy or coin-flipping judge cannot hide behind `2–1` majorities.

### 5.2 Small-`n` and moderate-`n` paired estimators (avoiding unanimity lockup)


Unanimity rules (`0 of K` vs. `K of K`, or `m of m` judge asks) **lose power as `K` and `m` grow** whenever \(0 < p < 1\). Use interval estimators that narrow monotonically with more repeats and preserve deterministic replay:

- **Single-case delta (`wilson-diff`):** **Newcombe-Wilson score interval** \([L_c, U_c]\) for \(\Delta_c = p_{B,c} - p_{A,c}\) (`Newcombe 1998`), well-behaved at boundary counts (`0/K` and `K/K`) and unequal \(K_c\).
- **Paired test-set delta (`paired-cases`, `n >= 10`):** paired per-case difference \(d_c = \hat{p}_{B,c} - \hat{p}_{A,c}\) (canceling between-case difficulty variance \(\sigma^2_{\text{between}}\)), with \([L_{\bar{d}}, U_{\bar{d}}]\) computed by **exact \(2^n\) sign-flip enumeration** (for \(n \le 20\)) or a **hash-seeded paired bootstrap** so re-running estimation on the same files yields identical numbers, tested against pre-committed non-inferiority / equivalence margins \(\delta\) (`Lakens 2017`).

## 6. Missingness, censoring, and integrity as first-class inputs

### 6.1 Missingness policy (governed)


Estimation MUST take a **missingness policy** as an input and report the counters.

Recommended baseline:

- timeouts/tool failures/schema invalid -> count as task failures for success-type metrics
- also report separate constraint rates (timeout rate, schema invalid rate, tool failure rate)

Document all estimation conventions.

### 6.2 Censoring for latency


- treat timeouts as censored; do not silently impute
- report timeout rate and gate on it separately

### 6.3 Finalization windows


- state snapshots should include (or be able to derive) whether the window is provisional or finalized
- decisions should prefer finalized windows for "truth reporting"; monitoring may use provisional but confirm against finalized baselines

## 7. Reweighting to target distributions (when offline differs from production)


Post-stratification and importance weighting are supported; use post-stratification by default.

### 7.1 Post-stratification (recommended default)


Define strata (intent/language/tool-required/etc.), estimate per stratum, and combine using target weights.

### 7.2 Decision factors


Add reweighting when:

- offline evaluation set is intentionally skewed (e.g., harder tasks),
- production input mix shifts frequently,
- the goal is "production-lift" estimates rather than "benchmark-lift."

Do not add reweighting when:

- strata weights are unstable or noisy,
- improving evaluation-set sampling is a feasible alternative.

## 8. Output contract mapping (to state objects)


Estimator outputs must align with the following schema fields.

### 8.1 For every metric × slice/regime


Emit:

- `estimate` (point)
- `ci` (level/low/high) or an explicit `ci_missing_reason`
- `n`
- `method` (e.g., `paired_bootstrap`, `wilson`, `cluster_bootstrap_sessions`)
- `assumptions` (paired/unpaired, analysis unit, missingness policy id, replication K)
- references: fingerprints and artifact version ids

### 8.2 StateEstimate (minimum)


- global metrics array
- Tier-1 slice metrics array
- regimes metrics array (when tools/RAG exist)
- drivers metrics array
- coverage + exclusions
- ruler_health status

### 8.3 StateDeltaReport (minimum)


- comparability status (`strict`/`conditional`/`invalid`)
- deltas for:
	- global primaries
	- Tier-1 slices
	- key regimes
	- drivers
- CI + margin + classification

## 9. Phased implementation plan (start small, verifiable increments)

### Phase 0 -- Correct deltas for offline paired gating


**Implement**

- paired bootstrap for: success rate delta, groundedness delta, safety delta, tool failure delta
- record n and method
- export StateEstimate/StateDeltaReport JSONs

**Verify**

- rerunning the estimator on the same dataset yields identical outputs (modulo bootstrap RNG with fixed seed)
- basic slice matrix populated (at least Tier-1 candidate slices)

### Phase 1 -- Online A/B correctness (clustering + windows)


**Implement**

- assignment-unit aware estimation (session/user bootstrap)
- window finalization and late arrivals policy
- regime-conditioned estimates for tool health and retrieval empty

**Verify**

- cluster bootstrap inflates CIs relative to naive iid (expected)
- Stage 0 integrity counters appear in states

### Phase 2 -- Ratios/composites + tail metrics


**Implement**

- bootstrap ratios and composites
- bootstrap quantile CIs for latency/cost p95
- explicit handling of timeouts as constraint + censored outcomes

**Verify**

- tails stabilize only after sufficient n; policy marks low n as INCONCLUSIVE

### Phase 3 -- Ruler noise and audits (when ruler is gating-critical)


**Implement**

- disagreement/error tracking
- optional dual-scoring on calibration subset
- conservative widening rules or INCONCLUSIVE triggers when ruler degraded

**Verify**

- ruler health changes can force decision-grade outputs to INCONCLUSIVE (as designed)

## 10. Cost controls (estimation is not free)


Estimation cost is often dominated by:

- judge calls (labeling),
- replicated runs,
- high-cardinality slice matrices.

Recommended cost controls:

1. **Multi-fidelity evaluation**
	- cheap ruler for screening; strict ruler for promotion/holdout
2. **Tiered slice reporting**
	- compute Tier-1 always; Tier-2 on demand; Tier-3 offline only
3. **Adaptive labeling**
	- label 100% failures + sample successes
	- stratify by Tier-1 slices/regimes to prevent blind spots
4. **Replication only where needed**
	- use K>1 on uncertain gates or stochastic-sensitive changes

## 11. Minimal acceptance criteria (an operational estimation layer)


A team can claim estimation discipline exists when:

1. `StateEstimate` and `StateDeltaReport` are produced with schema compliance.
2. Every metric includes `n` and `method`; uncertainty is present or explicitly absent with a reason.
3. Tier-1 slices and key regimes are reported (when relevant).
4. Missingness and ruler health are reported and can gate decisions.
5. Online estimation is cluster-aware (or explicitly justified otherwise).

## Appendix A -- MVP cookbook (carry-over, normalized)


A minimal offline-gating implementation includes:

- per-case `CaseSummary` collapsed before `Measurement`, Newcombe-Wilson per-case intervals (`wilson-diff`), and deterministic sign-flip or seeded paired-case intervals (`paired-cases`) against predeclared margins \(\delta\)
- explicit separation of SUT fail-closed errors (unreadable JSON, `finish_reason == "length"` truncation) from `NOT JUDGEABLE`, `DISAGREED`, and `NOT APPLICABLE`, plus ruler-health gates (`disagreement_rate`, `judge_error_rate`).

## References


- <span id="atil-2024"></span>Atil, B. et al. (2024). [Non-Determinism of "Deterministic" LLM Settings](https://arxiv.org/abs/2408.04667). arXiv:2408.04667.
- <span id="chen-2021"></span>Chen, M. et al. (2021). [Evaluating Large Language Models Trained on Code](https://arxiv.org/abs/2107.03374). arXiv:2107.03374.
- <span id="lakens-2017"></span>Lakens, D. (2017). [Equivalence Tests: A Practical Primer for t Tests, Correlations, and Meta-Analyses](https://pmc.ncbi.nlm.nih.gov/articles/PMC5502906). Social Psychological and Personality Science 8(4):355-362.
- <span id="miller-2024"></span>Miller, E. (2024). [Adding Error Bars to Evals: A Statistical Approach to Language Model Evaluations](https://arxiv.org/abs/2411.00640). arXiv:2411.00640.
- <span id="newcombe-1998"></span>Newcombe, R. G. (1998). [Interval estimation for the difference between independent proportions: comparison of eleven methods](https://doi.org/10.1002/(SICI)1097-0258(19980430)17:8%3C873::AID-SIM779%3E3.0.CO;2-I). Statistics in Medicine 17(8):873-890.
- <span id="yao-2024"></span>Yao, S., Shinn, N., Razavi, P. and Narasimhan, K. (2024). [τ-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains](https://arxiv.org/abs/2406.12045). arXiv:2406.12045.
