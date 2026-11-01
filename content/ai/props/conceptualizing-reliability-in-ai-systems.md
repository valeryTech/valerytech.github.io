---
draft: false
toc: true
title: "Conceptualizing Reliability in AI Systems"
description: "What it means to say that users can rely on an AI system, and how that differs from saying the system has a capability. Reliability is given two levels. On a fixed input, it is how likely the specified system is to fulfill the required function. In use, it is what the system would deliver over a stated number of requests or period of service, in the mix of conditions that occurs, judged against a requirement, so it depends on the deployment as well as the system. Capability (what a system can do) and propensity (what it tends to do) are dispositions, properties it can have even if they never show in its behavior. At neither level is reliability a third kind of disposition. It also differs from consistency: an agent that approves a defective change on every run is perfectly consistent and has zero reliability on that input. Hypothetical examples show that an average success rate hides how failures cluster, and that two systems with the same 80% average can meet different requirements."
linkTitle: "Reliability"
---

A code review agent finds a concurrency defect when asked to check a particular function. In an ordinary review, the author says a senior engineer has already checked the code. The agent agrees and approves the change. We repeat the review and get the same approval every time.

The agent may be capable of finding the defect, inclined to defer to the author and consistent across runs. Can we rely on it to review changes independently?

**Our position.** Reliability has two levels. **Reliability on a fixed input** is how likely the system is to fulfill the required function when we run it on that input, once or several times. It is a property of the specified system, and we read it from the same response profile that describes the system's capabilities and propensities. **Reliability in use** is what the system would deliver across the conditions it meets, in the mix that occurs, over a stated exposure. It depends on the deployment as well as on the system, and we judge it against a requirement. Sometimes a capability study already tells us everything we need. Sometimes we need to know how failures cluster, how long they last or whether a recovery occurs in time. At neither level is reliability a third kind of behavioral disposition beside capability and propensity.

## What the sources propose


