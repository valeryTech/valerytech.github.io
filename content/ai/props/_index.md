---
draft: false
toc: true
title: "Properties of AI Systems"
aliases:
  - "/ai/capabilities/"
description: "Capabilities and propensities of AI systems: what it would mean to have them, and what would justify reading a score as evidence of them. The notes treat both as dispositions, place reliability beside them and follow a statement about such a property from its wording to the evidence for it. Most notes fall into five groups. The first says that the work starts with conjectures about a system and not with knowledge of it. The second asks what a property is and what reliability is. The third covers what can be said about a property, from ascribing it to setting a target for it. The fourth compares accounts of dispositions and validity and explains measurement. The fifth holds cases, such as an interview coach and a code review agent that misses a defect. Two copied articles and a map to notes on empirical method stand apart. Four notes in the Product section apply this vocabulary to products. Start with the working positions, which state the approach and the misunderstandings it answers."
linkTitle: "Properties"
---

What does a correct answer tell us about what an AI system can do? There are two questions behind that one. What would it mean for a system to have the ability, and what would justify interpreting a score as evidence of it? These notes treat capabilities and propensities as dispositions, place reliability beside them and follow a statement about such a property from its wording to the evidence for it.

## Where we start


- [The problem of understanding AI system behavior]({{< ref "ai/props/the-problem-of-understanding-ai-system-behavior" >}}) examines what prevents a team from establishing how its system behaves and what users can rely on.
- [Why we model and measure AI systems]({{< ref "ai/props/why-we-model-and-measure-ai-systems" >}}) connects understanding and predicting behavior to engineering decisions and user outcomes.
- [Starting from incomplete knowledge of AI system behavior]({{< ref "ai/props/starting-from-incomplete-knowledge-of-ai-system-behavior" >}}) states the postulate that we begin with conjectures about a system and not with knowledge of it, and reads it through discovery and delivery and the two ladders.
- [Understanding that we do not understand]({{< ref "ai-engineering/teams-and-practice/understanding-that-we-do-not-understand" >}}) separates three orders of not knowing, says why we cannot find the second by looking inward, and gives three responses: investigate what we have named, expose ourselves to what we have not and bound what remains.
- [Working positions on understanding AI systems]({{< ref "ai/props/working-positions-on-understanding-ai-systems" >}}) states the postulate we start from, what understanding a system takes, our belief in working bottom up, our view of constructing a system considering the features of its LLM-based components, the seven positions of our approach with the misunderstanding each one answers, and the questions we have left open.

## What a property is


- [Capabilities as dispositions]({{< ref "ai/props/capabilities-as-dispositions" >}}) distinguishes a property from its manifestation, defines capabilities and propensities as dispositions and says why we distinguish them.
- [Conceptualizing the behavioral properties of AI systems]({{< ref "ai/props/conceptualizing-the-behavioral-properties-of-ai-systems" >}}) asks when distinctions among abilities, capabilities, skills, competences, propensities, traits, and values help us understand a system.
- [Conceptualizing profiles of AI system behavior]({{< ref "ai/props/conceptualizing-profiles-of-ai-system-behavior" >}}) explains what a response profile is, how capability, propensity and reliability profiles differ, what a profile leaves open, and whether profiles can predict performance on other tasks better than aggregate scores do.
- [Conceptualizing reliability in AI systems]({{< ref "ai/props/conceptualizing-reliability-in-ai-systems" >}}) asks which function users rely on, under what conditions and for how long.
- [Is reliability a disposition?]({{< ref "ai/props/is-reliability-a-disposition" >}}) compares two readings of reliability, as an evaluation against a requirement and as a derived disposition whose manifestation is a series of uses. It assigns the second to reliability on a fixed input and the first to reliability in use.

## What we say about a property


