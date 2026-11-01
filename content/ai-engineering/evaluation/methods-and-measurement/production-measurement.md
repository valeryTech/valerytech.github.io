---
draft: false
toc: true
title: "Production Sampling and Live Measurement"
description: "How to measure AI product behavior after release, sample live traffic deliberately, capture implicit user-experience signals, and diagnose post-release metric shifts. Five post-release questions stay separate—from whether committed behavior held to whether a wider business result moved—and every production sample states its population, window, version mix, and selection rule. Metric shifts are diagnosed across seven distinct causes using integrity-first attribution before calling them model drift, and live evidence can trigger an explicit update of the production commitment. Part of the Methods and Measurement layer for AI evaluation."
linkTitle: "Production Measurement"
---

Shipping is not the end of evaluation -- it opens the only source of evidence about real phrasing, real state messiness, dependency failures, and user behavior under operating conditions. ([Xia et al. 2024](#xia-2024); [Vinay 2025](#vinay-2025)) Production measurement serves **Delivery** (verifying that active commitments and harm limits hold) and **Discovery** (revealing unmet intents and testing whether the solution actually helps). For the underlying offline harness, execution planes, and CI checks, see [Evaluation harness, execution planes, and CI]({{< ref "ai-engineering/evaluation/methods-and-measurement/harness-and-ci" >}}); for formal integrity-first drift attribution, see [Change Detection]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework/change-detection-v1-2" >}}).

## Keep five post-release questions separate


Never collapse live telemetry into one health score -- each question maps to a different rung of the [solution utility ladder]({{< ref "ai/product/operating-model/solution-utility-ladder" >}}) and triggers a different response:

1. **Committed behavior (`U1–U4` + required conditions):** Did the product behave as promised within supported scope? *(Mismatch -> Delivery fix, rollback, or narrower commitment.)*
2. **Job completion (`U5`):** Could intended users understand, verify, and finish the workflow? *(Mismatch -> UX/interaction redesign.)*
3. **Choice and retention (`U6`):** Do users choose and keep using it over manual or competing alternatives? *(Mismatch -> revisit value assumption and friction.)*
4. **Target condition (`U7`):** Did repeated use change the user or operational condition sought? *(Mismatch -> rethink the solution.)*
5. **Wider business result:** Did changing that condition move the broader business metric? *(Mismatch -> revisit product strategy.)*

## Sample production traffic deliberately and capture UX signals


State the population, time window, version mix, rollout exposure, and selection rule for every production sample -- never report a risk-weighted incident sample as your overall live failure rate ([Test data]({{< ref "ai-engineering/concepts/evaluation/test-data" >}}); [Instrumentation]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework/instrumentation-v1-2" >}})):

- **Random & stratified samples:** estimate true population or per-segment pass rates (adjusted with Rogan-Gladen intervals when scored by an LLM judge; [Validate evaluators]({{< ref "ai-engineering/evaluation/methods-and-measurement/evaluators-and-judgment" >}}#validate-evaluators)). Always keep a random baseline slice so unknown failures can surface.
- **Signal- & risk-triggered samples:** pull traces with high-consequence tool calls, retries/fallbacks, extreme latency or turn counts, or classifier flags to hunt severe bugs cheaply.
- **Implicit UX signals:** log **user edits to AI drafts before confirmation**, rephrased follow-ups, copy/export events, thumbs-down notes, and mid-flow abandonment alongside the trace -- a user editing `$42` to `$50` before saving is a concrete live label at zero annotation cost.

## Diagnose live changes and update the commitment


When a live metric shifts, describe *what* changed in the traces and check instrument integrity first (`R -> Capture -> I -> E -> C`; [Change Detection]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework/change-detection-v1-2" >}})) before calling it "model drift." Live metrics move for seven distinct reasons: (1) user traffic mix or seasonal tasks shifted, (2) rollout expanded to a new user role or region, (3) external data or retrieval corpora changed, (4) a prompt, tool, or dependency deployed, (5) silent provider model-weight updates (GPT-4 dropped from 84% to 51% on identical tasks across three months; [Chen et al. 2024](#chen-2024)), (6) trace logging broke, or (7) **judge drift** -- the LLM judge's own behavior shifted or encountered out-of-distribution inputs. ([Desale 2025](#desale-2025); [Murphy and Underwood 2025](#murphy-2025))

Promote live incidents into offline regression or comparison cases selectively -- keep traces that guard a commitment boundary or recurring failure pattern, and prune outdated cases whose product rules changed. When live evidence changes what users can safely rely on, **update the [production commitment]({{< ref "ai/product/operating-model/production-commitment" >}}) explicitly**: expanding scope requires fresh behavioral and operational evidence for the new situations; narrowing or withdrawing scope requires updating user-facing guardrails, fallback paths, and affected workflows immediately.

## Who owns what


| Role | Owns in production measurement |
| --- | --- |
| **PM / Commitment owner** | Defining rollout stages and exposure caps, tracking `U5–U7` adoption and outcome signals separately from trace scores, reviewing live failure discoveries, and expanding, narrowing, or withdrawing the production commitment |
| **AI engineer** | Running stratified and event-triggered production sampling, logging implicit UX signals with PII/access controls, checking capture and judge health before diagnosing drift, and promoting live incidents into offline fixtures |

## References


- <span id="chen-2024"></span>Chen, L., Zaharia, M. and Zou, J. (2024). [How Is ChatGPT's Behavior Changing over Time?](https://arxiv.org/abs/2307.09009). Harvard Data Science Review 6. arXiv:2307.09009.
- <span id="desale-2025"></span>Desale, K. S. (2025). [Concept Drift in Large Language Models: Adapting the Conversation](https://doi.org/10.1201/9781003595533). CRC Press. doi:10.1201/9781003595533. [PDF](/sources/d1942ec8339ba7be1a0c4c267c156da3.bin).
- <span id="murphy-2025"></span>Murphy, N. and Underwood, T. (2025). [Unsolved Problems in MLOps](/sources/ef367e86799f257cbc6954868ca0c06f.bin). ACM Queue 23, 47-65.
- <span id="vinay-2025"></span>Vinay, V. (2025). [Failure Modes in LLM Systems: A System-Level Taxonomy for Reliable AI Applications](/sources/24c523668b468dc4bcb703579792c1a4.bin).
- <span id="xia-2024"></span>Xia, B. et al. (2024). [Evaluation-Driven Development and Operations of LLM Agents: A Process Model and Reference Architecture](https://arxiv.org/abs/2411.13768). arXiv:2411.13768. [PDF](/sources/b06b0ce219cd90ae62a1cfdfefcd159b.bin).