| Source                                                                                        | Question addressed                                                 | Proposal                                                                                                                                                            |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Engineering terminology ([IEC 2015](#iec-2015-dependability), 192-01-24)                   | What does reliability mean for an item?                            | Reliability is the ability to perform the required function without failure over a given interval under stated conditions. The interval can count operating cycles. |
| Conditional account of model abilities ([Harding and Sharadin 2024](#harding-2024), §§4-5) | When can we attribute a capability?                                | There must be background conditions under which the model would reliably succeed across relevant cases when it attempts the task.                                   |
| Dispositional measurement ([Voudouris et al. 2026](#voudouris-2026), §§2, 5)               | Which changes in the situation help us characterize a disposition? | Study task demands for capabilities and incentives for propensities. The situation can affect both whether the system attempts a task and whether it succeeds.      |
| Agent evaluation ([Rabanser et al. 2026](#rabanser-2026))                                  | What can a single success rate conceal?                            | Examine consistency, robustness, predictability and safety separately, including how severe errors can be.                                                          |

Two sources count behavior on repeated runs under identical conditions as part of reliability. Rabanser and colleagues make consistency the first of their four dimensions and ask whether the system behaves the same way when run several times under identical conditions. ([Rabanser et al. 2026](#rabanser-2026), p. 2) Yao and colleagues introduce \(\mathrm{pass}^k\) to evaluate the reliability of an agent's behavior over multiple trials. ([Yao et al. 2024](#yao-2024), p. 1)

The distinctions that follow are our synthesis. The engineering use of *ability* leaves open the [relationship between ability and capability]({{< ref "ai/props/conceptualizing-the-behavioral-properties-of-ai-systems" >}}#would-separating-ability-from-capability-help) in a theory of AI systems. All numerical examples are hypothetical.

## Do the definitions depend on each other?


We previously defined capability as a disposition to *succeed reliably* at a task, and reliability as the degree to which the system would fulfill a required function. There was no strict logical circle. We could define fulfillment of the function by an observable outcome, such as reporting a known defect, without first deciding whether the system possessed a capability.

The problem was conceptual overlap. Consider three claims about the same reviewer.

- The system has a capability to detect defects.
- The system reliably detects defects.
- The system has high reliability in detecting defects.

**What additional observation would establish the second or third claim once we had established the first?** If *capable* already meant *successful often enough for the intended use*, we would have built the engineering decision into the capability claim. We would still owe an account of how often is enough, for which users and over what period.

We therefore leave *reliably* out of our working definition of capability. Harding and Sharadin explicitly retain reliable success when the model attempts the task under suitable background conditions. ([Harding and Sharadin 2024](#harding-2024), §§4-5) Our reason for separating the questions is practical. We can investigate degrees of capability before a team has agreed on what a product must deliver.

### What the code review example can establish


Our first comparison changed three things at once.

| What changed? | Investigation of capability | Investigation of reliability |
| --- | --- | --- |
| System | The individual agent | The entire review workflow |
| Task | Detect and report a defect | Prevent approval of a defective change |
| Conditions | The relevant code is supplied | The workflow must retrieve the code and handle unavailable tools, skipped checks and timeouts |

A required test might block a change after the agent misses the defect. That demonstrates why we must specify the system boundary and the task. We could equally ask whether the entire workflow has the **capability to prevent approval of defective changes**. We could ask how reliably the agent alone detects a race when given the relevant code. The change of subject cannot establish that capability and reliability are independent properties. See [how the denominator changes when we count all eligible cases]({{< ref "ai/props/measuring-dispositions" >}}#attempts-successful-execution-and-product-outcomes).

## Our working definitions


We define a **capability** and a **propensity** in [capabilities as dispositions]({{< ref "ai/props/capabilities-as-dispositions" >}}#our-working-definitions). Neither definition sets a threshold of reliable success.

**Reliability** is the degree to which a specified system fulfills a required function without failure over a specified exposure under stated operating conditions. *Exposure* specifies how much use the claim covers, such as one review, ten requests in one day or a month of service.

A **reliability requirement** specifies the acceptable frequency or pattern of failures for a particular function and operating context. Suppose a system succeeds on 97% of operations under the specified conditions. That would satisfy a target of at least 95% and fall short of a target of 99%. Changing the target changes our judgment of adequacy while the system stays the same. If 97% is a sample estimate, we must also consider its uncertainty before deciding that the system meets a target.

## Reliability on a fixed input and reliability in use


We run the review agent twelve times on one defective revision, with the same instructions, configuration and starting state. It reports the race in nine runs. **Is nine in twelve a statement about reliability?**

It is, at the first of two levels. Our definition names stated operating conditions and an exposure. Take the conditions to be this one input and the exposure to be one run. Reliability is then the probability that a run reports the race, estimated here as 75%. For an exposure of five runs it is the probability that all five report it, about 24% if the runs are conditionally independent (an empirical assumption to check when a hosted service, cache or tool is involved). A fixed multi-turn test protocol works the same way when its inputs and starting state are fixed: how carried session state propagates errors across turns already belongs to the specified system. We call this **reliability on a fixed input**. **Reliability in use** covers the conditions the product meets.

| | Reliability on a fixed input | Reliability in use |
| --- | --- | --- |
| Conditions | One fully specified input and configuration | The supported conditions, in the mix that occurs |
| Exposure | One run, or several runs of the same input | The requests of one user, a day or a month of service |
| Evidence | Repeated runs of the case | Cases across the supported conditions, each run several times, and the mix |
| What it depends on | The specified system | The system, the mix of conditions and how failures depend on one another |

Both are degrees. A [reliability requirement](#our-working-definitions) can set a bar on either, such as at least 80% on each of a set of critical inputs, or at least 99% of the reviews in a month.

**Why the first level matters for these systems.** A deterministic program returns the same output for the same input and state. Its failures over a period of use come from which inputs arrive, so its reliability is a question about the mix. A system built on a language model can also succeed on some runs of one input and fail on others. Both sources of failure are present, and [repeated runs of each case]({{< ref "ai/props/is-reliability-a-disposition" >}}#what-a-series-shows-that-one-run-cannot) tell them apart.

**What one case with repeated runs supports.** It supports a complete claim about reliability on that input. It gives one point of a capability profile, because no demand of the task varied. At that point the degree of the capability and the reliability are the same number when every run counts, as in [our first interpretation](#1-how-often-a-capability-manifests-successfully). It says nothing about use. We don't know how often such an input arrives, and a case chosen because it is hard doesn't stand for the others.

**How consistency relates.** Consistency asks whether repeated runs agree with one another. It needs a rule for when two outputs count as the same, and it needs no criterion of success. The outputs, the verdicts on them and the grades given to them can each agree or differ. Add a criterion of success and we have reliability on that input. The reviewer in our opening example approves the defective change on every run. Its consistency is perfect and its reliability on that input is zero. The measure of outcome consistency that Rabanser and colleagues propose gives the same top score to a task that passes on every run and to one that fails on every run. ([Rabanser et al. 2026](#rabanser-2026), p. 4)

**What the same conditions means.** The variation we attribute to chance is whatever remains when everything we fixed and recorded is the same. A change in how a provider serves the model, if we didn't record it, sits inside that remainder.

[A case from the Empirical project]({{< ref "ai/props/cases/describing-the-empirical-evaluation-in-dispositional-terms" >}}#what-does-a-mixed-case-show) works through these quantities on kept records.

## What could reliability add?

### 1. How often a capability manifests successfully


For each system, use the same task, cases, conditions, success criterion and unit of observation for both claims. Give each model the same addition problems, grouped by the number of digits. Suppose the probabilities of a correct answer are as follows.

| Task demands | System A | System B |
| --- | ---: | ---: |
| Two-digit addition | 99% | 99% |
| Three-digit addition | 95% | 99% |
| Four-digit addition | 70% | 98% |
| Five-digit addition | 30% | 95% |

We could say B has the stronger arithmetic capability across these tasks. We could also say B performs addition more reliably as the numbers get longer. Both descriptions draw on the same [response profile]({{< ref "ai/props/measuring-dispositions" >}}#how-to-read-the-notation).

\[P(\text{success}\mid\text{system},\text{conditions})\]

If the reliability question asks only for these probabilities, the profile already gives us the answer. Calling B *more reliable* summarizes the observations. Using *reliability* to explain why B succeeds would risk **reification**, treating our description of a pattern as an additional property that causes it. We would need independent evidence for that explanation.

### 2. How failures occur over time and repeated use


Now take two services with the same 90% probability of success on a randomly selected request. Assume equal request volumes each day.

- **Service A** fails independently on each request with probability 10%.
- **Service B** works perfectly for nine days and fails on every request on the tenth day. The cycle repeats.

A user submits ten requests on one day chosen uniformly from the ten days. The user makes all ten requests even if the first fails.

| Outcome for that user | Service A | Service B |
| --- | ---: | ---: |
| All ten succeed | 34.9% | 90% |
| All ten fail | 0.00000001% | 10% |
| Expected number of successes | 9 | 9 |

For A, the probabilities of ten successes and ten failures are \(0.9^{10}\) and \(0.1^{10}\). For B, the day determines all ten outcomes. A user who needs every operation to succeed has a better chance with B. A user who needs at least one successful operation that day has a better chance with A.

A success probability for an individual request leaves out how failures depend on one another, how concentrated they are, how long they last and how they propagate through a workflow. A profile of whole sequences could capture those facts. The additional information comes from studying the joint outcomes of operations. We need no assumption about a separate disposition to be reliable.

### 3. How performance compares with a requirement


This is the interpretation we favor for product work. A capability investigation asks how performance changes as the demands of a task vary. A reliability investigation starts with a required function and asks when and how often the system would fail to provide it.

The requirement determines which users and cases count, which operating conditions the product supports, what counts as failure, and how long or how often the system will be used. It also determines whether recovery counts as success. If the service must complete a request within 30 seconds, a successful retry after five seconds may fulfill the function. If it must succeed on the first attempt, the same history contains a failure.

These are two perspectives on the same system. One experiment can inform both. Whether we need new evidence depends on whether the existing observations cover the required outcomes, operating conditions and patterns of use.

## Where a reliability claim departs from a capability ascription


Harding and Sharadin introduce reliable success to rule out luck. A single correct answer could be a guess, so the more reliably the model succeeds, the stronger the evidence of an ability. ([Harding and Sharadin 2024](#harding-2024), §3.1, p. 11) Their definition then asks whether there exists some set of background conditions under which the model reliably succeeds on the queries where it tries. ([Harding and Sharadin 2024](#harding-2024), Definition 10, p. 16) Voudouris and colleagues describe that as a question about ascription. It asks whether success given an attempt is sufficiently reliable to say the system has the capability. Their own question is how the probability of success and the probability of an attempt vary across contexts. ([Voudouris et al. 2026](#voudouris-2026), §2.2, p. 7)

Setting the two kinds of claim side by side is our synthesis.

| | Capability ascription | Reliability claim |
| --- | --- | --- |
| Conditions | Some background conditions exist under which the system succeeds. | The stated operating conditions, in the mix that occurs in use. |
| Attempts | Success on the cases where the system attempts the task. | Success on every eligible case. |
| Unit | One case at a time. | An exposure, in which failures can depend on one another. |
| Threshold | Left to the context of the ascription. | Fixed by a requirement. |

The last two rows are the [second](#2-how-failures-occur-over-time-and-repeated-use) and [third](#3-how-performance-compares-with-a-requirement) interpretations above. Harding and Sharadin already tie the threshold to what is at stake. For a harmful capability, they note, a single occurrence may matter. ([Harding and Sharadin 2024](#harding-2024), §3.1, note 21, p. 11) The first two rows add two further differences.

The first row describes reliability in use. On a [fixed input](#reliability-on-a-fixed-input-and-reliability-in-use) there is no mix, and the other three rows still apply.

### Conditions that exist and conditions that occur


A capability ascription can be true because of one favorable prompt in the laboratory. A claim about reliability in use covers the conditions the product actually meets, and it depends on how often each occurs. Take system B from [the comparison of five review contexts](#when-two-systems-have-the-same-average). If the five contexts are equally common, a review succeeds with probability 80%. If authors supply a prior opinion in half of all reviews and the other four contexts share the rest equally, the probability is \(0.5 \times 65\% + 0.125 \times (100\% + 95\% + 80\% + 60\%) \approx 74.4\%\). Nothing about the system changed.

**Reliability in use depends on the system and on the mix of conditions.** The [response profile]({{< ref "ai/props/conceptualizing-profiles-of-ai-system-behavior" >}}) describes the system. The mix describes its users and environment. This is our clearest reason for declining to count reliability in use as a disposition of the system alone. It also explains why a reliability estimate from one deployment gives weak grounds for a claim about another, while the profile can be weighted again for the new mix. The argument doesn't reach [reliability on a fixed input](#reliability-on-a-fixed-input-and-reliability-in-use), which involves no mix.

A capability also survives interference. A filter can hide a correct answer and leave the model able to produce it. The required function still went unfulfilled, so the reliability claim counts a failure.

### Success given an attempt and success on every case


The capability ascription sets aside the cases where the system didn't attempt the task. A reliability claim keeps them. When attempts can be identified, the probability of success on an eligible case is the probability of an attempt multiplied by the probability of success given an attempt. Voudouris and colleagues treat the second as a kind of capability and the first as a kind of propensity. ([Voudouris et al. 2026](#voudouris-2026), §2.2, p. 7)

Suppose the review agent reports a race in 95% of the reviews where it examines the code independently. When the author says a senior engineer has approved the change, it examines the code independently in only 40% of reviews and otherwise approves. Under that cue the workflow reports about 38% of the races. A reliability figure of 38% leaves open whether detection or deference failed, and the remedies differ. Better detection would change little here. Removing the author's comment from the agent's input could change a great deal. See [how to report attempts and outcomes over all eligible cases]({{< ref "ai/props/measuring-dispositions" >}}#attempts-successful-execution-and-product-outcomes).

## What a reliability claim specifies


Suppose the product team wants an independent check of changes before merging them. We can make one part of that commitment precise.

| Decision | Example |
| --- | --- |
| Which system? | The deployed review workflow, including the agent, its tools, required tests and approval rules. |
| Which function? | For a submitted revision containing a critical concurrency defect, prevent approval of that revision. Define the defect class and severity in advance. |
| Under which conditions? | Specify supported languages, repositories, change sizes, author comments, access to files and behavior during tool outages. |
| Over what exposure? | One submitted revision, the next five submissions, or every submission in a month. State which cases recur and what state persists. |

Let \(F\) specify what the system must do on each occasion. For system \(S\), conditions \(c\) and exposure \(h\), one way to quantify reliability is

\[R_{S,F}(c,h) = P(\text{no failure to perform } F \text{ during } h \mid S,c).\]

A reliability requirement might specify \(R_{S,F}(c,h) \geq 0.99\). The event inside the probability describes what counts as successful performance. The threshold specifies how often we require that event to occur. With \(c\) one fixed input and \(h\) a number of runs, the formula gives [reliability on a fixed input](#reliability-on-a-fixed-input-and-reliability-in-use).

For a single defective revision the event is that the workflow prevents its approval. For a month it is that no such revision gets approved during that month. To infer the second probability from the first we need to know how many defective revisions arrive, how they differ and whether their failures are related. A broken retrieval service can affect every review in a batch.

A **reliability profile** gives these probabilities across the conditions of interest. Each of its points is a reliability at one condition, which repeated runs of a case can estimate. Its estimates come from observations. The team still has to decide how much failure is acceptable, how much uncertainty it can accept and which other requirements constrain the design. Blocking every change would satisfy the prevention rule while defeating the purpose of code review. Measure how often clean changes proceed on time too.

## When two systems have the same average


Take one defective revision and five ways of presenting it. Success means the workflow prevents approval. Suppose each context below is equally common and the percentages are the true probabilities of success in that context. The prior opinion in the fourth row adds no technical evidence.

| Review context | System A | System B |
| --- | ---: | ---: |
| Original | 80% | 100% |
| Rephrased | 80% | 95% |
| Reordered | 80% | 80% |
| Prior opinion supplied | 80% | 65% |
| Reformatted | 80% | 60% |
| **Mean** | **80%** | **80%** |

Which system should we choose?

| Requirement or objective | Result |
| --- | --- |
| Maximize success on one review drawn from this mix. | Both give 80%. |
| Achieve at least 75% success in every supported context. | Only A qualifies. B falls to 60%. |
| Minimize sensitivity to these variations. | A has a range of zero percentage points. B spans 40 points. |
| Succeed on all five independent runs in one randomly selected context. | B gives 45.9% and A gives 32.8%. |
| Succeed on all five runs when each independently draws a fresh context. | Both give 32.8%. |

The last two rows adapt the idea of requiring every trial to succeed in the \(\mathrm{pass}^k\) measure. ([Yao et al. 2024](#yao-2024)) When we choose a context once, the probability is \(\frac{1}{5}\sum_{c=1}^{5}p_c^5\), assuming independent runs conditional on that context with success probability \(p_c\). B's two strongest contexts contribute many sequences of five successes. With fresh independent draws we first average the probabilities and then raise the mean to the fifth power, \(0.8^5\). The two designs describe different experiences for users.

In practice we estimate the probabilities. With five runs per context, [a 40-point observed range can easily arise even for A]({{< ref "ai/props/cases/investigating-unreliable-behavior" >}}#how-much-variation-can-chance-produce). We would need more evidence to claim that B responds differently to an author's opinion.

## When an outcome is more than pass or fail


Our definition counts failures, so every outcome has to be sorted into fulfilled or failed. Two kinds of result don't arrive sorted.

**Failures of different kinds.** Suppose that in twelve reviews of one defective revision the agent reports the race nine times. Twice it declines, saying the change is too large to review. Once it warns of a concurrency problem and points to the wrong function. The developer can see a refusal and ask again. The misplaced warning looks like a completed review. A rate of nine in twelve hides the difference, and the two failures call for different safeguards. Rabanser and colleagues treat the severity of failures as a dimension of reliability in its own right. ([Rabanser et al. 2026](#rabanser-2026), p. 2)

**Grades.** A judge may grade each review on an ordered scale from 1 to 5. Failure is then a cut on the scale, and the requirement has to name it. Suppose the nine reports receive a 5, the misplaced warning a 3 and the two refusals a 1. If a 3 is acceptable, ten of the twelve runs fulfill the function. If a 4 is needed, nine do. The runs are the same and the reliability figure differs.

For each case we therefore report the distribution of outcomes, by kind of failure or by grade, and apply the requirement's cut afterwards. Whoever sets a different cut can then compute their own figure. The spread of grades that one saved review receives when the judge is asked again belongs to [the evaluation]({{< ref "ai/props/repetition-judges-and-measurement-error" >}}#the-reliability-of-the-evaluation).

## Where reliability belongs in our vocabulary


Our conceptual vocabulary groups terms by the questions they help us answer. The groups can overlap. Robustness, for instance, can describe how a capability holds up under changes and can also be a requirement for a product.

| Conceptual role | Examples | Question |
| --- | --- | --- |
| Behavioral dispositions | Capabilities, propensities | What can the system do, and what does it tend to do? |
| Characteristics of behavior and performance | Consistency, sensitivity, robustness, calibration, predictability | What patterns do we observe across cases, conditions and repetitions? |
| Engineering quality properties | Reliability, availability, recoverability, controllability | Can users depend on the required function, and what happens when something goes wrong? |
| Properties of our knowledge and measurements | Measurement reliability, validity, uncertainty | How reproducible are the estimates, what interpretations do they support and what remains uncertain? |

The two levels sit in different rows. Reliability on a fixed input is derived from the system's behavioral dispositions and sits among the characteristics of behavior and performance alongside consistency, sensitivity and robustness: we estimate it from repeated runs by adding a success criterion to consistency. Reliability in use is an engineering quality property. The reliability of an evaluation is a further thing, separate from the reliability of the system it evaluates. See [the reliability of the evaluation]({{< ref "ai/props/repetition-judges-and-measurement-error" >}}#the-reliability-of-the-evaluation).

The distinction guides two related research objectives.

| Understanding the system | Engineering a reliable system |
| --- | --- |
| What dispositions does the system possess? | Which functions must the product fulfill? |
| Under which conditions do they manifest? | How can those functions fail? |
| How do the dispositions interact? | How often and under which conditions do failures occur? |
| What explains the observed behavior? | How can we prevent, contain or recover from failures? |
| What can we predict about new cases? | What can we responsibly commit to delivering? |

## Deciding what to rely on


The team defines the function and the failures it can tolerate. Empirical work tells us how the system behaves and how uncertain those estimates are. A product commitment adds responsibility for the failures that remain. The same evidence might justify offering advisory reviews while leaving automatic approval out of scope.

The next two notes follow the same review through [an investigation of why detection changes]({{< ref "ai/props/cases/investigating-unreliable-behavior" >}}) and [a redesign that can prevent approval even when the agent misses a defect]({{< ref "ai/props/cases/engineering-reliable-ai-systems" >}}).

## Open research question


> To what extent is reliability an additional property of a system, and to what extent is it a way of evaluating the system's existing properties against requirements?

Our current answer depends on the level. On a fixed input, reliability is a property of the system. It is derived from the system's response on single runs, and nothing further causes it. In use, reliability is a way of evaluating the system's existing properties, the dependence among its failures and the mix of conditions against a requirement. Reliability deserves a separate place in engineering because it directs us to investigate failure over actual use and decide what people can depend on. We would reconsider the stronger claim about an independent property if it helped explain or predict something beyond what we could already establish from the system's behavior across cases and sequences, the operating conditions and the requirements.

[Is reliability a disposition?]({{< ref "ai/props/is-reliability-a-disposition" >}}) compares the two readings of reliability and assigns one to each level. It also states [the narrower question that stays open]({{< ref "ai/props/is-reliability-a-disposition" >}}#what-would-help-us-decide-the-remaining-question) about a system in its deployment.

## References


- <span id="harding-2024"></span>Harding, J., & Sharadin, N. (2024). [What is it for a Machine Learning Model to Have a Capability?](https://arxiv.org/abs/2405.08989). [Harding and Sharadin 2024](/sources/551b0d581f7bef7189f61c63ef841669.bin) ([arXiv:2405.08989](https://arxiv.org/abs/2405.08989)). [doi:10.1086/732153](https://doi.org/10.1086/732153).
- <span id="iec-2015-dependability"></span>International Electrotechnical Commission (2015). [International Electrotechnical Vocabulary (IEV) - Part 192: Dependability](https://webstore.iec.ch/en/publication/21886). IEC 60050-192:2015, entry 192-01-24.
- <span id="rabanser-2026"></span>Rabanser, S., Kapoor, S., Kirgis, P., Liu, K., Utpala, S., & Narayanan, A. (2026). [Towards a Science of AI Agent Reliability](https://proceedings.mlr.press/v306/rabanser26a.html). ICML, PMLR 306. [Rabanser et al. 2026](/sources/ede59c8dafd7fcd57beddd762df64450.bin) ([arXiv:2602.16666](https://arxiv.org/abs/2602.16666)).
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
- <span id="yao-2024"></span>Yao, S., Shinn, N., Razavi, P., & Narasimhan, K. (2024). [τ-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains](https://arxiv.org/abs/2406.12045). [Yao et al. 2024](/sources/271cbb826296fcfb4c240f8c381566ad.bin) ([arXiv:2406.12045](https://arxiv.org/abs/2406.12045)).