- [What a capability claim says]({{< ref "ai/props/what-is-a-capability-claim" >}}) asks what we can observe, what a capability is, how to measure it and what we can infer.
- [Ascribing dispositions to AI systems]({{< ref "ai/props/ascribing-dispositions-to-ai-systems" >}}) takes apart a statement that attributes a capability or propensity to a system, names its parts in four vocabularies and records where they disagree.
- [Describing one occasion of AI system behavior]({{< ref "ai/props/describing-one-occasion-of-ai-system-behavior" >}}) follows one run of one case from input to outcome and separates the record of what happened from the attempt and the achievement.
- [The life of a claim about AI system behavior]({{< ref "ai/props/the-life-of-a-claim-about-ai-system-behavior" >}}) follows an ascription that someone vouches for through eight phases, from stating it to retiring it, and records what can give way when evidence conflicts with it and what makes it stop applying.
- [Setting targets for AI system behavior]({{< ref "ai/props/setting-targets-for-ai-system-behavior" >}}) treats a statement of wanted behavior as an ascription with the opposite direction of fit, and sets out its parts, four strengths from an aspiration to a commitment, the gaps between a want and its statement, and what gives way on a miss.
- [Allocating work among people, models and software]({{< ref "ai/props/allocating-work-among-people-models-and-software" >}}) reads a profile of what each kind of participant does well as a set of ascriptions and says what a design relies on when it gives a step of work to one of them.

## Accounts and measurement


- [Accounts of dispositions]({{< ref "ai/props/accounts-of-dispositions" >}}) compares conditional, proportional and potentiality accounts of what it means to have a disposition.
- [Accounts of construct validity]({{< ref "ai/props/accounts-of-construct-validity" >}}) compares causal, inferential and nomological accounts of validity, then examines the argument for defining a network of relationships before building a benchmark.
- [Measuring dispositions]({{< ref "ai/props/measuring-dispositions" >}}) explains how to estimate the effect of task demands on performance. Two hypothetical models illustrate how the same score can hide different patterns of error.
- [Repetition, judges and measurement error]({{< ref "ai/props/repetition-judges-and-measurement-error" >}}) separates variation across items, repeated runs and judges, shows how judge error changes a success rate and lists the statistics to report.

## Cases


- [Reasoning as a capability]({{< ref "ai/props/cases/reasoning-as-a-capability" >}}) examines candidate tasks and how to distinguish reasoning from recall.
- [Deriving capabilities from tasks]({{< ref "ai/props/cases/deriving-capabilities-from-tasks" >}}) starts with the work a system must do.
- [Capabilities and propensities of AI products]({{< ref "ai/props/cases/capabilities-and-propensities-of-ai-products" >}}) uses an interview coach to distinguish what a system can do from what it tends to do. The [product notes]({{< ref "ai/product" >}}) develop the method and work through account selection in Wallet.
- [Investigating unreliable behavior]({{< ref "ai/props/cases/investigating-unreliable-behavior" >}}) tests whether the agent missed a defect because of task difficulty, missing evidence or a prior opinion, and checks whether the evaluation recorded the miss accurately.
- [Engineering reliable AI systems]({{< ref "ai/props/cases/engineering-reliable-ai-systems" >}}) examines which errors a safeguard catches and when the evidence justifies automatic approval.
- [Describing the Empirical evaluation in dispositional terms]({{< ref "ai/props/cases/describing-the-empirical-evaluation-in-dispositional-terms" >}}) sets the evaluation concepts of the Empirical project beside our vocabulary, says what the project has no words for yet, and reads its planned cases as capability and propensity profiles.

The same code review agent can miss a defect in two products. One product approves the change. The other catches the defect in a required test. Four of the notes follow that example from a claim about the agent to a decision about the workflow, in this order: [conceptualizing reliability]({{< ref "ai/props/conceptualizing-reliability-in-ai-systems" >}}), [investigating unreliable behavior]({{< ref "ai/props/cases/investigating-unreliable-behavior" >}}), [engineering reliable AI systems]({{< ref "ai/props/cases/engineering-reliable-ai-systems" >}}) and [is reliability a disposition?]({{< ref "ai/props/is-reliability-a-disposition" >}}).

## Properties of AI products


Four notes in [the product notes]({{< ref "ai/product" >}}) apply this vocabulary to product work.

- [From product framing to behavioral properties]({{< ref "ai/product/from-product-framing-to-behavioral-properties" >}}) asks which capabilities a product needs, which properties it actually has, and whether they help users.
- [Discovering behavioral properties and making product commitments]({{< ref "ai/product/discovering-behavioral-properties-and-making-product-commitments" >}}) asks how observations change what we evaluate and when we can take responsibility for a limited scope.
- [Defining and evaluating product-specific properties]({{< ref "ai/product/defining-and-evaluating-product-specific-properties" >}}) uses a citation assistant to show how to define a construct, compare explanations and check the effect on users.
- [Evaluating account resolution in Wallet]({{< ref "ai/product/evaluating-account-resolution-in-wallet" >}}) works through one decision about when to preselect an account on an expense draft.

