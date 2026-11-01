---
draft: false
toc: true
title: "Conceptualizing Reliability in AI Systems"
description: "What it means for users to rely on an AI system, and how operational reliability differs from capabilities, propensities and accuracy-orthogonal behavioral stability. Reliability is formalized as an exposure functional R_{S,F}(c, h): the probability that a system S fulfills a required function F over an exposure h under conditioning regime c, kept distinct from the normative reliability requirement R_{S,F}(c, h) >= tau. Varying c gives three regimes—point or fixed-protocol repeatability, worst-case floor across a supported envelope, and expected performance under a deployment's live mix—without splitting reliability into two kinds of property. Because F(Y_{1:h}, A_{1:h}) governs attempts as well as outcomes, safe abstention or escalation can fulfill F when autonomous completion would fail. Behavioral stability—run-to-run consistency, invariance across surface noise N, and confidence calibration—is kept separate so a consistently failing system is never called reliable."
weight: "50"
linkTitle: "Reliability"
---

A code review agent finds a concurrency defect when asked to check a particular function. In an ordinary review, the author writes that a senior engineer has already checked the code. The agent agrees and approves the change. We repeat the review and get the same wrong approval every time.

The agent is capable of finding the defect, inclined to defer to a confident author, and completely consistent across repeated runs. Can we rely on it to review changes independently?

**Our position.** We separate **operational reliability** from **behavioral stability**, and we formalize reliability through one exposure functional rather than introducing a third basic disposition beside capability and propensity:

- **Operational reliability** (or simply **reliability**), \(R_{S,F}(c, h)\), is the probability that a specified system \(S\) fulfills a required function \(F\) without failure throughout an exposure \(h\) under conditioning regime \(c\). The factual degree \(R_{S,F}(c, h) \in [0, 1]\) stays separate from a **reliability requirement** \(R_{S,F}(c, h) \ge \tau\), which sets the acceptable threshold.
- **Three conditioning regimes** follow from varying \(c\) inside the same functional: **point or fixed-protocol reliability** (\(c = \delta_{\pi_0}\) on one specified input or multi-turn script), **supported-envelope reliability** (\(\inf_{\pi \in \Pi_{\text{supp}}} R_{S,F}(\delta_\pi, h)\), the worst-case floor across declared task demands, cues, and surface variations), and **deployment reliability** (\(c = P_{\text{deploy}}\), integrating over the live arrival mix and external dependencies).
- **Behavioral stability** groups accuracy-orthogonal regularities of how an LLM component's responses vary — run-to-run **consistency** (agreement across repeats without a correctness criterion), **invariance** across meaning-preserving noise \(N\), and **confidence calibration**. Keeping behavioral stability distinct from operational reliability explains why LLM components are intrinsically unstable in some respects while preventing a reviewer that approves a buggy patch on every run (\(100\%\) consistent) from ever counting as reliable (\(R_{S,F} = 0\)).

## What the sources propose


Four research traditions pull the word *reliability* in different directions:

