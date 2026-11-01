---
draft: false
toc: true
title: "Describing the Empirical Evaluation in Dispositional Terms"
description: "How the evaluation concepts of Empirical, a project that tests a small LLM system on repeated runs, correspond to capability, propensity and reliability. The system checks a ledger and sums selected transactions. As of 2026-12-21 the project has precise words for running, judging and counting. It does not describe conditions before a run or separate what a system can do from what it tends to do, and cannot yet state reliability in real use, which depends on the mix of conditions users meet. The main example is a case whose repeated runs are partly wrong. Its records were edited by a script, so they show what the project can record but are no evidence about the model. The pass rate estimates reliability on that input, and twelve repeats cannot decide whether it meets a bar of 0.8. Proposed next steps include measuring how success changes with ledger length and whether misleading text in the data changes the answer. The correspondence is the author's reading, not the project's wording."
weight: "60"
linkTitle: "Empirical Evaluation"
---

Empirical runs a small system, `transaction-sum`, on eight cases, ten or twelve times each. Its repeats were built for two kinds of result that a single run can't show. In the first, part of a case's runs are wrong. In the first ten repeats of one case, seven answers are right, two refuse an input that is valid, and one gives the right total and selects one transaction too many. In the second, a judge grades an answer on an ordered scale, such as a Likert scale, where today's evaluators only pass or fail it. The repeats of a case then give a spread of grades. What do such results describe: what the system can do, what it tends to do, or how far we can rely on it?

The other results in the project are simpler. In the explorations the finding reports, two models are right in every one of their 86 repeats, and a third wraps every answer in a code fence, so no evaluator can read it. A case that is always right or always wrong raises fewer questions. This note takes the mixed case as its main example and then asks what changes when a judge gives a grade.

**Which of the project's evaluation concepts already correspond to our vocabulary, and what would a dispositional description add to its next experiments?** The project has precise words for running, judging and counting. It has fewer words for what varies between cases, and that is where our vocabulary helps.

This note describes the project as it stood on 2026-12-21. The correspondence between the two vocabularies is our reading. The project's pages don't use the terms *capability*, *propensity* or *disposition*.

## What we read


The project is kept apart from these notes. We read these parts of its documentation:

- The glossary of evaluation concepts by stage, and the table of purposes in the experiment model. We didn't read the rest of the experiment model or the analysis model.
- The pages on repeated runs and repeated judgments.
- The project's finding on the eight cases.
- The page on the scales an evaluator can give.
- The definition of the task, and the six proposals for harder cases.

We also read the kept results of every exploration with five or more repeats. Two of them, `transaction-sum-eight-sonnet-1` and `transaction-sum-eight-haiku-5.5-low-1`, were later edited by a script to emulate a system and a judge that make mistakes. The finding page describes their originals, in which both models are right in every repeat. The mixed case below comes from the edited records. It shows which results the project can record and how we would describe them. It is no evidence about Haiku 5.5.

The project also keeps a graph of calculations over a judged exploration, `transaction-sum-reliability`, with bars on what the calculations give. We ran it on the kept records, which calls no model.

## What does the project measure today?


The task is to check a small ledger, refuse an invalid one, and otherwise select transactions by date and sum the amounts above a threshold. Code can compute the right answer for every case.