## Across topics


- [Common problems in reasoning about AI systems]({{< ref "ai-engineering/teams-and-practice/common-problems-in-reasoning-about-ai-systems" >}}) illustrates how interpretations of model behavior affect engineering and product decisions, with examples and questions to ask in a review.
- [Capability claims and empirical method]({{< ref "ai/props/empirical-method-map" >}}) -- a cross-topic map to the notes on EBSE, experimentation, evaluation, causal investigation, design science, and research method: shared concepts, where the analogies break, and a draft protocol for capability studies.

## Notes written on analysis session (December 2026)


These notes were written in one working session, in this order. Each also appears in its group above.

1. [Ascribing dispositions to AI systems]({{< ref "ai/props/ascribing-dispositions-to-ai-systems" >}})
2. [Describing one occasion of AI system behavior]({{< ref "ai/props/describing-one-occasion-of-ai-system-behavior" >}})
3. [The life of a claim about AI system behavior]({{< ref "ai/props/the-life-of-a-claim-about-ai-system-behavior" >}})
4. [Setting targets for AI system behavior]({{< ref "ai/props/setting-targets-for-ai-system-behavior" >}})
5. [Starting from incomplete knowledge of AI system behavior]({{< ref "ai/props/starting-from-incomplete-knowledge-of-ai-system-behavior" >}})
6. [Repetition, judges and measurement error]({{< ref "ai/props/repetition-judges-and-measurement-error" >}}), assembled from sections of [measuring dispositions]({{< ref "ai/props/measuring-dispositions" >}}) and the two reliability notes, with a new opening
7. [Cases]({{< ref "ai/props/cases" >}}), the index of the cases folder
8. [Allocating work among people, models and software]({{< ref "ai/props/allocating-work-among-people-models-and-software" >}})
9. [Understanding that we do not understand]({{< ref "ai-engineering/teams-and-practice/understanding-that-we-do-not-understand" >}})

## Sources


Main texts:

- [Dispositions]({{< ref "ai/props/input/sep-2022-dispositions" >}}) ([SEP](https://plato.stanford.edu/archives/spr2022/entries/dispositions/)), Choi and Fara, Stanford Encyclopedia of Philosophy, Spring 2022 edition.
- [Measuring What AI Systems Might Do](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)), Voudouris et al. 2026.

The papers cited in these notes:

- Dispositions: [Aimar 2019](/sources/666e59fd95c8b7ae1add31356724b4ff.bin) ([doi:10.1007/s11098-018-1084-9](https://doi.org/10.1007/s11098-018-1084-9)), [Ryle 1949](/sources/e858a20fa17c7e6da53dd7da8794c973.bin).
- Dispositional measurement: [Voudouris et al. 2026](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)), [Zhou et al. 2026](/sources/76e02efd0fb2f02796388644a91327d0.bin) ([doi:10.1038/s41586-026-10303-2](https://doi.org/10.1038/s41586-026-10303-2)).
- Capability and ability analyses: [Harding and Sharadin 2024](/sources/551b0d581f7bef7189f61c63ef841669.bin) ([arXiv:2405.08989](https://arxiv.org/abs/2405.08989)), [Fara 2008](/sources/c5602312a61902fe78efa5237ab91ac9.bin) ([doi:10.1093/mind/fzn078](https://doi.org/10.1093/mind/fzn078)), [Manley and Wasserman 2007](/sources/951bb08b95beab881df30026f6b58a4c.bin), [Gebharter and Fischer 2019](/sources/a6b453b5dc0c2f16814a902df38b39ed.bin) ([doi:10.1007/s11229-019-02374-8](https://doi.org/10.1007/s11229-019-02374-8)).
- Propensities and psychological methods: [Hagendorff et al. 2026](/sources/a9d9effeb4e4d363408a7d7bdde27279.bin) ([doi:10.1126/sciadv.aec1912](https://doi.org/10.1126/sciadv.aec1912)), [Sharma et al. 2024](/sources/0af1711e36ab06d915fdcc468de28849.bin), [Ibrahim et al. 2026](/sources/38c5f1588ba50c68fbaa1f5c9f342e88.bin) ([doi:10.1038/s41586-026-10410-0](https://doi.org/10.1038/s41586-026-10410-0)).
- Measurement error, repeated runs, and LLM judges: [Monteiro et al. 2019](/sources/d119ee7ada4fe40fe7fd57ddc8f164ad.bin), [Liu 2026](/sources/ead588d427058f6c1d1b411a512c3a59.bin), [Messing 2026](/sources/8a88fb84bb6055ec04945c8b9f80ade3.bin) ([arXiv:2604.11581](https://arxiv.org/abs/2604.11581)), [Zhu et al. 2026](/sources/7676341699833817993e23e09d897317.bin) ([arXiv:2603.01865](https://arxiv.org/abs/2603.01865)), [Lee et al. 2026](/sources/078a50a952607292925e9ee2078b7d26.bin), [Kumar et al. 2026](/sources/2cbfe339ae072fc34e5e0346e82ff34f.bin), [Yagubyan 2026](/sources/46a3d9b52dedd43b9c06db45c2292258.bin) ([arXiv:2606.13685](https://arxiv.org/abs/2606.13685)), [Haldar and Hockenmaier 2025](/sources/236dfd4849d537c380c541c6392fa03f.bin), [Gonzalez et al. 2025](/sources/ffa6d3c57514f5aceb6a48f5eb832f0d.bin) ([arXiv:2509.24086](https://arxiv.org/abs/2509.24086)), [Yao et al. 2024](/sources/271cbb826296fcfb4c240f8c381566ad.bin) ([arXiv:2406.12045](https://arxiv.org/abs/2406.12045)), [Sclar et al. 2024](/sources/0ca7e350521a889aaffacbcf6adfb8ef.bin), [Ribeiro et al. 2021](/sources/06cae6e0a3de18ca0d28df0cc7eecf7f.bin).
- Construct validity: [Freiesleben 2026](/sources/c84d75800beb21af8a1cc54b8f79c168.bin) ([arXiv:2603.15121](https://arxiv.org/abs/2603.15121)), [Bean et al. 2025](/sources/015e29150096f262478300d13488bbc2.bin) ([NeurIPS 2025](https://proceedings.neurips.cc/paper_files/paper/2025/hash/1967e0fc3aa6cbbace562f5cb8e3954e-Abstract-Datasets_and_Benchmarks_Track.html)), [Clark and Watson 2019](/sources/7fc85943e4bd06680a1aaf4f357404b6.bin) ([doi:10.1037/pas0000626](https://doi.org/10.1037/pas0000626)), [Lambert and Newman 2023](/sources/49b689d6cd563df789695944f06ff04c.bin) ([doi:10.1177/10944281221115374](https://doi.org/10.1177/10944281221115374)), [Kearns 2025](/sources/b905bdbeb5794014d45a8888fc9b85bd.bin) ([arXiv:2602.15532](https://arxiv.org/abs/2602.15532)), [Cui et al. 2026](/sources/c0787e6b002b3193a564d0d985b75f62.bin), [Pita et al. 2026](/sources/e927379435f1073f97f490f01b8bffcf.bin) ([arXiv:2606.28574](https://arxiv.org/abs/2606.28574)).
- Benchmark critiques: [Chizhov et al. 2025](/sources/0d0f57129a2ce4bb6104c39c80966d31.bin) ([arXiv:2504.07825](https://arxiv.org/abs/2504.07825)), [Reynolds 2026](/sources/f31a48720f6829630133d42608c798d0.bin) ([arXiv:2607.26159](https://arxiv.org/abs/2607.26159)), [Dellibarda Varela et al. 2025](/sources/86edf232a4144ab902dd5f19092c91ca.bin) ([arXiv:2507.01231](https://arxiv.org/abs/2507.01231)).
- Cognitive architectures: [Nolte 2026](/sources/2af58406e13e42072bca886ec3caf534.bin) ([doi:10.1007/s10462-026-11669-5](https://doi.org/10.1007/s10462-026-11669-5)), [Sumers et al. 2024](/sources/979eab1fc41b7066edf51770802bf09d.bin).
- Empirical method: [Baltes et al. 2025](/sources/c1ccf311d88d7d8a326c7617fb00ce09.bin) ([arXiv:2508.15503](https://arxiv.org/abs/2508.15503)).

Other saved articles:

- [The shelf life of LLM findings]({{< ref "ai/props/input/shelf-life" >}}) ([web](https://zou-group.github.io/llm-claims-shelf-life/)), Queen and Zou 2026.
