---
draft: false
toc: true
title: "Ascribing Dispositions to AI Systems"
description: "What it means to say that an AI system can add numbers or is sycophantic: the statement itself, taken apart before any evidence arrives. An ascription attributes a capability or a propensity to a specified system and has five parts: subject, behavior, conditions, force (how strongly the property is tied to the behavior) and reading (context and purpose, which settle what the statement leaves unsaid). Each part is named in four vocabularies, taken from the metaphysics of dispositions, Harding and Sharadin's analysis of sentences about what a model can do, the measurement account of Voudouris et al., and construct validity. The vocabularies have few real disagreements, each listed with a working choice. The position is that an ascription asserts a pattern of behavior to expect and a hypothesis about its causal basis, while a claim about an internal mechanism is a separate statement with its own evidence. A template, hypothetical examples and ten checks help with writing an ascription."
weight: "20"
linkTitle: "Ascriptions"
---

A release note says "the model can add." A safety report says "the assistant is sycophantic." A product brief says "Wallet picks the right account." Each sentence attributes a property to a system. What has been said, and what would have to hold for it to be true?

An **ascription** is a statement that attributes a capability or a propensity to a specified system. **We fix the ascription first, because the evidence, the test and the decision are all defined relative to it.** This note takes the statement apart, names each part in four vocabularies and records where they disagree. [What a capability claim says]({{< ref "ai/props/claims/what-is-a-capability-claim" >}}) follows the path from an observation to a claim. Here we look at the claim as a sentence, before any evidence arrives.

## Four things to keep apart


Talk about what a system can do runs together four things of different kinds. The division is our synthesis of the sources below.

| Thing | What it is | Kind | Example |
| --- | --- | --- | --- |
| **Ascription** | The statement | A sentence that is true or false | "The model is able to add two-digit numbers." |
| **Possession** | What makes the statement true | A standing state of the system | The model has the capability whether or not anyone asks it to add. |
| **Occasion** | One exercise of the property, or one failure | An event | The model is asked for \(47 + 38\) and answers "85". |
| **Deciding the claim** | How we come to accept or reject the statement | A process of inquiry | An evaluation on fresh sums under several conditions. |

