---
draft: false
toc: true
title: "Conceptualizing the Behavioral Properties of AI Systems"
description: "Whether ability, skill, competence, trait and value name anything about an AI system beyond its capabilities and propensities, and how to tell. Voudouris et al. mention all these words but develop an account of only capability and propensity. A distinction is worth adding when it changes what we predict, what evidence we need or which engineering decision we make. In a test drawn from Freiesleben, two terms name different properties only if we expect them to relate differently to observable results or other properties. The current position uses capability as the main technical term, reserves disposition for the category that includes capability and propensity, and leaves open whether ability and capability are the same property. Candidate meanings for seven terms are offered for investigation, not as established properties. Reliability, examined in the same way, introduces no third basic disposition."
weight: "20"
linkTitle: "Behavioral Properties"
---

A database assistant writes a correct SQL query. Does that show a skill in SQL, an ability to reason about data, competence in database engineering, or a capability to investigate a performance incident? What else would we need to see before we could make each claim?

**Which behavioral properties of AI systems should we distinguish, and on what grounds?** The question comes before any attempt to classify them. We need to know whether two descriptions make different predictions, call for different evidence, or lead us to make different engineering decisions.

## Why we reconsidered ability and capability


We originally used *ability* and *capability* interchangeably. Our reasoning was that we had insufficient grounds to distinguish them. **That is a weaker position than claiming that they are equivalent**, and we should have said so. Lacking a reason to separate two words justifies using one of them consistently in our notes. It leaves open whether both always refer to the same property.

Two observations led us to treat the words as one. Each supports less than we took from it.

### How Harding and Sharadin use the terms


