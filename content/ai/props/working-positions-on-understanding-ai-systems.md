---
draft: false
toc: true
title: "Working Positions on Understanding AI Systems"
description: "Four highlights and seven positions on understanding an AI system and building a product on it, each position answering a misunderstanding. The highlights: knowledge of a system starts incomplete and grows with the work, the system is conceptualized before it is measured, concepts are tested on real projects, and the system is built around the features of LLM-based components. The positions: a capability matters because a product depends on it for what users need. Properties are dispositions: a system can have them and never show them. They are hidden, so what is said about them is inferred. A product needs its own systematic evaluation beyond standard metrics. A system is complex in its components and in the concepts and theories about it. A team decides which behavior to guarantee by moving it from the model into code, and which to leave as a disposition. Discovery is separated from delivery. Left open: whether reliability is a disposition and whether ability differs from capability."
linkTitle: "Working Positions"
---

These are the positions of our approach at the moment. We call them working positions because we expect to revise them as we learn.

We wrote them down for a practical reason. People who build on AI systems often hold a mistaken picture of what they are working with, and the mistake has consequences for the product. So each position names the misunderstanding it answers. Before the positions come four highlights that are not positions: the postulate we start from, what understanding a system takes, our belief in working bottom up and our view of constructing a system considering the features of its LLM-based components.

## The postulate we start from


This is not one of the positions. It describes where we stand before we hold any of them, and four statements highlight different aspects of it.

- **At the start we do not know what the system can do.** We don't know what it can do, what it cannot do or where the risk is. What we hold are conjectures, and some of them are wrong or missing.
- **Our postulate is that knowledge of a system is incomplete at the start.** We adopt this as an assumption and do not try to prove it. The positions below are what follows when we take it seriously.
- **Our understanding of a system grows with the work.** It does not come before the work. We act, look at what happened and revise our account, and each round shows something the previous account lacked.
- **What we hold at the start are conjectures, not knowledge.** They concern which behaviors matter, under which conditions, what we want from the system and how we would tell. We do not know which of them are wrong.

*The misunderstanding it answers:* that we can list the system's behavior in advance and only need to test it.

See [starting from incomplete knowledge of AI system behavior]({{< ref "ai/props/starting-from-incomplete-knowledge-of-ai-system-behavior" >}}) for what the postulate does and does not say.

## Understanding the system


This is not a position either. To build a product on a system we need to understand the system, and two things mark that understanding.

- **It is conceptual.** Before we can measure a system we have to conceptualize it: say which properties we mean, what kind of thing a property is and how we could come to know it. The positions below on properties, dispositions and hidden properties are our conceptualization.
- **It is layered.** First we cannot formalize the property. Then we lack proper values for its metrics. Then we design things wrongly. The first layer comes first, because a metric for a property we have not formalized measures nothing we can name.

*The misunderstanding it answers:* that the problem is always a missing metric.

See [the problem of understanding AI system behavior]({{< ref "ai/props/the-problem-of-understanding-ai-system-behavior" >}}).

## Working bottom up


This is not a position either. It is softer: a belief about how theory and real projects help each other. We believe scholars could benefit from a bottom-up approach, and not only from abstract reasoning. We apply a conceptualization or a theory to specific cases and real projects, and then reflect on whether the application was good or not.

