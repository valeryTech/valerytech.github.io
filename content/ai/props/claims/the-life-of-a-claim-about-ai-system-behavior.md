---
draft: false
toc: true
title: "The Life of a Claim About AI System Behavior"
description: "A claim about an AI system is a statement of what it can do or tends to do, put forward by someone on stated evidence for a stated use. It has an owner, evidence, a status, a use and a term (the events that reopen it). These five change while the statement stays the same. Its life has eight phases, from stating the claim to retiring it. Results can test only what was fixed before them, and the observations that suggested a claim are its origin, not its evidence. When evidence conflicts with a claim, any of seven things can give way, such as the measure or the subject, and some of these changes make it a different claim. A model update does not make a claim false; it leaves a claim about a system that is no longer running. A claim ends when it is defeated, expires, loses its support or is replaced. The phases are the author's synthesis of Harding and Sharadin, Voudouris et al., Reynolds and others. A hypothetical claim that a model can add numbers is followed through all eight."
weight: "40"
linkTitle: "Life of a Claim"
---

In March a team tests a model on fresh two-digit sums and writes: "the model can add." By June the provider has updated the weights, some of the test pairs have appeared in public data, and the product has begun to send sums with four digits. No one has shown the sentence to be false. Is it still supported? Is it still about the system the team runs?

An ascription is a sentence, and a sentence has no history. A **claim** is an ascription that someone puts forward, on stated evidence, for a stated use. **A claim has what the sentence lacks: an owner, evidence, a status, a use and a term.** These change while the sentence stays the same, and the sequence of their changes is the life of the claim. This note sets out that life in eight phases, from stating a claim to retiring it, and records what the sources say about each phase.

The life of a claim is the fourth of the [four things we keep apart]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}#four-things-to-keep-apart), after the ascription, possession and the occasion. The earlier notes call it *deciding the claim*. Deciding is Harding and Sharadin's word for reaching a verdict on an ability claim. ([Harding and Sharadin 2024](#harding-2024), §2.1) A verdict is one phase. A claim is prepared before the verdict and used, reopened and retired after it, and other sources supply the words for those phases.

## Names for the process