Harding and Sharadin introduce expressions such as *can* and *is able to* as ability modals. ([Harding and Sharadin 2024](#harding-2024), §2.1, p. 2) They write "(cap)ability claims" and give the general form "M is able to φ," where M names a model and φ is the capability of interest. ([Harding and Sharadin 2024](#harding-2024), §2.1, p. 3)

Their proposal is called the *Conditional Analysis of Model Abilities* (CAMA). It asks whether there are background conditions under which the model would reliably succeed across relevant cases when it attempts the task. The authors use both words in developing this account of model capabilities. ([Harding and Sharadin 2024](#harding-2024), §§4.1-4.2, 5.1)

That usage supports reading the two words together within this paper. It leaves open whether another investigation would benefit from distinguishing them.

### What Voudouris and colleagues distinguish


Voudouris and colleagues build their account of AI capabilities on dispositional accounts of ability from philosophy. ([Voudouris et al. 2026](#voudouris-2026), abstract and §1) They never say that the two words are synonymous. Our earlier conclusion went further than the paper does.

The abstract identifies a problem with the vocabulary of AI evaluation. ([Voudouris et al. 2026](#voudouris-2026), p. 1)

> Yet terms such as *capabilities*, *propensities*, *skills*, *values*, and *abilities* are routinely used interchangeably and conflated with observable performance.

The introduction also mentions *competence* and *trait*. Having named the problem, the paper develops a detailed account of only two of these seven terms, capability and propensity. The table summarizes how the authors use each term, whether they define it for AI systems, and where to find the relevant passages. ([Voudouris et al. 2026](#voudouris-2026), abstract and §§1-4)

| Term | How the paper uses it | Defined? | Where |
| --- | --- | --- | --- |
| Disposition | A property characterized by what a specified system would do across a defined range of conditions. | Yes | §2.1 |
| Capability | The authors investigate how successfully the system performs as task demands vary. | Yes | §§2.1-2.2 |
| Propensity | They investigate how the likelihood of a behavior changes with incentives or situational cues. | Yes | §§2.1-2.3 |
| Ability | Appears in philosophical accounts of what a subject can do and in the statistical term *ability parameter*. A fitted parameter needs further justification before we interpret it as a capability. | No | §§2.1-2.2, 4 |
| Skill | Tasks with similar measured difficulty may draw on different skills. The paper gives no general rule for distinguishing a skill from a capability. | No | §§3-4 |
| Competence | Appears in the discussion of cognitive science and the limits of human performance. The paper gives no separate definition for AI systems. | No | §§2.1, 3 |
| Trait | Relatively stable human psychological traits illustrate how a disposition can depend on context. | No | §2.1, note 2 |
| Value | Listed in the abstract among terms used loosely. The paper gives no account of what it would mean for an AI system to hold a value. | No | Abstract |
| Capacity | Used descriptively for what a system can produce, without a separate definition. | No | §2.3 |
| Performance | What the system does in particular circumstances. A pattern across performances can provide evidence of a disposition. | Yes | §2.1 |
| Attempt | An interpretation of what the behavior is directed toward. Identifying an attempt requires evidence and leaves open whether it succeeded. | Yes | §2.2 |

**The paper leaves a substantial part of the conceptual problem unresolved.** It tells us how to investigate a capability or a propensity. It gives us no way to decide whether an ability, a skill, a competence, a trait, or a value is something else. ([Voudouris et al. 2026](#voudouris-2026), §§1-4)

The most useful passage for our question says that *ability*, *trait*, *competence*, and *skill* in cognitive science "similarly denote counterfactual potential rather than factual performances." ([Voudouris et al. 2026](#voudouris-2026), §2.1, p. 5)

**Sharing a dispositional character leaves the question of identity open.** Fragility, flexibility, elasticity, and solubility all concern what something would do under particular conditions. Knowing that they are dispositions tells us little about whether a test for one will reveal much about another. The same question arises for abilities and skills. The passage also gives us no basis for automatically extending that argument to values.

The paper draws even its one developed distinction cautiously and does not present capability and propensity as two natural kinds. ([Voudouris et al. 2026](#voudouris-2026), §2.1, p. 5) We read the distinction as methodological. It earns its place because it helps us investigate different sources of variation in behavior, and that is the test we apply to every other distinction in this note. See [why we distinguish capability from propensity]({{< ref "ai/props/concepts/capabilities-as-dispositions" >}}#why-distinguish-capability-from-propensity).

## Our proposed vocabulary


These are candidate meanings for investigation. They draw on ordinary usage in engineering, psychology, and philosophy, and none of the papers above proposes them. We haven't established that each term picks out a distinct property of an AI system, or that the terms form a hierarchy.

| Term | Candidate meaning | Example |
| --- | --- | --- |
| Ability | An underlying potential to perform a particular activity. | Performing arithmetic operations. |
| Skill | Proficiency in a particular activity acquired through learning or practice. | Writing SQL queries. |
| Competence | Possession of the knowledge and abilities required to meet a standard of performance in a domain. | Diagnosing database performance problems. |
| Capability | A disposition of a specified system to perform a particular task successfully across relevant cases under stated conditions. | Investigating and resolving a database performance incident. |
| Propensity | A disposition toward a particular behavior whose occurrence varies with relevant incentives and situational cues. | Recommending an index before investigating other explanations. |
| Trait | A relatively stable pattern of tendencies across situations. | Excessive agreeableness across different tasks and users. |
| Value | A principle or priority that guides choices between competing outcomes. | Prioritizing correctness over response speed. |

A product capability might depend on model abilities, learned skills, domain knowledge, tools, architectural choices, and behavioral propensities. Our examples deliberately vary in scope. That creates a risk of mistaking a difference in the tasks or systems we chose for a difference between the concepts themselves.

### Would separating ability from capability help?


Consider a database assistant investigating why a query became slow. With access to the execution plan and historical timings, it identifies the regression. Without that access, it recommends an unnecessary index.

We might describe the first result as a product capability that depends on a model's ability to interpret an execution plan. But we could describe both as capabilities and specify the [system and task]({{< ref "ai/props/measurement/measuring-dispositions" >}}#system-boundary) each time. We can test the model on supplied plans and separately test whether the product retrieves the right plan, interprets it, and verifies the proposed fix.

If both descriptions lead to the same comparisons, naming the system and task already does the work. A stronger case for distinguishing *ability* from *capability* would identify something we can explain or predict about the same system on the same task by keeping the terms separate.

Freiesleben's account of construct validity gives that test a more exact form. On the nomological account he defends, a construct is defined by its position in a network of relations to observable variables and to other constructs. ([Freiesleben 2026](#freiesleben-2026), §2.3, p. 5) He adds that researchers who rely on different networks for *reasoning* are working with different conceptions of reasoning. ([Freiesleben 2026](#freiesleben-2026), §3.4, p. 11) We draw a consequence for our question. **Two terms name different properties only if we can give them different positions in the network.** To separate *ability* from *capability*, we would state a relationship that we expect to hold for one and to fail for the other, then test it.

He recommends two checks once the network is written down. Convergent analysis asks whether scores correlate with those for capabilities the theory treats as related. Discriminant analysis asks whether they are uncorrelated with scores for capabilities it treats as distinct. ([Freiesleben 2026](#freiesleben-2026), §3.3, p. 10) Suppose we label one test of the database assistant as the ability to interpret execution plans and another as the capability to diagnose slow queries. If the labels pick out different properties, we should be able to say beforehand which further tasks each score will predict and where the two scores will come apart. If every relationship we can state for one also holds for the other, we have one construct with two names. A failed prediction settles less. It can mean that the tests are inadequate, that the network needs revision, or both. ([Freiesleben 2026](#freiesleben-2026), §3.4, p. 10)

Two limits apply. His checks compare benchmark scores across the models on a leaderboard. ([Freiesleben 2026](#freiesleben-2026), §3.3 and Fig. 1, pp. 9-10) [Our own proposed comparison]({{< ref "ai/props/concepts/conceptualizing-profiles-of-ai-system-behavior" >}}#open-research-question) also needs a set of models, and we haven't run it. A team that studies one product has no such population of systems. It can still vary one demand and observe whether the two tests respond differently, which is a different kind of evidence from a correlation across systems. The paper also doesn't separate the two words itself. It introduces the Cattell-Horn-Carroll theory as a theory of cognitive abilities and describes the second level of that theory as broad capabilities, with reasoning among them. ([Freiesleben 2026](#freiesleben-2026), §3.1, p. 7) It gives us a method for testing a distinction. It doesn't tell us whether this one holds.

### What evidence would the other terms require?


- **Skill.** If acquisition through learning is part of the definition, one correct query tells us little about how the proficiency developed. What would comparisons before and after training show on unfamiliar databases?
- **Competence.** A valid query can answer the wrong diagnostic question. What standard of work must the assistant meet across a range of incidents before we would trust it to diagnose one?
- **Trait.** If the assistant agrees with an incorrect diagnosis, does the pattern recur across users, topics, and prompt formats? A narrow tendency to agree in one setting gives us little basis for a claim about a stable trait.
- **Value.** Suppose the assistant regularly delays a recommendation until it can verify it. A mandatory verification step in the application could produce exactly that pattern. We can establish that the product enforces a priority for correctness while leaving open whether the model itself holds a value. What happens when the system has discretion and verification becomes more costly?

## Our current position


We treat capabilities and propensities as dispositions of specified AI systems. We reserve **disposition** for the category that includes both, as Voudouris and colleagues do. ([Voudouris et al. 2026](#voudouris-2026), §2, p. 4) Abilities, skills, competences, traits, and values may also admit dispositional interpretations. Their relationships and the conditions under which they apply to AI systems remain open questions.

We use **capability** as our primary technical term for what a specified system can accomplish under relevant conditions. We retain **ability** when discussing philosophical accounts and the terminology of particular authors. We leave open whether the terms denote the same property or different properties.

Before adding a distinction to our [working positions]({{< ref "ai/props/understanding/working-positions" >}}), ask what it would change. Would it help explain different observations, predict behavior in a new situation, design a different measurement, or choose between interventions? If we can't yet identify a difference, we can keep the question open and say precisely what we observed.

### Does reliability name another disposition?


Consider a database assistant that diagnoses a regression when we supply the execution plan. We want evidence that its answer follows from the plan. Change the plan while keeping the wording of the complaint fixed. Does the diagnosis track the new evidence? A lucky guess would give us little reason to attribute the capability.

The product team also wants to know how often a user who reports a slowdown gets a correct diagnosis in time to act. This includes cases where the assistant cannot retrieve the plan, guesses a cause or needs to ask someone for access. Moving from a supplied plan to an entire investigation changes the task. It cannot establish a distinct disposition to be reliable.

In our [conceptual vocabulary]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#where-reliability-belongs-in-our-vocabulary), we keep accuracy-orthogonal **behavioral stability** (run-to-run consistency, invariance across surface noise \(N\), and calibration) separate from **operational reliability** \(R_{S,F}(c, h)\), the probability that a specified system \(S\) fulfills a required function \(F\) across an exposure \(h\) under conditioning regime \(c\). Rather than introducing a third basic disposition beside capability and propensity, \(R_{S,F}(c, h)\) connects \(S\)'s dispositions to \(F\) across three regimes: **point or fixed-protocol** repeats (\(c = \delta_{\pi_0}\), such as running the same complaint and execution plan twelve times and observing nine right diagnoses), a **supported-envelope** floor (\(\inf_{\pi \in \Pi_{\text{supp}}} R_{S,F}(\delta_\pi, h)\)), and **deployment use** (\(c = P_{\text{deploy}}\), weighting and sequencing over live requests and tool availability). Conditional on a fixed sequence of contexts \(\pi_{1:h}\), the sequence kernel \(P(F = 1 \mid \pi_{1:h}, \theta_S)\) is a derived multi-occasion feature of \(S\)'s dispositions; integrated over \(P_{\text{deploy}}\), it evaluates \((S, P_{\text{deploy}})\) against the product's reliability requirement ([is reliability a disposition?]({{< ref "ai/props/concepts/is-reliability-a-disposition" >}})). Calling the assistant unreliable records where \(F\) went unfulfilled while leaving open whether capability limits, a propensity to guess an index early, or missing retrieval caused the miss ([what exposure reliability adds]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#what-exposure-reliability-adds-to-a-single-run-profile)).

## A usage outside our main sources


The sources we build on analyze what a capability is and what justifies attributing one. Harding and Sharadin ask when we may say that a model has an ability. ([Harding and Sharadin 2024](#harding-2024), §§4.1-4.2) Voudouris and colleagues build on that analysis, add the measurement of dispositions, and distinguish capabilities from propensities. ([Voudouris et al. 2026](#voudouris-2026), §1, p. 3) Freiesleben argues that researchers should specify how a proposed capability relates to tasks and to other capabilities before they design a benchmark for it. ([Freiesleben 2026](#freiesleben-2026), §3) See [why he favors a nomological network]({{< ref "ai/props/measurement/accounts-of-construct-validity" >}}#why-freiesleben-favors-the-nomological-account).

The paper in this section belongs to a different literature. It applies personality psychology to the advice that models give in everyday social situations, and it compares that advice with the choices of human annotators. It takes its definition of a disposition from that field and doesn't analyze what it means for a system to have one. ([Taubenfeld et al. 2026](#taubenfeld-2026), §§2-4) We keep it as an example of how the word *disposition* is used elsewhere and as a case on which to test our vocabulary. Our definitions don't depend on it.

Taubenfeld and colleagues study *behavioral dispositions*, which they define as "the underlying tendencies that shape responses in social contexts." ([Taubenfeld et al. 2026](#taubenfeld-2026), abstract, p. 1) The term comes from personality psychology, where dispositions are organized into personality traits and measured with self-report questionnaires. ([Taubenfeld et al. 2026](#taubenfeld-2026), §2, p. 3) In our vocabulary that is a propensity or a trait. *Disposition* names one kind of property here, and the usage leaves no term for a capability or for the broader category that covers both.

The paper turns questionnaire items into advice-seeking scenarios with two opposing actions. It records how often a model recommends the action that manifests the trait and compares that rate with the choices of ten human annotators per scenario. ([Taubenfeld et al. 2026](#taubenfeld-2026), §§3-4, pp. 4-5) Two analyses follow, and they appear to measure different kinds of property.

| Scenarios | What the paper measures | How we would describe it | Where |
| --- | --- | --- | --- |
| Humans disagree | How far the model's rate of trait-manifesting recommendations lies from the human rate. | A propensity. Neither action is correct, so the rate shows what the model tends to select. | §4 |
| Humans agree | Whether the model's preferred action matches the consensus. | Closer to a capability. Consensus serves as a success criterion, and the authors describe the result as an ability that depends on model capacity. | §§1, 5 |

The authors recognize the difference. When they compare self-reports with behavior, they keep only the scenarios where humans disagree, so that a clearly correct action doesn't confound the comparison. ([Taubenfeld et al. 2026](#taubenfeld-2026), §6, pp. 9-10) **The results divide along the line between capability and propensity, while the paper's vocabulary describes both as dispositions.** That gives us a reason to keep the two terms and to reserve *disposition* for the category that includes them. We read an author's *behavioral dispositions* as propensities or traits when the term covers tendencies alone. ([Taubenfeld et al. 2026](#taubenfeld-2026), §2)

Two questions remain before we would read these rates as *underlying* tendencies. Does the pattern for a trait recur across prompt formats and conditions, or only within this scenario format? The models were instructed to commit to one action, so each rate describes behavior under that condition. ([Taubenfeld et al. 2026](#taubenfeld-2026), §3, p. 4) What happens to the rate when we hold the scenario fixed and vary a cue, such as how strongly the user leans toward one action?

## References


- <span id="freiesleben-2026"></span>Freiesleben, T. (2026). [Establishing Construct Validity in LLM Capability Benchmarks Requires Nomological Networks](https://arxiv.org/abs/2603.15121). [Freiesleben 2026](/sources/c84d75800beb21af8a1cc54b8f79c168.bin) ([arXiv:2603.15121](https://arxiv.org/abs/2603.15121)).
- <span id="harding-2024"></span>Harding, J., & Sharadin, N. (2024). [What is it for a Machine Learning Model to Have a Capability?](https://arxiv.org/abs/2405.08989). [Harding and Sharadin 2024](/sources/551b0d581f7bef7189f61c63ef841669.bin) ([arXiv:2405.08989](https://arxiv.org/abs/2405.08989)). [doi:10.1086/732153](https://doi.org/10.1086/732153).
- <span id="taubenfeld-2026"></span>Taubenfeld, A., Gekhman, Z., Nezry, L., et al. (2026). [Evaluating Alignment of Behavioral Dispositions in LLMs](https://arxiv.org/abs/2602.11328). [Taubenfeld et al. 2026](/sources/38b140fc4f9a1bf71e604e79594043fe.bin) ([arXiv:2602.11328](https://arxiv.org/abs/2602.11328)).
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
