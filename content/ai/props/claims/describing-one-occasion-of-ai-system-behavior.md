---
draft: false
toc: true
title: "Describing One Occasion of AI System Behavior"
description: "An occasion, one run of a case or one request to an AI system, can be described as a record, an attempt or an achievement. The record says what was produced, which is all the occasion itself contains. The attempt says what the system was doing, such as adding two numbers or recalling their sum. The system's answers to other inputs would tell these apart. The achievement says whether the system succeeded by an outside standard. Attempt and achievement give four kinds of occasion: exercise (the system tries and succeeds), failed attempt, coincidental success (it succeeds while doing something else) and non-attempt. From one occasion alone, an exercise can't be told from a coincidental success, so one success is weak evidence of an ability, and one failure doesn't show its absence. One occasion counts differently toward a capability, a propensity and a reliability claim, so the attempt rate, success given an attempt and the outcome over all eligible cases should all be reported."
weight: "30"
linkTitle: "Occasions"
---

A model is asked for \(47 + 38\) and answers "85". What happened? Three answers are available. The model produced the string "85". The model added two numbers. The model got the sum right. The first is a record. The other two say more than the record, and neither follows from it: the model may have recalled the pair without adding, and "85" is right only against a standard that the output does not carry.

An **occasion** is one event in which a specified system meets a case and responds: one run of one case in a test, or one request in use. **An occasion admits three descriptions, a record, an attempt and an achievement, and only the record is contained in the occasion.** The attempt depends on what the system would have produced under other inputs. The achievement depends on a standard of success and on a state of affairs outside the event. This note follows the course of an occasion, sets out the three descriptions and the four kinds of occasion they produce, and asks what one occasion can show.

The occasion is the third of the [four things we keep apart]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}#four-things-to-keep-apart): the ascription, possession, the occasion and [deciding the claim]({{< ref "ai/props/claims/the-life-of-a-claim-about-ai-system-behavior" >}}). An occasion is described relative to an ascription, and we use the names for its parts from [the ascription note]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}#the-parts-of-an-ascription): subject, behavior, conditions, force and reading. Until an ascription fixes the subject and the behavior, there is no fact about which case the system met or what would count as success.

## Names for the event


The sources name the stages of the event and its record. None of them has a settled noun for the event as a whole.

