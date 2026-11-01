---
draft: false
toc: true
title: "AI Capabilities"
description: "What it means to say an LLM has a capability such as reasoning or understanding, treated as a disposition, and what empirical evidence would support that claim."
linkTitle: "Capabilities"
---

What does a correct answer tell us about what an LLM can do? There are two questions behind that one. What would it mean for a system to have the ability, and what would justify interpreting a score as evidence of it?

## Reading order


0. [Why we model and measure AI systems]({{< ref "ai/capabilities/00-why-we-model-and-measure-ai-systems" >}}) connects understanding and predicting behavior to engineering decisions and user outcomes.

For the difficulties that arise when we try to establish what a system does, see [The problem of understanding AI system behavior]({{< ref "ai/the-problem-of-understanding-ai-system-behavior" >}}).

### The question and the concepts


1. [What a capability claim says]({{< ref "ai/capabilities/01-what-is-a-capability-claim" >}}) asks what we can observe, what a capability is, how to measure it and what we can infer.
2. [Capabilities as dispositions]({{< ref "ai/capabilities/02-capabilities-as-dispositions" >}}) distinguishes a property from its manifestation and introduces the proposal to treat capabilities and propensities as dispositions.

### Existing theories and proposals for AI evaluation


3. [Accounts of dispositions]({{< ref "ai/capabilities/03-accounts-of-dispositions" >}}) compares conditional, proportional and potentiality accounts of what it means to have a disposition.
4. [Accounts of construct validity]({{< ref "ai/capabilities/04-accounts-of-construct-validity" >}}) compares causal, inferential and nomological accounts of validity, then examines the argument for defining a network of relationships before building a benchmark.
5. [Measuring dispositions]({{< ref "ai/capabilities/05-measuring-dispositions" >}}) explains how to estimate the effect of task demands on performance. Two hypothetical models illustrate how the same score can hide different patterns of error.

### Research questions and applications


6. [Dispositional measurement and construct validity]({{< ref "ai/capabilities/06-dispositional-measurement-and-construct-validity" >}}) asks whether response profiles can predict performance on other tasks better than aggregate scores do.
7. [Reasoning as a capability]({{< ref "ai/capabilities/07-reasoning-as-a-capability" >}}) examines candidate tasks and how to distinguish reasoning from recall.
8. [Deriving capabilities from tasks]({{< ref "ai/capabilities/08-deriving-capabilities-from-tasks" >}}) starts with the work a system must do.
9. [Capabilities and propensities of AI products]({{< ref "ai/capabilities/09-capabilities-and-propensities-of-ai-products" >}}) applies these questions to account selection in Wallet.

## Across topics


- [Common problems in reasoning about AI systems]({{< ref "ai-engineering/approach/common-problems-in-reasoning-about-ai-systems" >}}) illustrates how interpretations of model behavior affect engineering and product decisions, with examples and questions to ask in a review.
- [Capability claims and empirical method]({{< ref "ai/capabilities/empirical-method-map" >}}) -- a cross-topic map to the notes on EBSE, experimentation, evaluation, causal investigation, design science, and research method: shared concepts, where the analogies break, and a draft protocol for capability studies.

## Sources


Main texts:

- [Dispositions]({{< ref "ai/capabilities/input/sep-2022-dispositions" >}}) ([SEP](https://plato.stanford.edu/archives/spr2022/entries/dispositions/)), Choi and Fara, Stanford Encyclopedia of Philosophy, Spring 2022 edition.
- [Measuring What AI Systems Might Do](/sources/a7b1db57e43f6200e8de28a3f4e6e12d.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)), Voudouris et al. 2026.

The papers cited in these notes:

- Dispositions: [Aimar 2019](/sources/666e59fd95c8b7ae1add31356724b4ff.bin) ([doi:10.1007/s11098-018-1084-9](https://doi.org/10.1007/s11098-018-1084-9)), [Ryle 1949](/sources/e858a20fa17c7e6da53dd7da8794c973.bin).
- Dispositional measurement: [Voudouris et al. 2026](/sources/a7b1db57e43f6200e8de28a3f4e6e12d.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)), [Zhou et al. 2026](/sources/76e02efd0fb2f02796388644a91327d0.bin) ([doi:10.1038/s41586-026-10303-2](https://doi.org/10.1038/s41586-026-10303-2)).
- Capability and ability analyses: [Harding and Sharadin 2024](/sources/8c5bebd414bb2ebe52508ef27063340c.bin) ([arXiv:2405.08989](https://arxiv.org/abs/2405.08989)), [Fara 2008](/sources/c5602312a61902fe78efa5237ab91ac9.bin) ([doi:10.1093/mind/fzn078](https://doi.org/10.1093/mind/fzn078)), [Manley and Wasserman 2007](/sources/951bb08b95beab881df30026f6b58a4c.bin), [Gebharter and Fischer 2019](/sources/a6b453b5dc0c2f16814a902df38b39ed.bin) ([doi:10.1007/s11229-019-02374-8](https://doi.org/10.1007/s11229-019-02374-8)).
- Propensities and psychological methods: [Taubenfeld et al. 2026](/sources/38b140fc4f9a1bf71e604e79594043fe.bin) ([arXiv:2602.11328](https://arxiv.org/abs/2602.11328)), [Serapio-García et al. 2025](/sources/08c91092b96d5ddcdbb8f50137ee3fdf.bin) ([doi:10.1038/s42256-025-01115-6](https://doi.org/10.1038/s42256-025-01115-6)), [Shu et al. 2024](/sources/c2f5eff514925d034f5b2ac7e105f056.bin), [Hagendorff et al. 2026](/sources/a9d9effeb4e4d363408a7d7bdde27279.bin) ([doi:10.1126/sciadv.aec1912](https://doi.org/10.1126/sciadv.aec1912)), [Sharma et al. 2024](/sources/0af1711e36ab06d915fdcc468de28849.bin), [Ibrahim et al. 2026](/sources/38c5f1588ba50c68fbaa1f5c9f342e88.bin) ([doi:10.1038/s41586-026-10410-0](https://doi.org/10.1038/s41586-026-10410-0)).
- Measurement error, repeated runs, and LLM judges: [Monteiro et al. 2019](/sources/d119ee7ada4fe40fe7fd57ddc8f164ad.bin), [Liu 2026](/sources/ead588d427058f6c1d1b411a512c3a59.bin), [Messing 2026](/sources/8a88fb84bb6055ec04945c8b9f80ade3.bin) ([arXiv:2604.11581](https://arxiv.org/abs/2604.11581)), [Zhu et al. 2026](/sources/7676341699833817993e23e09d897317.bin) ([arXiv:2603.01865](https://arxiv.org/abs/2603.01865)), [Lee et al. 2026](/sources/078a50a952607292925e9ee2078b7d26.bin), [Kumar et al. 2026](/sources/2cbfe339ae072fc34e5e0346e82ff34f.bin), [Yagubyan 2026](/sources/46a3d9b52dedd43b9c06db45c2292258.bin) ([arXiv:2606.13685](https://arxiv.org/abs/2606.13685)), [Haldar and Hockenmaier 2025](/sources/236dfd4849d537c380c541c6392fa03f.bin), [Gonzalez et al. 2025](/sources/ffa6d3c57514f5aceb6a48f5eb832f0d.bin) ([arXiv:2509.24086](https://arxiv.org/abs/2509.24086)), [Yao et al. 2024](/sources/271cbb826296fcfb4c240f8c381566ad.bin) ([arXiv:2406.12045](https://arxiv.org/abs/2406.12045)), [Sclar et al. 2024](/sources/0ca7e350521a889aaffacbcf6adfb8ef.bin), [Ribeiro et al. 2021](/sources/06cae6e0a3de18ca0d28df0cc7eecf7f.bin).
- Construct validity: [Freiesleben 2026](/sources/c84d75800beb21af8a1cc54b8f79c168.bin) ([arXiv:2603.15121](https://arxiv.org/abs/2603.15121)), [Bean et al. 2025](/sources/015e29150096f262478300d13488bbc2.bin) ([NeurIPS 2025](https://proceedings.neurips.cc/paper_files/paper/2025/hash/1967e0fc3aa6cbbace562f5cb8e3954e-Abstract-Datasets_and_Benchmarks_Track.html)), [Clark and Watson 2019](/sources/7fc85943e4bd06680a1aaf4f357404b6.bin) ([doi:10.1037/pas0000626](https://doi.org/10.1037/pas0000626)), [Lambert and Newman 2023](/sources/49b689d6cd563df789695944f06ff04c.bin) ([doi:10.1177/10944281221115374](https://doi.org/10.1177/10944281221115374)), [Kearns 2025](/sources/b905bdbeb5794014d45a8888fc9b85bd.bin) ([arXiv:2602.15532](https://arxiv.org/abs/2602.15532)), [Cui et al. 2026](/sources/c0787e6b002b3193a564d0d985b75f62.bin), [Pita et al. 2026](/sources/e927379435f1073f97f490f01b8bffcf.bin) ([arXiv:2606.28574](https://arxiv.org/abs/2606.28574)).
- Benchmark critiques: [Chizhov et al. 2025](/sources/0d0f57129a2ce4bb6104c39c80966d31.bin) ([arXiv:2504.07825](https://arxiv.org/abs/2504.07825)), [Reynolds 2026](/sources/f31a48720f6829630133d42608c798d0.bin) ([arXiv:2607.26159](https://arxiv.org/abs/2607.26159)), [Dellibarda Varela et al. 2025](/sources/86edf232a4144ab902dd5f19092c91ca.bin) ([arXiv:2507.01231](https://arxiv.org/abs/2507.01231)).
- Cognitive architectures: [Nolte 2026](/sources/2af58406e13e42072bca886ec3caf534.bin) ([doi:10.1007/s10462-026-11669-5](https://doi.org/10.1007/s10462-026-11669-5)), [Sumers et al. 2024](/sources/979eab1fc41b7066edf51770802bf09d.bin).
- Empirical method: [Baltes et al. 2025](/sources/c1ccf311d88d7d8a326c7617fb00ce09.bin) ([arXiv:2508.15503](https://arxiv.org/abs/2508.15503)).

Other saved articles:

- [The shelf life of LLM findings]({{< ref "ai/capabilities/input/shelf-life" >}}) ([web](https://zou-group.github.io/llm-claims-shelf-life/)), Queen and Zou 2026.
