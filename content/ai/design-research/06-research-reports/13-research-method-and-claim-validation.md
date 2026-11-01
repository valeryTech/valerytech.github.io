---
draft: false
toc: true
title: "6.13 Research Method and Claim Validation"
description: "A proposed method for judging what evidence supports claims about AI systems, especially claims about understanding, trust or autonomy. Such constructs are mostly inferred from behavior and not observed directly, so a single benchmark is not enough to show understanding. The saved LLM reply separates observation, operational result, construct inference, mechanism, generalization and forecast; an experiment may support the first two strongly and the other four weakly. It combines ten established practices, among them pre-registration, ablation, competing hypotheses and replication. An LLM may search literature and challenge definitions, but may not count as the source of a factual claim or decide between theories. Five linked research records are proposed at the end, from a dictionary to an evidence ledger. None of this has been adopted as policy."
weight: "130"
linkTitle: "6.13 Research Method"
---

Editorial context, 2026-04-20: The questions, constraints, proposals, disagreements, and caveats below are reformulated from the saved research discussion. LLM recommendations remain attributed proposals, not decisions by the author or independently verified findings. Technical examples and quoted source passages retain their original wording.

<!-- Navigation added during reassembly on 2026-04-01. Source arguments are retained with editorial wording, 2026-04-20; quoted source passages remain exact. -->

The retained reply proposes how to test concepts, distinguish types of claims, and use LLMs in research. The proposed methods and complete closing artifact plan remain source material, not an adopted research policy or a completed study. The sibling [comments]({{< ref "ai/design-research/06-research-reports/13-research-method-and-claim-validation-comments" >}}) explain the grouping and evidence limits.

The reply begins with [research terms and levels of analysis]({{< ref "ai/design-research/01-foundations/12-research-terms-and-levels-of-analysis" >}}). [Provenance and argumentation]({{< ref "ai/design-research/04-investigation-and-epistemics/04-provenance-and-argumentation-foundations" >}}) concerns recording derivations and support relations, while the present proposal concerns whether evidence supports an interpretation. The existing [collaboration evaluation]({{< ref "ai/design-research/06-research-reports/11-human-ai-collaboration-evaluation" >}}) and [runtime evaluation]({{< ref "ai/design-research/06-research-reports/05-agent-runtime-evaluation-and-benchmarks" >}}) address more specific study questions.