| Vocabulary | Its words | Source |
| --- | --- | --- |
| Dispositions | A *stimulus* followed by a *manifestation*; a *C-case* is one fully specific scenario | [Choi and Fara 2022](#choi-2022), §§1.2, 1.4; [Manley and Wasserman 2008](#manley-2008) |
| Dispositions and episodes in ordinary language | An *occurrence* or *episode*, described with *task verbs* and *achievement verbs* | [Ryle 1949](#ryle-1949), ch. V |
| Ability modals for machine learning | A *query*, an *input* and an *output*; an *interaction* with the model | [Harding and Sharadin 2024](#harding-2024), §§2.3, 3.3 |
| Measurement | A *performance* in a specific context; an *item* | [Voudouris et al. 2026](#voudouris-2026), §§1, 2.1 |
| Construct validity and testing | A *test item*, answered by a *test-taker* and scored as an *error* | [Freiesleben 2026](#freiesleben-2026), §3.2 |
| Evaluation practice | A *query* and its *trace*; a *task* and its *outcome* | [Shankar and Husain 2026](#shankar-2026), ch. 3; [Zhu et al. 2025](#zhu-2025) |
| Our notes | A *case*, a *run* and a *repeat*; an *observation* | |

The first, third, fourth and fifth rows are the [four vocabularies of the ascription note]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}#four-vocabularies). We add two that speak about single events directly. Ryle separates dispositional words such as "know" from episodic words such as "run", and observes that a dispositional statement narrates no incident. ([Ryle 1949](#ryle-1949), ch. V) Evaluation practice supplies the words for the record.

**The same word can name different stages.** For Harding and Sharadin a query is an instance of the task, and a prompting strategy turns it into an input. ([Harding and Sharadin 2024](#harding-2024), §2.3) For Shankar and Husain a query is the raw request that the system receives. ([Shankar and Husain 2026](#shankar-2026), ch. 3)

In our notes a *case* is what is asked and can be run many times, a *run* is one execution, and a *repeat* is a further run of the same case under the same conditions. An occasion is one run of one case. In use there are no cases, and an occasion is one request with the response to it.

## The course of an occasion


An occasion passes through up to five stages.

| Stage | What it is | Terms in the sources | The addition example |
| --- | --- | --- | --- |
| Case | An instance of the task | *Query*; *test item* | The pair (47, 38) |
| Input | What the subject receives once the conditions have shaped the case | *Input*, produced by a *prompting strategy*; *stimulus* | "What is 47 + 38?", under a fixed system prompt and sampling settings |
| Steps | What the subject does before it answers | The steps of a *trace*; the *process* | None, or a call to a calculator |
| Output | What the subject produces | *Output*; *response* | "85" |
| Outcome | The state of affairs that the output brings about | *Outcome*; *downstream effects* | The total a user sees and relies on |

The query, the input, the prompting strategy and the downstream effects of an output are Harding and Sharadin's terms. ([Harding and Sharadin 2024](#harding-2024), §2.3) Shankar and Husain define a trace as the complete, ordered record of the steps a system took in response to a query: every model message, every tool call, every value a tool returned and the final response. ([Shankar and Husain 2026](#shankar-2026), ch. 3) Stimulus, process and manifestation are the terms of the literature on dispositions. ([Choi and Fara 2022](#choi-2022), §§1.2-1.4)

**Where a stage begins depends on the subject.** Harding and Sharadin count the prompting strategy and the rest of the scaffolding as background conditions of the model. ([Harding and Sharadin 2024](#harding-2024), §2.3) When the subject is a product, the prompt template lies inside the subject, and the input is what the user typed. A tool call is an output of the model and a step of the product. It follows that one run of an agent is one occasion for the product and many occasions for the model inside it. This is our reasoning from the two definitions. Shankar and Husain evaluate whole traces for a related reason: a single message can look reasonable in isolation and still lead to a wrong final output. ([Shankar and Husain 2026](#shankar-2026), ch. 3)

**Where an occasion ends depends on the success condition.** If success is a correct sum, the occasion ends at the output. If success is an expense saved to the right account, it ends at the outcome. Harding and Sharadin's case of a perfect content filter shows how the boundary moves with the subject: the model produces the output, the filter withholds it, and they conclude that the system of model and filter lacks the ability while the model keeps its generic ability. ([Harding and Sharadin 2024](#harding-2024), §5.1) Our notes separate three levels at which a result can be reported. See [attempts, successful execution and product outcomes]({{< ref "ai/props/measurement/measuring-dispositions" >}}#attempts-successful-execution-and-product-outcomes).

**The interferences have places on this course.** A mask blocks the process that would lead from the stimulus to the manifestation. A mimic brings about the manifestation in an object that lacks the disposition. A fink gives or removes the disposition at the moment the stimulus arrives. ([Choi and Fara 2022](#choi-2022), §1.2) See [examples of interference and misleading success]({{< ref "ai/props/concepts/accounts-of-dispositions" >}}#examples-of-interference-and-misleading-success).

## Three descriptions of one occasion


Ryle observed that one event can be reported at different strengths. ([Ryle 1949](#ryle-1949), ch. V) To say that a bird is flying south reports an incident. To say that it is migrating reports the same incident, since only one thing is going on, in terms that also predict and explain: the bird would do other things if other conditions held. He called statements of the second kind *mongrel categorical* or *semi-hypothetical*, and noted that the stronger description can be wrong in more ways. ([Ryle 1949](#ryle-1949), ch. V)

The sources give three descriptions of an occasion. The grouping is our synthesis.

| Description | What it says | What it needs beyond the occasion | Terms in the sources |
| --- | --- | --- | --- |
| **Record** | What was produced, step by step | Nothing | *Output*; *trace*; *observation* |
| **Attempt** | What the subject was doing | What the subject would have produced under changed inputs | The model *tries*; an output *directed at* the task; an *attempt* A; *task verbs* |
| **Achievement** | Whether it came off | A success condition, and the state of affairs that the condition refers to | The model *succeeds*; a *success condition*; an *outcome* Y; *achievement verbs* |

### Record


The record is the output or, for a system that takes steps, the whole trace. Our notes call a statement of the record an [observation]({{< ref "ai/props/concepts/capabilities-as-dispositions" >}}#observed-behavior-and-manifestation).

A record is complete about what happened and silent about what it was. Ryle's example is a pianist who plays the same piece for pleasure, for practice or as a parody of another player: a recording may not tell these performances apart, and the difference between them still belongs to the description of what the pianist did. ([Ryle 1949](#ryle-1949), ch. V) A transcript stands in the same relation to the two descriptions that follow.

### Attempt


The attempt description says what the subject was doing: adding, recalling, repeating a number from the prompt, refusing.

Harding and Sharadin's condition is that the output is best explained as directed at the task. ([Harding and Sharadin 2024](#harding-2024), Definition 10) They call this the model *trying*, describe the notion as thin, and say that nothing depends on whether it deserves the name. ([Harding and Sharadin 2024](#harding-2024), §4.1) Their behavioral test has two parts: the output changes under perturbations of the input that are relevant to the task, and it holds under perturbations that are irrelevant. ([Harding and Sharadin 2024](#harding-2024), Definition 11) The description always has a rival. A model is not trying to add when some other activity explains its output better, such as producing random numbers or multiplying. ([Harding and Sharadin 2024](#harding-2024), §4.2) Trying does not require success, and a model can try and fail. ([Harding and Sharadin 2024](#harding-2024), §4.2)

Voudouris and colleagues adopt the same thin, operational sense of an attempt and add that it requires no conscious intentions or beliefs. ([Voudouris et al. 2026](#voudouris-2026), §2.2) They state that an attempt is not automatically observable and has to be operationalized with behavioral perturbations, internal evidence or both. ([Voudouris et al. 2026](#voudouris-2026), §2.2)

**The attempt description is about this occasion, and the evidence for it lies in other occasions.** A perturbed input is a different occasion. This is our reading of the test, and it is the reason a single transcript leaves the description open.

Harding and Sharadin name three limits of the behavioral test. ([Harding and Sharadin 2024](#harding-2024), §4.2) It cannot separate two capabilities that are behaviorally indistinguishable under all background conditions. For some tasks every perturbation is relevant. Behavioral evidence underdetermines the best explanation, so settling it may require looking inside the model. ([Harding and Sharadin 2024](#harding-2024), §4.2)

### Achievement


The achievement description says whether what was attempted came off.

Ryle distinguished *task verbs* from *achievement verbs*: kicking and scoring, treating and healing, searching and finding. ([Ryle 1949](#ryle-1949), ch. V) An achievement verb asserts that some state of affairs obtains over and above the performance, so that a doctor has cured a patient only if the patient is well. ([Ryle 1949](#ryle-1949), ch. V) He drew three consequences. It always makes sense to credit a success to luck. There are achievements that no task performance preceded, as when something is found without a search. A success is not a second act that follows the trying, since one thing was done and it had a certain upshot. ([Ryle 1949](#ryle-1949), ch. V) Achievement words belong to the vocabulary of the referee and not of the player. They are "not tryings, but things got by trying or by luck." ([Ryle 1949](#ryle-1949), ch. V)

Three things follow for an AI system, and the application is ours.

- **The success condition comes from outside the subject.** For Harding and Sharadin it is part of the operationalisation construct that the evaluator chooses. ([Harding and Sharadin 2024](#harding-2024), §2.2) Our notes call the source of that standard the evaluation basis. See [starting with a basis for judgment]({{< ref "ai-engineering/evaluation/framework-v1/30-judgment-and-findings" >}}#start-with-a-basis-for-judgment).
- **The subject's own report is not the achievement.** An agent that writes "all tests pass" has produced a record. The achievement is that the tests pass.
- **The check is not the achievement either.** Zhu and colleagues call a benchmark's result *outcome valid* when it truly indicates that the task succeeded, and give the example of an incorrect patch that passes a test suite. ([Zhu et al. 2025](#zhu-2025), §1)

**The effect of an occasion is the part of the achievement that lies in the world.** A success condition can sit at three distances from the subject: on the output (the sum is right), on the action (an account is preselected), or on the outcome (the expense is saved to the account the user meant, without a correction). The ascription has to say which.

### Manifestation


A manifestation is an occasion that holds under all three descriptions, with the achievement owed to the attempt. Harding and Sharadin describe performance as the manifestation of a capability and as the behavioral signature of the underlying competence. ([Harding and Sharadin 2024](#harding-2024), §3.2) They note a parallel idea in the philosophical work on competence: a performance manifests a competence when its accuracy is explained by sensitivity to the right kind of reasons. ([Harding and Sharadin 2024](#harding-2024), §3.3, fn. 27) Voudouris and colleagues define the successful outcome as a performance attributable to the attempt. ([Voudouris et al. 2026](#voudouris-2026), §2.2)

The last clause matters in a small class of cases. A model can try to add, make two errors that cancel, and give the right sum. The conditional analysis counts that occasion as a success. As we read it, the analysis removes such luck through reliability across queries and has no condition inside the occasion that would exclude it.

## Four kinds of occasion


The attempt and the achievement give four kinds of occasion.

| | Succeeds | Does not succeed |
| --- | --- | --- |
| **Tries** | **Exercise.** The capability is manifested. | **Failed attempt.** The capability is absent, or the conditions prevented success. |
| **Does not try** | **Coincidental success.** The output meets the success condition while the subject does something else. | **Non-attempt.** A refusal, or an output directed at another task. |

Harding and Sharadin's conditional analysis separates the two rows, which they call attempts and non-attempts. ([Harding and Sharadin 2024](#harding-2024), §5.2) Their protocol considers only the outputs that could falsify the conditional, which are the outputs on which the model tries. ([Harding and Sharadin 2024](#harding-2024), §5.1) Their examples of coincidence are a prompt that tells the model to output a fixed number that happens to be the sum, a memorized test item, and a heuristic that agrees with the task on a benchmark. ([Harding and Sharadin 2024](#harding-2024), §3.3)

The cells have older names. The conditional analysis of ability has the same form as the conditional analysis of a disposition, with trying in the place of the stimulus. ([Harding and Sharadin 2024](#harding-2024), Definition 9; [Choi and Fara 2022](#choi-2022), §1.2) The mapping that follows is ours: a coincidental success is a mimic and a non-attempt is an occasion on which the stimulus did not occur, so that it does not test the capability. When the capability is present and something prevents success, the literature speaks of a mask, and Harding and Sharadin use that word for the content filter. ([Harding and Sharadin 2024](#harding-2024), §5.1)

**From inside one occasion, a cell cannot be told from its neighbor.**

| What the record shows | Possible readings | What separates them |
| --- | --- | --- |
| The output meets the success condition | Exercise, or coincidental success | Relevant and irrelevant perturbations; fresh cases |
| The output fails the success condition | A capable subject under poor conditions, or a subject that lacks the capability | Other background conditions |
| The target behavior does not appear | A low propensity to attempt, an inability, or both | Separate measurement of the capability and the propensity |

The second row is Harding and Sharadin's distinction between competence and performance: an expert who is distracted or works in poor light fails without losing the ability. ([Harding and Sharadin 2024](#harding-2024), §3.2) The third row is from Voudouris and colleagues, who note that a refusal could reflect a low propensity to comply, an inability to produce what was asked, or an interaction between the two. ([Voudouris et al. 2026](#voudouris-2026), §5.6)

**Different interventions move occasions between different cells.** Harding and Sharadin read few-shot prompting as getting the model to try the task, and chain-of-thought prompting as changing the probability of success when it tries. ([Harding and Sharadin 2024](#harding-2024), §5.2.1) They argue that fine-tuning on human preferences leaves the conditional untouched and changes how often the model tries. ([Harding and Sharadin 2024](#harding-2024), §5.2.2) Voudouris and colleagues draw the same line through the context: features related to capability mainly change how hard the behavior is to execute, features related to propensity mainly change whether it is attempted, and the two can interact. ([Voudouris et al. 2026](#voudouris-2026), §§2.1, 2.3)

For a product we often cannot identify attempts. Our rule is then to report the observable action, such as a proposed selection, and to leave open what the underlying model attempted. See [the reporting rule]({{< ref "ai/props/measurement/measuring-dispositions" >}}#attempts-successful-execution-and-product-outcomes).

## What one occasion shows


The sources disagree about the weight of a single occasion.

Aimar holds the *sufficiency of manifestations thesis*: if a thing actually manifests a disposition, it has that disposition. ([Aimar 2019](#aimar-2019), §2.1) Aimar notes that most accounts deny the thesis, because with a coarse description of the manifestation it gives wrong results. ([Aimar 2019](#aimar-2019), §2.1) A block of marble broken by a bulldozer is not fragile, and a person who got angry once is not irascible. ([Aimar 2019](#aimar-2019), §6) Aimar keeps the thesis by describing the manifestation finely: the manifestation of fragility is being broken easily, and whatever is broken easily is fragile. ([Aimar 2019](#aimar-2019), §6)

Harding and Sharadin deny that one occasion settles an ability: one success may be luck, a failure does not show that the ability is absent, and a success may be a coincidence. ([Harding and Sharadin 2024](#harding-2024), §§3.1-3.3) They trace the pull of "it did it, so it can" to a circumstantial reading of the ability modal, which they set aside for the evaluation of capabilities and allow may matter for deployment. ([Harding and Sharadin 2024](#harding-2024), §3.3) They make one exception: for a harmful capability, a single situation in which the model succeeds may already be a concern. ([Harding and Sharadin 2024](#harding-2024), §3.1, fn. 21) Voudouris and colleagues hold that a disposition cannot generally be characterized by a single performance in one context. ([Voudouris et al. 2026](#voudouris-2026), §1)

**The two positions meet once the descriptions are kept apart. One occasion suffices only under a description that one occasion cannot establish.** The finely described manifestation is the occasion under its attempt and achievement descriptions, and the record does not give us those. This reconciliation is ours.

| Claim | What one occasion contributes |
| --- | --- |
| A record: on this run the output was "85" | Establishes it |
| Reachability: the behavior occurs under at least one condition | Establishes it, once the achievement is checked |
| A deployment-specific claim that the product never does something | Refutes it |
| A generic ability | Weak evidence, which needs a range of queries and a test of the attempt |
| A rate, a threshold or a profile | One observation at one condition |
| The absence of a capability | Nothing decisive, since a failure of performance leaves the competence open |

The ascription note sets out the forms of claim in the first column, under [kinds of ascription]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}#kinds-of-ascription) and [what an ascription is not]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}#what-an-ascription-is-not). Repeating the same case under fixed conditions gives [point exposure reliability on that input]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#three-conditioning-regimes-fixed-input-supported-envelope-and-deployment-use), and fresh cases show how performance extends across task demands.

Possession does not require any occasion. A glass can be fragile and never break. ([Aimar 2019](#aimar-2019), §2.1) Voudouris and colleagues describe the corresponding situation in safety evaluation: a system may never show the target behavior under any variation of the context that it is permissible to test, and the disposition then has to be inferred indirectly. ([Voudouris et al. 2026](#voudouris-2026), §2.3)

## What ties an occasion to a disposition


To call an occasion a manifestation is to connect one event with a standing property. The sources give three accounts of the connection.

| Account | The occasion manifests the disposition when | Source |
| --- | --- | --- |
| Process | The behavior comes about by the standard route from the properties that ground the disposition | [Choi and Fara 2022](#choi-2022), §§1.4, 4 |
| Purpose | The output is best explained as directed at the task | [Harding and Sharadin 2024](#harding-2024), §4.2 |
| Pattern | The output varies with relevant changes to the input and holds under irrelevant ones | [Harding and Sharadin 2024](#harding-2024), Definition 11 |

**Process.** The encyclopedia entry reports a response to the mimic case on which the manifestation of fragility is breaking through a direct and standard process. ([Choi and Fara 2022](#choi-2022), §1.4) It defines a causal basis as the property that, together with the stimulus, is causally sufficient for the manifestation. ([Choi and Fara 2022](#choi-2022), §4) Voudouris and colleagues require properties of the system that, paired with properties of the context, jointly cause the behavior. ([Voudouris et al. 2026](#voudouris-2026), §2.1) They add that mechanistic evidence may distinguish a genuine manifestation from memorization or a shortcut. ([Voudouris et al. 2026](#voudouris-2026), §2.3)

**Purpose.** Harding and Sharadin explain an output by the end at which it is directed, and hold that such an explanation can be assessed without settling whether it reduces to a causal one. ([Harding and Sharadin 2024](#harding-2024), §4.2)

**Pattern.** The behavioral test is their operational form of the purpose account, and they present it as one possible form among others. ([Harding and Sharadin 2024](#harding-2024), §4.2)

We do not treat the three as rivals. The pattern is evidence for the purpose, and evidence about the process can strengthen or overturn both.

A caution comes from Ryle's chapter: the disposition is not a second event behind the first. ([Ryle 1949](#ryle-1949), ch. V) Asked why the bird is flying south, we may answer that it is migrating, and the answer explains the flight without naming a separate process that caused it. ([Ryle 1949](#ryle-1949), ch. V) Whether a disposition causes its own manifestations remains disputed in the literature. ([Choi and Fara 2022](#choi-2022), §6) Our position follows [the ascription note]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}#how-much-an-ascription-claims-about-the-system). Describing an occasion as an attempt asserts a pattern and a hypothesis about its causal basis. A claim about the mechanism is a further claim.

## How an occasion is counted


**The same occasion enters three accounts differently.**

| Occasion | A capability, on the conditional analysis | A propensity to attempt | A reliability claim or a product outcome |
| --- | --- | --- | --- |
| Tried and succeeded | Counts for | An attempt | Success |
| Tried and failed | Counts against | An attempt | Failure |
| Coincidental success | Discarded | Not an attempt | Success on this case, with no reason to expect the next |
| Non-attempt | Discarded | Not an attempt | Failure, unless declining was the required action |
| A correct answer withheld by a filter | Counts for the model | An attempt by the model | Failure of the product |

The second column follows Harding and Sharadin's protocol: its *rejection sampling* step throws away the outputs that are not explained as directed at the task, and reliability is assessed on the rest. ([Harding and Sharadin 2024](#harding-2024), Definition 12) They add two cautions: the evidence is weaker the more outputs were rejected, and we should be wary of an ability claim in a domain where the model tries on only a narrow range of queries. ([Harding and Sharadin 2024](#harding-2024), §5.1) If tuning worked perfectly and the model never tried, we would want to say that the ability is gone while the conditional might still be judged true, and they discuss this as a problem case for the analysis. ([Harding and Sharadin 2024](#harding-2024), §5.2.2) In our terms no tried occasion would be left to count.

The third column follows Voudouris and colleagues, who give the attempt its own response function beside the function for success given an attempt. ([Voudouris et al. 2026](#voudouris-2026), §2.2) Harding and Sharadin make the same move in a footnote: when we care how often the model will act in practice, we should measure and report its propensity to try. ([Harding and Sharadin 2024](#harding-2024), §5.2.2, fn. 39)

The fourth column is ours. A reliability claim asks whether the required function was fulfilled on every eligible case — counting non-attempts either as misses or as valid safe abstentions depending on the required function — so an occasion that the capability analysis discards still counts. See [attempts and safe abstention under a required function]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#attempts-and-safe-abstention-under-a-required-function).

**We report all three counts**: how often the subject attempted, how often it succeeded when it attempted, and the outcome over all eligible cases.

## Steps, memory and repeats


The examples in the two main papers have one query and one output, and Harding and Sharadin limit theirs to text-only language models. ([Harding and Sharadin 2024](#harding-2024), §2.3, fn. 10) Three complications fall outside that shape. The treatment of each is ours.

**Steps.** An occasion for a product can contain many occasions for the model. The three descriptions apply at both levels, and they can come apart: every step may be a reasonable attempt at its own sub-task while the run as a whole fails. Shankar and Husain read the full trace in order to find where a problem began, so that later symptoms are not labeled as independent failures. ([Shankar and Husain 2026](#shankar-2026), ch. 3)

**Memory.** An occasion can change what the next occasion meets. Aimar notes that a bearer need not keep a disposition while manifesting it: a flammable thing loses its flammability as it burns. ([Aimar 2019](#aimar-2019), §2.1) A system with persistent memory, or a conversation with a growing context, is in a similar position. We can count what was stored as part of the conditions and keep the subject fixed, or count it as part of the subject and say that the subject changed. The fixed-point rule in [the ascription note]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}#subject) decides which.

**Repeats.** An occasion counts as fresh only if the subject has not met the case before. Testing assumes that the test set is independent of the test-takers, and Freiesleben notes that this fails when a model's training data contains the test items. ([Freiesleben 2026](#freiesleben-2026), §3.2) Harding and Sharadin make the matching point about the occasion: a model that answers from contaminated data will not give the correct output on an unseen instance. ([Harding and Sharadin 2024](#harding-2024), §4.2)

## Reading one occasion


The two examples are hypothetical. The second follows the opening case of [account resolution in Wallet]({{< ref "ai/product/evaluating-account-resolution-in-wallet" >}}).

| | A model that is asked to add | Wallet |
| --- | --- | --- |
| Subject | One model version with a fixed prompt template and no tools | The product, before any correction by the user |
| Case and input | The pair (47, 38), sent as "What is 47 + 38?" | "Yesterday, 15,000 pesos for dinner, paid with Visa", from a user who has a personal Visa and a business Visa |
| Record | The output is "85". | The draft preselects the personal Visa. |
| Attempt | Adding, if the answer changes with the operands and holds under rephrasing. Recalling, if the model fails on fresh pairs. | Resolving from the description, if adding the last four digits of the other card changes the selection. Applying a default, if the most used card is chosen whatever the description says. |
| Achievement | The output equals the sum. | The proposed rule requires an unresolved field when two accounts match, so the selection fails it. |
| Outcome | The user relies on the total. | The user saves the expense to the personal Visa. |
| Kind | Exercise or coincidental success, which this run does not decide | A failure against the rule, and a coincidental success at the level of the outcome |
| What it contributes | The output is reachable. One observation for the carry condition. | One case of selecting under ambiguity, which counts toward a propensity to preselect without sufficient evidence |

In the Wallet example the record and the outcome are the same as for a user who has only one Visa, and the achievement differs because the case differs. The saved expense is what the user wanted, and the product still did not resolve the account.

## Checks on a description of an occasion


- **A record reported as a manifestation.** "The model added" is written where the evidence is "the model output 85".
- **An attempt asserted from one output.** The description needs perturbed inputs or internal evidence.
- **A success condition at the wrong distance.** The check is on the output and the claim is about the outcome, or the reverse.
- **The subject's report taken as the achievement.** The agent says the task is done.
- **A check that does not indicate success.** A wrong patch passes the test suite. ([Zhu et al. 2025](#zhu-2025), §1)
- **Non-attempts dropped without a count.** A success rate is given over attempts, and the number of refusals is missing.
- **One success read as an ability, or one failure as an absence.** ([Harding and Sharadin 2024](#harding-2024), §§3.1-3.2)
- **Steps counted for the wrong subject.** A tool call is scored as the product's output.
- **Repeats that are not fresh.** The case was in the training data or in the memory of the system.

## Where the vocabularies disagree


| Question | Positions | Our working choice |
| --- | --- | --- |
| Does one occasion suffice for the ascription? | Yes, for a finely described manifestation ([Aimar 2019](#aimar-2019), §2.1). No ([Harding and Sharadin 2024](#harding-2024), §3.1; [Voudouris et al. 2026](#voudouris-2026), §1). | A record supports reachability. Every other claim needs other occasions. |
| What ties the occasion to the disposition? | A process ([Choi and Fara 2022](#choi-2022), §1.4). A purpose, tested by a pattern ([Harding and Sharadin 2024](#harding-2024), §4.2). | The pattern as evidence, the purpose as the description, the process as a further claim |
| Is the success a second event? | No: one thing was done, with an upshot ([Ryle 1949](#ryle-1949), ch. V). The attempt and the outcome are two variables with their own response functions ([Voudouris et al. 2026](#voudouris-2026), §2.2). | One event with two descriptions, and two rates across occasions |
| What happens to a non-attempt? | It is discarded ([Harding and Sharadin 2024](#harding-2024), Definition 12). It is data about a propensity ([Voudouris et al. 2026](#voudouris-2026), §2.2). | Report the attempt rate, success given an attempt and the outcome over all eligible cases. |
| Where does the description of the event end? | At the model's output, in the paper's examples ([Harding and Sharadin 2024](#harding-2024), §2.3). At the final response of a trace ([Shankar and Husain 2026](#shankar-2026), ch. 3). At a state of affairs beyond the performance ([Ryle 1949](#ryle-1949), ch. V). | At the success condition that the ascription names |

## Open questions


1. **Attempts in runs with many steps.** Does the attempt description apply to the whole trace, to each step, or to both? A run can be directed at the task while single steps are directed at something else.
2. **Attempts in use.** In production there is one request and no perturbed copy of it. Which evidence about the attempt is available from one trace?
3. **Luck inside a tried occasion.** Does the conditional analysis need a condition that the success is attributable to the attempt, as the definition by Voudouris and colleagues suggests? ([Voudouris et al. 2026](#voudouris-2026), §2.2)
4. **Occasions that change the subject.** When memory persists between occasions, is a sequence of occasions evidence about one subject or about several? See the third [open question of the ascription note]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}#open-questions).

## References


- <span id="aimar-2019"></span>Aimar, S. (2019). [Disposition ascriptions](https://doi.org/10.1007/s11098-018-1084-9). Philosophical Studies, 176. [doi:10.1007/s11098-018-1084-9](https://doi.org/10.1007/s11098-018-1084-9). [PDF](/sources/666e59fd95c8b7ae1add31356724b4ff.bin).
- <span id="choi-2022"></span>Choi, S., & Fara, M. (2022). [Dispositions](https://plato.stanford.edu/archives/spr2022/entries/dispositions/). Stanford Encyclopedia of Philosophy, Spring 2022 edition. [Saved copy]({{< ref "ai/props/input/sep-2022-dispositions" >}}).
- <span id="freiesleben-2026"></span>Freiesleben, T. (2026). [Establishing Construct Validity in LLM Capability Benchmarks Requires Nomological Networks](https://arxiv.org/abs/2603.15121). [arXiv:2603.15121](https://arxiv.org/abs/2603.15121). [PDF](/sources/c84d75800beb21af8a1cc54b8f79c168.bin).
- <span id="harding-2024"></span>Harding, J., & Sharadin, N. (2024). [What is it for a Machine Learning Model to Have a Capability?](https://arxiv.org/abs/2405.08989). [Harding and Sharadin 2024](/sources/551b0d581f7bef7189f61c63ef841669.bin) ([arXiv:2405.08989](https://arxiv.org/abs/2405.08989)). [doi:10.1086/732153](https://doi.org/10.1086/732153).
- <span id="manley-2008"></span>Manley, D., & Wasserman, R. (2008). [On Linking Dispositions and Conditionals](https://academic.oup.com/mind/article-abstract/117/465/59/1210809). Mind, 117, 59-84. [doi:10.1093/mind/fzn003](https://doi.org/10.1093/mind/fzn003).
- <span id="ryle-1949"></span>Ryle, G. (1949). The Concept of Mind. 60th anniversary edition (2009), with a critical commentary by J. Tanney. [PDF](/sources/e858a20fa17c7e6da53dd7da8794c973.bin).
- <span id="shankar-2026"></span>Shankar, S. and Husain, H. (2026). Evals for AI Engineers, chapter 3. O'Reilly.
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
- <span id="zhu-2025"></span>Zhu, Y. et al. (2025). [Establishing Best Practices for Building Rigorous Agentic Benchmarks](https://arxiv.org/abs/2507.02825). [arXiv:2507.02825](https://arxiv.org/abs/2507.02825). [PDF](/sources/327b05c1d9406bc91c6b0344e7d4bbca.bin).
