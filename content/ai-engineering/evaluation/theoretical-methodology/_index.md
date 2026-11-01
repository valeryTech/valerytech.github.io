---
draft: false
toc: true
title: "Theoretical Methodology for AI Evaluation"
description: "Formal comparability, attribution, estimation, and experimental design for stochastic LLM systems, revised against the Phased offline evaluation prototype."
linkTitle: "Theoretical Methodology"
---
{{< callout context="note" title="Status" icon="outline/info-circle" >}}
Originally drafted for large-scale production monitoring and online experiments, and revised on 2026-12-01 against [Phased]({{< ref "projects/phased" >}}), where immutable `name@version` + `sha256` provenance, decoupled execution/judging/analysis, repeated SUT runs, and repeated LLM judge asks were built and tested. For the practitioner narrative, see [Evaluation Framework v1]({{< ref "ai-engineering/evaluation/framework-v1" >}}).
{{< /callout >}}


- [Methodology framework]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework" >}}) -- specifications for planes (`CIERO`), execution vs. evaluation state keys, slices, instrumentation, small-`n` and large-`n` estimation, paired and online experimental design, change detection, and constrained optimization.
- [Evidence appraisal]({{< ref "ai-engineering/evaluation/theoretical-methodology/appraisal" >}}) -- critical appraisal and empirical methods for judging claims about AI tools.

## See also


- [Capability claims and empirical method]({{< ref "ai/capabilities/empirical-method-map" >}}) -- how planes, estimands, validity threats, and appraisal methods correspond to measuring LLM capabilities.
