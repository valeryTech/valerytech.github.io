---
draft: false
toc: true
title: "Working Positions on Understanding AI Systems"
aliases:
  - "/ai/props/working-positions-on-understanding-ai-systems/"
description: "Four starting highlights and seven working positions on understanding an AI system and building a product on it, each answering a misunderstanding. The highlights state that understanding stays partial and fallible, conceptualization precedes measurement, concepts are tested on real projects, and systems are built around LLM component features such as stochastic behavioral instability. The seven positions hold that product design sets which capabilities we rely on; properties are dispositions that need not manifest; they are hidden and inferred through constructs; evaluations serve specific decisions and commitments rather than generic scores; complexity spans components, concepts, and theories; teams decide what to guarantee in code versus leave as a disposition; and discovery and delivery proceed together. Left open: whether ability differs from capability."
weight: "10"
linkTitle: "Working Positions"
---

These are the positions of our approach at the moment. We call them working positions because we expect to revise them as we learn.

We wrote them down for a practical reason. People who build on AI systems often hold a mistaken picture of what they are working with, and the mistake has consequences for the product. So each position names the misunderstanding it answers. Before the positions come four highlights that are not positions: the postulate we start from, what understanding a system takes, our belief in working bottom up and our view of constructing a system considering the features of its LLM-based components.

## The postulate we start from


**Our understanding of an AI system is partial and fallible throughout its life.** We adopt this as a working assumption. It concerns what we know about the system and leaves open how predictable a particular behavior is.

We bring prior knowledge, evidence from earlier work and assumptions we have yet to test. We can be right about the cases we have studied and overlook others. We can also be mistaken about what the evidence establishes.

As we build and use the system, we may find an answer to a question we already had, discover a question we had overlooked or revise the concepts we use to describe the task. Each can change what we decide to build or measure.

**Our understanding is uneven.** We may have strong evidence for one behavior, a guarantee by design for another and little understanding of a third. In an expense tracker, we can enforce a rule that nothing is saved before the user confirms it while we are still learning how often users notice a wrong amount.

**What we need to understand depends on the decision we face.** Offering an editable draft and saving an expense automatically rely on different assumptions about the system and its users. We ask what would happen if an assumption were false and how far our evidence supports it in the situations we intend to cover.

**We make commitments while our understanding remains incomplete.** In discovery we investigate uncertainties that could change a decision. In delivery we build and operate behavior people depend on. What we learn in either can change our understanding of the system and the commitments we are prepared to make.

*The misunderstanding it answers:* that we can list the system's behavior in advance and only need to test it.

See [how our understanding of AI systems develops]({{< ref "ai/props/understanding/how-behavioral-concepts-develop" >}}) for what the postulate does and does not say.

## Understanding the system


This is not a position either. To build a product on a system we need to understand the system, and two things mark that understanding.

- **It is conceptual.** Before we can measure a system we have to conceptualize it: say which properties we mean, what kind of thing a property is and how we could come to know it. The positions below on properties, dispositions and hidden properties are our conceptualization.
- **It is layered.** First we cannot formalize the property. Then we lack proper values for its metrics. Then we design things wrongly. The first layer comes first, because a metric for a property we have not formalized measures nothing we can name.

*The misunderstanding it answers:* that the problem is always a missing metric.

See [the problem of understanding AI system behavior]({{< ref "ai/props/understanding/the-problem-of-understanding-ai-system-behavior" >}}).

## Working bottom up


This is not a position either. It is softer: a belief about how theory and real projects help each other. We believe scholars could benefit from a bottom-up approach, and not only from abstract reasoning. We apply a conceptualization or a theory to specific cases and real projects, and then reflect on whether the application was good or not.

