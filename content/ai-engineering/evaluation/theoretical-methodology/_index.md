---
draft: false
toc: true
title: "Theoretical Methodology for AI Evaluation"
description: "An early, experimental specification for evaluating stochastic LLM systems formally, together with notes on appraising claims about AI tools. The framework part specifies system state, slices, instrumentation, estimation from small and large samples, offline and online experiments, change detection and constrained optimization. The appraisal part covers how to judge evidence about AI tools critically. The material was drafted for large-scale production monitoring and online experiments, then revised in December 2026 against Phased, the author's public prototype that builds an AI product together with its evaluation subsystem. Repeated runs and repeated LLM judging were built and tested there. For a practitioner's account, the page points to Version 1 of the author's framework for evaluating AI products, which is separate from this methodology and kept as it was written."
linkTitle: "Theoretical Methodology"
---
{{< callout context="note" title="Status" icon="outline/info-circle" >}}
Originally drafted for large-scale production monitoring and online experiments, and revised on 2026-12-01 against [Phased]({{< ref "projects/phased" >}}), where immutable `name@version` + `sha256` provenance, decoupled execution/judging/analysis, repeated SUT runs, and repeated LLM judge asks were built and tested. For the practitioner narrative, see [Evaluation Framework v1]({{< ref "ai-engineering/evaluation/framework-v1" >}}).
{{< /callout >}}


- [Methodology framework]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework" >}}) -- specifications for planes (`CIERO`), execution vs. evaluation state keys, slices, instrumentation, small-`n` and large-`n` estimation, paired and online experimental design, change detection, and constrained optimization.
- [Evidence appraisal]({{< ref "ai-engineering/evaluation/theoretical-methodology/appraisal" >}}) -- critical appraisal and empirical methods for judging claims about AI tools.

## See also


- [Capability claims and empirical method]({{< ref "ai/props/empirical-method-map" >}}) -- how planes, estimands, validity threats, and appraisal methods correspond to measuring LLM capabilities.
