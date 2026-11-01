---
draft: false
toc: true
title: "Evaluating AI Engineering Practices as Hypotheses"
description: "Why a useful product experiment does not by itself prove that our conceptual or evaluation methodology helped us choose it, and how to test AI engineering practices as hypotheses across decisions. Five recurring practices — explicit risk analysis, defining behavioral properties, reading passing traces, separating discovery from delivery, and enforcing rules in software — are paired with supporting evidence and falsifiers, a five-step decision log from initial proposal to external outcome, and a blinded alternating-reviewer comparison for testing whether reading passing traces surfaces consequential omissions."
linkTitle: "Evaluating Practices"
---

When we build an AI product and its evaluation system, we also rely on methodological beliefs about how AI engineering should be done. **A successful product experiment does not establish that our engineering approach helped us choose the experiment.** A team working informally might have spotted the same defect sooner at lower cost, and as [version 2 of our evaluation framework]({{< ref "ai-engineering/evaluation/methods-and-measurement" >}}) warns, a methodology document can accumulate detailed rules long before project evidence supports them.

To keep our own apparatus honest, we treat our concepts and practices as hypotheses and test them across real decisions using [the model revision loop]({{< ref "ai-engineering/agents/sdlc/model-revision-loop" >}}#the-loop).

## Treating practices as testable hypotheses


| Hypothesis | Evidence we would look for | What would count against it |
| --- | --- | --- |
| Explicit [risk analysis]({{< ref "ai/product/risk-areas/risk-areas-model" >}}) surfaces consequential problems earlier. | A review identifies an unexamined assumption before implementation depends on it, and a subsequent check confirms the risk and changes the design. | The analysis restates obvious concerns, misses the failures that actually occur, or delays a cheap test that would settle them. |
| Defining a [behavioral property]({{< ref "ai/props/concepts/conceptualizing-the-behavioral-properties-of-ai-systems" >}}) improves evaluation and design choices. | A distinction changes which cases we sample, how domain experts judge outputs, or how we divide work between code and models, and holds up on fresh cases. | Reviewers cannot apply the distinction consistently, or it never alters an engineering or product decision. |
| Reading passing traces exposes overlooked failures. | Independent domain review confirms a consequential omission that every existing automated check passed. | Extra trace review repeatedly turns up only stylistic preferences, or a simpler deterministic check catches the same issues. |
| Separating [discovery from delivery]({{< ref "ai/product/discovery-and-delivery/discovery-and-delivery" >}}) improves planning. | A team replaces a premature production promise with a targeted check whose outcome changes what it builds or commits to. | Labels change while the roadmap stays identical, or investigation delays work whose requirements and guarantees were already clear. |
| [Enforcing a rule in software]({{< ref "ai/props/understanding/commitments-guarantees-and-evidence" >}}#three-design-responses-and-two-kinds-of-evidence) removes or bounds model unreliability. | Fault-injection tests confirm that malformed or unauthorized outputs cannot reach downstream consumers on primary, retry, or fallback paths. | Faults bypass the check through another path, or strict rejection blocks enough usable work to degrade the workflow. |

## Following a decision from proposal to consequence


1. **Before applying the practice**, record the action the team currently favors, the evidence behind it, and what outcome is expected, rather than reconstructing the baseline from memory later.
2. **During the investigation**, record the specific observation that challenged or confirmed that baseline, which concept or practice prompted looking there, the time spent, and cases where the practice changed nothing.
3. **At the decision point**, record what changed in the target, test design, architecture, or [production commitment]({{< ref "ai/product/operating-model/production-commitment" >}}).
4. **Afterward**, check the result against something outside the decision record -- fresh test cases, fault injection on the live delivery path, or observed user effort and error rates -- watching for displaced effort and false alarms.
5. **Across decisions**, keep, simplify, or drop practices according to what they helped catch or decide relative to their overhead, including uneventful investigations.

Changing a plan shows that a practice influenced the team; showing that the decision *improved* requires external evidence. Reproduction of an injected fault blocked on the new code path is direct evidence for a control; an imagined incident that never occurred documents only a precaution.

## A blinded comparison for reviewing passing traces


In [triaging the audit report helper]({{< ref "ai/props/cases/triaging-divergent-audit-helper-runs" >}}#2-can-an-answer-meet-the-monetary-rule-and-still-hide-something-important), comparing the input table against two runs that passed the monetary check exposed an unreported shift in posting months (`SP7`). Because we already know where to look in that case, re-using it cannot test whether reviewing passing traces pays off in general.

On a fresh set of cases, let one engineer work solely from aggregate scores and failed checks while a second also inspects a sample of passing traces alongside their inputs. Have both record the issues they would act on and the changes they recommend, and ask a domain expert to judge the findings blind to how each was found. Comparing confirmed consequential problems, decisions changed, false alarms, and review time -- while alternating which engineer uses each method across rounds -- tests whether the practice earns its cost on that class of task.