- **It runs in two directions.** A real project tests the concept, because afterwards we can ask whether applying it was good or not. The concept in turn serves the project: specific project or product measures can make use of it.
- **It is a second kind of bottom-up.** [The postulate](#the-postulate-we-start-from) already makes us bottom-up about a system: our understanding of it grows with the work. This is bottom-up about the concepts themselves. Dispositions and constructs are checked against projects too.
- **It still starts from theory.** We do not start from data with no theory. We start from a theory, apply it and reflect. The conceptualization is itself a conjecture, in the sense of the postulate above.
- **This note shows a first step.** We applied the concept of a disposition to reliability and could not decide whether it fits, so the question stands under [Left open](#left-open). That was reasoning about a property and not yet a real project.

We have written about this approach in other notes:

- **Bottom up.** [Top down and bottom up]({{< ref "ai/props/starting-from-incomplete-knowledge-of-ai-system-behavior" >}}#top-down-and-bottom-up) gives the two sides of the argument, and its [open questions]({{< ref "ai/props/starting-from-incomplete-knowledge-of-ai-system-behavior" >}}#open-questions) ask when reflection turns into fitting the statement to the result. [The bottom-up approach to building engineering workflows]({{< ref "ai-engineering/agents/sdlc/bottom-up-approach" >}}#the-idea) is the same approach for work with coding assistants, and [its relation to the top-down model]({{< ref "ai-engineering/agents/sdlc/bottom-up-approach" >}}#how-this-relates-to-the-top-down-model) says that the cases test the starting vocabulary. [The AI project foundation]({{< ref "projects/ai-dev-foundation/starter-kit-and-foundation" >}}#approach) starts from concrete applications and forms tentative concepts from them. [Premature abstraction]({{< ref "engineering/premature-abstraction" >}}) gives the same caution for software design.
- **Reflection.** [The loop for testing and revising the working model]({{< ref "ai-engineering/agents/sdlc/model-revision-loop" >}}#the-loop) is the closest to what we say here: apply the concepts to a real task, reflect on the concepts as well as the task, compare across cases and revise. Reflective practice and experiential learning say what reflection is and where it stands in a cycle of learning, and the note on reflective practice treats it at length. Learning comes from practice holds that a concept remains provisional until people see what happens when it is used.
- **Other names for the step.** Our notes also call it a [review across cases]({{< ref "ai-engineering/agents/sdlc/model-revision-loop" >}}#what-the-loop-needs), [looking back and learning]({{< ref "ai-engineering/agents/sdlc/cycles" >}}#the-problem-solving-cycle), a postmortem and an after-action review. These are close to reflection and not exact synonyms: a review compares several cases, and a postmortem counts as reflection only when it goes beyond the timeline.
- **A concept applied to our cases.** [The uncertainty ladder applied to the cases]({{< ref "ai/product/discovery/uncertainty-ladder-applied" >}}#what-the-cases-show) takes one concept through our own products and records what the cases show about it.

## Considering the features of LLM-based components


This is not a position either. It is a view of how we construct a system. An LLM has features of its own, and so does a component or an agent built on one. We construct the whole system considering these features, and this is what allows us to achieve results with it.

- **Some features are intrinsic and cannot be excluded.** They belong to the component. So we do not wait for them to go away, and we build the system around them.
- **The main one is unreliability, or instability.** The component is not reliable in some sense: its behavior is not stable from run to run, and part of it we cannot explain. We cannot exclude this from the component. In the system we can exclude it, at least in part, by adding layers around the component. [Position 6](#6-we-decide-what-to-guarantee-and-what-to-leave-as-a-disposition) is about what these layers take over. In what sense a model is unreliable is one of the questions under [Left open](#left-open).
- **The other features are listed in our notes.** [LLM features]({{< ref "ai/heuristics/llm-features" >}}) sorts them by where they come from: natural language, the architecture, training and the deployed system. It says that a feature is not a fault, because the same feature has a useful side and a side to guard, and [that some observed failures fade with new models while other features stay]({{< ref "ai/heuristics/llm-features" >}}#durability-across-model-releases). [What LLMs are good at]({{< ref "ai/heuristics/what-llms-are-good-at" >}}) gives the useful side. [Participant profiles]({{< ref "ai/design-research/01-foundations/11-participant-profiles-and-work-allocation" >}}#definitive-features-as-a-foundation) asks the same question from the design side: whether the defining features of each participant can be a foundation for system design.

*The misunderstanding it answers:* that a system can only be as reliable as the model inside it.

## The positions

### 1. Capabilities do not hang in space


Scholars usually reason about capabilities as if they hung in space, with no tie to reality: to a real product being built, to what the user needs, to how the product is framed. We tie them. A capability interests us because a product depends on it for something a user needs. We model a system, build evaluations and test sets and try to predict its behavior in order to deliver a proper product.

*The misunderstanding it answers:* that a capability can be understood apart from any product and any user.

See [why we model and measure AI systems]({{< ref "ai/props/why-we-model-and-measure-ai-systems" >}}).

### 2. We represent properties as dispositions


We describe a system through several properties: capabilities, propensities, and perhaps abilities, skills and values. Out of these we choose the ones our product depends on. For what a property is, we use the philosophy of dispositions. A disposition is a possibility, a potential. The system may have it and still not show it on a given occasion, and what it shows on one occasion is not all that it has. Voudouris and colleagues tie the possibility to conditions: a capability shows as task demands vary, and a propensity shows as incentives vary. ([Voudouris et al. 2026](#voudouris-2026))

*The misunderstanding it answers:* that one output shows what the system is.

See [capabilities as dispositions]({{< ref "ai/props/capabilities-as-dispositions" >}}) and [ascribing dispositions to AI systems]({{< ref "ai/props/ascribing-dispositions-to-ai-systems" >}}), and [conceptualizing the behavioral properties of AI systems]({{< ref "ai/props/conceptualizing-the-behavioral-properties-of-ai-systems" >}}) for how the terms are used.

### 3. A property is hidden, so everything we say about it is inferred


For how a hidden property is known, we use psychometrics, the part of psychology that measures what cannot be observed. Nobody observes a capability directly. What we observe is behavior: an output on an item, under one configuration, in one run. A construct is our means of saying what the hidden thing is and of reasoning from what we see to what we cannot see.

*The misunderstanding it answers:* that a benchmark score is the capability.

See [what a capability claim is]({{< ref "ai/props/what-is-a-capability-claim" >}}) and [accounts of construct validity]({{< ref "ai/props/accounts-of-construct-validity" >}}). Our evaluation methodology calls such properties latent: [measurement is an instrument, not ground truth]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework/foundations-v1-3" >}}#a3-measurement-is-an-instrument-not-ground-truth-r-plane) says that a judge or a rubric gives noisy proxy labels for latent properties, and [the factor on latent or noisy labels]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework/framework-factors-v1-3" >}}#m1-labels-are-latent-or-noisy-judge-scores-are-not-ground-truth) describes what goes wrong when a judge's score is taken as the truth.

### 4. We need a systematic evaluation, not just standard metrics


We need to build a systematic evaluation of our own, one that lets us understand the failures and the behavior. A couple of standard numbers is not enough.

People often set some standard score or metric and use it to estimate quality or to understand the product. Shankar and Husain list this among the common pitfalls: teams take generic categories such as hallucination or verbosity, or the off-the-shelf metrics that evaluation vendors promote, and these miss the issues specific to the application. ([Shankar and Husain 2026](#shankar-2026), ch. 3) Standard metrics do not reflect what is important for us: what matters for our product, for how we frame it, and perhaps the invariants it has to keep. So they cannot give us a full understanding of the important behavior. A product depends on specific properties, and general ones such as reasoning are not enough.

This is close to [position 3](#3-a-property-is-hidden-so-everything-we-say-about-it-is-inferred) and not the same. Position 3 says that even a well-chosen score is not the property. This one says that a standard score was not chosen for our product at all.

*The misunderstanding it answers:* that a standard metric, or a general score for reasoning, tells us whether our product works.

See [defining and evaluating product-specific properties]({{< ref "ai/product/defining-and-evaluating-product-specific-properties" >}}), [failures missed by standard metrics]({{< ref "ai-engineering/concepts/evaluation/evaluation-failure-modes" >}}#failures-missed-by-standard-metrics), [evaluation in our engineering perspective]({{< ref "ai-engineering/approach/my-perspective" >}}#evaluation), and the notes on why generic metrics fail, which work through one trace.

### 5. The system is complex in its components, its concepts and its theories


An AI system is complex, and the complexity is at more than one level.

- **In the components.** A result comes from the model, the prompt, the data that reached it, the tools, the evaluators and the processes around them, and an error can live in any of them.
- **In the concepts.** What a capability is, what counts as one property and at which level of abstraction to describe it are not settled. Positions 2 and 3 are our way of answering, and two questions about the terms stay under [Left open](#left-open).
- **In the theories.** The theories we could use disagree with each other, and they are hard to apply to an LLM. On the causal account of validity, a test measures a capability only if differences in the capability cause the differences in the score. Freiesleben argues that this is very demanding for LLMs: it is unclear what it means for a model to possess reasoning and not merely to show behavior that resembles it, and research on the internals of models has mainly found mechanisms for narrow behaviors such as addition. ([Freiesleben 2026](#freiesleben-2026), §2.1) He adds that calling the behavior itself the capability does not save the causal claim, because behavior on one kind of task is associated with behavior on another and does not cause it. ([Freiesleben 2026](#freiesleben-2026), §2.1)

So we have to be careful at every level and get each of them right. Wrong attribution is what follows when we handle the complexity wrongly. We attribute a behavior to the wrong factor: for example, we decide that a wrong answer means we need a better model. Sometimes we cannot even distinguish between the factors, because we set up the wrong system of metrics and test data. The evaluators are one such factor: a result mixes the system's behavior with their ability to catch it. So we treat an explanation of a result as a hypothesis, and we build cases that tell the explanations apart, changing one thing and comparing.

*The misunderstanding it answers:* that the complexity is only technical, so that a result can be read directly.

See [common problems in reasoning about AI systems]({{< ref "ai-engineering/teams-and-practice/common-problems-in-reasoning-about-ai-systems" >}}) for examples, [the system boundary]({{< ref "ai/props/measuring-dispositions" >}}#system-boundary) for which system a result describes, and [repetition, judges and measurement error]({{< ref "ai/props/repetition-judges-and-measurement-error" >}}) for the evaluators as a factor. On attribution itself, see [cause hypotheses, confounders and established root causes]({{< ref "ai-engineering/evaluation/framework-v2/failure-understanding" >}}#cause-hypotheses-confounders-and-established-root-causes), [diagnostic and causal attribution]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework/methodology-principles" >}}#111-two-kinds-of-attribution), [the limits of attribution]({{< ref "ai-engineering/causal-stack/reference/model-and-system" >}}#limits-of-attribution) and [the causal account of validity]({{< ref "ai/props/accounts-of-construct-validity" >}}#the-causal-account). On theories that disagree, see [three accounts of dispositions]({{< ref "ai/props/accounts-of-dispositions" >}}#three-accounts-of-dispositions) and [three accounts of validity]({{< ref "ai/props/accounts-of-construct-validity" >}}#three-accounts-in-measurement-theory).

### 6. We decide what to guarantee and what to leave as a disposition


We build the whole system, and a harness around the model is one particular case of that. In building it we decide what we want to guarantee. Some behavior moves from the model into code or another mechanism, and there it is guaranteed: it holds on every run, for the properties the mechanism checks. The rest stays with the model as a disposition, which we measure and for which we set a target. A step moves out of the model when it needs zero variance, or when the model's success falls as the demand grows. This is the main reason for giving a model tools such as a calculator: not every operation can be done by an LLM reliably. Where a behavior cannot be moved, a mechanism can still make a miss cheaper, through review or an action that can be undone.

**Models are not reliable in some sense.** This is why the decision has to be made. Unreliability, behavior that is not stable from run to run and behavior we cannot explain belong to the model and cannot be excluded from it, as we say under [considering the features of LLM-based components](#considering-the-features-of-llm-based-components).

*The misunderstanding it answers:* that a better prompt or a better model will remove these features.

See [three ways to make an AI product reliable]({{< ref "ai-engineering/approach/evals-not-just-tests" >}}#three-ways-to-make-an-ai-product-reliable) for the same split as three questions about a requirement: can code guarantee it, does it require evals, and what follows when confidence is insufficient. See also [allocating work among people, models and software]({{< ref "ai/props/allocating-work-among-people-models-and-software" >}}) for the step from an uncertain behavior to an allocation of work, [what a mechanism does to a reliance]({{< ref "ai/design-research/00-comments-from-the-property-notes" >}}#what-a-mechanism-does-to-a-reliance) for guarantees beside dispositions, [guarantee-driven partitioning]({{< ref "ai/design-research/guarantee-driven-partitioning-and-relational-pushdown" >}}) for a worked case of moving an operation from the model into code, and [engineering reliable AI systems]({{< ref "ai/props/cases/engineering-reliable-ai-systems" >}}).

### 7. We separate discovery and delivery


These are two modes of work. In discovery we learn what the product can do, what it cannot do and where the risk is. In delivery we operate something that people depend on. The question between them is when we can commit to a feature.

**Why we need the distinction.** We start without knowing what the system can do, so part of our work has to be learning. But a product makes promises, and a promise needs a basis. If we do not separate the two, we either promise before we know, or we treat every experiment as if it were the product.

**What separates them.** The purpose of the work and the obligations it creates: what the work is for, what a failure costs and how long the result lives. A failed experiment is cheap learning, and its result can be thrown away. A failure in delivery reaches a user, and what we deliver has to be maintained. So discovery asks whether we learned enough, and delivery asks whether people can depend on this.

**How we organize the work.** The two modes are not a fixed order, and they run side by side. Before a discovery test we name the uncertainty, the decision it serves, the evidence that could change the decision and the limits of the test. We commit to a feature when we have enough evidence to take responsibility for a bounded behavior: what is supported, what happens when the system cannot provide it and how a failure is detected and handled. Delivery then observes real use, and what it shows goes back into discovery.

*The misunderstanding it answers:* that a working prototype is already the product, and that delivery can start before we know what we are promising.

See [separating discovery and delivery]({{< ref "ai/product/discovery-and-delivery/separating-discovery-and-delivery" >}}) and [discovery and delivery distinguished by purpose and not by order]({{< ref "ai/product/discovery-and-delivery/discovery-and-delivery" >}}#frame-before-acting-learn-after-acting). On the commitment, see [production commitment]({{< ref "ai/product/operating-model/production-commitment" >}}), [delivery begins with accepted uncertainty]({{< ref "ai/product/discovery-and-delivery/mindset" >}}#5-delivery-begins-with-accepted-uncertainty) and [what changes between discovery and delivery]({{< ref "ai/product/discovering-behavioral-properties-and-making-product-commitments" >}}#what-changes-between-discovery-and-delivery). On how a team can tell which of the two states its knowledge is in, see [understanding that we do not understand]({{< ref "ai-engineering/teams-and-practice/understanding-that-we-do-not-understand" >}}#between-discovery-and-delivery).

## Left open


- **Reliability.** It is not a capability and may be a tendency. It shows over a series of attempts and not in one, and it is also a potential, which gives it the character of a disposition. We have not decided. See [whether reliability is a disposition]({{< ref "ai/props/is-reliability-a-disposition" >}}) and [conceptualizing reliability in AI systems]({{< ref "ai/props/conceptualizing-reliability-in-ai-systems" >}}).
- **Ability and capability.** We are not sure they are the same thing. See [our current position on the terms]({{< ref "ai/props/conceptualizing-the-behavioral-properties-of-ai-systems" >}}#our-current-position).

## References


- <span id="freiesleben-2026"></span>Freiesleben, T. (2026). [Establishing Construct Validity in LLM Capability Benchmarks Requires Nomological Networks](https://arxiv.org/abs/2603.15121). [Freiesleben 2026](/sources/c84d75800beb21af8a1cc54b8f79c168.bin) ([arXiv:2603.15121](https://arxiv.org/abs/2603.15121)).
- <span id="shankar-2026"></span>Shankar, S. and Husain, H. (2026). Evals for AI Engineers, chapter 3. O'Reilly.
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
