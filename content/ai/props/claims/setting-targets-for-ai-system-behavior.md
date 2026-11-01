---
draft: false
toc: true
title: "Setting Targets for AI System Behavior"
description: "A target states a property someone wants a specified AI system to have. If the system does otherwise, it has missed, and the target stays in force. Besides the statement itself, a target has a holder, a purpose, a strength and a consequence. Its strength runs from an aspiration to a commitment, which needs a supported claim or a design that avoids the uncertain behavior. A miss is first placed in one of four gaps: the target misstates what is wanted, the instructions leave part of the target out, the system does otherwise than it was told, or the evaluation checks something else. Only the third is a fact about the system itself. Targets can also be found by reading failures. Wanted behavior gets an error budget; prohibited behavior gets a red line, kept by design and not by a measured rate. A target lowered after each miss only describes the system. The scheme is the author's synthesis, built mainly on software architecture, site reliability, product discovery and evaluation practice."
weight: "50"
linkTitle: "Targets"
---

A product brief says: "The assistant gets totals right." A test of the model then shows 78 correct sums in 100. Has anything failed? The brief does not say which sums, how often, or what follows from a wrong one. One reader takes the sentence as a hope, a second as a condition for release, and a third as a promise already made to users.

A **target** is a statement of a property that someone wants a specified system to have. **A target has the parts of an ascription and the opposite direction of fit.** When an ascription and the system disagree, the ascription is wrong. When a target and the system disagree, the system has missed the target, and the target stays in force. This note sets out the parts of a target, how firmly a target can be held, how a stated target can differ from the want behind it, and what gives way on a miss.

[The ascription note]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}#what-an-ascription-is-not) separates a target from an ascription in one paragraph, and [the life of a claim]({{< ref "ai/props/claims/the-life-of-a-claim-about-ai-system-behavior" >}}#four-statements-between-a-score-and-a-decision) ends its chain of statements with a commitment. This note covers what those two leave out. *Direction of fit* is a phrase from the philosophy of language and action. Its sources are not in our library, and we use the phrase without having checked them.

## Names for what is wanted


