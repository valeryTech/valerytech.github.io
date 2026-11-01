---
draft: false
toc: true
title: "Triaging Divergent Runs in an Audit Helper"
description: "Worked triage of three repeated runs of an Accounts Payable audit helper that diverge on the same simulated case. The runs split on a payment coverage label, inconsistently report a below-threshold posting-month shift, and emit a malformed JSON key with a leading space. Rather than running more repeats or tuning the prompt across all three, the note maps each discrepancy to a different response: clarifying an unsettled domain concept with an auditor, testing whether highlighted findings draw reviewer attention away from timing anomalies, and enforcing a deterministic schema boundary in code. It also proposes a short decision record to keep beside each workbench exploration."
weight: "70"
linkTitle: "Audit Helper Triage"
---

Suppose we run an AI system three times on the same input and the answers disagree. Should we run more repeats, tune the prompt, reconsider the requirement, or change what the software allows the model to deliver?

Reading three saved runs from an audit report helper in Empirical showed that one experiment can surface all of those problems at once, and that treating them all as model-tuning tasks wastes effort. ([Empirical 2026a](#empirical-2026-answers)) This case applies the diagnostic layers in [the problem of understanding AI system behavior]({{< ref "ai/props/understanding/the-problem-of-understanding-ai-system-behavior" >}}) and the design fork in [commitments, guarantees, and required evidence]({{< ref "ai/props/understanding/commitments-guarantees-and-evidence" >}}) to those three runs. For Empirical's repeated-run and judge concepts on a simpler task, see [describing the Empirical evaluation in dispositional terms]({{< ref "ai/props/cases/describing-the-empirical-evaluation-in-dispositional-terms" >}}).

## Three runs on one Accounts Payable case


The report helper in Empirical helps an auditor review journal entries posted to an account: it groups activity into transaction streams, identifies monetary changes, proposes follow-up questions, and lists what it could not assess so the auditor can inspect the limits of the review. ([Empirical 2026b](#empirical-2026-framing))

We examined three Haiku repeats of `je-understanding@3.3` in `ap-understanding-haiku-compare@1.0` on the simulated Accounts Payable case `ap-fictitious-vendor-fy25@10.0`, which compares FY25 with FY24 across stream-pattern rows (`SP`). ([Empirical 2026a](#empirical-2026-answers); [Empirical 2026c](#empirical-2026-case)) Two automated evaluators scored the runs: `understanding@1.0` checks structure and selected rules against an answer key, while `golden@1.0` compares the output stage by stage against a generated reference. ([Empirical 2026d](#empirical-2026-checks))

| Repeat | Payment change `SP6` | Posting months on `SP7` | `understanding@1.0` | `golden@1.0` |
| --- | --- | --- | --- | --- |
| 1 | `partly_covered` | Reports ten months versus eleven under limitations. | Pass | Fails on whom to ask about a control change. |
| 2 | `not_covered` | Names the differing months in the stream description and notes the unexplained shift under limitations. | Pass | Fails on the coverage label for `SP6`. |
| 3 | `not_covered` | Mentions the stream without noting the difference in months. | Fails on format | Not judgeable |

These records establish that the answers diverged on this input while leaving open how often each discrepancy recurs and how it affects auditors.

### 1. What counts as explaining a payment change?


The weekly payment run appears as `SP6`. Repeats 1 and 2 agree that payments follow vouchers and that the supplied context only partly explains the changes in the associated voucher rows. Repeat 1 carries that partial explanation over to payments (`partly_covered`); repeat 2 points out that no expectation or known event speaks directly about payments (`not_covered`). Both cite the same supporting rows. ([Empirical 2026a](#empirical-2026-answers))

The prompt permits `covered` on a payment row only when every associated changed voucher row is fully covered, excluding `covered` here while leaving the boundary between `partly_covered` and `not_covered` open. ([Empirical 2026e](#empirical-2026-prompt)) The simulation's answer key records the structural relation as `follows`, while the generated reference assigns `partly_covered` without auditor review; `understanding@1.0` skips this judgment and `golden@1.0` penalizes repeat 2 against the unreviewed reference. ([Empirical 2026d](#empirical-2026-checks); [Empirical 2026f](#empirical-2026-reference))

**Triage and decision.** This is a [target gap]({{< ref "ai/props/understanding/the-problem-of-understanding-ai-system-behavior" >}}#1-target-confused-with-system-behavior), not a prompt-consistency problem: running more repeats can only show which label the model favors, not what the label should mean. Ask an auditor to compare cases where context is relevant, where it explains part of an amount, where it suffices, and where independent evidence corroborates it -- and if two labels trigger the exact same audit follow-up, drop the distinction before tuning prompts against the generated reference.

### 2. Can an answer meet the monetary rule and still hide something important?


Gross activity on `SP7` changed by £20,267, well below the £100,000 threshold, while its posting timing shifted: FY25 had no postings in February or March and new postings in December where FY24 had none. ([Empirical 2026c](#empirical-2026-case)) All three repeats list the same three rows (`SP1`, `SP4`, `SP6`) in `changes` as required by the monetary rule, and all three include `SP7` in stream assignments, yet repeat 3 omits the timing shift completely. ([Empirical 2026a](#empirical-2026-answers); [Empirical 2026e](#empirical-2026-prompt))

The product framing warns that a persuasive prioritized list could steer an auditor's attention away from lower-priority anomalies that remain technically present elsewhere in the output. ([Empirical 2026b](#empirical-2026-framing))

**Triage and decision.** Every monetary check can pass while leaving this [unconceptualized product risk]({{< ref "ai/props/understanding/the-problem-of-understanding-ai-system-behavior" >}}#2-bundled-or-overlooked-properties) untested. Investigate in four steps: (1) have auditors review the raw views independently before seeing helper outputs; (2) construct paired cases holding monetary deltas fixed while varying posting months; (3) compare missed anomalies and review time across auditors with and without the helper; and (4) test a design where deterministic code surfaces all period-to-period differences while the model proposes priorities. Until reviewer evidence arrives, restrict product claims to monetary-threshold listing rather than general attention direction.

### 3. What can we prevent in software?


In repeat 3 the model emitted `" not_assessed"` with a leading space inside the JSON key. The evaluator rejected the unexpected key, flagged `"not_assessed"` as missing, and marked content checks not judgeable. ([Empirical 2026a](#empirical-2026-answers); [Empirical 2026d](#empirical-2026-checks)) While a human reading the raw trace sees the limitations list, downstream code looking up `"not_assessed"` and defaulting a missing key to empty could display an invalid run as having no limitations at all.

**Triage and decision.** Enforce a [hard boundary in software]({{< ref "ai/props/understanding/commitments-guarantees-and-evidence" >}}#three-design-responses-and-two-kinds-of-evidence) before any consumer reads the output: validate the complete schema (which requires a non-empty `not_assessed` list), reject malformed responses, preserve the raw trace for diagnosis, and surface that the assessment is unavailable -- validating retries identically. ([Empirical 2026e](#empirical-2026-prompt)) Verify the control by injecting missing keys, unexpected keys, and empty lists directly into the delivery path, keeping in mind that schema enforcement still leaves open whether the limitations inside a valid list are complete.

## What to keep with an exploration


The Empirical workbench stores run requests, traces, and evaluator verdicts, while leaving nowhere beside a run to record what an engineer learned by reading a trace and how it changed the next decision. ([Empirical 2026g](#empirical-2026-exploration)) Before introducing database schemas or mandatory workflows, attach a short Markdown record whenever an observation could alter a target, evaluation, design boundary, or [production commitment]({{< ref "ai/product/operating-model/production-commitment" >}}).

| Field | Entry for `SP7` |
| --- | --- |
| Observation | Two raw answers report the shift in posting months on `SP7`; the third omits it. |
| Evidence and limits | Three Haiku repeats on one simulated case; repeat 3 failed schema validation; no observation of auditors using the outputs. ([Empirical 2026a](#empirical-2026-answers); [Empirical 2026d](#empirical-2026-checks)) |
| Assumption to examine | Filtering `changes` by a £100,000 monetary threshold surfaces every change an auditor needs brought to attention. |
| Question raised | Can a shift in posting months warrant audit follow-up independently of the monetary delta? |
| Consequence if wrong | An auditor may rely on the highlighted list and miss a material timing anomaly. |
| Current status | Monetary selection rule is specified; timing-visibility target and reviewer behavior remain open. |
| Next investigation | Independent auditor review of raw views and paired cases varying posting months at fixed amounts. |
| Design option | Surface every computed difference in code and restrict the model to proposing priorities. |
| Commitment affected | What reviewers are told they may rely on the helper to highlight. |
| What would change the decision | Revise scope or UI before expanding reliance if auditors miss unhighlighted timing shifts; test selective views if showing all differences overwhelms review. |

For how to test whether recording and acting on such trace reviews improves engineering decisions across tasks, see [evaluating AI engineering practices as hypotheses]({{< ref "ai-engineering/approach/evaluating-engineering-practices" >}}).

## References


- <span id="empirical-2026-answers"></span>Empirical project (2026a). Saved Haiku repeats for `je-understanding@3.3` in `ap-understanding-haiku-compare@1.0`.
- <span id="empirical-2026-framing"></span>Empirical project (2026b). Audit report helper product framing.
- <span id="empirical-2026-case"></span>Empirical project (2026c). Simulated Accounts Payable case `ap-fictitious-vendor-fy25@10.0`.
- <span id="empirical-2026-checks"></span>Empirical project (2026d). Evaluator verdicts `understanding@1.0` and `golden@1.0` on `ap-understanding-haiku-compare`.
- <span id="empirical-2026-prompt"></span>Empirical project (2026e). Prompt and schema specification for `je-understanding@3.3`.
- <span id="empirical-2026-reference"></span>Empirical project (2026f). Generated reference and answer key for `ap-fictitious-vendor-fy25@10.0`.
- <span id="empirical-2026-exploration"></span>Empirical project (2026g). Workbench exploration documentation.