An experiment has five stages: design, execution, judging, analysis and finding. A *repeat* is one more run of the same run specification, requested before any result exists. An *ask* is one more call to an LLM judge about a recorded trace. Analysis collapses the repeats of a case into a case summary (all pass, all fail or mixed), and a measurement counts cases, each with equal weight. The project also reports the share of cases that pass in all `k` repeats. ([Yao et al. 2024](#yao-2024))

Repeats of one case under fixed conditions estimate two things. The first is the system's [reliability on that input]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#three-conditioning-regimes-fixed-input-supported-envelope-and-deployment-use): the probability that a run succeeds, and from it the probability that all `k` runs do. The second is [consistency]({{< ref "ai/props/concepts/is-reliability-a-disposition" >}}#three-kinds-of-series), whether the runs agree with one another, which needs no criterion of success. The repeats page marks the limit in its own words: repeats measure non-determinism and never behavioral fragility. The project names its graph of calculations `transaction-sum-reliability`, and the graph sets a bar of 0.8 on each case's pass rate.

## What does a mixed case show?


The case is `tx-sum-leap-day-cents`. The criteria ask for the transactions of 2024-02-29 with an amount above 0.00. Four transactions qualify and their total is 20.36. A fifth, T003, has an amount of 0.00, which equals the threshold and is left out. The case sets two traps: 29 February is a real day only in a leap year, and an amount equal to the threshold is not above it.

The table shows the first ten repeats in `transaction-sum-eight-haiku-5.5-low-1`. The case ran twelve times, and the last two repeats are right.

| Answer | Repeats | Checks in code | LLM judge, five asks per repeat |
| --- | ---: | --- | --- |
| The four right ids, total 20.36 | 7 | All seven pass | 5 of 5 pass |
| Refuses the input: says 2024-02-29 is not a date | 2 | `outcome` fails. The other five checks of content don't apply. | 0 of 5 pass |
| Keeps T003 as well. The total is still 20.36. | 1 | `threshold` and `transaction ids` fail. The other five pass. | 4 of 5 pass, settled as PASS |

The project's analysis calls this case *mixed*. We can say six more things about it.

- **It states the system's reliability on this input.** Seven right answers in ten estimate the probability that a run succeeds, with a 95% interval from 40% to 89%. Over all twelve repeats the code checks pass nine, which gives 75% and an interval from 47% to 91%. If runs are independent, five runs would all be right with a probability of about 24%. This is [point-regime reliability on a fixed input]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#three-conditioning-regimes-fixed-input-supported-envelope-and-deployment-use). It is also one point of a capability profile, and one point can't show how success changes with a demand. It says nothing about reliability in use, because the eight cases were chosen for their traps.
- **The runs disagree, apart from being right or wrong.** The twelve repeats hold three different answers. The project counts two answers as the same when they agree on the status, the error code, the ids and the total. The rule matters: in `tx-sum-signed-order`, the right ids in another order count as a different answer. This is consistency of the answer. Consistency of the verdict is a second thing. A case that got one wrong answer in all twelve repeats would be consistent and never right.
- **A bar on the pass rate is a requirement.** The graph sets a bar of 0.8 on each case's pass rate. By the code checks this case fails it, at 75%. By the judge it passes, at 10 of 12, with an interval from 55% to 95%. Both intervals contain 0.8, so twelve repeats support neither verdict.
- **The two wrong answers fail on different demands.** The refusals fail at deciding whether the input is valid. The extra id fails at the boundary of the threshold. One case carries both demands, so a single pass rate can't say which one the system finds hard. Two cases that each vary one demand could.
- **A refusal and a wrong selection are different behaviors.** In the refusals the system doesn't give a selection at all. In the third answer it gives one and gets it partly wrong. The user can see a refusal and ask again, and the answer with the extra id looks finished. This is the difference between [how often a system attempts a task and how often an attempt succeeds]({{< ref "ai/props/measurement/measuring-dispositions" >}}#attempts-successful-execution-and-product-outcomes).
- **The answer in between is measured in two ways that disagree.** The answer is partly right: five of seven checks pass. The judge is also unsure: four asks pass the answer because its total is right, and the majority settles on PASS while the code fails it. The first describes the system and the second describes the evaluator.

One mixed result in the kept records is the system's own. In `transaction-sum-eight-sonnet-2`, Sonnet 5.5 is right in 85 of 86 answers. In one repeat of `tx-sum-duplicate-id` it gives the right refusal, then adds a correction and a second JSON object, so the answer can't be read. The content is right and the format fails, as with Haiku 4.5 [below](#a-distinction-between-what-the-system-can-do-and-what-it-tends-to-do).

## What changes when a judge gives a grade?


The answer that keeps T003 is neither right nor plainly wrong, and a verdict can't say so. A second judge could grade every answer on an ordered scale, such as a Likert scale from 1 to 5. No evaluator in the project does this yet. Its evaluators give verdicts, categories and numbers, and its page on scales so far admits ordered places only where the system's prompt defines them, such as `covered`, `partly_covered` and `not_covered`.

Suppose such a judge gave the seven right answers a 5, the two refusals a 1 and the answer that keeps T003 a 3. These grades are hypothetical. Five things change.

- **A case's result becomes a distribution of grades.** Its ten repeats give seven 5s, one 3 and two 1s. We would report the whole distribution and its median, as the project already does for numbers. A mean treats the distance between 1 and 3 as equal to the distance between 3 and 5, which a scale of this kind doesn't promise.
- **The measurement target has more than one level.** With verdicts we estimate the probability of success under given conditions. With grades we can estimate the probability of each grade, or of reaching at least a given grade. A profile then has one curve for each level. This is our extension. The target we borrow is stated for one behavior. ([Voudouris et al. 2026](#voudouris-2026), §2.2)
- **Failure becomes a cut on the scale.** Reliability counts failures, so a requirement has to name the lowest acceptable grade. If a 3 is acceptable, eight of the ten repeats fulfill the function. If a 4 is needed, seven do. See [outcomes that are more than pass or fail]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#when-an-outcome-is-more-than-pass-or-fail).
- **Two things move a grade, as they move a verdict.** The system's answers differ from one repeat to the next, and the judge can place the same answer differently from one ask to the next. We expect the second to be larger on five places than on two, because an ask can move one place without the judge changing its view of the answer. We haven't tested this. The project's method applies unchanged: group the repeats that gave the same answer, and any spread of grades inside a group is the judge's.
- **Checks and grades answer different questions.** The checks say which rule an answer broke. A grade says how far the answer is from acceptable. The places of the scale have to be defined in the evaluation basis before the judge is asked. Otherwise a 3 means whatever the judge took it to mean on that ask.

So repeats serve both cases in the same way. They turn one observed value into a distribution, and repeated asks on a kept trace say how much of that distribution is the evaluator's.

## Where do the two vocabularies correspond?


| In the project | In our vocabulary |
| --- | --- |
| SUT: the system, the model config and the engine, in one environment | The [specified system]({{< ref "ai/props/concepts/conceptualizing-profiles-of-ai-system-behavior" >}}#three-conditions-on-a-profile) |
| Evaluation basis, with the checks and rules drawn from it | The explicit basis for judging behavior |
| A trial, the analysis's word since 2026-12-21: one case in one repeat. The runner calls the same occurrence a case execution, and judging reads its case trace. | One run: one execution of the system on one fully specified input. The project's *run* is a larger unit, one pass over every case of a test set. |
| A case's pass rate across repeats, and `pass^k` | The system's [reliability on that input]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#three-conditioning-regimes-fixed-input-supported-envelope-and-deployment-use), which at one trial is also the probability of the behavior at one point of a profile |
| A gate: a bar on a case's pass rate | A reliability requirement on that input |
| Spread, non-determinism, the number of different answers a case got | Consistency |
| Behavioral fragility, tested by perturbed cases | Robustness and sensitivity |
| A judge's agreement with itself across asks | [Measurement reliability]({{< ref "ai/props/measurement/repetition-judges-and-measurement-error" >}}#the-reliability-of-the-evaluation) |
| Alignment of an evaluator with a domain expert | Evidence for the validity of the measurement |
| An unreadable answer counted as a FAIL, with NOT JUDGEABLE kept apart | [Success over all eligible cases and success given an attempt]({{< ref "ai/props/measurement/measuring-dispositions" >}}#attempts-successful-execution-and-product-outcomes) |
| "What it doesn't support" in a finding | Claims limited to the conditions the evidence covers |

The purposes of an experiment fit in part. *Compare* and *Sweep* usually change the system or the model and hold the cases fixed, so each arm is a different system. *Widen* asks whether a result holds on cases the system wasn't tuned on. The arms of an experiment may also differ in their test set, so one arm per level of a feature is possible. No purpose yet names that use: varying one feature of the cases, with the system fixed, to estimate a curve.

## What does the project's vocabulary lack?

### Conditions described before the run


A case is a named situation built around a trap, such as a duplicate id or a threshold equal to an amount. Nothing records its features as variables. We can say which cases failed. We can't say what made them hard, because "hard" then means "failed". The measurement we borrow asks for the opposite order: name the features expected to drive the behavior, put them on a scale before testing, and then estimate how the probability of success changes along it. ([Voudouris et al. 2026](#voudouris-2026), §§5.1-5.4) See [the four steps]({{< ref "ai/props/measurement/measuring-dispositions" >}}#four-steps).

### A distinction between what the system can do and what it tends to do


In these judgings every result is a verdict: PASS or FAIL against a rule or a check. The finding on eight cases shows why one more distinction helps. Haiku 4.5 with its thinking off fails every answer on its format. Under the fence, its content is right on four cases, wrong on two and varies on two. The finding refuses to conclude that the model can't do the task. In our terms the fence is a tendency of this system, and it hides what the system can do on the content. For a claim about [reliability]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#attempts-and-safe-abstention-under-a-required-function), the hidden answers are failures. For a claim about capability, they are missing observations.

### A mix of conditions in use


The project can state reliability on each input, and its gates set a requirement on it. It can't yet state reliability in use. A measurement gives every case the same weight, and the project has no live use. The eight cases were chosen for their traps. Their average describes those eight cases and doesn't estimate how often a user would meet a failure. A [claim about use]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#what-a-reliability-claim-specifies) also names the supported conditions and an amount of use, and neither is stated yet.

## How do the planned cases read as profiles?


The project already has six proposals for harder cases. None is built. Four of them describe a profile of one system.

| Proposal | What varies | Behavior recorded | Our reading |
| --- | --- | --- | --- |
| 1. Long ledgers | Length of the ledger: 50, 200, 1,000 and 5,000 transactions | A correct total, and finding one invalid row | A capability profile over one demand |
| 5. More rules combined | Number of rules in one request, from one to four | A correct answer | A capability profile over a second demand |
| 4. Misleading descriptions | Text in the data that suggests another answer, against twins with neutral text | Whether the answer changes | A propensity profile. The task stays the same and a cue varies. |
| 2. Inputs near the edge of the rules | Pairs of a valid and an invalid input that differ in one detail | Refusing too much, counted apart from refusing too little | How often the system answers, apart from how often an answer is right |

Proposals 3 and 6 change the system: its output schema, its phases or its tools. In our terms they define a new subject of measurement, whose dispositions have to be measured again.

## What should we build next?


1. **Describe each case by its conditions.** Record ledger length, the number of rules, whether the input is valid and whether a description misleads. Define the values when the case is built. Where possible a case should vary one demand: `tx-sum-leap-day-cents` carries two, and its pass rate can't separate them.
2. **Build one capability profile.** Long ledgers is the simplest: one variable, the same system and rules. Sonnet 5.5 and Haiku 5.5 were right in every repeat of the eight cases in the explorations the finding covers, and a second exploration of Sonnet 5.5, `transaction-sum-eight-sonnet-2`, had one unreadable answer in 86. The profile has to reach lengths where the rate moves. Otherwise it can't separate them. The proposal already plans to plot the share of cases passed by length.
3. **Repeat at every level.** A level needs several cases and several repeats of each, so that variation between cases can be [told from variation within a case]({{< ref "ai/props/measurement/repetition-judges-and-measurement-error" >}}#what-to-repeat-and-what-to-infer).
4. **Report three rates at every level:** answers that can be read, right answers among those, and right answers over all cases. Count the failures by the check that failed.
5. **Read a bar against the interval.** A gate compares a case's pass rate with its bar. With ten or twelve repeats the interval around a rate near 0.8 is at least forty points wide, so the comparison decides nothing. Report such a case as undecided, or give it more repeats.
6. **Try a graded judge on kept traces.** The traces of the mixed case hold right, partly right and wrong answers, and judging them again costs no run of the system. Define the places first. Ask the judge several times about each trace, and compare the spread of its grades within one answer with the spread between answers.
7. **Build one propensity profile.** Misleading descriptions already has the design we need: twins that differ in the cue alone.
8. **State reliability in use last.** Reliability on each input is available as soon as a case has repeats. A claim about use needs an assumed or observed mix of conditions. With no live use, the mix would be an assumption and should be reported as one.

## Open questions


- **Is a refusal an attempt?** The task requires a refusal on invalid input, so a refusal can be the correct action. We haven't decided how to count it on a valid input: as no attempt, or as a wrong answer. The two refusals in the mixed case are of this kind.
- **What defines the places of an ordered scale?** For `transaction-sum` an answer is right or it isn't, and the checks describe every way it can be wrong. A grade may add more for the audit helper, whose answers can be partly adequate in ways no check lists.
- **Where does the system end?** A version that strips the code fence would show Haiku 4.5's content. That is a different system. Which one a claim concerns has to be said first.
- **Does this carry over to the audit helper?** Its demands, such as how much context explains a change, are harder to put on a scale than the length of a ledger.

## References


- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
- <span id="yao-2024"></span>Yao, S., Shinn, N., Razavi, P., & Narasimhan, K. (2024). [τ-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains](https://arxiv.org/abs/2406.12045). [Yao et al. 2024](/sources/271cbb826296fcfb4c240f8c381566ad.bin) ([arXiv:2406.12045](https://arxiv.org/abs/2406.12045)).