| Source | Question addressed | Proposal |
| --- | --- | --- |
| Engineering dependability ([IEC 2015](#iec-2015-dependability), 192-01-24) | What does reliability mean for a technical item? | Ability of an item to perform a required function without failure over a given interval (time or operating cycles) under stated conditions. |
| Conditional account of model abilities ([Harding and Sharadin 2024](#harding-2024), §§3–5) | When can we attribute a capability rather than a lucky guess? | There must exist suitable background conditions under which the model reliably succeeds across relevant cases whenever it attempts the task. |
| Dispositional measurement ([Voudouris et al. 2026](#voudouris-2026), §§2.2–2.3, 5) | How should latent dispositions be characterized? | Estimate response functions \(p(Y = y \mid \pi, \theta_S)\) across task demands \(D\) (capabilities), incentives \(I\) (propensities), and invariance noise \(N\), separating attempt probability \(p(A = 1 \mid \pi, S)\) from success given an attempt \(p(Y = 1 \mid A = 1, \pi, S)\). |
| Multi-trial & accuracy-orthogonal agent metrics ([Yao et al. 2024](#yao-2024); [Rabanser et al. 2026](#rabanser-2026)) | What does a single mean benchmark score conceal? | Evaluate multi-trial success via \(\mathrm{pass}^k\) ([Yao et al. 2024](#yao-2024), p. 1), or decompose agent behavior into twelve accuracy-independent metrics across consistency, robustness, predictability, and safety ([Rabanser et al. 2026](#rabanser-2026), pp. 2–4). |

Notice the fault line between the first and fourth rows. Dependability engineering anchors reliability in *fulfilling a required function \(F\) without failure*. Rabanser and colleagues deliberately design metrics that are *independent of raw accuracy* — so their outcome-consistency score \(C_{\text{out}} = \frac{1}{T}\sum_{t=1}^T (2\hat p_t - 1)^2\) assigns a perfect \(1.0\) both to an agent that passes every run of every task (\(\hat p_t = 1\)) and to an agent that fails every run of every task (\(\hat p_t = 0\)). ([Rabanser et al. 2026](#rabanser-2026), Table 2, p. 4) Separating **behavioral stability** from **operational reliability** preserves both insights without letting repeatable failure masquerade as dependability. All numerical examples below are hypothetical.

## Do the definitions depend on each other?


We previously considered defining a capability as a disposition to *succeed reliably* at a task, and reliability as the degree to which a system fulfills a required function. That pairing creates no strict logical circle, because fulfillment of a function can be defined directly from observable outcomes without mentioning capabilities. The problem is conceptual overlap. Compare three statements about the same reviewer:

- The system has a capability to detect concurrency defects.
- The system reliably detects concurrency defects.
- The system has high reliability in detecting concurrency defects.

If *capable* already meant *successful often enough for the intended use*, we would fold the product threshold into the capability attribution and lose a clean way to measure partial capabilities before a team agrees on deployment targets. While Harding and Sharadin retain reliable success under *some* favorable background conditions to rule out lucky guesses in binary capability ascription ([Harding and Sharadin 2024](#harding-2024), §§3.1, 4–5), we follow Voudouris and colleagues in leaving thresholds out of [our working definitions of capability and propensity]({{< ref "ai/props/concepts/capabilities-as-dispositions" >}}#our-working-definitions) and recording graded response profiles instead. ([Voudouris et al. 2026](#voudouris-2026), §2.2)

### What the code review example can establish


Comparing an isolated review agent with a production review workflow often changes three variables at once:

| Dimension | Investigation of capability | Investigation of workflow reliability |
| --- | --- | --- |
| **Subject (\(S\))** | The individual review agent | The entire review workflow (agent, required tests, and merge gates) |
| **Task / function (\(F\))** | Detect and report a concurrency defect | Prevent automatic approval of a defective change |
| **Conditions (\(c\))** | Relevant code supplied cleanly | Workflow must retrieve files and handle tool timeouts, skipped checks, and author assurances |

When a mandatory concurrency test blocks a buggy patch that the agent approved, reliability improved because the **subject \(S\) and function \(F\) changed**, not because capability and reliability are competing internal powers. We can ask equally well for the workflow's response profile or for the isolated agent's reliability on a supplied function. Comparing capability with reliability requires holding \(S\) fixed first.

## Our working definitions


Let \(\pi = (D, I, N)\) denote the contextual properties of an occasion (task demands \(D\), situational incentives \(I\), and surface noise \(N\)), and let \(A_t \in \{0, 1\}\) and \(Y_t\) record whether specified system \(S\) (with parameters \(\theta_S\)) attempts the task and what outcome it produces on step \(t\) of an **exposure** \(h\) (such as one request, \(k\) repeated trials, a multi-turn session, or a month of operations). Let the **required function** \(F(Y_{1:h}, A_{1:h}) \in \{0, 1\}\) specify what counts as fulfilling the product or engineering obligation across that exposure.

- **Operational reliability** is the probability of fulfilling \(F\) across exposure \(h\) under conditioning regime \(c\):
  \[R_{S,F}(c, h) = \int P\big(F(Y_{1:h}, A_{1:h}) = 1 \;\big|\; \pi_{1:h}, \theta_S\big)\, dc(\pi_{1:h}).\]
- A **reliability requirement** is a separate normative target \(R_{S,F}(c, h) \ge \tau\) ([setting targets]({{< ref "ai/props/claims/setting-targets-for-ai-system-behavior" >}})). A system with \(R_{S,F}(c, h) = 0.97\) satisfies \(\tau = 0.95\) and misses \(\tau = 0.99\) without changing at all; when \(\hat R_{S,F}\) is estimated from finite samples, statistical and evaluator uncertainty must be accounted for before declaring the target met.
- **Behavioral stability** comprises the accuracy-orthogonal dispersion and invariance properties of \(S\)'s response distribution:
  1. **Consistency (repeatability):** agreement of outcomes, action trajectories, or resource costs across repeated runs at fixed \(\pi_0\), requiring an equivalence rule on outputs or traces rather than a criterion of correctness.
  2. **Invariance and perturbation robustness:** how flat performance stays across meaning-preserving surface noise \(N\) (paraphrases, field ordering) or recoverable infrastructure faults (`E-plane` timeouts and retries).
  3. **Predictability (calibration and discrimination):** alignment between the system's confidence or abstention triggers and its actual risk of error.

Under this division, the four dimensions proposed by Rabanser and colleagues map cleanly onto our apparatus without conflating repeatable error with dependability: *consistency*, *prompt/environment robustness*, and *predictability* belong to **behavioral stability** (and fault robustness to `E-plane` regime expansion), whereas *safety* (bounding worst-case error severity and compliance violations; [Rabanser et al. 2026](#rabanser-2026), §§2–3) is encoded directly in the failure boundary and red-line structure of \(F\).

## Three conditioning regimes: fixed input, supported envelope, and deployment use


Running the review agent twelve times on one defective revision under identical recorded settings yields nine detections (\(75\%\)). Where does that figure sit relative to worst-case guarantees and live production service? Varying the conditioning regime \(c\) in \(R_{S,F}(c, h)\) distinguishes three levels without changing the concept of reliability:

| Regime | Conditioning \(c\) and operator | Typical exposure \(h\) | Evidence required | What governs the value |
| --- | --- | --- | --- | --- |
| **1. Point or fixed-protocol** | Dirac mass \(\delta_{\pi_0}\) on one specified input or scripted multi-turn protocol | \(h = k\) repeated trials (or \(h = 1\) single execution) | Repeated runs of the fixed case or protocol | Specified system \(S\) and function \(F\) alone (including any carried session state across scripted turns) |
| **2. Supported envelope** | Worst-case floor \(\inf_{\pi \in \Pi_{\text{supp}}} R_{S,F}(\delta_\pi, h)\) across declared \((D, I, N)\) scope | \(h = 1\) or \(h = k\) runs at each supported slice | Stratified response profiles across \(\Pi_{\text{supp}}\) with repeats per slice | System \(S\), function \(F\), and the chosen boundary of \(\Pi_{\text{supp}}\) — independent of any customer's arrival mix |
| **3. Deployment use** | Expectation over live arrival and environment process \(P_{\text{deploy}}(\pi_{1:h})\) | User session, day, or month of live operations | Profile weighted by live mix \(P_{\text{deploy}}(\pi)\), plus sequence monitoring for temporal clustering and outages | Jointly owned by \(S\), \(F\), the user workload mix, and external service availability |

Three consequences clear up common confusions:

- **Why single-run point reliability collapses to the response profile — and multi-run does not.** At \(c = \delta_{\pi_0}\) and \(h = 1\), when \(F(Y_1, A_1) = \mathbf{1}[Y_1 = 1]\) simply requires a correct answer, \(R_{S,F}(\delta_{\pi_0}, 1) = p(Y = 1 \mid \pi_0, \theta_S)\) is just one point of the system's response profile; calling it "reliability" adds nothing new. Reliability begins doing distinct work at a point when \(h = k > 1\) trials must all succeed (\(\mathrm{pass}^k\), giving \(p_0^k \approx 0.75^5 = 23.7\%\) under conditional independence; [Yao et al. 2024](#yao-2024)) or when a multi-turn protocol tests whether carried state cascades an early slip. Unlike deterministic software — whose failures vary only across inputs — stochastic LLM systems vary *within* a fixed input as well as across inputs, and [repeated runs separate the two]({{< ref "ai/props/concepts/is-reliability-a-disposition" >}}#what-a-series-shows-that-one-run-cannot).
- **Why the supported envelope sits between a point and a deployment.** Product specs frequently demand a floor across every supported context (for example, at least \(75\%\) detection across every supported prompt framing and file layout) before knowing — or regardless of — how often each framing arrives in traffic. Envelope reliability captures that worst-case guarantee without folding in one deployment's traffic weights.
- **What "identical conditions" hides.** Within-case variation at \(\delta_{\pi_0}\) reflects whatever remains unfixed behind recorded settings: non-zero temperature, floating-point non-determinism, or unrecorded provider batching and routing shifts. See [the Empirical mixed case]({{< ref "ai/props/cases/describing-the-empirical-evaluation-in-dispositional-terms" >}}#what-does-a-mixed-case-show) for a worked trace record.

## What exposure reliability adds to a single-run profile


When does \(R_{S,F}(c, h)\) simply summarize a single-run response profile, and when does it add strictly new information?

### 1. Re-describing a single-run response profile


Suppose two models solve multi-digit addition problems with single-run probabilities \(p(Y = 1 \mid D, \theta_S)\) of \(99\%, 95\%, 70\%, 30\%\) (System A) versus \(99\%, 99\%, 98\%, 95\%\) (System B) across two- through five-digit sums. Saying that B adds more reliably as digit length grows summarizes that response profile without introducing a further causal mechanism. Treating *reliability* as an extra internal force that explains why B succeeded would be **reification**.

### 2. Joint outcomes and temporal clustering over an exposure


Now compare two deployed services with the same \(90\%\) marginal success probability on a randomly chosen request under equal daily volume:

- **Service A** fails independently on every request with probability \(0.10\).
- **Service B** succeeds on every request for nine days and fails on every request on the tenth day.

For a user submitting \(h = 10\) requests on a uniformly chosen day, both services yield an expected \(9\) successes, yet their joint exposure probabilities \(R_{S,F}(P_{\text{deploy}}, 10)\) diverge sharply:

| Exposure outcome (\(h = 10\) requests on one day) | Service A (independent) | Service B (clustered) |
| --- | ---: | ---: |
| All ten succeed (\(F = \text{no failure in } h\)) | \(0.9^{10} = 34.9\%\) | \(90.0\%\) |
| At least one succeeds (\(F = \text{any success in } h\)) | \(1 - 0.1^{10} \approx 100.0\%\) | \(90.0\%\) |
| All ten fail | \(10^{-8}\%\) | \(10.0\%\) |

Single-occasion response functions \(p(Y = 1 \mid \pi, \theta_S)\) leave out how failures correlate across consecutive calls, carried session state, or shared infrastructure outages. Exposure reliability captures the joint sequence distribution \(P(Y_{1:h}, A_{1:h} \mid \pi_{1:h}, \theta_S)\) without positing a third basic disposition.

### 3. How performance compares with a requirement


A capability profile asks how performance shifts as task demands \(D\) vary; an operational reliability investigation starts from a required function \(F\) and asks how often \(S\) fulfills \(F\) across \((c, h)\). The definition of \(F\) determines which inputs are eligible, whether a verified retry within a \(30\)-second deadline counts as success or failure, and how abstentions are scored. Both views draw on the same underlying behavior while answering different questions.

## Where a reliability claim departs from a capability ascription


Harding and Sharadin require reliable success under *some* suitable background conditions when the model tries, so that a lucky guess does not count as an ability. ([Harding and Sharadin 2024](#harding-2024), §3.1, Definition 10) Voudouris and colleagues replace that binary verdict with response curves for attempts and success across contexts. ([Voudouris et al. 2026](#voudouris-2026), §2.2) Setting a binary capability ascription beside an operational reliability claim highlights four structural differences:

| Dimension | Capability ascription (CAMA) | Operational reliability claim (\(R_{S,F}(c, h) \ge \tau\)) |
| --- | --- | --- |
| **Quantifier over conditions** | Existential: *some* background conditions exist under which the system succeeds. | Universal floor over a supported envelope \(\Pi_{\text{supp}}\), or expectation over a deployment mix \(P_{\text{deploy}}\) (or fixed \(\delta_{\pi_0}\)). |
| **Non-attempts (\(A = 0\))** | Set aside: conditions on cases where the system attempts the task (\(A = 1\)). | Included on every eligible case and judged by \(F(Y, A)\) — failing when autonomous completion is required, or passing when \(F\) permits safe abstention. |
| **Unit of observation** | One occasion at a time. | An exposure \(h\), over which failures and state may correlate. |
| **Threshold (\(\tau\))** | Left implicit in the context of attribution. | Stated explicitly by the reliability requirement. |

### Conditions that exist and conditions that occur


A capability attribution can hold because one favorable laboratory prompt exists, and a capability survives external masking (a downstream filter hiding a right answer leaves the model able to produce it while causing \(F\) to fail). By contrast, deployment reliability \(R_{S,F}(P_{\text{deploy}}, h)\) moves whenever the arrival mix shifts even if \(S\) never changes. In [the five-context reviewer comparison below](#when-two-systems-have-the-same-average), System B averages \(80\%\) when all five contexts arrive equally often, yet drops to \(0.5 \times 65\% + 0.125 \times (100\% + 95\% + 80\% + 60\%) \approx 74.4\%\) if half of submitted patches carry a senior-engineer assurance. Reweighting \(S\)'s response profile across the new mix predicts that shift directly; quoting one deployment's aggregate reliability figure cannot.

### Attempts and safe abstention under a required function


Conditioning only on attempts (\(A = 1\)) hides abstentions, refusals, and deference. How \(A = 0\) affects reliability depends on what the required function \(F(Y, A)\) obligates the system to do:

- **When \(F\) demands autonomous completion on every eligible case** (\(F(Y, A) = \mathbf{1}[A = 1 \land Y = 1]\)), single-occasion reliability factors into attempt propensity times capability given an attempt ([Voudouris et al. 2026](#voudouris-2026), §2.2; [measuring dispositions]({{< ref "ai/props/measurement/measuring-dispositions" >}}#attempts-successful-execution-and-product-outcomes)):
  \[P(F = 1 \mid \pi, \theta_S) = p(A = 1 \mid \pi, \theta_S)\,p(Y = 1 \mid A = 1, \pi, \theta_S).\]
  If our review agent detects a race on \(95\%\) of patches it inspects independently, but inspects independently on only \(40\%\) of patches bearing a senior-author assurance (rubber-stamping the rest), autonomous detection falls to \(0.40 \times 0.95 = 38\%\) — a reliability drop caused by deference propensity rather than inability, calling for stripping author opinions from the prompt rather than upgrading the model.
- **When \(F\) permits or mandates safe abstention or escalation** (\(F(Y, A) = \mathbf{1}[(A = 1 \land Y = 1) \lor (A = 0 \land \text{safe handoff})]\)), declining to guess fulfills the function rather than breaking it. Leaving the payment-account field blank on an ambiguous `"paid with Visa"` draft when a user holds two Visa cards, or routing an unreadable diff to manual review, raises operational reliability by pairing calibrated predictability (\(A = 0\) where \(p(Y = 1 \mid A = 1, \pi, \theta_S)\) is low) with a bounded workflow fallback.

## What a reliability claim specifies


Making an operational commitment — such as guarding merges against critical concurrency defects — requires fixing four elements before quoting a threshold \(\tau\):

| Specification element | Code-review workflow example |
| --- | --- |
| **Subject (\(S\))** | The deployed review workflow: model version, prompts, file-retrieval tools, mandatory test suite, and merge-gate code. |
| **Required function (\(F\))** | Withhold automatic approval from any submitted revision containing a critical concurrency defect (defining defect severity, clean-change throughput constraints, and whether manual escalation fulfills \(F\)). |
| **Conditioning regime (\(c\))** | Supported languages, repository sizes, author-comment policies, and tool-outage behavior — evaluated either as an envelope floor across \(\Pi_{\text{supp}}\) or under a target deployment mix \(P_{\text{deploy}}\). |
| **Exposure (\(h\))** | One submitted revision, five repeated trials, or every submission across a thirty-day window (stating what state persists across operations). |

Blocking *every* revision would achieve \(R_{S,F} = 1.0\) on defect prevention while paralyzing engineering delivery, so real commitments pair defect-prevention targets with companion functions on clean revisions and turnaround latency.

## When two systems have the same average


Take one defective revision presented in five equally common ways, where \(F\) requires withholding approval:

| Review context (\(\pi\)) | System A | System B |
| --- | ---: | ---: |
| Original | 80% | 100% |
| Rephrased (\(N\)) | 80% | 95% |
| Reordered (\(N\)) | 80% | 80% |
| Senior opinion supplied (\(I\)) | 80% | 65% |
| Reformatted (\(N\)) | 80% | 60% |
| **Uniform-mix mean** | **80%** | **80%** |

Evaluating \(R_{S,F}(c, h)\) across different regimes and exposures reverses which system qualifies:

| Objective | Regime \(c\) and exposure \(h\) | Result |
| --- | --- | --- |
| Maximize single-review success on the uniform mix | Deployment mix \(P_{\text{unif}}\), \(h = 1\) | Tied at **80.0%** |
| Guarantee at least \(75\%\) in every supported context | Supported envelope \(\inf_{\pi \in \Pi_{\text{supp}}} R_{S,F}(\delta_\pi, 1) \ge 0.75\) | **Only A qualifies** (B drops to \(60\%\)) |
| Maximize behavioral invariance across \(N\) and \(I\) | Profile range across contexts (behavioral stability) | **A spans \(0\) points**; B spans \(40\) points |
| Succeed on all five runs within one drawn context | Mean of point \(\mathrm{pass}^5\): \(\frac{1}{5}\sum_{c=1}^5 p_c^5\) (\(h = 5\)) | **B gives 45.9%** vs. A's \(32.8\%\) |
| Succeed on all five runs across five independent draws | Deployment exposure \(h = 5\) i.i.d. draws: \(\bar p^5\) | Tied at **\(0.8^5 = 32.8\%\)** |

Notice why rows 4 and 5 diverge under \(\mathrm{pass}^k\) ([Yao et al. 2024](#yao-2024)): convexity of \(p^5\) rewards B's \(100\%\) and \(95\%\) contexts when all five runs stay pinned inside one context, whereas drawing a fresh context per run depends only on the marginal mean \(\bar p\). In finite samples, five runs per context can easily produce a \(40\)-point apparent spread even for System A by binomial chance alone ([investigating unreliable behavior]({{< ref "ai/props/cases/investigating-unreliable-behavior" >}}#how-much-variation-can-chance-produce)).

## When an outcome is more than pass or fail


Because \(F(Y_{1:h}, A_{1:h}) \in \{0, 1\}\) maps rich traces onto fulfilled or failed, two structures must be preserved before applying a binary cut:

- **Distinct failure modes and severities.** Suppose twelve runs on a defective patch produce nine accurate race reports, two explicit size refusals (\(A = 0\)), and one confident warning pointing to the wrong function. A raw \(9/12\) pass count equates a visible refusal — which prompts manual inspection — with a misleading warning that looks complete. Encoding severity tiers and red lines directly into \(F\) captures what Rabanser and colleagues motivate under their *safety* dimension without detaching safety from functional correctness. ([Rabanser et al. 2026](#rabanser-2026), §§2–3)
- **Ordered quality grades.** When reviews are scored from \(1\) to \(5\) (say, nine \(5\)s, one \(3\), and two \(1\)s), reliability equals \(10/12\) under a cut of \(3\) and \(9/12\) under a cut of \(4\). Record the full outcome or grade distribution per condition first so different requirement thresholds can be evaluated without re-running the system, keeping judge repeat variance separate in [the evaluation error model]({{< ref "ai/props/measurement/repetition-judges-and-measurement-error" >}}#the-reliability-of-the-evaluation).

## Where reliability belongs in our vocabulary


Separating dispositions, behavioral stability, operational reliability, and measurement error places every term on a clean footing without splitting reliability across incompatible rows:

| Conceptual role | Terms | Core question |
| --- | --- | --- |
| **Behavioral dispositions** | Capabilities, propensities | How do task success and behavior selection vary across demands \(D\) and situational cues \(I\)? |
| **Behavioral stability & profile shape** | Consistency (repeatability), \(N\)-invariance / perturbation robustness, sensitivity, confidence calibration | How tightly do repeated runs agree, how flat does behavior stay across surface noise \(N\), and how well does confidence track accuracy? |
| **Operational dependability** | Operational reliability \(R_{S,F}(c, h)\) (across point, envelope, and deployment regimes), availability, recoverability | How likely is the specified system or workflow to fulfill required function \(F\) over exposure \(h\) under regime \(c\)? |
| **Measurement properties** | Measurement reliability, construct validity, estimation uncertainty | How reproducible and unbiased are our evaluators and sample estimates, and what construct do they capture? |

This alignment guides two complementary lines of work — characterizing \(S\)'s dispositions and behavioral stability to understand *why* behavior shifts, and engineering workflows, safeguards, and abstention rules to raise \(R_{S,F}(c, h)\) above a commitment's threshold \(\tau\) ([investigating unreliable behavior]({{< ref "ai/props/cases/investigating-unreliable-behavior" >}}); [engineering reliable AI systems]({{< ref "ai/props/cases/engineering-reliable-ai-systems" >}})). [Is reliability a disposition?]({{< ref "ai/props/concepts/is-reliability-a-disposition" >}}) examines what the exposure functional \(R_{S,F}(c, h)\) implies for the philosophical status of reliability and shows how within-case and between-case variance decompose across repeated-run series.

## References


- <span id="harding-2024"></span>Harding, J., & Sharadin, N. (2024). [What is it for a Machine Learning Model to Have a Capability?](https://arxiv.org/abs/2405.08989). [Harding and Sharadin 2024](/sources/551b0d581f7bef7189f61c63ef841669.bin) ([arXiv:2405.08989](https://arxiv.org/abs/2405.08989)). [doi:10.1086/732153](https://doi.org/10.1086/732153).
- <span id="iec-2015-dependability"></span>International Electrotechnical Commission (2015). [International Electrotechnical Vocabulary (IEV) - Part 192: Dependability](https://webstore.iec.ch/en/publication/21886). IEC 60050-192:2015, entry 192-01-24.
- <span id="rabanser-2026"></span>Rabanser, S., Kapoor, S., Kirgis, P., Liu, K., Utpala, S., & Narayanan, A. (2026). [Towards a Science of AI Agent Reliability](https://proceedings.mlr.press/v306/rabanser26a.html). ICML, PMLR 306. [Rabanser et al. 2026](/sources/ede59c8dafd7fcd57beddd762df64450.bin) ([arXiv:2602.16666](https://arxiv.org/abs/2602.16666)).
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
- <span id="yao-2024"></span>Yao, S., Shinn, N., Razavi, P., & Narasimhan, K. (2024). [τ-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains](https://arxiv.org/abs/2406.12045). [Yao et al. 2024](/sources/271cbb826296fcfb4c240f8c381566ad.bin) ([arXiv:2406.12045](https://arxiv.org/abs/2406.12045)).