- **It runs in two directions.** A real project tests the concept, because afterwards we can ask whether applying it was good or not. The concept in turn serves the project: specific project or product measures can make use of it.
- **Why we work bottom up.** If we let our first categories determine every case we inspect, we can miss cases that would challenge those categories. We therefore examine examples outside them and check whether concepts such as dispositions help us describe what we find. This is a choice about method. Several methods are compatible with [our postulate](#the-postulate-we-start-from).
- **It still starts from theory.** We do not start from data with no theory. We start from a theory, apply it and reflect. The conceptualization is itself a conjecture, in the sense of the postulate above.
- **Reliability shows how reflection revises a concept.** Applying dispositional theory to repeated runs led us to separate accuracy-orthogonal **behavioral stability** (consistency across runs, invariance to surface noise, and calibration) from **operational reliability** \(R_{S,F}(c, h)\) (fulfilling a required function over an exposure across fixed-input, envelope, or deployment regimes); see [conceptualizing reliability]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}) and [whether reliability is a disposition]({{< ref "ai/props/concepts/is-reliability-a-disposition" >}}).

We have written about this approach in other notes:

- **Bottom up.** [Top down and bottom up]({{< ref "ai/props/understanding/how-behavioral-concepts-develop" >}}#top-down-and-bottom-up) gives the two sides of the argument, and its [open questions]({{< ref "ai/props/understanding/how-behavioral-concepts-develop" >}}#open-questions) ask when reflection turns into fitting the statement to the result. [The bottom-up approach to building engineering workflows]({{< ref "ai-engineering/agents/sdlc/bottom-up-approach" >}}#the-idea) is the same approach for work with coding assistants, and [its relation to the top-down model]({{< ref "ai-engineering/agents/sdlc/bottom-up-approach" >}}#how-this-relates-to-the-top-down-model) says that the cases test the starting vocabulary. [The AI project foundation]({{< ref "projects/ai-dev-foundation/starter-kit-and-foundation" >}}#approach) starts from concrete applications and forms tentative concepts from them. [Premature abstraction]({{< ref "engineering/premature-abstraction" >}}) gives the same caution for software design.
- **Reflection.** [The loop for testing and revising the working model]({{< ref "ai-engineering/agents/sdlc/model-revision-loop" >}}#the-loop) is the closest to what we say here: apply the concepts to a real task, reflect on the concepts as well as the task, compare across cases and revise. Reflective practice and experiential learning say what reflection is and where it stands in a cycle of learning, and the note on reflective practice treats it at length. Learning comes from practice holds that a concept remains provisional until people see what happens when it is used.
- **Other names for the step.** Our notes also call it a [review across cases]({{< ref "ai-engineering/agents/sdlc/model-revision-loop" >}}#what-the-loop-needs), [looking back and learning]({{< ref "ai-engineering/agents/sdlc/cycles" >}}#the-problem-solving-cycle), a postmortem and an after-action review. These are close to reflection and not exact synonyms: a review compares several cases, and a postmortem counts as reflection only when it goes beyond the timeline.
- **A concept applied to our cases.** [The uncertainty ladder applied to the cases]({{< ref "ai/product/discovery/uncertainty-ladder/uncertainty-ladder-applied" >}}#what-the-cases-show) takes one concept through our own products and records what the cases show about it.

## Considering the features of LLM-based components


This is not a position either. It is a view of how we construct a system. An LLM has features of its own, and so does a component or an agent built on one. We construct the whole system considering these features, and this is what allows us to achieve results with it.

- **Some features are intrinsic and cannot be excluded.** They belong to the component. So we do not wait for them to go away, and we build the system around them.
- **The main one is stochastic behavioral instability and the absence of hard invariants.** Left to itself, an LLM component can vary from run to run on the same input, shift on surface rewordings, and fail without deterministic bounds. We cannot exclude that instability inside the model weights, so we engineer **operational reliability** at the system level by adding deterministic code checks, fallbacks, and bounded review around the component ([conceptualizing reliability]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}})). [Position 6](#6-we-decide-what-to-guarantee-and-what-to-leave-as-a-disposition) states what those layers take over.
- **The other features are listed in our notes.** [LLM features]({{< ref "ai/heuristics/llm-features" >}}) sorts them by where they come from: natural language, the architecture, training and the deployed system. It says that a feature is not a fault, because the same feature has a useful side and a side to guard, and [that some observed failures fade with new models while other features stay]({{< ref "ai/heuristics/llm-features" >}}#durability-across-model-releases). [What LLMs are good at]({{< ref "ai/heuristics/what-llms-are-good-at" >}}) gives the useful side. [Participant profiles]({{< ref "ai/design-research/01-foundations/11-participant-profiles-and-work-allocation" >}}#definitive-features-as-a-foundation) asks the same question from the design side: whether the defining features of each participant can be a foundation for system design.

*The misunderstanding it answers:* that a system can only be as reliable as the model inside it.

## The positions

### 1. The capabilities we rely on depend on how we design the product


We choose which properties of an AI system to investigate by asking what people want to accomplish, which part of the work we propose to give the system, and what happens when it gets that part wrong. Preparing an editable expense draft and saving an expense automatically can use the same model while relying on different capabilities and propensities, and what we learn about a system's failures can lead us to redraw that division of work rather than swap models.

*The misunderstanding it answers:* that knowing which capabilities a system possesses in the abstract is sufficient to decide what work we can entrust to it.

See [why passing scores fail engineering decisions]({{< ref "ai/props/understanding/why-scores-fail-decisions" >}}), [how the division of work determines which properties we need]({{< ref "ai/product/from-product-framing-to-behavioral-properties" >}}), and [how the consequences of the same error change across product designs]({{< ref "ai/props/understanding/commitments-guarantees-and-evidence" >}}#what-changes-when-wallet-acts-on-the-amount).

### 2. We represent properties as dispositions


We describe a system through several properties: capabilities, propensities, and perhaps abilities, skills and values. Out of these we choose the ones our product depends on. For what a property is, we use the philosophy of dispositions. A disposition is a possibility, a potential. The system may have it and still not show it on a given occasion, and what it shows on one occasion is not all that it has. Voudouris and colleagues tie the possibility to conditions: a capability shows as task demands vary, and a propensity shows as incentives vary. ([Voudouris et al. 2026](#voudouris-2026))

*The misunderstanding it answers:* that one output shows what the system is.

See [capabilities as dispositions]({{< ref "ai/props/concepts/capabilities-as-dispositions" >}}) and [ascribing dispositions to AI systems]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}), and [conceptualizing the behavioral properties of AI systems]({{< ref "ai/props/concepts/conceptualizing-the-behavioral-properties-of-ai-systems" >}}) for how the terms are used.

### 3. A property is hidden, so everything we say about it is inferred


For how a hidden property is known, we use psychometrics, the part of psychology that measures what cannot be observed. Nobody observes a capability directly. What we observe is behavior: an output on an item, under one configuration, in one run. A construct is our means of saying what the hidden thing is and of reasoning from what we see to what we cannot see.

*The misunderstanding it answers:* that a benchmark score is the capability.

See [what a capability claim is]({{< ref "ai/props/claims/what-is-a-capability-claim" >}}) and [accounts of construct validity]({{< ref "ai/props/measurement/accounts-of-construct-validity" >}}). Our evaluation methodology calls such properties latent: [measurement is an instrument, not ground truth]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework/foundations-v1-3" >}}#a3-measurement-is-an-instrument-not-ground-truth-r-plane) says that a judge or a rubric gives noisy proxy labels for latent properties, and [the factor on latent or noisy labels]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework/framework-factors-v1-3" >}}#m1-labels-are-latent-or-noisy-judge-scores-are-not-ground-truth) describes what goes wrong when a judge's score is taken as the truth.

### 4. We design evaluations around the decisions and commitments they must inform


We evaluate a system to examine the assumptions behind a proposed design and decide whether our evidence suffices to make and keep a product commitment. Off-the-shelf categories such as hallucination or verbosity routinely miss application-specific failures. ([Shankar and Husain 2026](#shankar-2026), ch. 3) And even a sound product-specific measure leaves the decision open: [Position 3](#3-a-property-is-hidden-so-everything-we-say-about-it-is-inferred) asks whether observations support a behavioral claim, whereas Position 4 asks whether that claim -- combined with how reviewers spot mistakes, what errors cost, and whether people save effort -- suffices for the commitment. In [discovery](#7-we-separate-discovery-and-delivery) evaluation surfaces overlooked failures and helps choose a design; in delivery it guards behavior people already depend on, including auditing unchanged outputs so silent acceptance is not mistaken for accuracy.

*The misunderstanding it answers:* that a sufficiently high score establishes that a system is suitable for its intended use.

See [why passing scores fail engineering decisions]({{< ref "ai/props/understanding/why-scores-fail-decisions" >}}), [human review as a coupled disposition]({{< ref "ai/props/understanding/commitments-guarantees-and-evidence" >}}#human-review-is-a-coupled-disposition), [defining and evaluating product-specific properties]({{< ref "ai/product/defining-and-evaluating-product-specific-properties" >}}), [failures missed by standard metrics]({{< ref "ai-engineering/concepts/evaluation/evaluation-failure-modes" >}}#failures-missed-by-standard-metrics), [evaluation in our engineering perspective]({{< ref "ai-engineering/approach/my-perspective" >}}#evaluation), and an example of what generic metrics miss in a single trace.

### 5. The system is complex in its components, its concepts and its theories


An AI system is complex, and the complexity is at more than one level.

- **In the components.** A result comes from the model, the prompt, the data that reached it, the tools, the evaluators and the processes around them, and an error can live in any of them.
- **In the concepts.** What a capability is, what counts as one property and at which level of abstraction to describe it are not settled. Positions 2 and 3 are our way of answering, and two questions about the terms stay under [Left open](#left-open).
- **In the theories.** The theories we could use disagree with each other, and they are hard to apply to an LLM. On the causal account of validity, a test measures a capability only if differences in the capability cause the differences in the score. Freiesleben argues that this is very demanding for LLMs: it is unclear what it means for a model to possess reasoning and not merely to show behavior that resembles it, and research on the internals of models has mainly found mechanisms for narrow behaviors such as addition. ([Freiesleben 2026](#freiesleben-2026), §2.1) He adds that calling the behavior itself the capability does not save the causal claim, because behavior on one kind of task is associated with behavior on another and does not cause it. ([Freiesleben 2026](#freiesleben-2026), §2.1)

So we have to be careful at every level and get each of them right. Wrong attribution is what follows when we handle the complexity wrongly. We attribute a behavior to the wrong factor: for example, we decide that a wrong answer means we need a better model. Sometimes we cannot even distinguish between the factors, because we set up the wrong system of metrics and test data. The evaluators are one such factor: a result mixes the system's behavior with their ability to catch it. So we treat an explanation of a result as a hypothesis, and we build cases that tell the explanations apart, changing one thing and comparing.

*The misunderstanding it answers:* that the complexity is only technical, so that a result can be read directly.

See [common problems in reasoning about AI systems]({{< ref "ai-engineering/teams-and-practice/common-problems-in-reasoning-about-ai-systems" >}}) for examples, [the system boundary]({{< ref "ai/props/measurement/measuring-dispositions" >}}#system-boundary) for which system a result describes, and [repetition, judges and measurement error]({{< ref "ai/props/measurement/repetition-judges-and-measurement-error" >}}) for the evaluators as a factor. On attribution itself, see [cause hypotheses, confounders and established root causes]({{< ref "ai-engineering/evaluation/methods-and-measurement/failure-understanding" >}}#cause-hypotheses-confounders-and-established-root-causes), [diagnostic and causal attribution]({{< ref "ai-engineering/evaluation/theoretical-methodology/framework/methodology-principles" >}}#111-two-kinds-of-attribution), [the limits of attribution]({{< ref "ai-engineering/causal-stack/reference/model-and-system" >}}#limits-of-attribution) and [the causal account of validity]({{< ref "ai/props/measurement/accounts-of-construct-validity" >}}#the-causal-account). On theories that disagree, see [three accounts of dispositions]({{< ref "ai/props/concepts/accounts-of-dispositions" >}}#three-accounts-of-dispositions) and [three accounts of validity]({{< ref "ai/props/measurement/accounts-of-construct-validity" >}}#three-accounts-in-measurement-theory).

### 6. We decide what to guarantee and what to leave as a disposition


We build the whole system, and a harness around the model is one particular case of that. In building it we decide what we want to guarantee. Some behavior moves from the model into code or another mechanism, and there it is guaranteed: it holds on every run, for the properties the mechanism checks. The rest stays with the model as a disposition, which we measure and for which we set a target. A step moves out of the model when it needs zero variance, or when the model's success falls as the demand grows. This is the main reason for giving a model tools such as a calculator: not every operation can be done by an LLM reliably. Where a behavior cannot be moved, a mechanism can still make a miss cheaper, through review or an action that can be undone.

**LLM components exhibit stochastic instability rather than hard guarantees.** Run-to-run dispersion, sensitivity to surface cues, and opaque failure boundaries belong to the component and cannot be prompted away, as noted under [considering the features of LLM-based components](#considering-the-features-of-llm-based-components). Achieving operational reliability for a required function therefore combines deterministic guarantees, bounded containment, and measured dispositions rather than assuming a better prompt will eliminate variance.

*The misunderstanding it answers:* that a better prompt or a better model will remove these features.

See [three ways to make an AI product reliable]({{< ref "ai-engineering/approach/evals-not-just-tests" >}}#three-ways-to-make-an-ai-product-reliable) for the same split as three questions about a requirement: can code guarantee it, does it require evals, and what follows when confidence is insufficient. See also [allocating work among people, models and software]({{< ref "ai/props/understanding/allocating-work-among-people-models-and-software" >}}) for the step from an uncertain behavior to an allocation of work, [what a mechanism does to a reliance]({{< ref "ai/design-research/00-comments-from-the-property-notes" >}}#what-a-mechanism-does-to-a-reliance) for guarantees beside dispositions, [guarantee-driven partitioning]({{< ref "ai/design-research/guarantee-driven-partitioning-and-relational-pushdown" >}}) for a worked case of moving an operation from the model into code, and [engineering reliable AI systems]({{< ref "ai/props/cases/engineering-reliable-ai-systems" >}}).

### 7. We separate discovery and delivery


We distinguish discovery and delivery by purpose rather than calendar phase, and both often proceed side by side on the same feature. In discovery we investigate open uncertainties that could change a decision, bounding who or what the test can affect. A production commitment weighs current evidence against the consequences and reversibility of an error; making it changes our obligations to users without adding new evidence about the model. In delivery we enforce safeguards, monitor live failures, and narrow or withdraw a commitment when real use undermines its assumptions.

*The misunderstanding it answers:* that a working prototype gives us enough evidence to promise the feature, or that once we make a commitment the questions about that behavior are settled.

See [commitments, guarantees, and required evidence]({{< ref "ai/props/understanding/commitments-guarantees-and-evidence" >}}) for how commitment strength shapes what we must establish. The [distinction by purpose]({{< ref "ai/product/discovery-and-delivery/discovery-and-delivery" >}}#frame-before-acting-learn-after-acting) and the [discussion of prototypes]({{< ref "ai/product/discovery-and-delivery/separating-discovery-and-delivery" >}}) explain why an experiment can have a limited lifetime while still creating obligations to people who take part.

See also [what a production commitment covers]({{< ref "ai/product/operating-model/production-commitment" >}}), [what remains uncertain in delivery]({{< ref "ai/product/discovery-and-delivery/mindset" >}}#5-delivery-begins-with-accepted-uncertainty), [how the purpose of evaluation changes]({{< ref "ai/product/discovering-behavioral-properties-and-making-product-commitments" >}}#what-changes-between-discovery-and-delivery) and [how a plan can hide gaps in our understanding]({{< ref "ai-engineering/teams-and-practice/understanding-that-we-do-not-understand" >}}#between-discovery-and-delivery).

## Left open


- **Ability and capability.** We use *capability* as our primary technical term and leave open whether *ability* names a distinct construct with a different nomological position. See [our current position on the terms]({{< ref "ai/props/concepts/conceptualizing-the-behavioral-properties-of-ai-systems" >}}#our-current-position).

## References


- <span id="freiesleben-2026"></span>Freiesleben, T. (2026). [Establishing Construct Validity in LLM Capability Benchmarks Requires Nomological Networks](https://arxiv.org/abs/2603.15121). [Freiesleben 2026](/sources/c84d75800beb21af8a1cc54b8f79c168.bin) ([arXiv:2603.15121](https://arxiv.org/abs/2603.15121)).
- <span id="shankar-2026"></span>Shankar, S. and Husain, H. (2026). Evals for AI Engineers, chapter 3. O'Reilly.
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