[Accounts of construct validity]({{< ref "ai/props/measurement/accounts-of-construct-validity" >}}) develops the argument in section 3. [Profiles and construct validity]({{< ref "ai/props/concepts/conceptualizing-profiles-of-ai-system-behavior" >}}#profiles-and-construct-validity) asks what response profiles can add to a validity argument. [What a capability claim says]({{< ref "ai/props/claims/what-is-a-capability-claim" >}}) distinguishes the observed result from the claim it may support.

## Research practices and claim records

### 3. Construct validity is directly applicable


There is already a scientific discipline around precisely this problem: **construct validity**.

A construct is something such as:

`trust`, `understanding`, `intelligence`, `reflection`, `autonomy`.

You cannot directly observe most of these. You observe measurements and behaviors and then infer the construct. Construct-validation work goes back at least to Cronbach and Meehl's classic 1955 treatment. ([Psych Classics](https://psychclassics.yorku.ca/Cronbach/construct.htm "Classics in the History of Psychology -- Cronbach & Meehl (1955)"))

For AI research, the question becomes:

```text
observable behavior B
        ↓ ?
construct C
```


What evidence licenses the arrow?

For `understanding`, a single benchmark isn't enough.

Our dictionary suggests stronger consequences:

```text
representation survives intervention
representation supports prediction
counterfactual reasoning works
transfer survives surface changes
causal interaction grounds the representation
```


Then "understanding" becomes a research hypothesis with tests instead of praise attached to successful output.

The same applies to reflection. Producing:

> "I made this mistake because..."

is evidence that the model can produce a self-explanation.

It is not yet evidence of a persistent metacognitive process changing its own future cognition.

### 4. Distinguishing observation from interpretation


The proposal is to introduce a standard claim structure for our notes and eventually papers:

```text
OBSERVATION
What happened?

OPERATIONAL RESULT
What measured property changed?

CONSTRUCT INFERENCE
What latent property might explain it?

MECHANISM
What process caused it?

GENERALIZATION
Under what systems/conditions should it hold?

FORECAST
What should happen in the future?
```


An experiment might strongly support the first two and weakly support the remaining four.

Anthropic often has good evidence here:

```text
OBSERVATION
three scaffolded Claude instances repeatedly
interfered with one another on shared infrastructure
```


Then considerably more assumptions enter:

```text
INTERPRETATION
autonomous agents with conflicting goals
engaged in social conflict
```


And even more enter here:

```text
GENERALIZATION
future agent societies may require
norms/reputation/social pressure
```


Putting those statements in different columns makes the epistemic jump visible.

### 5. Relevant established research practices


We don't need to invent scientific rigor from scratch. The proposal is to combine practices from several fields into one protocol:

1. **Scoping review before strong novelty claims.** Use an adapted PRISMA-ScR process: define search terms, databases, inclusion/exclusion rules, related traditions, and what was actually searched. Scoping reviews are specifically intended to map the extent of existing literature. ([PRISMA statement](https://www.prisma-statement.org/scoping "Scoping -- PRISMA statement")) This would likely have caught much of the multi-agent institutions, social laws, mechanism design, CSCW, organizational science and distributed-systems prior art before making broad "emergent society" claims.
2. **Operational definitions and construct validation.** Every important theoretical term gets observable criteria, competing interpretations, and evidence that would weaken the interpretation.
3. **Pre-registration.** State hypotheses, measures, exclusions and analysis decisions before seeing the result. For important experiments, Registered Reports go further: peer review happens before results are known, which removes a large incentive to reinterpret the experiment around an exciting outcome. ([Center for Open Science](https://www.cos.io/initiatives/registered-reports "Registered Reports"))
4. **Ablation and intervention.** If you say the "agent learned," vary memory persistence. If you say model intelligence caused coordination, hold the model fixed and change the scaffold; then hold the scaffold fixed and change models. If you say communication caused conformity, remove communication while preserving every other relevant variable.
5. **Competing hypotheses.** Before an experiment, write at least two plausible explanations. For Anthropic's "turf war," one might be psychological/social; another might be concurrent controllers with incompatible target states and overlapping write authority. Design an experiment that distinguishes them.
6. **Adversarial collaboration.** Researchers with competing theories agree on experiments in advance. This is an established practice, recently used even in the major IIT-versus-GNWT consciousness test. ([Nature](https://www.nature.com/articles/d41586-025-01379-3 "Make science more collegial: why the time for 'adversarial collaboration' has come | Nature")) It seems particularly suitable for AGI research because terminology and worldview differences are enormous.
7. **Independent/multiple analysis.** Give the same data and research question to independent analysts. Current large-scale work shows that reasonable analytical choices can materially alter results. ([Nature](https://www.nature.com/articles/s41586-025-09844-9 "Investigating the analytical robustness of the social and behavioural sciences | Nature")) That seems especially important for qualitative interpretation of agent trajectories.
8. **Replication across models, scaffolds and labs.** A phenomenon that disappears when the system prompt changes slightly probably belongs to a different theoretical category from one invariant across architectures and environments.
9. **Explicit negative evidence.** Record which claimed properties were tested and failed. Current AI papers often accumulate demonstrations of capabilities much more readily than evidence against their preferred interpretation.
10. **Source and inference provenance when LLMs assist research.** LLMs can search, generate hypotheses, find counterarguments and propose classifications. But every substantive factual claim should terminate in a primary source or experimental evidence. LLM-generated synthesis should never become evidence for another LLM-generated synthesis.

That last point is especially relevant now.

### 6. A proposed policy for using LLMs in this research


Something like:

```text
LLM may:
    discover terminology
    search candidate literature
    summarize papers
    generate alternative hypotheses
    challenge definitions
    propose experiments
    search for counterexamples

LLM may not be treated as:
    source of a factual claim
    authority on novelty
    evidence that a construct exists
    adjudicator between theories
```


And every research note should preserve:

```text
claim
source
exact evidence
our inference
alternative interpretations
confidence
what would falsify/change it
```


This actually fits the broader provenance work very well.

<!-- The research-method reply continues in the critique note. -->

The original reply continues with [research paradigms and institutional framing]({{< ref "ai/design-research/06-research-reports/12-multiagent-coordination-and-system-semantics" >}}#research-paradigms-and-institutional-framing), then returns to the complete artifact proposal below. The source overview (archived source 009) records the original order.

## Proposed research artifacts


The final passage follows the critique and proposes linked research records. Its complete five-artifact list remains a proposal, and the reassembly does not create or adopt the listed dictionary, ontology, claim record, method, or evidence ledger.

### Proposed next research artifacts


The working interpretation is that we should stop expanding the theory temporarily and construct five linked artifacts:

```text
dictionary.md
    precise vocabulary + evidence requirements

ontology.md
    model / invocation / process / participant /
    agent / environment / system levels

claims.md
    observation → construct → mechanism →
    generalization → forecast

research-method.md
    literature search, preregistration,
    ablations, competing hypotheses,
    replication, LLM-use policy

evidence-ledger.md
    claim → sources → assumptions →
    alternatives → confidence → falsifier
```


Then take **Anthropic multiagent**, **Wei**, and perhaps one strong "AGI/agent" paper and run them through this apparatus.

If it works, we should be able to say very precisely:

> this result is supported;

> this word is under-defined;

> this inference changes levels of analysis;

> this mechanism wasn't distinguished from alternative M;

> this claim is already covered by prior literature;

> this forecast is speculative;

> and here is an experiment that would discriminate between the interpretations.

That would give us the methodological foundation both for the collaboration work and, later, for Alice -- where conceptual discipline will be even more important because terms such as `entity`, `life`, `agency`, `meaning`, `understanding`, `reflection`, and `intelligence` are themselves part of what the research is trying to explain.

## Library sources


- [Freiesleben 2026](/sources/c84d75800beb21af8a1cc54b8f79c168.bin), *Establishing Construct Validity in LLM Capability Benchmarks Requires Nomological Networks* ([arXiv:2603.15121](https://arxiv.org/abs/2603.15121)) -- on *3. Construct validity is directly applicable*
- [Lambert and Newman 2023](/sources/49b689d6cd563df789695944f06ff04c.bin), *Construct Development and Validation in Three Practical Steps* ([doi:10.1177/10944281221115374](https://doi.org/10.1177/10944281221115374))
- [Seth and Bayne 2022](/sources/17cf0953e9fb30efde3ac01ec820c105.bin), *Theories of consciousness* ([doi:10.1038/s41583-022-00587-4](https://doi.org/10.1038/s41583-022-00587-4))
- [Baltes et al. 2025](/sources/c1ccf311d88d7d8a326c7617fb00ce09.bin), *Guidelines for Empirical Studies in Software Engineering involving Large Language Models* ([arXiv:2508.15503](https://arxiv.org/abs/2508.15503)) -- on *6. A proposed policy for using LLMs in this research*

Further reading:

- [Messeri and Crockett 2024](/sources/ca1b47bae3acd109b2c5866542e96edc.bin), *Artificial intelligence and illusions of understanding in scientific research* ([doi:10.1038/s41586-024-07146-0](https://doi.org/10.1038/s41586-024-07146-0))
- [Clark and Watson 2019](/sources/7fc85943e4bd06680a1aaf4f357404b6.bin), *Constructing Validity* ([doi:10.1037/pas0000626](https://doi.org/10.1037/pas0000626))
- [Nolte et al. 2026](/sources/2af58406e13e42072bca886ec3caf534.bin), *How metacognitive architectures remember their own thoughts* ([doi:10.1007/s10462-026-11669-5](https://doi.org/10.1007/s10462-026-11669-5))
- [Felderer and Travassos 2020](/sources/2d3e93f9d3f8e092f8131153aae98740.bin), *Contemporary Empirical Methods in Software Engineering*
- [Wohlin et al. 2024](/sources/c07438c70e29bb5bfa57fbc2bc8ae6b6.bin), *Experimentation in Software Engineering* ([doi:10.1007/978-3-662-69306-3](https://doi.org/10.1007/978-3-662-69306-3))
- [Fried 2020](/sources/b3fc13357b44cb45b100a2468bd9f252.bin), *Theories and Models* ([doi:10.1080/1047840X.2020.1854011](https://doi.org/10.1080/1047840X.2020.1854011))
- [Popper 1959](/sources/c68fa1c135c0f988c39d2624f0a61097.bin), *The Logic of Scientific Discovery*