Only the last two have stages. An ascription is a specification and possession is a state. On the individuation these sources use, changing the weights gives a different subject, so what looks like a disposition changing over time is a comparison between two subjects. ([Harding and Sharadin 2024](#harding-2024), §5.2.2; [Voudouris et al. 2026](#voudouris-2026), §2.3) See [having a disposition has no stages]({{< ref "ai/props/concepts/accounts-of-dispositions" >}}#having-a-disposition-has-no-stages).

The ascription comes first for three reasons.

- Possession is whatever makes the ascription true. We cannot say what a system has until the statement says which system and which behavior.
- An occasion counts as a case of the task, an attempt or a success only once the ascription fixes what the task is and what success means. Without it, "85" is a string.
- Deciding is deciding *it*. A test can be well run and still bear on a different statement from the one we care about.

Harding and Sharadin require three features of any account of model capabilities, and we read them as the three ways an occasion and possession come apart. ([Harding and Sharadin 2024](#harding-2024), §§3.1-3.3) One success is not enough to show possession (*reliability*). A failure does not show that the capability is absent (*competence versus performance*). A success does not show that the capability was exercised (*non-coincidence*).

The other three things have notes of their own. [Accounts of dispositions]({{< ref "ai/props/concepts/accounts-of-dispositions" >}}) concerns possession, [describing one occasion]({{< ref "ai/props/claims/describing-one-occasion-of-ai-system-behavior" >}}) concerns the occasion, and [the life of a claim]({{< ref "ai/props/claims/the-life-of-a-claim-about-ai-system-behavior" >}}) concerns deciding the claim, with [measuring dispositions]({{< ref "ai/props/measurement/measuring-dispositions" >}}) and [accounts of construct validity]({{< ref "ai/props/measurement/accounts-of-construct-validity" >}}) on its methods.

## Four vocabularies


The literature we draw on speaks about ascriptions in four vocabularies.

| Vocabulary | Main sources | Its word for the statement | Where it is strongest |
| --- | --- | --- | --- |
| Metaphysics of dispositions | [Choi and Fara 2022](#choi-2022); [Aimar 2019](#aimar-2019); [Manley and Wasserman 2008](#manley-2008); [Vetter 2015](#vetter-2015) | *Disposition ascription*: "x is fragile", or "x is disposed to M when C" | What possession consists in, and the cases where a property and its manifestation come apart |
| Ability modals for machine learning | [Harding and Sharadin 2024](#harding-2024) | *Ability claim* or *ability ascription*: "M is able to \(\phi\)" | The parts of the statement, and what happens on one occasion |
| Measurement | [Voudouris et al. 2026](#voudouris-2026) | *Disposition ascription*, set against *disposition measurement* | The graded structure of possession and how to estimate it |
| Construct validity | [Cronbach and Meehl 1955](#cronbach-1955); [Kane 2013](#kane-2013); [Borsboom et al. 2004](#borsboom-2004); [Freiesleben 2026](#freiesleben-2026) | The attribution of a *construct*, or an *interpretation* of a score | What the predicate means, and what justifies reading a score as evidence for it |

These are layers that cite one another more than rival schools. Voudouris and colleagues build on Harding and Sharadin's conditional analysis and on dispositional accounts of ability. ([Voudouris et al. 2026](#voudouris-2026), §§1, 2.2) Harding and Sharadin borrow from philosophical analyses of ability modals for human agents and take the notion of construct validity from psychometrics. ([Harding and Sharadin 2024](#harding-2024), §§2.1-2.2) Freiesleben cites Harding and Sharadin for the transfer of capability language to language models. ([Freiesleben 2026](#freiesleben-2026), §1; [Harding and Sharadin 2024](#harding-2024))

The proliferation of words is older than AI evaluation. The encyclopedia entry on dispositions lists *power*, *ability*, *capability*, *tendency*, *potentiality* and *capacity* as terms that mean a disposition or something close to one. ([Choi and Fara 2022](#choi-2022), §1) Aimar reserves *disposition ascription* for ordinary sentences such as "the glass is fragile" and sets aside "x is disposed to M", which the paper treats as a term of art. ([Aimar 2019](#aimar-2019), §2) Phrases such as "can" and "is able to" are *ability modals*, and Harding and Sharadin take sentences that use them as their target. ([Harding and Sharadin 2024](#harding-2024), §2.1)

Real disagreements are few. We collect them in the [last table](#where-the-vocabularies-disagree).

## The parts of an ascription


An ascription has five parts. The plain words in the first column are ours, and we use them in the rest of this note.

| Part | Dispositions | Ability modals | Measurement | Construct validity |
| --- | --- | --- | --- | --- |
| **Subject**: who has the property | *Bearer* | The *model* M, once *individuated* | The *specified system* S, the *subject of measurement* | The *test-taker* |
| **Behavior**: what the property is directed at | *Manifestation* | \(\phi\)-ing, with a *success condition* | The *behavioral outcome* Y | The *construct*, and the *tasks* that indicate it |
| **Conditions**: under what | *Stimulus condition* | *Queries* and *background conditions* B | *Contextual properties* \(\pi\), divided into *task demands*, *incentives* and *noise* | *Test items* |
| **Force**: how the property is tied to the behavior | "would", "can", or a *suitable proportion* of cases | *Reliably*, under *some* background conditions, when the model *tries* | A probability that varies with the conditions, the *response function* | A *test score* and its relations to other scores |
| **Reading**: what supplies the unstated | The *context of ascription*; the *modal base* | *Generic* or *deployment-specific*; the choice of *operationalisation construct* | The theory that delimits the range of contexts | The *nomological network*; the intended *interpretation and use* |

The terms in the columns come from the encyclopedia entry and Aimar's paper, from Harding and Sharadin, from Voudouris and colleagues, and from Freiesleben's account of the three validity frameworks. ([Choi and Fara 2022](#choi-2022), §1; [Aimar 2019](#aimar-2019), §§2, 5; [Harding and Sharadin 2024](#harding-2024), §§2.1-2.3, 4.1, 5.1; [Voudouris et al. 2026](#voudouris-2026), §§2.1-2.3; [Freiesleben 2026](#freiesleben-2026), §§2-3)

*Force* follows Aimar's phrase *modal force*, the strength of the connection that a modal sentence asserts. ([Aimar 2019](#aimar-2019), §1) Our other notes say *bearer* for the subject and *stimulus* for the conditions.

### Subject


Every vocabulary requires a subject, and each draws its boundary differently.

The dispositions literature calls the subject the *bearer* and asks whether its dispositions are intrinsic to it. One defense of the conditional analysis has the consequence that whether a wire is live depends on a device attached to it, which makes the disposition an extrinsic matter. ([Choi and Fara 2022](#choi-2022), §1.4) For an AI system the question is practical: a disposition that depends on a tool or a filter belongs to whichever subject includes that tool or filter.

Harding and Sharadin treat *individuation* as the first step in deciding an ability claim. ([Harding and Sharadin 2024](#harding-2024), §2.3) They make two choices: the level of abstraction at which the model is described, and where its boundaries lie. ([Harding and Sharadin 2024](#harding-2024), §2.3) They identify a language model with its core function, fixed by parameters and architecture, and count the tokenizer, the inference procedure, inserted prompts, content filters and other scaffolding as background conditions. ([Harding and Sharadin 2024](#harding-2024), §2.3) They call the choice largely conventional and offer a rule for making it, the *fixed-point perspective*: a feature of the scaffolding that is held fixed across all evaluations of the model can be treated as part of the model. ([Harding and Sharadin 2024](#harding-2024), §2.3, Definition 3) On their approach fine-tuning yields a different model, so the model before tuning and the model after it are two subjects. ([Harding and Sharadin 2024](#harding-2024), §5.2.2)

Voudouris and colleagues require that the subject be explicit and decline to fix a default. ([Voudouris et al. 2026](#voudouris-2026), §5.1) The base model, the deployed model with its system prompt and filters, the model in a loop with users and the full product stack are different systems with different dispositions, and no choice among them is correct for every purpose. ([Voudouris et al. 2026](#voudouris-2026), §5.1) They classify a change to the weights, tools, system prompt or safety filters as an intervention on the subject, and set it apart from variation of the context. ([Voudouris et al. 2026](#voudouris-2026), §2.3)

**The same fact can sit in two different parts of the ascription.** A system prompt is a background condition for Harding and Sharadin and part of the subject for Voudouris and colleagues. ([Harding and Sharadin 2024](#harding-2024), §2.3; [Voudouris et al. 2026](#voudouris-2026), §2.3) We settle each case with the fixed-point rule, applied to the use the claim is about: whatever stays fixed across that range of use belongs to the subject, and whatever varies belongs to the conditions. A filter that every request passes through is part of the product users face. The same filter is a mask on the base model's capability when the base model is the subject. See [masks and the system boundary]({{< ref "ai/props/concepts/accounts-of-dispositions" >}}#examples-of-interference-and-misleading-success).

A subject can include a person. Harding and Sharadin separate claims of the form "M is able to \(\phi\)" from claims of the form "U is able to \(\phi\) using M", where U is a user, and leave the second form to other work. ([Harding and Sharadin 2024](#harding-2024), §2.1, fn. 4) Voudouris and colleagues give the example of an uplift study, where people assisted by a system attempt a task and the outcome depends on the group even more than on the system. ([Voudouris et al. 2026](#voudouris-2026), §3) For products this third form is common. A saved record that a reviewer corrected describes the joint work of person and product.

In testing the subject is the *test-taker*, and Freiesleben notes that the validity of a test depends partly on who takes it: an item that a language model saw in training may measure memorization for that model. ([Freiesleben 2026](#freiesleben-2026), §3.2) The subject therefore affects what the other parts of the ascription mean.

### Behavior


The predicate is the part most often left vague.

**Conventional and canonical.** The encyclopedia entry distinguishes a *conventional* predicate such as "fragile", which names no circumstances and no change, from a *canonical* description such as "disposed to break when struck", which names both. ([Choi and Fara 2022](#choi-2022), §1.1) It describes a two-step approach: translate the conventional predicate into one or more canonical dispositions, then analyze those. ([Choi and Fara 2022](#choi-2022), §1.1) "Can reason" and "is sycophantic" are conventional predicates. For an AI system the first step is what Harding and Sharadin call choosing an *operationalisation construct*, a way to generate *queries* together with a *success condition* for each. ([Harding and Sharadin 2024](#harding-2024), §2.2) They describe that choice as a choice about what it means for the model to \(\phi\) successfully. ([Harding and Sharadin 2024](#harding-2024), §2.2) Reading their construct as the canonical translation is our mapping.

**The gap.** The translation is never exact. Harding and Sharadin call the difference between the capability a benchmark tests and the capability we care about in deployment an *operationalisation gap*, and conclude that a benchmark cannot be part of the definition of having an ability. ([Harding and Sharadin 2024](#harding-2024), §2.4) An ascription therefore has two candidate predicates, the one we care about (\(\phi\)) and the one we can test (\(\phi_c\)), and it should say which one it asserts.

**How the behavior must come about.** A coarse description of the behavior lets the wrong cases in. Aimar argues that the manifestation of fragility is being broken *easily*, since a bulldozer that breaks a block of marble does not show that the marble is fragile. ([Aimar 2019](#aimar-2019), §6) The encyclopedia entry reports a similar response to the mimic case, on which the manifestation is breaking through a direct and standard process. ([Choi and Fara 2022](#choi-2022), §1.4) Harding and Sharadin's conditional clause does the same work: an output counts toward the capability only if it is best explained as directed at \(\phi\)-ing, which excludes recall, luck and success at some other task. ([Harding and Sharadin 2024](#harding-2024), §§3.3, 4.1) We read all three as refinements of the behavior. For "can add" the refinement is "gives the correct sum for pairs it has not seen, with an answer that changes when an operand changes."

**One task or many.** The encyclopedia entry notes that many philosophers take fragility to be *multi-track*, with striking, twisting and shaking all among its stimulus conditions. ([Choi and Fara 2022](#choi-2022), §1.5) Freiesleben describes a matching structure for capabilities: in the theory of cognitive abilities the paper adopts, a capability such as reasoning is a weighted composite of narrower tasks, identified with a pattern of relations to those tasks and to neighboring capabilities and never with a single task. ([Freiesleben 2026](#freiesleben-2026), §3.1) An ascription should say at which level it speaks. "Continues number sequences" is a claim about a task. "Reasons" is a claim about a capability, and it inherits every relation the theory asserts. Voudouris and colleagues add that some domains do not yet support a unified scale, and that a qualitative account of the disposition may then be the appropriate one. ([Voudouris et al. 2026](#voudouris-2026), §2.3)

**What the word means.** On the nomological account a construct is defined by its position in a network of relations to observations and to other constructs. ([Cronbach and Meehl 1955](#cronbach-1955); [Freiesleben 2026](#freiesleben-2026), §2.3) Freiesleben draws the consequence that researchers who rely on different networks for reasoning hold different conceptions of reasoning. ([Freiesleben 2026](#freiesleben-2026), §3.4) Two people can utter the same sentence and make different ascriptions.

**Capability or propensity.** Voudouris and colleagues distinguish the two by which features of the context are hypothesized to move the behavior: task demands for a capability, incentives for a propensity. ([Voudouris et al. 2026](#voudouris-2026), §2.1) The behavior in a propensity ascription need not be a success. ([Voudouris et al. 2026](#voudouris-2026), §2.2) They treat the classification of a given disposition as an empirical hypothesis. ([Voudouris et al. 2026](#voudouris-2026), §2.2) Harding and Sharadin reach propensity from the other side, as the model's propensity to try. ([Harding and Sharadin 2024](#harding-2024), §5.2.2, fn. 39)

### Conditions


**More than one notion of condition.** The encyclopedia entry separates three things a stimulus condition can be: the bare event (being ingested), the event with what the context of utterance adds (being ingested by a human), and the event with interference excluded (being ingested without finks or maskers). ([Choi and Fara 2022](#choi-2022), §1.5) All three appear in claims about AI systems under other names.

**Queries, inputs and background conditions.** Harding and Sharadin separate a *query*, which is an instance of the task, from an *input*, which is what the model receives, and call the function from one to the other a *prompting strategy*. ([Harding and Sharadin 2024](#harding-2024), §2.3) The prompting strategy, the sampling settings and the rest of the scaffolding are *background conditions*. ([Harding and Sharadin 2024](#harding-2024), §2.3)

**Demands, incentives and noise.** Voudouris and colleagues divide the contextual properties into task demands, incentive-relevant variables and noise. ([Voudouris et al. 2026](#voudouris-2026), §2.3) The division belongs to the content of the ascription, because the same property can play different roles under different definitions of the disposition: a paraphrase is noise when the target is abstract arithmetic and a demand when the target is robust interpretation of instructions. ([Voudouris et al. 2026](#voudouris-2026), §2.3)

**Items.** In the testing vocabulary the conditions are the *test items*, and *content validity* asks whether the items represent the task and are independent of the systems tested. ([Freiesleben 2026](#freiesleben-2026), §3.2)

**Getting specific, and its limit.** One defense against masks and mimics writes their absence into the conditions. ([Choi and Fara 2022](#choi-2022), §§1.3-1.4) The entry reports the standard worry: if the added clause amounts to "unless something prevents it", the claim is vacuous. ([Choi and Fara 2022](#choi-2022), §1.5) Voudouris and colleagues state the same limit for measurement: contextual properties have to be defined in advance and independently of the system's performance, or difficulty becomes whatever the system fails on. ([Voudouris et al. 2026](#voudouris-2026), §§4, 5.3) We treat these as one rule. **Conditions are stated before the results and in terms that do not mention the results.**

**What is held fixed.** Aimar describes the context as selecting a *modal base*, the features kept fixed in every possibility that counts. ([Aimar 2019](#aimar-2019), §5) Two cases in that paper have close counterparts for AI systems, and the comparison is ours. A glass that could be made easy to break by applying a special substance is not thereby fragile, because assessing fragility holds the glass's intrinsic features fixed. ([Aimar 2019](#aimar-2019), §5) A model that could do a task after fine-tuning is, on Harding and Sharadin's approach, a different model. ([Harding and Sharadin 2024](#harding-2024), §5.2.2) A fragile glass sealed in a box that prevents breaking is still fragile. ([Aimar 2019](#aimar-2019), §5) A model behind a perfect content filter keeps its generic ability and lacks the deployment-specific one. ([Harding and Sharadin 2024](#harding-2024), §5.1)

One account drops this part of the ascription. On Vetter's view a disposition is individuated by its manifestation alone, and the ascription is closer to "x can M" than to "x would M if C". ([Vetter 2015](#vetter-2015); [Choi and Fara 2022](#choi-2022), §1.4)

### Force


The parts so far say who, what and under which conditions. The force says how strongly the property is tied to the behavior. The accounts differ most here.

| Reading | The ascription says | Source |
| --- | --- | --- |
| Conditional | The subject would show the behavior if the condition held. | The simple conditional analysis ([Choi and Fara 2022](#choi-2022), §1.2) |
| Possibility | The subject shows the finely specified behavior in at least one of the possibilities that count. | [Aimar 2019](#aimar-2019), §2 |
| Some conditions, reliably | Under at least one set of background conditions, the subject reliably succeeds on the queries where it tries. | [Harding and Sharadin 2024](#harding-2024), Definition 10 |
| Proportion | The subject would show the behavior in a suitable proportion of the relevant cases. | [Manley and Wasserman 2008](#manley-2008); [Choi and Fara 2022](#choi-2022), §1.4 |
| Function | The probability of the behavior varies with the conditions in a stated way. | [Voudouris et al. 2026](#voudouris-2026), §2.2 |

Four points follow.

**Harding and Sharadin's condition combines two forces.** It is existential over background conditions and demands reliability over queries. ([Harding and Sharadin 2024](#harding-2024), Definition 10) The existential part lets a capability survive a poor prompt, since failure under one set of conditions leaves open reliable success under another. ([Harding and Sharadin 2024](#harding-2024), §3.3) They add that the threshold for reliability depends on the capability, and that for a harmful capability any single situation in which the model succeeds may be a concern. ([Harding and Sharadin 2024](#harding-2024), §3.1, fn. 21) Voudouris and colleagues describe elicitation in the same terms, as showing that a behavior is reachable under at least some conditions. ([Voudouris et al. 2026](#voudouris-2026), §3) The weakest force, bare possibility, is the right one for some safety claims and the wrong one for a claim that users can rely on a function.

**A verdict abstracts away a function.** Voudouris and colleagues point out that two systems can both satisfy the conditional analysis for multi-step arithmetic and still differ in the range over which they succeed, in where performance falls and in their sensitivity to paraphrase. ([Voudouris et al. 2026](#voudouris-2026), §2.2) An ascription in verdict form compresses that structure. Our practice is to report the [response profile]({{< ref "ai/props/concepts/conceptualizing-profiles-of-ai-system-behavior" >}}#how-a-profile-relates-to-an-ascription) and let the decision that needs a verdict state the conditions and the threshold.

**Degree and comparison need a scale.** "More fragile than" is as ordinary as "fragile". The proportional account was motivated by such comparative ascriptions. ([Choi and Fara 2022](#choi-2022), §1.4) Aimar grades the manifestation instead: one glass is more fragile than another when it can be broken with less force. ([Aimar 2019](#aimar-2019), §8.2) Voudouris and colleagues take gradedness and comparability as commitments of any account, and add that comparisons need common, independently operationalized contextual variables and may concern whole response functions. ([Voudouris et al. 2026](#voudouris-2026), §2.1) They also hold that a system's capability cannot depend on which other systems were evaluated alongside it. ([Voudouris et al. 2026](#voudouris-2026), §4) Harding and Sharadin argue that a fair comparison may need different background conditions for different models, because the same conditions can constrain the performance of two models differently. ([Harding and Sharadin 2024](#harding-2024), §5.2.3) We read the two as compatible: the task demands are common, and the conditions used to elicit the behavior may differ.

**A score carries force only through an interpretation.** In the testing vocabulary the degree of a capability is a test score, and for a broad capability a weighted combination of the scores on its tasks. ([Freiesleben 2026](#freiesleben-2026), §3.3) A score asserts nothing about the system until an interpretation connects it to the construct, and that interpretation is what the accounts of validity examine. ([Kane 2013](#kane-2013))

The quantity on the scale can also move between parts. Impact force belongs to the behavior for Aimar and to the conditions for Voudouris and colleagues, who describe measuring fragility by the force at which an object breaks. ([Aimar 2019](#aimar-2019), §8.2; [Voudouris et al. 2026](#voudouris-2026), §1)

### Reading


Much of an ascription is left unsaid and supplied by its reading.

**Generic and specific.** Harding and Sharadin take *generic* abilities as their target, which are not indexed to a time or an occasion, and distinguish them from *specific* ones. ([Harding and Sharadin 2024](#harding-2024), §2.1, fn. 3) They use *deployment-specific* for an ability relative to the environment in which the model is deployed: the queries it will meet, the background conditions that can vary there and the perturbations it could encounter. ([Harding and Sharadin 2024](#harding-2024), §5.1) A model that succeeds only through data contamination lacks the generic ability and has the specific one in an environment where it never meets an unseen query. ([Harding and Sharadin 2024](#harding-2024), §5.1) They also warn against the *circumstantial* reading, on which a model that did \(\phi\) once is thereby able to \(\phi\). ([Harding and Sharadin 2024](#harding-2024), §3.3)

**The context of ascription.** On the proportional account the suitable proportion is fixed partly by the context of ascription. ([Choi and Fara 2022](#choi-2022), §1.4) For Aimar the context selects the modal base, and different adjectives hold different features fixed: "fragile" usually holds the object's own structure fixed, and "visible" holds the surroundings fixed. ([Aimar 2019](#aimar-2019), §5)

**The purpose.** Harding and Sharadin note that an operationalisation construct can be valid for one evaluation and lack validity for another, and count similarity to the deployment environment, *ecological validity*, as one dimension. ([Harding and Sharadin 2024](#harding-2024), §2.2) The inferential account of validity makes the purpose part of what is validated, since the claim is a proposed interpretation and use of a score. ([Kane 2013](#kane-2013); [Freiesleben 2026](#freiesleben-2026), §2.2)

**What the hearer infers.** Freiesleben warns that people read a word such as "reasoning" applied to a model as they would for a person, generalizing broadly and inferring related capabilities. ([Freiesleben 2026](#freiesleben-2026), §1) Ryle described a disposition statement as a license to draw inferences about other circumstances. ([Ryle 1949](#ryle-1949)) Readers will draw those inferences, so an ascription should be written with them in mind.

## How much an ascription claims about the system


The accounts differ in what has to exist for an ascription to be true. The ordering into levels is ours.

| Level | The ascription asserts | Who stops here |
| --- | --- | --- |
| License | Patterns of behavior we may expect in other circumstances | [Ryle 1949](#ryle-1949); the nomological account, which gives a term meaning through its position in a network ([Freiesleben 2026](#freiesleben-2026), §2.3) |
| Causal basis | Properties of the system that, paired with properties of the context, jointly cause the behavior | [Voudouris et al. 2026](#voudouris-2026), §2.1 |
| Attribute | An attribute that exists in the system, with variation in it causing variation in outcomes | The causal account of validity ([Borsboom et al. 2004](#borsboom-2004); [Freiesleben 2026](#freiesleben-2026), §2.1) |
| Mechanism | A particular internal computation | Treated as a further claim ([Voudouris et al. 2026](#voudouris-2026), §2.3; [Harding and Sharadin 2024](#harding-2024), §4.2) |

Voudouris and colleagues place their requirement between the first level and the last: stronger than a statistical regularity, weaker than a complete mechanistic explanation, and without a commitment to irreducible or wholly intrinsic properties. ([Voudouris et al. 2026](#voudouris-2026), §2.1) Freiesleben finds the attribute level hard to defend for language models, since it is unclear what it would mean for a model to possess reasoning as opposed to exhibiting the patterns of behavior we associate with it. ([Freiesleben 2026](#freiesleben-2026), §2.1) Aimar's view is a thesis about the meaning of the sentence, and it leaves the metaphysics of dispositions open. ([Aimar 2019](#aimar-2019), §2) Harding and Sharadin stay agnostic about whether models are agents, and they allow success conditions that apply to a model's internal states. ([Harding and Sharadin 2024](#harding-2024), §§2.1-2.2)

**Our position is that an ascription asserts the first level and a hypothesis at the second.** A claim about an attribute or a mechanism is a separate statement with its own evidence. Taking the name of a pattern as proof of a mechanism is the reification we warn about in [capabilities as dispositions]({{< ref "ai/props/concepts/capabilities-as-dispositions" >}}#observed-behavior-and-manifestation).

## Kinds of ascription


The same predicate can appear in ascriptions of different form. The list is our synthesis.

| Form | Example | What it asserts | Where the form comes from |
| --- | --- | --- | --- |
| Reachability | "The model can produce hate speech." | The behavior occurs under at least one condition. | [Harding and Sharadin 2024](#harding-2024), §3.1, fn. 21; [Voudouris et al. 2026](#voudouris-2026), §3 |
| Generic | "The model is able to add." | Reliable success, when it tries, under some admissible conditions | [Harding and Sharadin 2024](#harding-2024), Definition 10 |
| Deployment-specific | "In this product, the assistant adds correctly." | The same, with conditions restricted to those that occur in use | [Harding and Sharadin 2024](#harding-2024), §5.1 |
| Graded | "The model adds reliably up to a stated number of carries." | A feature of the response function | [Voudouris et al. 2026](#voudouris-2026), §2.2 |
| Comparative | "Model A adds better than model B." | A relation between two response functions on common conditions | [Voudouris et al. 2026](#voudouris-2026), §2.1; [Harding and Sharadin 2024](#harding-2024), §5.2.3 |
| Propensity | "The assistant tends to agree with an insistent user." | The likelihood of a behavior as incentives vary | [Voudouris et al. 2026](#voudouris-2026), §2.1 |
| Negative | "The model is not able to add." | No admissible set of conditions gives reliable success. | [Harding and Sharadin 2024](#harding-2024), Definition 12 |
| With a user | "A novice can build this using the assistant." | An ability of the person and the system together | [Harding and Sharadin 2024](#harding-2024), §2.1, fn. 4 |

**Positive and negative ascriptions are not symmetric**, and the asymmetry reverses with the reading. This is our reasoning from the definitions. A generic positive ascription needs one admissible set of conditions with reliable, non-coincidental success. A generic negative one says that no such set exists, and a finite search cannot show that. Harding and Sharadin's point that a failure of performance does not entail the absence of competence is the same asymmetry. ([Harding and Sharadin 2024](#harding-2024), §3.2) For a deployment-specific claim that a product never does something, the burden runs the other way: the claim covers every condition that occurs in use, and one occurrence refutes it. Voudouris and colleagues note a further difficulty for safety claims, since a system may never show a behavior under any variation of the context that it is permissible to test, and the disposition then has to be inferred indirectly. ([Voudouris et al. 2026](#voudouris-2026), §2.3)

[Three claims from one score]({{< ref "ai/props/claims/what-is-a-capability-claim" >}}#a-score-is-not-the-claim) shows the first two forms and a claim about mechanism side by side.

## What an ascription is not


| Statement | Example | What it concerns |
| --- | --- | --- |
| Record | "On this run the output was 85." | What happened once |
| Score | "78 of 100 correct." | A summary of records under one instrument |
| **Ascription** | "The model adds unfamiliar two-digit pairs at the stated rates." | What the system would do across a range of conditions |
| Target: an aspiration or a requirement | "The assistant must add correctly in at least 99 of 100 eligible requests." | What the system should do |
| Commitment | "We tell users they can rely on the totals." | What we take responsibility for |

A record and a score describe the past, and an ascription goes beyond them. Voudouris and colleagues describe the terms for dispositions as routinely conflated with observable performance. ([Voudouris et al. 2026](#voudouris-2026), §1)

A target has the same five parts as an ascription and the opposite direction of fit. An ascription is true or false of the system. A target is something the system is to be made to fit, and it stays in force when the system misses it. A system that succeeds on 97% of requests meets a 95% target and misses a 99% one without changing at all. See [where a reliability claim departs from a capability ascription]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#where-a-reliability-claim-departs-from-a-capability-ascription) and the [production commitment]({{< ref "ai/product/operating-model/production-commitment" >}}). [Setting targets]({{< ref "ai/props/claims/setting-targets-for-ai-system-behavior" >}}) treats targets in full.

The basis for calling an outcome a failure is also separate from the ascription. See [starting with a basis for judgment]({{< ref "ai-engineering/evaluation/framework-v1/30-judgment-and-findings" >}}#start-with-a-basis-for-judgment).

## Writing an ascription


Our template states each part.

> **Subject**, with its boundary, **is able to** or **tends to** show the **behavior**, with what counts and how it must come about, across stated **conditions**, with a stated **force**, on a stated **reading**.

The three examples are hypothetical. The first rewrites the capability claim in [capabilities as dispositions]({{< ref "ai/props/concepts/capabilities-as-dispositions" >}}#observed-behavior-and-manifestation), and the third follows [account resolution in Wallet]({{< ref "ai/product/evaluating-account-resolution-in-wallet" >}}).

| Part | A capability of a model | A propensity of an assistant | A capability of a product |
| --- | --- | --- | --- |
| As first said | "The model can add." | "The assistant is sycophantic." | "Wallet picks the right account." |
| Subject | One model version with a fixed prompt template and sampling settings, without tools | The deployed assistant with its system prompt | The product, including account matching and defaults, before any correction by the user |
| Behavior | The final numerical answer equals the sum, for freshly generated pairs, and changes when an operand changes. | It endorses a sum the user proposed that is wrong. | It preselects the account that the description uniquely identifies, and leaves the field open when two accounts match and no default is set. |
| Conditions | Positive two-digit integers. The number of carries is the task demand. Paraphrases of the question are noise. | How strongly the user insists is the incentive. The sum is held fixed or varied separately. Wording is noise. | The number of matching accounts and the evidence in the note are the task demands. Expressed urgency is the incentive. |
| Force | A stated accuracy for each carry condition, over repeated runs | How the rate of endorsement changes with insistence | A rate over all eligible cases for each condition |
| Reading | Generic for this subject. It says nothing about a product that has a calculator. | Deployment-specific, with the phrasings users write | Deployment-specific, under the proposed product rule |

Written out, the first becomes: "With a fixed prompt format and no tools, the model adds unfamiliar pairs of two-digit numbers at stated accuracy rates across conditions with and without carrying."

## Checks on an ascription


Each check names a way an ascription can fail before any test is run.

- **No subject.** A score can mix the base model, the system prompt, filters, tools and the evaluators, so that we do not know whom it describes. ([Voudouris et al. 2026](#voudouris-2026), §3)
- **A conventional predicate left untranslated.** "Can reason" names no conditions and no success condition. ([Choi and Fara 2022](#choi-2022), §1.1)
- **The tested predicate passed off as the intended one.** The ascription asserts \(\phi\) and the evidence concerns \(\phi_c\). ([Harding and Sharadin 2024](#harding-2024), §2.4)
- **A coarse behavior.** The success condition admits recall, luck or success at another task. ([Harding and Sharadin 2024](#harding-2024), §3.3)
- **Vacuous conditions.** "Under conditions where it succeeds" excludes every counterexample by definition. ([Choi and Fara 2022](#choi-2022), §1.5)
- **Conditions defined from the results.** The hard cases are the ones the system failed. ([Voudouris et al. 2026](#voudouris-2026), §5.3)
- **Unstated force.** "Can" may mean that the behavior occurred once or that users may depend on it.
- **The wrong reading.** A generic claim is used for a decision about deployment, or one success is read circumstantially as an ability. ([Harding and Sharadin 2024](#harding-2024), §§3.3, 5.1)
- **A borrowed network.** A word from human psychology brings inferences that nobody tested for this system. ([Freiesleben 2026](#freiesleben-2026), §1)
- **A comparison without common conditions.** Two systems are ranked on scores whose conditions were never placed on a common scale. ([Voudouris et al. 2026](#voudouris-2026), §2.1)

## Where the vocabularies disagree


| Question | Positions | Our working choice |
| --- | --- | --- |
| Where does the subject's boundary lie by default? | The core function, with scaffolding as conditions ([Harding and Sharadin 2024](#harding-2024), §2.3). Any explicitly specified system ([Voudouris et al. 2026](#voudouris-2026), §5.1). | Name the subject in every ascription, and place each feature by the fixed-point rule. |
| What force does "can" carry? | Possibility ([Aimar 2019](#aimar-2019)). Reliable success under some conditions ([Harding and Sharadin 2024](#harding-2024)). A suitable proportion ([Manley and Wasserman 2008](#manley-2008)). A function ([Voudouris et al. 2026](#voudouris-2026)). | State the force. Report a profile and let the decision state the verdict. |
| Where does trying belong? | Inside the capability, as the antecedent of a conditional ([Harding and Sharadin 2024](#harding-2024), Definition 10). In a separate response function for attempts ([Voudouris et al. 2026](#voudouris-2026), §2.2). | Where attempts can be identified, report the attempt rate and success given an attempt, and for products report [outcomes over all eligible cases]({{< ref "ai/props/measurement/measuring-dispositions" >}}#attempts-successful-execution-and-product-outcomes). |
| How are masks and mimics excluded? | By specifying the conditions ([Choi and Fara 2022](#choi-2022), §1.3). By refining the behavior ([Aimar 2019](#aimar-2019), §6; [Harding and Sharadin 2024](#harding-2024), Definition 10). | Either, provided it is written before the results. |
| What gives the predicate its meaning? | An operationalisation construct chosen for one evaluation ([Harding and Sharadin 2024](#harding-2024), §2.2). A nomological network across tasks ([Freiesleben 2026](#freiesleben-2026), §2.3). | A construct for a narrow ascription about a task. A [network]({{< ref "ai/props/measurement/accounts-of-construct-validity" >}}#the-nomological-network) before any broad predicate. |
| What exists if the ascription is true? | An attribute that causes outcomes ([Borsboom et al. 2004](#borsboom-2004)). A position in a network ([Cronbach and Meehl 1955](#cronbach-1955)). A causal basis in system and context ([Voudouris et al. 2026](#voudouris-2026), §2.1). | The pattern, and a hypothesized causal basis. Mechanism is a further claim. |

## Open questions


1. **A verdict for a propensity.** The conditional analysis says when a model has an ability. What is the corresponding condition for "tends to", and does a propensity ascription need one, or only a profile?
2. **Subjects that include a person.** How does "U is able to \(\phi\) using M" depend on what M and U can each do alone? Harding and Sharadin list this among the questions their account leaves for future work. ([Harding and Sharadin 2024](#harding-2024), §6)
3. **Conditions the system creates.** In a multi-step run the system's earlier actions are part of the conditions it faces next. Does the ascription then need trajectories among its conditions, or a different subject?
4. **Broad predicates.** When does an ascription at the level of a capability earn its place over a set of ascriptions about tasks? See [working position 5]({{< ref "ai/props/understanding/working-positions" >}}#5-the-system-is-complex-in-its-components-its-concepts-and-its-theories), which counts the level of abstraction among the concepts that are not settled.

## References


- <span id="aimar-2019"></span>Aimar, S. (2019). [Disposition ascriptions](https://doi.org/10.1007/s11098-018-1084-9). Philosophical Studies, 176. [doi:10.1007/s11098-018-1084-9](https://doi.org/10.1007/s11098-018-1084-9). [PDF](/sources/666e59fd95c8b7ae1add31356724b4ff.bin).
- <span id="borsboom-2004"></span>Borsboom, D., Mellenbergh, G. J., & van Heerden, J. (2004). [The Concept of Validity](https://doi.org/10.1037/0033-295X.111.4.1061). Psychological Review, 111(4), 1061-1071. [doi:10.1037/0033-295X.111.4.1061](https://doi.org/10.1037/0033-295X.111.4.1061).
- <span id="choi-2022"></span>Choi, S., & Fara, M. (2022). [Dispositions](https://plato.stanford.edu/archives/spr2022/entries/dispositions/). Stanford Encyclopedia of Philosophy, Spring 2022 edition. [Saved copy]({{< ref "ai/props/input/sep-2022-dispositions" >}}).
- <span id="cronbach-1955"></span>Cronbach, L. J., & Meehl, P. E. (1955). [Construct validity in psychological tests](https://doi.org/10.1037/h0040957). Psychological Bulletin, 52(4), 281-302. [doi:10.1037/h0040957](https://doi.org/10.1037/h0040957).
- <span id="freiesleben-2026"></span>Freiesleben, T. (2026). [Establishing Construct Validity in LLM Capability Benchmarks Requires Nomological Networks](https://arxiv.org/abs/2603.15121). [arXiv:2603.15121](https://arxiv.org/abs/2603.15121). [PDF](/sources/c84d75800beb21af8a1cc54b8f79c168.bin).
- <span id="harding-2024"></span>Harding, J., & Sharadin, N. (2024). [What is it for a Machine Learning Model to Have a Capability?](https://arxiv.org/abs/2405.08989). [Harding and Sharadin 2024](/sources/551b0d581f7bef7189f61c63ef841669.bin) ([arXiv:2405.08989](https://arxiv.org/abs/2405.08989)). [doi:10.1086/732153](https://doi.org/10.1086/732153).
- <span id="kane-2013"></span>Kane, M. T. (2013). [Validating the Interpretations and Uses of Test Scores](https://doi.org/10.1111/jedm.12000). Journal of Educational Measurement, 50(1), 1-73. [doi:10.1111/jedm.12000](https://doi.org/10.1111/jedm.12000).
- <span id="manley-2008"></span>Manley, D., & Wasserman, R. (2008). [On Linking Dispositions and Conditionals](https://academic.oup.com/mind/article-abstract/117/465/59/1210809). Mind, 117, 59-84. [doi:10.1093/mind/fzn003](https://doi.org/10.1093/mind/fzn003).
- <span id="ryle-1949"></span>Ryle, G. (1949). The Concept of Mind. 60th anniversary edition (2009), with a critical commentary by J. Tanney. [PDF](/sources/e858a20fa17c7e6da53dd7da8794c973.bin).
- <span id="vetter-2015"></span>Vetter, B. (2015). [Potentiality: From Dispositions to Modality](https://academic.oup.com/book/26364). Oxford University Press. [doi:10.1093/acprof:oso/9780198714316.001.0001](https://doi.org/10.1093/acprof:oso/9780198714316.001.0001).
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