| Vocabulary | Its words for the process | What comes out | Source |
| --- | --- | --- | --- |
| Dispositions | No word for the process. *Getting specific* names a restatement that saves an ascription from a counterexample. | A restated ascription | [Choi and Fara 2022](#choi-2022), §1.4 |
| Dispositions and episodes in ordinary language | No process. A dispositional statement is an *inference-ticket*. | A ticket that is short-term, long-term or termless | [Ryle 1949](#ryle-1949), ch. V |
| Ability modals for machine learning | *Deciding* an ability claim with an *evaluation protocol* | A verdict: able or not able | [Harding and Sharadin 2024](#harding-2024), §2.1, Definition 12 |
| Measurement | *Measurement*, through hypothesis formation and revision | A response curve or surface with its uncertainty | [Voudouris et al. 2026](#voudouris-2026), §§5.4-5.5 |
| Construct validity and testing | *Validation* of a benchmark; *scale development* | A measure, with evidence that it represents its construct | [Freiesleben 2026](#freiesleben-2026), §3; [Clark and Watson 2019](#clark-2019); [Lambert and Newman 2023](#lambert-2023); [Bean et al. 2025](#bean-2025), §5 |
| Argument-based validity | A *projection*, recorded in a *projectibility declaration* | A status for each projection: supported, defeated or unresolved | [Reynolds 2026](#reynolds-2026), §§2.2, 7.2 |
| Evaluation practice | The *Analyze-Measure-Improve* lifecycle; a checklist for benchmarks | Failure modes, their rates and a changed system | [Shankar and Husain 2026](#shankar-2026), ch. 1; [Zhu et al. 2025](#zhu-2025), §4 |
| Our notes | An *experiment* that ends in a *finding*; a *production commitment* | A finding and a commitment record | |

Six of these are the [vocabularies of the occasion note]({{< ref "ai/props/claims/describing-one-occasion-of-ai-system-behavior" >}}#names-for-the-event). The seventh is argument-based validity in the form Reynolds gives it. ([Reynolds 2026](#reynolds-2026), §2.2) Reynolds builds on Kane, for whom validity belongs to a proposed interpretation and use of scores and is defended as a sequence of inferences, each with its own support. ([Reynolds 2026](#reynolds-2026), §§1, 2.2; [Kane 2013](#kane-2013)) We have read Kane only through Reynolds and Freiesleben, and Cronbach and Meehl only through Freiesleben. ([Kane 2013](#kane-2013); [Cronbach and Meehl 1955](#cronbach-1955); [Reynolds 2026](#reynolds-2026), §2.2; [Freiesleben 2026](#freiesleben-2026), §2)

**The products differ in kind.** A verdict, a function, a validated measure, a status and a changed system are different things. This is the first sign that the sources describe different stretches of one process.

## What a claim adds to an ascription


| Part of a claim | What it records | Example |
| --- | --- | --- |
| Ascription | The subject, the behavior, the conditions, the force and the reading | "Model B, in one version with no tools, reliably gives the exact sum of two two-digit numbers under the product's prompt format." |
| Owner | Who vouches for the claim, and who can produce the evidence | The team that ran the test |
| Evidence | The occasions and the design that produced them | 100 fresh pairs, half of them with a carry |
| Status | Where the claim stands against a stated standard | Defeated as stated. The fallback claim, for sums without a carry, is supported. |
| Use | The inference or decision that the claim is meant to license | Showing a total without a check |
| Term | The events that reopen the claim | A new model version, or operands outside the tested range |

The five parts of an ascription are set out in [the ascription note]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}#the-parts-of-an-ascription). The other five rows are our synthesis.

Ryle compares a dispositional statement to a law: each works as an *inference-ticket*, which licenses its holder to move from some statements of fact to others, and so to predict, to explain and to bring things about. ([Ryle 1949](#ryle-1949), ch. V) He adds that a dispositional statement narrates no incident and can still have a tense, so that there are short-term, long-term and termless tickets. ([Ryle 1949](#ryle-1949), ch. V) We extend the image by one step. Possession is what makes a ticket good. A claim is a ticket as issued: by someone, on certain evidence, for certain inferences and for a term.

**A claim keeps its identity for as long as its ascription is unchanged.** New evidence, a new status or a new use is an event in the life of the same claim. A change to the subject, the behavior, the conditions, the force or the reading gives a different claim with a life of its own. The rule is ours, and the sections on conflict and on expiry depend on it.

## Four statements between a score and a decision


Reynolds observes that a benchmark result reaches a consequential decision through a chain: the score is generalized to further cases, read as evidence of a capability, carried over to a product built on the model, and combined with assumptions about human review and about consequences. ([Reynolds 2026](#reynolds-2026), §1) His thesis is that support for each step does not add up to support for the whole: warranted links "don't automatically make a warranted chain." ([Reynolds 2026](#reynolds-2026), abstract) He separates four roles that a score can play, each with its own requirement. ([Reynolds 2026](#reynolds-2026), §6.2)

| Statement | Example | Role of the score | What the role requires |
| --- | --- | --- | --- |
| **Result** | "On 100 fresh pairs under these settings, 78 answers were correct." | Description | Sound calculation, sampling and scoring |
| **Ascription** | "The model is able to add two-digit numbers." | Measure | Evidence about content, structure, process and external relations |
| **Projection** | "On next month's requests it will get about two sums in three right." | Predictor | Out-of-sample performance on the target that the claim names |
| **Commitment** | "Users can rely on the totals that the product shows." | Decision input | A defensible relation to consequences, to the feasible policies and to the people affected |

The roles and their requirements are Reynolds's. ([Reynolds 2026](#reynolds-2026), §6.2) The names in the first column and the examples are ours. Our product notes already use *finding* for the first statement, *behavioral claim* for the second and *production commitment* for the fourth. See [discovering behavioral properties and making product commitments]({{< ref "ai/product/discovering-behavioral-properties-and-making-product-commitments" >}}) and [a score is not the claim]({{< ref "ai/props/claims/what-is-a-capability-claim" >}}#a-score-is-not-the-claim).

**The ascription is the one statement in the chain that reports no observation.** For Reynolds a capability attribution is not an empirical endpoint: it usually licenses the move from benchmark performance to application performance, and his declaration asks the evaluator to record in its place the observable relation that the next link needs. ([Reynolds 2026](#reynolds-2026), §§1, 7.2) This is the inference-ticket again, in the vocabulary of validity. ([Ryle 1949](#ryle-1949), ch. V) The comparison is ours. It follows that an ascription is decided as a statement and used as a license. The first five phases below lead to the decision, and the last three concern what is done with the license.

**Each source works mainly on one stretch of the chain.**

- From occasions to an ascription. Harding and Sharadin give a protocol that returns a verdict, and Voudouris and colleagues give four steps that return a response function. ([Harding and Sharadin 2024](#harding-2024), Definition 12; [Voudouris et al. 2026](#voudouris-2026), §5)
- Whether the test represents the behavior. This is the subject of Freiesleben, of Clark and Watson, of Lambert and Newman and of the two checklists. ([Freiesleben 2026](#freiesleben-2026), §3; [Clark and Watson 2019](#clark-2019); [Lambert and Newman 2023](#lambert-2023); [Bean et al. 2025](#bean-2025), §5; [Zhu et al. 2025](#zhu-2025), §4)
- From an ascription to a projection and a decision. This is Reynolds's subject. ([Reynolds 2026](#reynolds-2026), §§3, 7)
- From a result to a change in the system. This is the lifecycle of Shankar and Husain. ([Shankar and Husain 2026](#shankar-2026), ch. 1)
- The commitment. See [production commitment]({{< ref "ai/product/operating-model/production-commitment" >}}).

We therefore combine the sources. The places where they do conflict are listed under [where the vocabularies disagree](#where-the-vocabularies-disagree).

## Eight phases


| Phase | Question | What it produces |
| --- | --- | --- |
| 1. State | What exactly is claimed, and for what use? | An ascription with its five parts, and a named use |
| 2. Operationalize | What will stand for each part in a test? | Cases, a success condition, scales for the conditions and a test for attempts |
| 3. Fix in advance | What will count as support, as defeat and as no answer? | A registered design |
| 4. Collect | What happened on each occasion? | Records and counts |
| 5. Infer | What do the occasions show about the claim? | A result and a status |
| 6. Reconcile | What gives way when the result and the claim conflict? | A revised claim, measure or construct |
| 7. Project and use | What may we expect of cases that were not observed, and what do we do? | A projection and a commitment |
| 8. Revisit or retire | Does the claim still apply? | A renewed, narrowed, replaced or expired claim |

```mermaid
flowchart LR
    A["State"] --> B["Operationalize"]
    B --> C["Fix in advance"]
    C --> D["Collect"]
    D --> E["Infer"]
    E --> F["Reconcile"]
    F --> A
    E --> G["Project and use"]
    G --> H["Revisit or retire"]
    H --> A
```


The phases are our synthesis. They are ordered by dependence. In practice a claim returns from the sixth phase to the first or the second several times.

### State


Stating a claim means writing the ascription with its five parts and naming the use. See [writing an ascription]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}#writing-an-ascription).

The sources that speak about this phase ask for the same thing in different words. Bean and colleagues recommend a precise definition of the phenomenon before any benchmark is built, with its scope and its excluded aspects, and with sub-components measured separately. ([Bean et al. 2025](#bean-2025), §5.1) Where no agreed definition exists, they suggest a negative one that sets a boundary, such as that repeating memorized answers is not reasoning. ([Bean et al. 2025](#bean-2025), §5.1) Lambert and Newman ask for a definition that says what the construct is and what it is not. ([Lambert and Newman 2023](#lambert-2023), step 1) Reynolds asks for one claim that names what was observed and what is claimed of new cases, in place of a general statement that a capability transfers to practice. ([Reynolds 2026](#reynolds-2026), §7.2)

The use belongs to the statement because the evidence is judged against it. The ascription "the model is able to add" needs less to support a prediction about fresh sums of the tested kind than to support removing a check from a product.

**A claim can come from a requirement or from an observation.** Voudouris and colleagues hold that a measurement starts with a theory, which says what to hold constant and what to vary. ([Voudouris et al. 2026](#voudouris-2026), §2.3) Freiesleben recommends designing the nomological network before any test. ([Freiesleben 2026](#freiesleben-2026), §3) Shankar and Husain begin elsewhere: their first stage reads real inputs and outputs in order to identify the ways a system fails, before anything is counted. ([Shankar and Husain 2026](#shankar-2026), ch. 1) Ryle remarks that we learn dispositional statements about individuals before we learn the laws that connect them. ([Ryle 1949](#ryle-1949), ch. V) Our notes keep both routes. See [two ways to develop our understanding]({{< ref "ai/product/discovering-behavioral-properties-and-making-product-commitments" >}}#two-ways-to-develop-our-understanding). Both routes end in a statement that can turn out wrong. The third phase explains what a claim that came from observation still needs. What we hold before any claim is stated is the subject of [how our understanding of AI systems develops]({{< ref "ai/props/understanding/how-behavioral-concepts-develop" >}}).

### Operationalize


Each part of the ascription receives a counterpart that a test can use.

| What is operationalized | Its counterpart in a test | Terms in the sources |
| --- | --- | --- |
| Subject | A frozen configuration: version, prompt, tools and filters | *Define the subject* ([Voudouris et al. 2026](#voudouris-2026), §5.1); freezing the tested object ([Reynolds 2026](#reynolds-2026), §7.1) |
| Behavior | Cases and a success condition | An *operationalisation construct*: queries and a success condition ([Harding and Sharadin 2024](#harding-2024), §2.2); a test set, test items and an error ([Freiesleben 2026](#freiesleben-2026), §3.2) |
| Conditions | Scales for the features of the context; sets of background conditions | A *scale* ([Voudouris et al. 2026](#voudouris-2026), §5.3); *background conditions* ([Harding and Sharadin 2024](#harding-2024), Definition 12) |
| Force | A rule that turns counts into a status | *Reliably* ([Harding and Sharadin 2024](#harding-2024), Definition 12); conditions for support, defeat and an unresolved result ([Reynolds 2026](#reynolds-2026), §7.2) |
| Reading | Which conditions are held fixed and which may vary | A *deployment-specific* claim ([Harding and Sharadin 2024](#harding-2024), §5.1) |
| The attempt | A test of whether an output is directed at the task | The *behavioural test* ([Harding and Sharadin 2024](#harding-2024), Definition 11) |

The mapping onto the parts of the ascription is ours.

**An operationalization can miss the behavior in two directions.** Freiesleben names them *construct underrepresentation*, when the test leaves out parts of the construct, and *construct overrepresentation*, when it measures capabilities unrelated to the target. ([Freiesleben 2026](#freiesleben-2026), §§3, 3.3) Zhu and colleagues give two conditions for an agentic benchmark: *task validity*, which holds when a task can be solved if and only if the agent has the target capability, and *outcome validity*, which holds when the check truly indicates success. ([Zhu et al. 2025](#zhu-2025), §1) Bean and colleagues ask builders to control for unrelated tasks, to assess the effect of format constraints and to validate automated parsing of outputs. ([Bean et al. 2025](#bean-2025), §5.2)

Harding and Sharadin hold that every benchmark has an *operationalisation gap*: a difference between the capability it measures and the capability that matters in deployment, as when the distribution of queries shifts or the metric is too coarse. ([Harding and Sharadin 2024](#harding-2024), §2.4, fn. 16) They add that a result obtained under a narrower construct is evidence only of a more specific ability. ([Harding and Sharadin 2024](#harding-2024), §2.2, fn. 9) We read this as a rule for the claim. When the test is narrower than the statement, the result supports a narrower claim, and the narrowing is written down as a change of claim.

Some claims cannot yet be operationalized on a scale. Voudouris and colleagues allow that conclusion where no parameterization of the context meets their criteria, and suggest that a qualitative account may then be the more appropriate one. ([Voudouris et al. 2026](#voudouris-2026), §§2.3, 5.3)

The instrument is operationalized too: the harness, the answer extractor and the judge. See [from a construct to a measurement instrument]({{< ref "ai/props/measurement/accounts-of-construct-validity" >}}#from-a-construct-to-a-measurement-instrument) and [working position 5]({{< ref "ai/props/understanding/working-positions" >}}#5-the-system-is-complex-in-its-components-its-concepts-and-its-theories).

### Fix in advance


Five of the sources, and our own project, have a rule that something is settled before the results are seen.

| Source | What is fixed | Before what |
| --- | --- | --- |
| [Harding and Sharadin 2024](#harding-2024), Definition 12 | The test of whether an output is directed at the task | Outputs are discarded as non-attempts |
| [Voudouris et al. 2026](#voudouris-2026), §5.3 | The features of the context, their scales and the position of each item | The system is evaluated |
| [Freiesleben 2026](#freiesleben-2026), §3 | The nomological network | Any benchmark is built |
| [Lambert and Newman 2023](#lambert-2023) | The definition of the construct and the items | Confirmation on an independent sample |
| [Reynolds 2026](#reynolds-2026), §7.2 | The claim, its two endpoints, the defeaters, the conditions for each status and any fallback claim | The final holdout is opened |
| Our Empirical project | The number of repeats | Any result exists |

The sources give two reasons. Voudouris and colleagues name circularity: if difficulty is defined by what the system fails at, the scale restates the failures. ([Voudouris et al. 2026](#voudouris-2026), §5.3) Reynolds names rival extensions: the same observations fit several rules for extending them, more observations of the same kind may not choose among the rules, and so the rule of extension has to be stated. ([Reynolds 2026](#reynolds-2026), §2.1) Our note on [circular difficulty]({{< ref "ai/props/empirical-method-map" >}}#4-from-failure-analysis-to-non-circular-demand-scales) treats the first reason.

**What is fixed before the results is what the results can test.** Whatever is chosen afterwards has been fitted to them. We fix seven things: the frozen subject, the rule that generates or selects the cases, the position of each case on the scales, the test for attempts, the success condition with its judge, the rule for each status, and a fallback claim.

This does not exclude work without a prior hypothesis. Reynolds lets exploratory work use the same fields, provided that new evidence is kept for confirmation. ([Reynolds 2026](#reynolds-2026), §7.2) Lambert and Newman accept that inductive approaches can complement deductive ones, and require that a measurement model changed after the fact be tested on a new, independent sample, because such changes exploit chance features of the data at hand. ([Lambert and Newman 2023](#lambert-2023), step 3) A claim that came from reading traces is therefore in the first phase, and the traces it came from are its origin and not its evidence. The last clause is our conclusion.

### Collect


Collecting produces occasions and their records. [Describing one occasion]({{< ref "ai/props/claims/describing-one-occasion-of-ai-system-behavior" >}}) covers what is recorded about each.

Harding and Sharadin's protocol runs every query under each of several sets of background conditions and tests each output for an attempt. ([Harding and Sharadin 2024](#harding-2024), Definition 12) Voudouris and colleagues ask for dense and controlled sampling across the relevant range of the context, repeated measurement to account for stochasticity, and the isolation of contextual effects from irrelevant variation. ([Voudouris et al. 2026](#voudouris-2026), §5.4)

**The unit that is sampled has to be the unit that the claim generalizes over.** Reynolds asks that whole templates be held out for a claim about templates and later periods for a claim about time, and notes that repeating a request under the same condition shows how much its outputs vary and adds no request, system or period to the sample. ([Reynolds 2026](#reynolds-2026), §7.2) See [what to repeat and what to infer]({{< ref "ai/props/measurement/repetition-judges-and-measurement-error" >}}#what-to-repeat-and-what-to-infer) and [choosing what to repeat]({{< ref "ai/props/cases/investigating-unreliable-behavior" >}}#choose-what-to-repeat).

**Records are kept at the resolution that later inferences need.** Reynolds shows that a stable aggregate can erase a distinction on which a later projection depends. ([Reynolds 2026](#reynolds-2026), §5) Two systems with the same overall score and different results by condition are our own example. See [observed behavior and manifestation]({{< ref "ai/props/concepts/capabilities-as-dispositions" >}}#observed-behavior-and-manifestation).

### Infer


Two inferences are made in this phase, and they should be kept apart.

The first leads from occasions to a result. It is a matter of counting, and we report [three counts]({{< ref "ai/props/claims/describing-one-occasion-of-ai-system-behavior" >}}#how-an-occasion-is-counted): how often the subject attempted, how often it succeeded when it attempted, and the outcome over all eligible cases.

The second leads from the result to a status for the claim. The sources draw it differently.

- Harding and Sharadin return a verdict: the model is able if it reliably succeeds, on the queries where it tries, under some set of background conditions, and not able if no such set exists. ([Harding and Sharadin 2024](#harding-2024), Definition 12) They note that the evidence is weaker the more outputs were discarded as non-attempts. ([Harding and Sharadin 2024](#harding-2024), §5.1)
- Voudouris and colleagues return no verdict: the goal is a response curve or surface with explicit uncertainty, which may show thresholds, plateaus and interactions. ([Voudouris et al. 2026](#voudouris-2026), §5.4)
- Freiesleben checks whether the scores relate to one another as the network expects: correlated with the capabilities that the theory relates to the target, and uncorrelated with those it treats as distinct. ([Freiesleben 2026](#freiesleben-2026), §3.3)
- Shankar and Husain ask how often each failure mode occurs and whether the rate is low enough for the system to be usable. ([Shankar and Husain 2026](#shankar-2026), ch. 1)

These are answers to four questions: whether the ascription is true, what the function is, whether the measure means what we say, and whether the product is good enough. Our working choice is to report a response profile wherever the conditions have a scale, and to give a status to each claim read from the profile under the rule fixed in the third phase. [The status of a claim](#the-status-of-a-claim) lists the statuses.

A negative verdict needs care. The protocol searches several sets of background conditions, so as we read it "not able" reports that the search found none, and the ascription note explains why [positive and negative ascriptions are not symmetric]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}#kinds-of-ascription).

### Reconcile


A result can conflict with the claim, and two bodies of evidence can conflict with each other. Freiesleben describes this as a version of the Duhem-Quine problem: it is unclear whether the measure fails to capture the construct, whether the theory needs to change, or both. ([Freiesleben 2026](#freiesleben-2026), §3.4) Across the sources we count seven things that can give way.

| What gives way | The move | Source | The same claim afterwards? |
| --- | --- | --- | --- |
| The claim | Accept that it is defeated | [Reynolds 2026](#reynolds-2026), §2.2 | Yes, with a new status |
| The conditions | Search other background conditions, or restrict the conditions of the claim | [Harding and Sharadin 2024](#harding-2024), §3.2; [Choi and Fara 2022](#choi-2022), §1.4 | A search within the admitted conditions keeps the claim. A restriction gives a narrower one. |
| The force | Replace "reliably" with a rate or a profile | [Voudouris et al. 2026](#voudouris-2026), §2.2 | No, it becomes a graded claim |
| The measure | Doubt the cases, the success condition, the judge or the harness | [Freiesleben 2026](#freiesleben-2026), §3.4; [Zhu et al. 2025](#zhu-2025), §1 | Yes, and the result is set aside |
| The construct | Redraw what the word covers | [Freiesleben 2026](#freiesleben-2026), §3.4; [Clark and Watson 2019](#clark-2019) | No, the word now means something else |
| The criteria | Change what counts as success | [Shankar and Husain 2026](#shankar-2026), ch. 4 | No, and earlier labels have to be revisited |
| The subject | Change the prompt, the tools or the weights | [Shankar and Husain 2026](#shankar-2026), ch. 1; [Harding and Sharadin 2024](#harding-2024), §5.2.2 | No, it is a claim about another subject |

The last column applies the identity rule above and is ours.

**The sources disagree about where doubt should fall first.** Freiesleben holds that for language models it should often fall on the benchmark, because benchmark design is still immature, and that revising the network amounts to revising the meaning of the construct. ([Freiesleben 2026](#freiesleben-2026), §3.4) Clark and Watson describe the development of a measure as repeated cycles in which both the measure and the construct are revised, and they call revision of the construct the most neglected part. ([Clark and Watson 2019](#clark-2019)) Voudouris and colleagues expect first hypotheses about the causal basis to be partial or wrong, and treat rival parameterizations of the context as competing causal models. ([Voudouris et al. 2026](#voudouris-2026), §§2.3, 5.2) Bean and colleagues recommend an analysis of errors that asks whether failures follow something other than the intended construct. ([Bean et al. 2025](#bean-2025), §5.7)

For Harding and Sharadin a failure under one set of background conditions leaves the competence open, so the first move is to try others. ([Harding and Sharadin 2024](#harding-2024), §3.2) They set two limits on that search. Conditions under which the model succeeds without trying, as when the prompt contains the answer, are excluded by the conditional clause. ([Harding and Sharadin 2024](#harding-2024), §5.2.3) A fine-tuned model is a different model, although success after very little fine-tuning is indirect evidence that the original model already had the ability. ([Harding and Sharadin 2024](#harding-2024), §5.2.2, fn. 38)

The Improve stage of Shankar and Husain changes the prompt when the instructions were unclear and applies a stronger intervention, up to fine-tuning, when the instructions were clear and the model still erred. ([Shankar and Husain 2026](#shankar-2026), ch. 1) They also describe *criteria drift*: what counts as good shifts as a team sees more data, and rubrics have to follow. ([Shankar and Husain 2026](#shankar-2026), ch. 4) In our terms a changed prompt or model is a new subject and a changed rubric is a new behavior, so the measurements taken before describe the previous claim.

**Narrowing has a limit.** The literature on dispositions calls the move *getting specific*: faced with a glass that is packed and does not break, we say that it is disposed to break when struck without the packing. ([Choi and Fara 2022](#choi-2022), §1.4) The same literature records the danger. A clause that excludes every interfering condition can leave an analysis that says only that the object would break unless it did not. ([Choi and Fara 2022](#choi-2022), §1.5) A claim that is narrowed after each failure ends in the same place: the system succeeds on the cases on which it succeeds. Our guard has two parts. The restricting condition is described independently of the results, which is the requirement that Voudouris and colleagues place on a scale. ([Voudouris et al. 2026](#voudouris-2026), §5.3) The narrowed claim is then tested on fresh cases.

**A change made after the results turns them into the origin of a new claim.** This follows from the third phase. A fallback claim that was registered beforehand is the exception, since the results were collected to test it as well. We record which of the seven gave way. A change of measure, or a search within the admitted conditions, leaves the old claim waiting for a new result.

### Project and use


A projection, in Reynolds's definition, extends an interpretation, a prediction or an explanation from the observations to cases that were not observed. ([Reynolds 2026](#reynolds-2026), §2.2) Whether it is warranted is a property of one bounded inference and not of a benchmark or a system: the same result may support a claim about further items from a registered template and give little support for open-ended professional work. ([Reynolds 2026](#reynolds-2026), §2.2)

| Kind of extension | Example for the addition claim |
| --- | --- |
| To further items | Fresh pairs from the same generator |
| To a construct | From sums to "arithmetic" |
| To another task | From sums to subtraction |
| Across systems or sites | To the next model version, or to another product built on the model |
| To a later period | Next quarter's requests |
| To an explanation | The errors are caused by carrying |
| To a policy | Remove the check on totals |

The kinds are Reynolds's and the examples are ours. ([Reynolds 2026](#reynolds-2026), §7.2) He lists four sources of warrant: direct sampling of the target, deliberate variation of the features suspected of changing the result, background knowledge, and replication across new levels of the dimension that is projected over. ([Reynolds 2026](#reynolds-2026), §2.2)

The two main papers treat projection more briefly. Voudouris and colleagues rank interpolation within a densely sampled range, prediction for new combinations of observed levels, and extrapolation beyond the range, with each requiring stronger assumptions than the one before. ([Voudouris et al. 2026](#voudouris-2026), §§2.3, 5.4) Harding and Sharadin describe a *deployment-specific* claim: fix a construct that is valid for the deployment, state which background conditions are held fixed and which vary, and consider only the perturbations that the model could meet in practice. ([Harding and Sharadin 2024](#harding-2024), §5.1) Our notes work an example in [generalization and transfer]({{< ref "ai/props/claims/what-is-a-capability-claim" >}}#generalization-and-transfer).

**A study in the target setting can replace a projection.** Reynolds distinguishes three relations between studies. ([Reynolds 2026](#reynolds-2026), §3.3) In *composition* the conclusion of one supplies a premise for the next. In *convergence* separate evidence bears on the same claim. In *replacement* direct evidence from the target setting bypasses the ambitious projection, so that a workflow is supported while the broader question about the capability stays open. He adds that when a local study evaluates a single frozen application, it replaces the projection from the benchmark and does not confirm it. ([Reynolds 2026](#reynolds-2026), §3.3) As we read it, [the evaluation of account resolution in Wallet]({{< ref "ai/product/evaluating-account-resolution-in-wallet" >}}) is of this kind: it supports a claim about the product on its own cases and settles nothing about the model in general.

**The evidence does not make the decision.** Reynolds separates the empirical claim from the choice among policies. ([Reynolds 2026](#reynolds-2026), §7.2) A tolerance, a failure that may never be traded against a gain, and the weight given to a reviewer's time are choices of value, and a judgment of validity cannot make them. ([Reynolds 2026](#reynolds-2026), §4.5) Our notes record the decision as a production commitment, with the claims it rests on, the assumptions that remain, the failures that would narrow or withdraw it and the date on which it is reconsidered. See [recording the basis for the commitment]({{< ref "ai/product/operating-model/production-commitment" >}}#record-the-basis-for-the-commitment) and [working position 7]({{< ref "ai/props/understanding/working-positions" >}}#7-we-separate-discovery-and-delivery). [Setting targets]({{< ref "ai/props/claims/setting-targets-for-ai-system-behavior" >}}#comparing-a-target-with-a-claim) covers the target that a claim is compared with.

**The evidence has several owners.** Reynolds observes that no single party sees the whole chain. ([Reynolds 2026](#reynolds-2026), §7.1) A developer can document the build that was tested, the items, the scoring and the changes that invalidate a result. A deployer alone can sample its own requests and observe its own outcomes. A claim that no party is in a position to test has a defect for that reason. ([Reynolds 2026](#reynolds-2026), §7.1) Harding and Sharadin make a related point about memorization: when the training data is proprietary, behavioral tests for it are fallible, which is why transparency from developers matters. ([Harding and Sharadin 2024](#harding-2024), §5.2.3, fn. 46)

### Revisit or retire


Ryle's tickets have terms, and his examples are tensed statements about a continuing thing: a person who smoked for a year, rubber that began to lose its elasticity. ([Ryle 1949](#ryle-1949), ch. V) There are two ways to say the same of an AI system. On the individuation that the [ascription note]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}#subject) takes from the two main papers, the subject is a configuration, so the ascription is termless and the term belongs to its use: the ticket is good for as long as that configuration is the one in service. Ordinary speech treats the product as a continuing thing and gives the ascription a tense, as in "the assistant could add until the March release". The two ways of speaking fix the same date.

**An update does not make a claim false. It leaves a claim about a system that is no longer running.** The statement is ours.

| Event | What it does to the claim | Source |
| --- | --- | --- |
| The subject changes: weights, prompt, tools, a filter or stored memory | The claim keeps its status and stops covering the system in use. Carrying it over is a projection across systems. | [Harding and Sharadin 2024](#harding-2024), §5.2.2; [Reynolds 2026](#reynolds-2026), §7.2 |
| The conditions of use move outside the conditions of the claim | The claim stands and does not reach the new cases. Reaching them is an extrapolation. | [Voudouris et al. 2026](#voudouris-2026), §2.3 |
| The test cases turn out to have been seen, or cannot be reused for a newer subject | The result loses its force as evidence, and the claim may still be true | [Freiesleben 2026](#freiesleben-2026), §3.2; [Bean et al. 2025](#bean-2025), §5.5 |
| The instrument changes: judge, extractor or harness | Results before and after cannot be compared until the instrument is checked again | Our notes |
| The criteria change | Success means something else, so the claim is another claim | [Shankar and Husain 2026](#shankar-2026), ch. 4 |
| The construct is revised | Claims stated with the old word have to be restated | [Freiesleben 2026](#freiesleben-2026), §3.4; [Clark and Watson 2019](#clark-2019) |
| Contrary evidence arrives from use | The claim returns to the sixth phase | [Reynolds 2026](#reynolds-2026), §7.2 |
| The review date passes | The claim is due for a check, whatever its status | Our notes |

The reading of each event is ours. The sources supply the events. Reynolds's declaration ends with an *update trigger*, the event that reopens the claim: a change of model, index, prompt, request type or review procedure, or an adverse incident. ([Reynolds 2026](#reynolds-2026), §7.2) He asks developers to state which product changes invalidate a result and notes that a deployer needs notice of them. ([Reynolds 2026](#reynolds-2026), §7.1) Bean and colleagues recommend tests for contamination and a held-out set of items, so that an evaluation can continue uncontaminated. ([Bean et al. 2025](#bean-2025), §5.5) Freiesleben explains why: the test set has to be independent of the test-takers, and a model trained on the items may be showing memorization. ([Freiesleben 2026](#freiesleben-2026), §3.2)

A claim can therefore end in four ways. It is *defeated* when evidence goes against it. It *expires* when it no longer covers the subject or the conditions in use. It *loses its support* when its evidence stops being good evidence, and it is then unresolved again. It is *replaced* when a better-stated claim takes its place. Clark and Watson describe the last case for a measure, which is retired when it is better to build a new measure of a revised construct than to modify the old one. ([Clark and Watson 2019](#clark-2019)) Our notes say the same of a commitment: it can be expanded, narrowed or withdrawn, and a wider scope is a new commitment. See [changing the commitment when the evidence changes]({{< ref "ai/product/operating-model/production-commitment" >}}#change-the-commitment-when-the-evidence-changes).

## The status of a claim


| Status | Meaning | Terms in the sources |
| --- | --- | --- |
| Stated | Written with its five parts and its use, with no design yet | A hypothesis ([Voudouris et al. 2026](#voudouris-2026), §5.2) |
| Registered | Operationalized, with the rule for each status fixed | A *pre-registered* test ([Harding and Sharadin 2024](#harding-2024), Definition 12); a *declaration* ([Reynolds 2026](#reynolds-2026), §7.2) |
| Supported | The fixed rule was met, within a named scope | *Able* ([Harding and Sharadin 2024](#harding-2024), Definition 12); support under a stated standard of evidence ([Reynolds 2026](#reynolds-2026), §2.2) |
| Defeated | Specified evidence goes against it | *Not able* ([Harding and Sharadin 2024](#harding-2024), Definition 12); defeated ([Reynolds 2026](#reynolds-2026), §2.2) |
| Unresolved | The evidence is absent or too imprecise | Unresolved ([Reynolds 2026](#reynolds-2026), §2.2); no unified scale yet ([Voudouris et al. 2026](#voudouris-2026), §5.3) |
| Relied on | A commitment rests on it | A production commitment, in our notes |
| Expired | It no longer covers the subject or the conditions in use | The term of an inference-ticket ([Ryle 1949](#ryle-1949), ch. V); an *update trigger* ([Reynolds 2026](#reynolds-2026), §7.2) |
| Replaced | A narrower or restated claim has taken its place | A *retired* measure ([Clark and Watson 2019](#clark-2019)) |

The list is our synthesis. Three rules for its use come from Reynolds: a status belongs to one claim and is not summarized in a single score, each status names its limit, such as support for one type of request, and an inconclusive result is recorded as unresolved and does not show that the system is robust. ([Reynolds 2026](#reynolds-2026), §§2.2, 7.2)

We add two. "Supported" is always supported under a standard and for a scope, and both are written next to it. A generic negative reached by a finite search is recorded as unresolved, and it is recorded as defeated only on a deployment-specific reading, where the conditions searched are the conditions of use.

## One claim followed through its life


The example is hypothetical and continues the [addition test]({{< ref "ai/props/measurement/measuring-dispositions" >}}#worked-example-with-addition) of the other notes.

| Phase | What happens to the claim about model B |
| --- | --- |
| State | "Model B, in one version with no tools, reliably gives the exact sum of two two-digit numbers under the product's prompt format and sampling settings." The reading is deployment-specific. The use: the product would show the model's total without a check. |
| Operationalize | Pairs come from a generator. Success is the exact sum. Carries are counted from the operands. An output is an attempt if it changes with the operands and holds under rephrasing. |
| Fix in advance | 50 fresh pairs without a carry and 50 with one carry. The claim is supported at a level if at least 48 of 50 tried pairs are right. The fallback claim is the same statement for sums without a carry. |
| Collect | Every output passes the test for an attempt. 50 of 50 are right without a carry, and 28 of 50 with one. |
| Infer | The result is 78 of 100, with the two rates. The fallback claim is supported. The stated claim is defeated, since its conditions are those of the product and they were the ones tested. A generic claim about the model would be unresolved, because one set of background conditions was tried. |
| Reconcile | The team checks the answer extractor on the failed cases and finds it sound, so the measure stands. A prompt that asks for the working lies outside the stated conditions, so trying it would test a different claim. The team accepts the fallback, which is admissible because carries were counted before the run. |
| Project and use | On a workload where three sums in four need a carry, the two rates predict 67%, if both hold. Four-digit sums lie beyond the tested range. The team computes totals in code and tests the totals of the product, which replaces the projection from the model's ability. |
| Revisit or retire | The triggers are a new model version, a new prompt format, operands outside the range and a change to the extractor. In June the weights change. The claim about the first version keeps its status and no longer covers the system in service. The generator supplies fresh pairs for the new version. |

The example answers the questions at the start. Made precise, the March sentence is the claim about sums without a carry. No one showed it false, and it is still supported for the version that was tested. It stopped being about the system the team runs when the weights changed, and four-digit sums were never within its conditions. The leaked pairs leave the March evidence untouched, since the first version was tested before they leaked. They would spoil a test of the new version on the same list, which is why the generator matters.

Replacing the projection is the move that [working position 6]({{< ref "ai/props/understanding/working-positions" >}}#6-we-decide-what-to-guarantee-and-what-to-leave-as-a-disposition) recommends: the product no longer depends on the uncertain capability.

## Checks on a claim


- **A result reported as an ascription.** "The model scored 78%" is written as "the model can add".
- **A status without a standard.** A claim is called supported, and no rule for support was fixed.
- **Conditions defined from the results.** The hard cases are the ones the system failed. ([Voudouris et al. 2026](#voudouris-2026), §5.3)
- **The origin of a claim counted as its evidence.** The traces that suggested the claim are cited in its support.
- **A rescue with no record.** The conditions, the criteria or the subject changed after a failure, and the claim is reported under its old wording.
- **A claim narrowed until it cannot fail.** ([Choi and Fara 2022](#choi-2022), §1.5)
- **Repeats counted as new cases.** ([Reynolds 2026](#reynolds-2026), §7.2)
- **An inconclusive result reported as robustness.** ([Reynolds 2026](#reynolds-2026), §7.2)
- **Two sound studies cited as a chain.** The target of the first is not the source of the second. ([Reynolds 2026](#reynolds-2026), §3.2)
- **A local study said to confirm a general claim.** It replaced the projection. ([Reynolds 2026](#reynolds-2026), §3.3)
- **Evidence about one subject cited for another.** The name of the model stayed and the weights changed.
- **A negative verdict from a short search.** A few prompts failed, and the model is said to lack the ability. ([Harding and Sharadin 2024](#harding-2024), §3.2)
- **A commitment with no trigger.** Nothing says which event reopens the claim it rests on.
- **A claim that no one can test.** ([Reynolds 2026](#reynolds-2026), §7.1)

## Where the vocabularies disagree


| Question | Positions | Our working choice |
| --- | --- | --- |
| Does the process end in a verdict? | Yes: able or not able ([Harding and Sharadin 2024](#harding-2024), Definition 12). No: a response function ([Voudouris et al. 2026](#voudouris-2026), §5.4). A status for each claim ([Reynolds 2026](#reynolds-2026), §2.2). | A profile as the result, and a status for each claim read from it |
| Does theory come before observation? | Theory first ([Voudouris et al. 2026](#voudouris-2026), §2.3; [Freiesleben 2026](#freiesleben-2026), §3). Observation first ([Shankar and Husain 2026](#shankar-2026), ch. 1; [Ryle 1949](#ryle-1949), ch. V). | Either can supply the claim. The claim is fixed before the data that test it. |
| What gives way first in a conflict? | The benchmark ([Freiesleben 2026](#freiesleben-2026), §3.4). The construct as well ([Clark and Watson 2019](#clark-2019)). The background conditions ([Harding and Sharadin 2024](#harding-2024), §3.2). The system ([Shankar and Husain 2026](#shankar-2026), ch. 1). | Check the measure, then search the admitted conditions, then change the claim, and record which gave way |
| Is the ascription an endpoint? | It is what the protocol decides ([Harding and Sharadin 2024](#harding-2024), Definition 12). It is a premise between empirical endpoints ([Reynolds 2026](#reynolds-2026), §7.2). It is a ticket and reports nothing ([Ryle 1949](#ryle-1949), ch. V). | Decided as a statement and used as a license |
| Does a study in the target setting confirm the general claim? | It may replace the projection without confirming it ([Reynolds 2026](#reynolds-2026), §3.3). | Say which of composition, convergence and replacement applies |
| Does the process end? | With a verdict ([Harding and Sharadin 2024](#harding-2024), Definition 12). Only when the measure is retired ([Clark and Watson 2019](#clark-2019)). It is a cycle ([Shankar and Husain 2026](#shankar-2026), ch. 1). | A claim ends in one of four ways, and its term is written when it is stated |

## Open questions


1. **A rule for propensities and for "never".** The protocol with a verdict covers abilities. What rule turns counts into a status for "tends to", or for a claim that a product never does something? See the first [open question of the ascription note]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}#open-questions).
2. **How much change reopens a claim.** Harding and Sharadin regard the difference between tuning a model and training a new one as a matter of degree. ([Harding and Sharadin 2024](#harding-2024), §5.2.2, fn. 38) Is a reworded prompt a new subject that needs the full test, or does a small regression set suffice, and what would justify the smaller test?
3. **The term of a claim about a hosted model.** When a provider can change the model without notice, the trigger cannot be observed. What stands in for it: a review date, or a canary set that is run on a schedule?
4. **Confirmation when production is the only source of cases.** A claim that came from reading traces needs fresh cases. Do later traces count as a holdout when the product, the users and the criteria keep changing?
5. **Deciding under disagreement.** Harding and Sharadin name disagreement about capability claims as the reason an account is needed. ([Harding and Sharadin 2024](#harding-2024), §6) Reynolds divides the evidence between developer and deployer. ([Reynolds 2026](#reynolds-2026), §7.1) Who fixes the rule for support when the two disagree?

## References


- <span id="bean-2025"></span>Bean, A. M., Kearns, R. O., Romanou, A., et al. (2025). [Measuring what Matters: Construct Validity in Large Language Model Benchmarks](https://proceedings.neurips.cc/paper_files/paper/2025/hash/1967e0fc3aa6cbbace562f5cb8e3954e-Abstract-Datasets_and_Benchmarks_Track.html). NeurIPS 2025 Datasets and Benchmarks Track. [PDF](/sources/015e29150096f262478300d13488bbc2.bin).
- <span id="choi-2022"></span>Choi, S., & Fara, M. (2022). [Dispositions](https://plato.stanford.edu/archives/spr2022/entries/dispositions/). Stanford Encyclopedia of Philosophy, Spring 2022 edition. [Saved copy]({{< ref "ai/props/input/sep-2022-dispositions" >}}).
- <span id="clark-2019"></span>Clark, L. A., & Watson, D. (2019). [Constructing Validity: New Developments in Creating Objective Measuring Instruments](https://doi.org/10.1037/pas0000626). Psychological Assessment, 31(12). [doi:10.1037/pas0000626](https://doi.org/10.1037/pas0000626). [PDF](/sources/7fc85943e4bd06680a1aaf4f357404b6.bin).
- <span id="cronbach-1955"></span>Cronbach, L. J., & Meehl, P. E. (1955). [Construct validity in psychological tests](https://doi.org/10.1037/h0040957). Psychological Bulletin, 52(4), 281-302. [doi:10.1037/h0040957](https://doi.org/10.1037/h0040957).
- <span id="freiesleben-2026"></span>Freiesleben, T. (2026). [Establishing Construct Validity in LLM Capability Benchmarks Requires Nomological Networks](https://arxiv.org/abs/2603.15121). [arXiv:2603.15121](https://arxiv.org/abs/2603.15121). [PDF](/sources/c84d75800beb21af8a1cc54b8f79c168.bin).
- <span id="harding-2024"></span>Harding, J., & Sharadin, N. (2024). [What is it for a Machine Learning Model to Have a Capability?](https://arxiv.org/abs/2405.08989). [Harding and Sharadin 2024](/sources/551b0d581f7bef7189f61c63ef841669.bin) ([arXiv:2405.08989](https://arxiv.org/abs/2405.08989)). [doi:10.1086/732153](https://doi.org/10.1086/732153).
- <span id="kane-2013"></span>Kane, M. T. (2013). [Validating the Interpretations and Uses of Test Scores](https://doi.org/10.1111/jedm.12000). Journal of Educational Measurement, 50(1), 1-73. [doi:10.1111/jedm.12000](https://doi.org/10.1111/jedm.12000).
- <span id="lambert-2023"></span>Lambert, L. S., & Newman, D. A. (2023). [Construct Development and Validation in Three Practical Steps: Recommendations for Reviewers, Editors, and Authors](https://doi.org/10.1177/10944281221115374). Organizational Research Methods, 26(4). [doi:10.1177/10944281221115374](https://doi.org/10.1177/10944281221115374). [PDF](/sources/49b689d6cd563df789695944f06ff04c.bin).
- <span id="reynolds-2026"></span>Reynolds, B. (2026). [When Benchmark Inferences Do Not Compose: Projectibility in AI Evaluation](https://arxiv.org/abs/2607.26159). [arXiv:2607.26159](https://arxiv.org/abs/2607.26159). [PDF](/sources/f31a48720f6829630133d42608c798d0.bin).
- <span id="ryle-1949"></span>Ryle, G. (1949). The Concept of Mind. 60th anniversary edition (2009), with a critical commentary by J. Tanney. [PDF](/sources/e858a20fa17c7e6da53dd7da8794c973.bin).
- <span id="shankar-2026"></span>Shankar, S. and Husain, H. (2026). Evals for AI Engineers, chapters 1 and 4. O'Reilly.
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
- <span id="zhu-2025"></span>Zhu, Y. et al. (2025). [Establishing Best Practices for Building Rigorous Agentic Benchmarks](https://arxiv.org/abs/2507.02825). [arXiv:2507.02825](https://arxiv.org/abs/2507.02825). [PDF](/sources/327b05c1d9406bc91c6b0344e7d4bbca.bin).