| Vocabulary | Its words for what is wanted | What the words add | Source |
| --- | --- | --- | --- |
| Ability modals and measurement | No word for a target. The capability we care about in deployment; behaviours that a system should never manifest. | The want is the reason to measure | [Harding and Sharadin 2024](#harding-2024), §2.4; [Voudouris et al. 2026](#voudouris-2026), §2.3 |
| Software architecture | A *quality attribute requirement*, written as a *scenario*; an *architecturally significant requirement* | Six parts, with a measure that makes the requirement testable | [Bass et al. 2021](#bass-2021), §3.3, ch. 19 |
| Site reliability | A *service level indicator*, *objective* and *agreement*; an *error budget* | A target value for a measured quantity, and an allowance for misses | [Beyer et al. 2016](#beyer-2016), chs. 3-4 |
| Objectives and key results | An *objective* with *key results*; *committed* and *aspirational* objectives | Two strengths of wanting | [Doerr 2018](#doerr-2018), chs. 1, 12 |
| Product discovery | An *outcome*; a *learning goal* and a *performance goal*; a *high-integrity commitment* | A target comes after learning, and a commitment after discovery | [Torres 2021](#torres-2021), ch. 3; [Cagan 2018](#cagan-2018), ch. 23 |
| Incremental commitment | *Requirements*, decided at *commitment reviews* on *feasibility evidence* | Evidence as the basis of a commitment | [Boehm et al. 2014](#boehm-2014), ch. 3 |
| Requirements engineering for machine learning | *Non-functional* and *functional requirements*; a specification as a contract | A requirement on a model is implemented through its training data | [Vonderhaar et al. 2025](#vonderhaar-2025) |
| Alignment | An *objective*; human *preferences*; the *standard model* | The objective given to a machine may differ from what is wanted | [Russell 2019](#russell-2019), chs. 1, 7; [Hadfield-Menell et al. 2016](#hadfield-menell-2016), §1 |
| Evaluation practice | *Intent*, *instructions* and *criteria*; *desiderata*; a *failure mode*, for what is not wanted | The gap between what we want and what we tell the system, and wants that are found by reading failures | [Shankar and Husain 2026](#shankar-2026), chs. 1, 3, 4; [Liang et al. 2023](#liang-2023), §1 |
| Argument-based validity | A *tolerance*, a *loss function*, a *red line* | These are choices of value | [Reynolds 2026](#reynolds-2026), §4.5 |
| Our notes | An *evaluation basis*; a *provisional expectation* and an *obligation*; a *production commitment* | The basis for calling an outcome a failure | |

**The papers behind the earlier notes have no object for a target.** Harding and Sharadin write of the capability we care about when a model is deployed and of harmful capabilities. ([Harding and Sharadin 2024](#harding-2024), §§2.4, 3.1) Voudouris and colleagues note that regulation increasingly requires assessments of capabilities and propensities, and that for many safety-sensitive behaviours it is desirable that a system never manifests them. ([Voudouris et al. 2026](#voudouris-2026), §§1, 2.3) In both papers the want explains why a property is measured, and it stays outside the account of the property.

The object comes from software architecture, operations, management and product work. Those sources were written about conventional software and about teams. Applying their terms to the behavior of AI systems is our step, and the sections below say where the terms fit and where they strain.

## A target has the parts of an ascription


Bass and colleagues find three problems in the usual talk about quality attributes, and the first is that a bare attribute name cannot be tested: to say that a system will be modifiable says nothing, since every system is modifiable with respect to some changes and not to others. ([Bass et al. 2021](#bass-2021), §3.2) Their remedy is to write every quality attribute requirement as a *scenario* with six parts. ([Bass et al. 2021](#bass-2021), §3.3) The parts line up with the [five parts of an ascription]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}#the-parts-of-an-ascription).

| Part of an ascription | Quality attribute scenario | Service level objective | Production commitment |
| --- | --- | --- | --- |
| Subject | *Artifact*: the system, or the part of it that the stimulus reaches | The service | The product |
| Behavior | *Response*: what the system should do when the stimulus arrives | What the *indicator* measures | Supported behavior and failure behavior |
| Conditions | *Stimulus*, *stimulus source* and *environment* | The conditions under which the objective is valid | Supported situations and limits |
| Force | *Response measure* | A target value or range, over a stated period | Required conditions |
| Reading | A *general* scenario, or a *concrete* one for a single system | Default definitions of the indicators | The stated scope |

The second column follows Bass and colleagues, the third follows the Google book on site reliability, and the fourth follows our [production commitment]({{< ref "ai/product/operating-model/production-commitment" >}}#parts-of-a-production-commitment). ([Bass et al. 2021](#bass-2021), §3.3; [Beyer et al. 2016](#beyer-2016), ch. 4) The alignment with the five parts is ours.

**The sources state the direction of fit in their own terms.** Bass and colleagues describe the response as "something the architect undertakes to satisfy." ([Bass et al. 2021](#bass-2021), §3.3) The response measure exists so that the scenario can be tested, which for them means finding out whether the architect achieved it. ([Bass et al. 2021](#bass-2021), §3.3) In the site reliability book an objective is a target value or range for a level of service that an indicator measures, and it should say how it is measured and under which conditions it is valid. ([Beyer et al. 2016](#beyer-2016), ch. 4) Doerr's key results are measurable and verifiable, and at the end of the period each one has been met or it has not. ([Doerr 2018](#doerr-2018), ch. 1)

Three differences from an ascription show up inside the parts. All three are our observations.

**The subject of a target is usually the product, and it continues through changes.** The subject of a claim is a configuration, so a new model version ends the claim. See [revisiting or retiring a claim]({{< ref "ai/props/claims/the-life-of-a-claim-about-ai-system-behavior" >}}#revisit-or-retire). Our commitment note asks for [a statement of behavior]({{< ref "ai/product/operating-model/production-commitment" >}}#define-what-people-can-rely-on) that a user can observe and that requires no particular model, prompt or design. A target of that kind stays in force through an update. Each new configuration then needs its own claim, compared with the same target.

**The conditions carry a different quantifier.** Harding and Sharadin's definition of an ability asks whether some set of background conditions exists under which the model reliably succeeds when it tries. ([Harding and Sharadin 2024](#harding-2024), Definition 10) A target for wanted behavior covers the conditions of use, in the mix in which they occur. A target for prohibited behavior covers every condition, including those that someone arranges on purpose. See [where a reliability claim departs from a capability ascription]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#where-a-reliability-claim-departs-from-a-capability-ascription).

**A target says which count it concerns.** An occasion can be counted in [three ways]({{< ref "ai/props/claims/describing-one-occasion-of-ai-system-behavior" >}}#how-an-occasion-is-counted): how often the system attempts, how often it succeeds when it attempts, and the outcome over all eligible cases. An ability claim uses the second. A target for a product usually concerns the third, and it has to say whether a refusal or an empty answer is a miss. Our commitment note makes failure behavior a part of its own for this reason.

## What a target adds


| Part of a target | What it records | Example |
| --- | --- | --- |
| Statement | The subject, the behavior, the conditions, the force and the reading | "For every confirmed transaction with up to twenty amounts, the total that the product shows equals the exact sum of the amounts." |
| Holder | Who wants it, who may change it and who answers for a miss | The product owner |
| Purpose | The want that the statement stands for | Users stop adding the amounts by hand |
| Strength | How firmly it is held | A requirement, meant to become a commitment |
| Consequence | What follows a miss, and for whom | A release that shows a wrong total is blocked |

The four rows below the statement are our synthesis. They are the counterpart of what [a claim adds to an ascription]({{< ref "ai/props/claims/the-life-of-a-claim-about-ai-system-behavior" >}}#what-a-claim-adds-to-an-ascription): an owner, evidence, a status, a use and a term.

**The holder.** The sources name different holders. In the site reliability book product management defines the objective, a monitoring system measures the result as a neutral party, and the reliability team has the authority to stop launches. ([Beyer et al. 2016](#beyer-2016), ch. 3) Bass and colleagues gather requirements from stakeholders and from business goals, and tell of a project whose architects were not responsible for security because someone else was. ([Bass et al. 2021](#bass-2021), §§3.3, 19.2-19.3) Torres makes a team's outcome the result of a negotiation between a product leader and the team. ([Torres 2021](#torres-2021), ch. 3) Boehm and colleagues hold that a system succeeds only if it makes winners of its success-critical stakeholders, who negotiate among themselves. ([Boehm et al. 2014](#boehm-2014)) Shankar and Husain recommend, for smaller teams, one principal domain expert whose judgment is the standard for evaluation. ([Shankar and Husain 2026](#shankar-2026), ch. 4) Hidalgo reduces the question whether a service is reliable to the question whether it does what its users need. ([Hidalgo 2020](#hidalgo-2020), ch. 1) We separate four roles: the people whose want it is, the person who states the target and may change it, the party that measures, and the party that answers for a miss.

**The purpose.** Bass and colleagues call business goals the reason a system is built, and gather the significant requirements by understanding those goals. ([Bass et al. 2021](#bass-2021), §19.3) The site reliability book says objectives should reflect what users care about. ([Beyer et al. 2016](#beyer-2016), ch. 4) Torres separates a *product outcome*, which a team can influence, from the *business outcome* it is meant to move. ([Torres 2021](#torres-2021), ch. 3) We write the purpose next to the statement because the statement can miss it, as a later section shows.

**The consequence.** The site reliability book gives a test that separates an agreement from an objective: ask what happens when the objective is missed, and if no explicit consequence follows, it is an objective. ([Beyer et al. 2016](#beyer-2016), ch. 4) The strength of a target and the consequence of a miss are therefore two views of one thing.

## Four strengths


| Strength | What the holder says | What a miss means | Terms in the sources |
| --- | --- | --- | --- |
| **Aspiration** | We would like the system to do this, and we do not yet know how to get there | It is expected in part, and it shows the distance to the want | An *aspirational* objective ([Doerr 2018](#doerr-2018), ch. 12) |
| **Objective** | This is the value we steer toward | Work is redirected until the value is met | A *service level objective* ([Beyer et al. 2016](#beyer-2016), ch. 4); a *performance goal* ([Torres 2021](#torres-2021), ch. 3) |
| **Requirement** | Without this the system is a failure | The system is not released, or the project has failed | A *requirement*, a must-have ([Bass et al. 2021](#bass-2021), ch. 19); a *committed* objective ([Doerr 2018](#doerr-2018), ch. 12); a *deploy gate* ([Shankar and Husain 2026](#shankar-2026), ch. 9) |
| **Commitment** | Others may rely on this, and we answer for it | A promise to someone else is broken | A *service level agreement* ([Beyer et al. 2016](#beyer-2016), ch. 4); a *high-integrity commitment* ([Cagan 2018](#cagan-2018), ch. 23); a *production commitment*, in our notes |

The four strengths are our synthesis. Each source has two, and the sources divide the range at different points.

| Source | The weaker kind | The stronger kind | What separates them |
| --- | --- | --- | --- |
| [Doerr 2018](#doerr-2018), ch. 12 | *Aspirational* | *Committed* | Whether full attainment is expected |
| [Torres 2021](#torres-2021), ch. 3 | *Learning goal* | *Performance goal* | Whether the team knows a strategy for reaching a stated value |
| [Bass et al. 2021](#bass-2021), §19.4 | Medium or low business value | High business value, a must-have | Whether a miss makes the project fail |
| [Beyer et al. 2016](#beyer-2016), ch. 4 | *Objective* | *Agreement* | Whether a miss has an explicit consequence for users |
| [Cagan 2018](#cagan-2018), ch. 23 | Work in discovery | *High-integrity commitment* | Whether the solution has been validated |
| Our notes | *Provisional expectation* | *Obligation* | Whether an active commitment stands behind it |

Doerr reports that Google sorts its objectives into the two kinds. ([Doerr 2018](#doerr-2018), ch. 12) Committed objectives are to be achieved in full within a set time, and aspirational ones are challenging by definition and are missed at a considerable rate. ([Doerr 2018](#doerr-2018), ch. 12) Our own pair follows [the basis for judgment in our evaluation framework]({{< ref "ai-engineering/evaluation/framework-v1/30-judgment-and-findings" >}}#start-with-a-basis-for-judgment): during discovery a candidate design supplies a provisional expectation, and during delivery an active commitment supplies an obligation.

**Recording the wrong strength has a cost in both directions.** The playbook that Doerr reprints lists the failure to tell the two kinds apart as its first trap. ([Doerr 2018](#doerr-2018), Resource 1) A commitment marked as an aspiration is not taken seriously, and an aspiration marked as a commitment makes a team defensive and draws people away from the commitments that are real. ([Doerr 2018](#doerr-2018), Resource 1) For an AI system the same two errors read as follows. An aspiration recorded as a requirement blocks a release on a value that no one knows how to reach. A requirement recorded as an aspiration ships.

**Below the first strength there is a want with no target.** Torres cites research in which specific, challenging goals lowered performance on complex tasks when a team had no strategy for reaching them, and advises starting with a learning goal. ([Torres 2021](#torres-2021), ch. 3) She adds that a team is often unsure how an outcome should be measured, and has to learn that too. ([Torres 2021](#torres-2021), ch. 3) Bass and colleagues describe stakeholders who cannot state a requirement and can still reject absurd values, which yields a range of acceptable values that is enough to choose a design. ([Bass et al. 2021](#bass-2021), §19.2) Boehm and colleagues observe that users of complex, interactive systems are less and less able to specify requirements in advance, and that such requirements emerge through prototypes. ([Boehm et al. 2014](#boehm-2014), ch. 3) Cagan, following Jeff Patton, separates building to learn from building to earn, and puts the line between discovery and delivery, where a product has to work as advertised. ([Cagan 2026](#cagan-2026)) See [two ways to develop our understanding]({{< ref "ai/product/discovering-behavioral-properties-and-making-product-commitments" >}}#two-ways-to-develop-our-understanding).

**Evidence moves a target up.** Cagan's teams ask for time in discovery to validate a solution for value, usability, feasibility and viability, and only then commit to a date and to results. ([Cagan 2018](#cagan-2018), chs. 23, 33) In the incremental commitment model a commitment review rests on a description of feasibility evidence, supplied by the developer and validated by independent experts, that a system built to the architecture would satisfy the requirements. ([Boehm et al. 2014](#boehm-2014)) A shortfall in that evidence is treated as a risk and covered by a plan, and the evidence is the basis on which stakeholders commit to proceed. ([Boehm et al. 2014](#boehm-2014), ch. 3) Bass and colleagues rate each requirement by business value and by technical risk, the second being the architect's confidence that it can be met. ([Bass et al. 2021](#bass-2021), §19.4)

In the terms of the claim note, technical risk is the [status of a claim]({{< ref "ai/props/claims/the-life-of-a-claim-about-ai-system-behavior" >}}#the-status-of-a-claim) about the system. Our rule follows. An aspiration needs no claim. An objective needs an indicator. A requirement needs a test that the system can fail. A commitment needs a supported claim with the same subject, behavior and conditions, or a design that removes the dependence on the uncertain behavior.

## The stated target and the want


A target is a statement, and the statement stands for a want. Every source that deals with targets reports that the two come apart.

- The site reliability book admits that an indicator is sometimes only a proxy, because the measure one wants is hard to obtain or to interpret, and that some attributes of a product, such as the delight of its users, resist an objective altogether. ([Beyer et al. 2016](#beyer-2016), ch. 4)
- Torres notes that the connection between a product outcome and the business outcome often has to be discovered. ([Torres 2021](#torres-2021), ch. 3)
- Liang and colleagues call what we want of a model *desiderata*, such as accuracy, robustness, fairness and efficiency, and treat metrics as their operationalization. ([Liang et al. 2023](#liang-2023), §§1-2) The weight of each, they add, depends on one's values and on the scenario. ([Liang et al. 2023](#liang-2023), §1)
- Shankar and Husain name the *Gulf of Specification*: the gap between what we want and what we tell the model to do. ([Shankar and Husain 2026](#shankar-2026), ch. 1) Instructions leave choices open, and the model fills them by guessing. ([Shankar and Husain 2026](#shankar-2026), ch. 1)
- Russell calls the scheme in which a machine optimizes a fixed objective supplied by people the *standard model*, and recalls a warning from 1960 that the objective given to a machine had better be the one we really want. ([Russell 2019](#russell-2019), ch. 1) He holds that we are uncertain about our own objectives. ([Russell 2019](#russell-2019), ch. 1)
- Hadfield-Menell and colleagues observe that people are prone to misstate their objectives, with King Midas as the example, and model the problem as a game in which the robot is rewarded by the human's reward function and does not at first know it. ([Hadfield-Menell et al. 2016](#hadfield-menell-2016), abstract, §1)

**For an AI system a target is written down three times.** It is stated for people, as a requirement or a commitment. It is given to the system, as instructions, examples, training data or a reward. It is given to the evaluator, as a success condition, a rubric or a judge prompt. The observation is ours, and the sources supply the parts. Vonderhaar and colleagues found in their case study that each requirement on a model's behavior needs at least one further requirement on the composition of the training data, since data is how the behavior is implemented, and that this still does not guarantee the behavior. ([Vonderhaar et al. 2025](#vonderhaar-2025)) Shankar and Husain separate a *specification failure*, where the instructions were unclear or incomplete, from a *generalization failure*, where the instructions were clear and the model still erred, and advise fixing the first kind before measuring the second. ([Shankar and Husain 2026](#shankar-2026), ch. 5)

| Gap | Between | What goes wrong | Terms in the sources |
| --- | --- | --- | --- |
| First | The want and the statement | The statement is a proxy, or the want was misstated | A proxy ([Beyer et al. 2016](#beyer-2016), ch. 4); a misstated objective ([Hadfield-Menell et al. 2016](#hadfield-menell-2016), §1) |
| Second | The statement and what the system is given | The instructions or the data leave out part of the target | The *Gulf of Specification* ([Shankar and Husain 2026](#shankar-2026), ch. 1) |
| Third | What the system is given and what it does | The system was told and did otherwise | A *generalization failure* ([Shankar and Husain 2026](#shankar-2026), ch. 5) |
| Fourth | The statement and the criteria | The evaluator checks something other than the target | Metrics that operationalize desiderata ([Liang et al. 2023](#liang-2023), §2) |

The numbering of the gaps is ours. **Only the third gap is a fact about the dispositions of the system.** The other three are facts about our statements, and a miss has to be placed in one of the four before anything is changed. The fourth gap is the [operationalization]({{< ref "ai/props/claims/the-life-of-a-claim-about-ai-system-behavior" >}}#operationalize) of the claim note, seen from the side of the target.

The second and fourth versions can also disagree with each other. A prompt that asks for brevity and a rubric that penalizes omissions measure the system against a target it was not given.

Shankar and Husain add that the want itself moves, and they call this *criteria drift*: what counts as good shifts as a team sees more data, and rubrics have to follow. ([Shankar and Husain 2026](#shankar-2026), ch. 4) Our guard is that the people responsible for the product make and record the trade-off, and a rubric or a judge prompt does not settle an open disagreement on its own.

**The first of the three gulfs is not one of these gaps.** Shankar and Husain's *Three Gulfs* are Comprehension, Specification and Generalization, and the table above uses the second and the third. ([Shankar and Husain 2026](#shankar-2026), ch. 1) The *Gulf of Comprehension* separates the developer from the data: a developer who has not studied the inputs, and what the system does with them, writes for the task as imagined and takes a handful of good outputs for the whole. ([Shankar and Husain 2026](#shankar-2026), ch. 1) On our reading this is not a gap between two versions of a target. It is what the holder does not yet know about the conditions and about the behavior, and it leaves the statement silent where the first gap has it wrong. A target can be a proxy, it can be misstated, and it can say nothing about a case that no one has seen. The next section takes up the third.

## Targets found by reading failures


The sections so far treat a target as something stated first and compared afterwards. Shankar and Husain describe the other order for an application built on a language model: they write that evaluation is iterative and that a team learns its requirements by working with real outputs. ([Shankar and Husain 2026](#shankar-2026), ch. 1) Boehm and colleagues made a similar observation about requirements that emerge through prototypes, and the newer book adds a procedure. ([Boehm et al. 2014](#boehm-2014), ch. 3; [Shankar and Husain 2026](#shankar-2026), ch. 3) [Our product notes]({{< ref "ai/product/from-product-framing-to-behavioral-properties" >}}#three-ways-to-find-a-property-worth-investigating) take this route to properties, where observed behavior is one of three starting points beside a problem that people have and a new technical possibility.

**The procedure is error analysis.** Its steps, in the book's order:

| Step | What is done | What it yields in our terms |
| --- | --- | --- |
| A starting set of traces | About a hundred traces are sampled from production, or produced by running queries generated from chosen *dimensions* | Occasions, under conditions that someone chose |
| *Open coding* | A person reads each trace and notes the first thing that went wrong, with no list of categories given beforehand, and may judge the whole trace acceptable or unacceptable | A judgment on each occasion |
| *Axial coding* | The notes are grouped into *failure modes*, each with a name and a definition | Behaviors that are not wanted, now stated |
| Labeling and counting | Each trace is marked for each failure mode, and the share of marked traces is the *prevalence* of that mode | A result for each behavior, on this set |
| *Saturation* | Reading stops when further traces show no new category | A stopping rule for the list |

The steps and their terms are from the book, and the last column is ours. ([Shankar and Husain 2026](#shankar-2026), ch. 3) The authors rank the list of failure modes, the *failure taxonomy*, as the most important output, since the evaluators built afterwards each measure one of its failure modes. ([Shankar and Husain 2026](#shankar-2026), chs. 3, 5) [Error analysis]({{< ref "ai-engineering/concepts/evaluation/error-analysis" >}}) describes the method in full.

**The judgment comes before the statement.** In open coding the reader takes the place of the user, asks whether the user is being served well, and records what seems wrong before looking for causes. ([Shankar and Husain 2026](#shankar-2026), ch. 3) The authors keep this step for a person, since deciding what is a failure takes the reader's own judgment, and they count leaving domain experts out of the labeling as a mistake. ([Shankar and Husain 2026](#shankar-2026), ch. 3) On our reading, no target yet says why the trace is unacceptable. The want judges it, through a person who stands in for the [holder](#what-a-target-adds). This is the want with no target of the [section on strengths](#four-strengths) at work, and it shows how a statement gets written when it could not be written beforehand: it is drawn from occasions that have already been judged.

**A failure mode becomes a target when it is given a force.** A defined failure mode supplies the behavior of a target, stated as what is not wanted, and the dimensions of the trace set suggest its conditions. The Measure step of the book then asks how often each failure mode occurs and whether that rate leaves the system usable. ([Shankar and Husain 2026](#shankar-2026), ch. 1) The answer to the second question is the value of a target. In the book's example a team has fixed the lowest success rate it will accept for a feature, and a borderline result is decided by what a wrong decision would cost. ([Shankar and Husain 2026](#shankar-2026), ch. 5) A failure mode with such a value is a target with a budget, in the terms of [the next section](#a-budget-and-a-red-line). Others allow no budget. The authors call the threshold of a guardrail on safety or correctness *nonnegotiable*, with the blocking of personal data in outgoing email as the example, and set it apart from a preference of quality that can be tuned. ([Shankar and Husain 2026](#shankar-2026), ch. 9) That is a red line in our terms, kept by a check on every output and not by a rate. A single verified incident can also justify a safeguard before anyone knows how often the failure recurs. Not every failure mode needs a measured target either: one that sits in the second gap is closed by changing the instructions, and only what persists is measured. ([Shankar and Husain 2026](#shankar-2026), ch. 5)

**The order of writing is reversed.** Set side by side, the two routes differ as follows.

| | Target first | Failures first |
| --- | --- | --- |
| What exists beforehand | A stated target | A want, and a person who can judge |
| What judges an occasion | The written criterion | The person's judgment, before any statement |
| The version written first | The one for people | The definition of a failure mode, which becomes a rubric or a judge prompt |
| When the value is set | Before the measurement | After the prevalence is known |
| What a pass shows | The target is met | No known failure occurred |

The table is ours. Of the [three versions](#the-stated-target-and-the-want) of a target, the second route tends to write the evaluator's version first, and the version for people may never be written. A value that exists only as a threshold inside an evaluator is a decision that no holder made. The value also arrives after the system's rate is known, so the warning against [a value taken from current performance](#what-gives-way-on-a-miss) applies in full: the prevalence shows how far the system is from the want, and the purpose says how much is enough.

**The list is open, and it belongs to one subject.** Saturation is reached on a set of traces. The authors note that a kind of request missing from the set leaves its failures undiscovered, and that a new model can bring failure modes of its own, so they return to error analysis after a change of model, after fixes and as use changes. ([Shankar and Husain 2026](#shankar-2026), chs. 3, 9) They divide the work to match: checks before a release cover the failure modes already found, the *known unknowns*, and monitoring in production is there to surface the *unknown unknowns*, which then join the fixed cases. ([Shankar and Husain 2026](#shankar-2026), ch. 9) Two consequences are ours. A set of targets found this way lists what one subject got wrong under the conditions that were sampled. The targets stay in force for the next model, and the completeness of the list does not carry over. And "the list is complete" is a claim in the sense of the claim note, with a term: it lapses when the subject or the conditions of use change. See [revisiting or retiring a claim]({{< ref "ai/props/claims/the-life-of-a-claim-about-ai-system-behavior" >}}#revisit-or-retire).

**Discovery is not confirmation.** The claim note asks that the success condition and the rule for each status be [fixed before the results are seen]({{< ref "ai/props/claims/the-life-of-a-claim-about-ai-system-behavior" >}}#fix-in-advance). The book warns against the opposite error, which is to treat the first annotations and failure modes as final while the understanding behind them is still incomplete. ([Shankar and Husain 2026](#shankar-2026), ch. 3) The two rules apply to different work. Reading traces to find failure modes is discovery, and nothing in it is fixed. The counts it yields are, in the book's word, initial. ([Shankar and Husain 2026](#shankar-2026), ch. 3) They are also not rates in use: the book advises adding traces in which users had a bad experience to the sample, and notes that labeling only the first failure in a trace undercounts the failure modes that tend to come later. ([Shankar and Husain 2026](#shankar-2026), ch. 3) A prevalence from error analysis is therefore a [result]({{< ref "ai/props/claims/the-life-of-a-claim-about-ai-system-behavior" >}}#four-statements-between-a-score-and-a-decision) on a chosen set. A comparison with a target needs a definition that has stopped changing and traces other than the ones that revealed the failure. This is the claim note's rule that the traces a claim came from are its origin and not its evidence. The book keeps the same discipline when it builds a judge, with a held-out set of labeled traces that is opened only after the judge prompt is final. ([Shankar and Husain 2026](#shankar-2026), ch. 5)

**What the list leaves out.** A list of failure modes states the want by what it excludes, and only as far as the list goes. The overall judgment of a person who reads a trace still carries the rest. The authors keep that judgment in the loop: they advise reviewing random production traces beside the flagged ones, and they read falling engagement with flat evaluator scores as the sign of a failure that nothing detects. ([Shankar and Husain 2026](#shankar-2026), ch. 9) Meeting every target on the list therefore shows that no known failure occurred, which is all that the first comparison of [a later section](#comparing-a-target-with-a-claim) shows. The two routes also run together. A red line, a legal requirement or a promise already made is known before any trace is read, and it does not wait for error analysis. The book for its part allows known categories of failure as lenses when a reader is stuck, and warns against starting from generic categories in place of reading. ([Shankar and Husain 2026](#shankar-2026), ch. 3) The last row of [the worked example](#one-target-followed-from-a-want-to-a-commitment) follows one target found this way. Failure is one of several things we do not know at the start. See [how our understanding of AI systems develops]({{< ref "ai/props/understanding/how-behavioral-concepts-develop" >}}).

## A budget and a red line


For behavior that is wanted, the sources set a target below perfection. The site reliability book aims for a service that is reliable enough and no more reliable than it needs to be, because each further increment of reliability costs much more than the one before and takes effort from other work. ([Beyer et al. 2016](#beyer-2016), ch. 3) The target comes from turning business goals into explicit objectives together with the owners of the product, and it depends on what the service does and on its place in the market. ([Beyer et al. 2016](#beyer-2016), ch. 3) The same book advises against absolutes such as "always". ([Beyer et al. 2016](#beyer-2016), ch. 4) Hidalgo states it as a rule that 100% is impossible. ([Hidalgo 2020](#hidalgo-2020), ch. 2)

The distance between the target and perfection is an **error budget**: the unreliability that the objective allows in a quarter. ([Beyer et al. 2016](#beyer-2016), ch. 3) Product development and the reliability team define it jointly from the objective, the monitoring system measures what is spent, and releases continue for as long as some of the budget remains. ([Beyer et al. 2016](#beyer-2016), ch. 3)

For behavior that is prohibited, the same reasoning does not apply. Harding and Sharadin note that for some harmful capabilities we may be concerned if there is any situation in which the model exercises them, so that the threshold depends on the capability. ([Harding and Sharadin 2024](#harding-2024), §3.1, fn. 21) Reynolds describes a *red line* as an error that may not be traded against other gains, and counts the decision to treat an error that way, like the choice of a tolerance, among the choices of value that evidence cannot make. ([Reynolds 2026](#reynolds-2026), §4.5)

| | Budget | Red line |
| --- | --- | --- |
| What is wanted | A wanted behavior, often enough | A prohibited behavior, never |
| Conditions | The conditions of use, in their mix | Every condition, including arranged ones |
| Trade | Spent against other goods, such as the pace of releases | Not traded |
| Evidence | A rate over a period, compared with the allowance | No finite run of occasions shows "never" |
| How it is met | By the dispositions of the system, which are measured | By design: a check in code, a filter or a person's decision |
| More than the target | Costly, and it invites reliance | Not possible |

The table is our synthesis. Two rows need support. On evidence, Voudouris and colleagues point out that a system may never manifest a behaviour under any permissible variation of the context, so that the disposition has to be inferred indirectly from related, benign tasks, and that evaluators may decline to run realistic tests of severe harms. ([Voudouris et al. 2026](#voudouris-2026), §§2.3, 3) On design, Harding and Sharadin consider a model deployed behind a perfect content filter: the system composed of model and filter lacks the ability, while the model keeps its generic ability and lacks the deployment-specific one. ([Harding and Sharadin 2024](#harding-2024), §5.1)

**An absolute target is admissible as a red line, and a red line is kept by design.** This is our reconciliation of the advice against absolutes with the concern about any single occurrence. It is the move of [working position 6]({{< ref "ai/props/understanding/working-positions" >}}#6-we-decide-what-to-guarantee-and-what-to-leave-as-a-disposition): the required behavior is given to a part of the product whose behavior is known. A red line that rests only on a measured propensity is an aspiration, whatever it is called.

## Where the threshold lives


Harding and Sharadin place a threshold inside the ascription: the model is able if it succeeds *reliably*, and how reliably depends on the capability at issue. ([Harding and Sharadin 2024](#harding-2024), §3.1, fn. 21) Voudouris and colleagues remove it: what they estimate is a response function, a probability that varies with the context, and asking whether success is reliable enough belongs to ascription, which is another task. ([Voudouris et al. 2026](#voudouris-2026), §2.2)

**A verdict contains a target.** The word "reliably" needs a value, and the value comes from what the verdict is for. A graded ascription contains none, and the whole threshold then sits in the target, where its holder and its purpose are written down. This is the reason for the working choice of the claim note, which reports a profile and reads each status from it under a rule fixed in advance.

Two numbers are easy to confuse. The rule that gives a claim its status, such as 48 of 50, says when the evidence supports the ascription. The value of a target, such as 99 of 100, says how much is enough for the use. A system that succeeds on 97% of requests meets a target of 95% and misses a target of 99% without changing at all.

## Comparing a target with a claim


A comparison needs the two statements to share a subject, a behavior and conditions. Only the force then differs, and the comparison is between the force that was found and the force that is wanted. It has three outcomes: met, missed and not comparable. A claim about the model and a target for the product are not comparable, and neither are a target and a claim that is [unresolved]({{< ref "ai/props/claims/the-life-of-a-claim-about-ai-system-behavior" >}}#the-status-of-a-claim). The three outcomes are ours.

| When | The target is compared with | What the comparison shows | Source |
| --- | --- | --- | --- |
| Before a release | A result on fixed cases | Whether the cases we know about still pass | [Shankar and Husain 2026](#shankar-2026), ch. 9 |
| Before a commitment | A projection to the conditions of use | Whether the target is likely to be met in use | [Boehm et al. 2014](#boehm-2014), ch. 3; [Cagan 2018](#cagan-2018), ch. 23 |
| In operation | The measured indicator over a period | Whether the target is being met, and how much of the allowance is left | [Beyer et al. 2016](#beyer-2016), chs. 3-4 |

*Result* and *projection* are two of the [four statements]({{< ref "ai/props/claims/the-life-of-a-claim-about-ai-system-behavior" >}}#four-statements-between-a-score-and-a-decision) of the claim note. Shankar and Husain describe the first comparison as a gate: every change runs against a curated set of cases and against automated judges, and has to pass both before it ships. ([Shankar and Husain 2026](#shankar-2026), ch. 9) They warn against reading the pass rate as the quality of the product, since passing shows only that nothing known has been broken. ([Shankar and Husain 2026](#shankar-2026), ch. 9)

The third comparison is a control loop in the site reliability book: measure the indicators, compare them with the objectives, decide whether action is needed, and act. ([Beyer et al. 2016](#beyer-2016), ch. 4) The book also recommends a *safety margin*, an internal objective that is tighter than the one told to users. ([Beyer et al. 2016](#beyer-2016), ch. 4) See [how performance compares with a requirement]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#3-how-performance-compares-with-a-requirement).

## What gives way on a miss


| What gives way | The move | Source | The same target afterwards? |
| --- | --- | --- | --- |
| The system | Change the prompt, the tools or the model until the target is met | [Beyer et al. 2016](#beyer-2016), ch. 4; [Shankar and Husain 2026](#shankar-2026), ch. 1 | Yes. The claim is about a new subject. |
| Other work | Stop releases and spend the effort on the miss | [Beyer et al. 2016](#beyer-2016), ch. 3 | Yes |
| The design | Give the behavior to a component whose behavior is known, or add a check or a person | [Bass et al. 2021](#bass-2021), §3.4 | Yes. Another part of the product now meets it. |
| The value | Relax a value that proved unattainable | [Beyer et al. 2016](#beyer-2016), ch. 4; [Bass et al. 2021](#bass-2021), §19.5 | No. The force is new, and the change is recorded. |
| The scope | Support fewer situations or promise less behavior | Our notes | No. It is a narrower target. |
| The strength | Withdraw a commitment, or record a requirement as an aspiration | Our notes | The same statement, held less firmly |
| The indicator | Replace a proxy that misjudged | [Beyer et al. 2016](#beyer-2016), ch. 4 | Yes, and the earlier comparison is set aside |
| The want | Find that something else was wanted | [Shankar and Husain 2026](#shankar-2026), ch. 4 | No. It is another target. |

The list and its last column are ours. It is the counterpart of the [seven things that can give way]({{< ref "ai/props/claims/the-life-of-a-claim-about-ai-system-behavior" >}}#reconcile) when evidence conflicts with a claim. Bass and colleagues call the third move a *tactic*: a design decision that influences the achievement of a quality attribute response. ([Bass et al. 2021](#bass-2021), §3.4)

**The sources disagree about which gives way first.** The control loop of the site reliability book changes the system, and its error budget stops other work. ([Beyer et al. 2016](#beyer-2016), chs. 3-4) The same book expects targets to be refined as a team learns, and prefers a loose target that is tightened to a strict one that has to be relaxed. ([Beyer et al. 2016](#beyer-2016), ch. 4) Bass and colleagues hold that requirements change all the time, and that an architect who learns that a change would be prohibitively expensive should say so early and suggest alternatives that serve the goals almost as well. ([Bass et al. 2021](#bass-2021), §19.5) Our commitment note changes the commitment: it may be expanded, narrowed or withdrawn, and a wider scope is a new commitment. See [changing the commitment when the evidence changes]({{< ref "ai/product/operating-model/production-commitment" >}}#change-the-commitment-when-the-evidence-changes).

**A target that is fitted to the system has become a description.** The holder of a target may change it, which is what separates a target from a claim. A target that is lowered after each miss has taken the direction of fit of an ascription, and it then says only that the system does what it does. The site reliability book warns against choosing a target from current performance, on the ground that it can lock a team into supporting a system that needs heroic efforts to meet its targets. ([Beyer et al. 2016](#beyer-2016), ch. 4) Our ground is the one just given. A value is justified by the purpose, and a change of value is recorded with its reason.

**A narrower scope has to be one that a user can recognize.** The commitment note requires that a limit be explicit. A limit stated in terms that only the team can observe, such as the number of carries in a sum, leaves the user unable to tell whether the promise applies.

## Commitments that no one stated


The site reliability book defines an agreement as an explicit or implicit contract with users. ([Beyer et al. 2016](#beyer-2016), ch. 4) Its example of the implicit kind is a lock service that failed so rarely that the owners of other services built on it as if it could not fail, and each rare outage then spread to them. ([Beyer et al. 2016](#beyer-2016), ch. 4) The remedy was to make the service meet its objective and not greatly exceed it, by taking it down on purpose in a quarter without a real failure. ([Beyer et al. 2016](#beyer-2016), ch. 4) The general statement is that users build on what a service does and not on what its owners say, and that without a published objective they form beliefs of their own and rely on the service too much or too little. ([Beyer et al. 2016](#beyer-2016), ch. 4)

**Reliance can turn a regularity into a commitment.** This is the one place where the direction of fit turns round: behavior that began as a fact about the system becomes something the system is held to. The application to AI systems is ours. Users learn what an assistant handles well and come to depend on it. No target was stated and no claim was tested. A new model version then removes the behavior, and the team finds out from complaints. The claim note says that an update leaves a claim about a system that is no longer running. The reliance stays with the product.

Two practices follow. The team states what users can rely on and what they cannot, which is the purpose of the [limits]({{< ref "ai/product/operating-model/production-commitment" >}}#state-the-limits) in a commitment. And the team looks for behavior that users depend on beyond the stated targets before a change to the model, and treats what it finds as candidate targets.

## One target followed from a want to a commitment


The example is hypothetical and continues the addition test of the other notes. [The claim note]({{< ref "ai/props/claims/the-life-of-a-claim-about-ai-system-behavior" >}}#one-claim-followed-through-its-life) follows the claim about model B. Here we follow the target that the claim was tested for.

| Step | What happens to the target |
| --- | --- |
| A want | The brief says: "The assistant gets totals right." The sentence is in the indicative and describes no system that exists. It has no conditions, no force and no holder. |
| A learning goal | The product owner asks which sums users send and what a wrong total costs them. Reading the requests shows that three sums in four need a carry. Asked whether one wrong total in ten would do, users say no, and they say no to one in a hundred. A wrong total that looks right is worse for them than no total. |
| A target | "For every confirmed transaction with up to twenty amounts, the total that the product shows equals the exact sum of the amounts." The subject is the product. The holder is the product owner. The purpose is that users stop adding by hand. The force is a red line on wrong totals, and a missing total is allowed if the product says that it is missing. The strength is a requirement, meant to become a commitment. |
| Three versions | The statement above is for people. The prompt asks the model for the total. The success condition is the exact sum, computed independently. |
| Compared with the claim | The claim note projects 67% for model B alone on this mix of sums. The candidate design in which the model adds misses the target. |
| What gives way | The holder keeps the value. The scope cannot be narrowed to sums without a carry, because a user does not know which sums those are. No one knows how to make the model keep a red line. The design gives way: the product computes totals in code. The target for the model's own addition remains an aspiration that nothing depends on. |
| A commitment | "Users can rely on the totals that the product shows." It rests on a claim about the product, which is a different subject from model B and has its own test. The record names what reopens it: a change to the code that computes totals. |
| A second target, with a budget | Reading an amount from a description cannot be moved into code. The holder sets an objective: in at least 97 of 100 eligible descriptions the draft carries the right amount. The indicator is the share of drafts that users confirm without editing the amount. It is a proxy, since a user may confirm without looking. The team works to an internal objective of 98, and tells users only that every draft can be edited before it is saved. |
| A target found by reading failures | The team reads drafts in which users edited the amount. In several, the description held two amounts, as in "lunch 18.50 and 3 tip", and the draft carried the first. No statement covered the case, and no one had decided what was wanted in it. The holder decides that the draft shows the sum and marks it for checking. The prompt and the success condition are changed to say so, and the case joins the fixed cases that every change has to pass. What remains is counted on new drafts, against the objective of 97. |

The example answers the question at the start. Nothing had failed when the test showed 78 of 100, because the brief stated no target. Once a target was stated, it was compared with a projection of 67%, and the design changed. The three readers of the brief were each right about a different strength, and the brief had recorded none. The last row takes the other route: a failure was judged before any statement covered it, and the statement followed.

## Checks on a target


- **A target written as an ascription.** "The assistant gets totals right" appears in a brief, in the indicative, about a system that has not been tested.
- **A name in place of a target.** The system is to be "reliable" or "accurate", with no behavior, conditions or measure. ([Bass et al. 2021](#bass-2021), §3.2)
- **A target with no force.** Nothing says how often, or whether a single occurrence is too many.
- **A count left open.** Nothing says whether a refusal or an empty answer is a miss.
- **A target with no holder.** No one can say who may change the value.
- **A strength left unrecorded, or recorded wrongly.** An aspiration is treated as a commitment, or a commitment as an aspiration. ([Doerr 2018](#doerr-2018), Resource 1)
- **A value taken from current performance.** ([Beyer et al. 2016](#beyer-2016), ch. 4)
- **An absolute with no design behind it.** "Never" rests on a measured rate.
- **A budget for behavior that may not be traded.** ([Reynolds 2026](#reynolds-2026), §4.5)
- **A proxy taken for the want.** The indicator improves and the users are no better served. ([Beyer et al. 2016](#beyer-2016), ch. 4)
- **A target that only one version states.** The prompt asks for it and no criterion checks it, or the rubric checks what the prompt never asked.
- **A rubric that settles what no one decided.**
- **A miss blamed on the system before the gap is placed.** The instructions were incomplete, and the model is said to lack the ability. ([Shankar and Husain 2026](#shankar-2026), ch. 5)
- **A list of failure modes taken for the want.** Every evaluator passes, and no one has read a trace since the list was made. ([Shankar and Husain 2026](#shankar-2026), ch. 9)
- **A failure mode that is measured and has no value.** Its rate is on a dashboard, and no holder has said how much is too much.
- **A rate taken from the traces that revealed the failure.** The set was chosen for its failures, and the definition changed while it was read.
- **A list of failure modes carried over to a new subject.** The model changed and the traces were not read again. ([Shankar and Husain 2026](#shankar-2026), ch. 9)
- **A target compared with a claim about another subject.** The model was tested and the product was promised.
- **A commitment with no evidence behind it.** ([Boehm et al. 2014](#boehm-2014), ch. 3)
- **A target lowered after a miss, with no record.**
- **A commitment that no one stated.** Users depend on behavior that no target covers. ([Beyer et al. 2016](#beyer-2016), ch. 4)

## Where the vocabularies disagree


| Question | Positions | Our working choice |
| --- | --- | --- |
| Can a target be stated in full and in advance? | It has to be testable and unambiguous ([Bass et al. 2021](#bass-2021), §3.3; [Vonderhaar et al. 2025](#vonderhaar-2025)). Users cannot specify in advance ([Boehm et al. 2014](#boehm-2014), ch. 3). Criteria drift ([Shankar and Husain 2026](#shankar-2026), ch. 4). We are uncertain about our own objectives ([Russell 2019](#russell-2019), ch. 1). | State the parts that are known, keep the purpose next to the statement, and hold the rest as a learning goal |
| May a target be set from what the system does? | Not from current performance ([Beyer et al. 2016](#beyer-2016), ch. 4). Learn first ([Torres 2021](#torres-2021), ch. 3). Failure modes are found by reading traces ([Shankar and Husain 2026](#shankar-2026), ch. 3). | Observation may suggest a target. The purpose justifies its value. |
| Is more always better? | No, a service should be reliable enough and no more ([Beyer et al. 2016](#beyer-2016), ch. 3). For some harms any occurrence matters ([Harding and Sharadin 2024](#harding-2024), §3.1, fn. 21). | A budget for wanted behavior and a red line for prohibited behavior |
| Does the threshold belong to the ascription? | Yes, in "reliably" ([Harding and Sharadin 2024](#harding-2024), §3.1). No, the ascription is graded ([Voudouris et al. 2026](#voudouris-2026), §2.2). | A graded ascription, with the threshold in the target |
| How many targets? | As few objectives as possible ([Beyer et al. 2016](#beyer-2016), ch. 4). Many desiderata, measured together ([Liang et al. 2023](#liang-2023), §1). Attributes trade against one another ([Bass et al. 2021](#bass-2021), §3.2). | A profile of measurements and a short list of targets, with each trade decided by the holder |
| Who decides? | Stakeholders in negotiation ([Boehm et al. 2014](#boehm-2014)). Product management ([Beyer et al. 2016](#beyer-2016), ch. 3). One domain expert ([Shankar and Husain 2026](#shankar-2026), ch. 4). The needs of users ([Hidalgo 2020](#hidalgo-2020), ch. 1). | A named holder, and no decision made silently by a rubric |
| What gives way on a miss? | The system ([Beyer et al. 2016](#beyer-2016), ch. 4). The target ([Bass et al. 2021](#bass-2021), §19.5). | Place the miss in one of the four gaps, then choose among the eight moves and record the choice |
| Should the system be given a fixed objective? | The standard model gives it one, and Russell rejects that model ([Russell 2019](#russell-2019), chs. 1, 7). Instructions should be made explicit ([Shankar and Husain 2026](#shankar-2026), ch. 1). | Open. See the last question below. |

Russell's alternative is a machine whose only objective is the realization of human preferences, which is at first uncertain what they are and learns about them from human behavior. ([Russell 2019](#russell-2019), ch. 7)

## Open questions


1. **Evidence for a red line.** If no run of occasions shows "never" and the realistic test cannot be run, what supports a commitment to a red line apart from the design? See the first [open question of the claim note]({{< ref "ai/props/claims/the-life-of-a-claim-about-ai-system-behavior" >}}#open-questions).
2. **Targets for manner.** The site reliability book concedes that the delight of users is hard to put into an objective. ([Beyer et al. 2016](#beyer-2016), ch. 4) Tone, helpfulness and judgment are the same kind of thing for an assistant. Is a rubric applied by one expert a target in the sense of this note, and what is its force?
3. **A model and a product.** A provider holds targets for a model, and a deployer holds targets for a product built on it. When the provider changes the model, who holds the commitments that users formed by relying on the product?
4. **Finding unstated reliance.** What shows a team, before an update, which behavior users have come to depend on? Should a product hold back from exceeding its targets, as the lock service did?
5. **Many targets at once.** Bass and colleagues say that quality attributes are never achieved in isolation. ([Bass et al. 2021](#bass-2021), §3.2) What does a comparison look like when a change meets one target and misses another, and no loss function has been chosen?
6. **Whether to give the system the purpose.** A prompt can state the target, the purpose behind it or both. Russell argues that a machine which is uncertain about the true objective will defer to people and accept correction, and that one which takes its objective as known will not. ([Russell 2019](#russell-2019), ch. 7) We have no evidence on whether stating the purpose in the instructions narrows the second gap.
7. **Sources we lack.** The origin of *direction of fit*, the classic works of requirements engineering and the documents in which developers state how a model should behave are not in the library. The form of a target in this note rests on a book on architecture and a book on operations.

## References


- <span id="bass-2021"></span>Bass, L., Clements, P., & Kazman, R. (2021). [Software Architecture in Practice](/sources/887eb03f3c5ac3d5c24aeeb4705f0245.bin). Fourth edition, chapters 3 and 19. Addison-Wesley.
- <span id="beyer-2016"></span>Beyer, B., Jones, C., Petoff, J., & Murphy, N. R. (Eds.) (2016). [Site Reliability Engineering: How Google Runs Production Systems](https://sre.google/sre-book/table-of-contents/), chapters 3 and 4. O'Reilly. [PDF](/sources/66e3d117bdfddedf20fc8fa46d6753b0.bin).
- <span id="boehm-2014"></span>Boehm, B., Lane, J. A., Koolmanojwong, S., & Turner, R. (2014). [The Incremental Commitment Spiral Model: Principles and Practices for Successful Systems and Software](/sources/8047485c65eecc045230f3bf97229607.bin). Addison-Wesley. The library copy holds the front matter and chapter 3.
- <span id="cagan-2018"></span>Cagan, M. (2018). Inspired: How to Create Tech Products Customers Love. Second edition. Wiley.
- <span id="cagan-2026"></span>Cagan, M. (2026). [Build to Learn vs Build to Earn](https://www.svpg.com/build-to-learn-vs-build-to-earn/). Silicon Valley Product Group. Saved article.
- <span id="doerr-2018"></span>Doerr, J. (2018). Measure What Matters: How Google, Bono, and the Gates Foundation Rock the World with OKRs. Portfolio/Penguin.
- <span id="hadfield-menell-2016"></span>Hadfield-Menell, D., Dragan, A., Abbeel, P., & Russell, S. (2016). [Cooperative Inverse Reinforcement Learning](https://arxiv.org/abs/1606.03137). Advances in Neural Information Processing Systems 29. [arXiv:1606.03137](https://arxiv.org/abs/1606.03137). [PDF](/sources/136b30fb149d730aaf82de9c70e77947.bin).
- <span id="harding-2024"></span>Harding, J., & Sharadin, N. (2024). [What is it for a Machine Learning Model to Have a Capability?](https://arxiv.org/abs/2405.08989). [Harding and Sharadin 2024](/sources/551b0d581f7bef7189f61c63ef841669.bin) ([arXiv:2405.08989](https://arxiv.org/abs/2405.08989)). [doi:10.1086/732153](https://doi.org/10.1086/732153).
- <span id="hidalgo-2020"></span>Hidalgo, A. (2020). [Implementing Service Level Objectives](/sources/1bf2b1e7253dac3a97ac2e43ae0b65ee.bin), chapters 1 and 2. O'Reilly.
- <span id="liang-2023"></span>Liang, P., Bommasani, R., Lee, T., et al. (2023). [Holistic Evaluation of Language Models](https://openreview.net/forum?id=iO4LZibEqW). Transactions on Machine Learning Research. [arXiv:2211.09110](https://arxiv.org/abs/2211.09110). [PDF](/sources/a64deef37c6d2160dc12c546aef056f1.bin).
- <span id="reynolds-2026"></span>Reynolds, B. (2026). [When Benchmark Inferences Do Not Compose: Projectibility in AI Evaluation](https://arxiv.org/abs/2607.26159). [arXiv:2607.26159](https://arxiv.org/abs/2607.26159). [PDF](/sources/f31a48720f6829630133d42608c798d0.bin).
- <span id="russell-2019"></span>Russell, S. (2019). [Human Compatible: Artificial Intelligence and the Problem of Control](/sources/7ee81a6918eab54d0f98440c0f19a06a.bin). Viking.
- <span id="shankar-2026"></span>Shankar, S. and Husain, H. (2026). Evals for AI Engineers, chapters 1, 3, 4, 5 and 9. O'Reilly.
- <span id="torres-2021"></span>Torres, T. (2021). [Continuous Discovery Habits: Discover Products that Create Customer Value and Business Value](/sources/7da877bd5ca7620f294dacd1868d315b.bin). Product Talk.
- <span id="vonderhaar-2025"></span>Vonderhaar, L., Elvira, T., Couder, J., & Ochoa, O. (2025). [Exploring Requirements Engineering for Machine Learning via a Product Case Study](/sources/3a074adf395a940898e521092e18eef4.bin).
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
