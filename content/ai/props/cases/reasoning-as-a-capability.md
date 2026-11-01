---
draft: false
toc: true
title: "Reasoning as a Capability"
description: "Which tasks could show that an LLM reasons, and what else could explain a correct answer. The working definition asks for correct and calibrated conclusions on problems that require more than direct recall, since a recalled answer can mimic reasoning. Components taken from research on human reasoning, such as capacity, representation, inference, control and metacognition, are each matched with an LLM analogue and something to measure. Capacity is partly a compute budget, a written chain of thought is not guaranteed to be faithful, and separating reasoning from knowledge means supplying all the premises. In place of one score, the note proposes a profile of ten task families and demands, and asks which component fails, under which shift in distribution, and how the failure changes with information and computation. The definition and the profile are hypotheses. Reading lists on human and AI reasoning are included."
weight: "10"
linkTitle: "Reasoning"
---

This note asks which tasks might show reasoning and what other abilities could explain success. The definition and profile below are hypotheses for evaluating LLMs. The [discussion of construct validity]({{< ref "ai/props/concepts/conceptualizing-profiles-of-ai-system-behavior" >}}#profiles-and-construct-validity) explains how to test predictions about relationships between tasks.

## Working definition


> **Reasoning capability** is a system's ability to transform available information, through useful intermediate representations and inference steps, into correct and calibrated conclusions or actions on problems that require more than direct recall.

For this definition, an answer recalled from memory could [mimic reasoning]({{< ref "ai/props/concepts/accounts-of-dispositions" >}}#three-kinds-of-counterexample). A correct answer alone leaves both explanations open.

## Reasoning in human cognition


Cognitive psychology, psychometrics, and decision science treat reasoning as more than IQ. A useful summary:

\[\text{reasoning capability} \approx \text{capacity} + \text{representations and strategies} + \text{relevant knowledge} + \text{dispositions to use them}\]

People with similar cognitive ability differ in rational judgment because they differ in strategies, knowledge of logic and probability, willingness to reconsider, and tendency to engage reflective processing. ([Stanovich and West 2000](#stanovich-2000))

| Area | Key idea | Entry point |
| --- | --- | --- |
| Fluid reasoning | Solving novel problems with little reliance on learned knowledge | Ferrer, O'Hare and Bunge, *Fluid reasoning and the developing brain* ([Ferrer et al. 2009](#ferrer-2009)) |
| Relational reasoning | Representing and combining relations; central to analogy | Holyoak, *Analogy and relational reasoning* ([Holyoak 2012a](#holyoak-2012a)) |
| Reflective reasoning | Overriding an immediate response and reasoning hypothetically; depends on working memory | Evans and Stanovich, *Dual-process theories* ([Evans and Stanovich 2013](#evans-2013)) |
| Rational thinking | Intelligence and good judgment are related but separable | Stanovich and West ([Stanovich and West 2000](#stanovich-2000)) |
| Mental models | Reasoning by constructing possible situations and searching for counterexamples | Johnson-Laird, *Mental models and human reasoning* ([Johnson-Laird 2010](#johnson-laird-2010)) |
| Probabilistic reasoning | Everyday inference is better described by probability than by formal logic | Oaksford and Chater, *Bayesian Rationality* ([Oaksford and Chater 2007](#oaksford-2007)) |
| Thinking dispositions | Seeking counterevidence and considering alternatives predict reasoning beyond ability | Stanovich and Toplak, *Actively open-minded thinking* ([Stanovich and Toplak 2023](#stanovich-2023)) |
| Metacognition | Monitoring and regulating one's own cognition | Fleur, Bredeweg and van den Bos, *Metacognition* ([Fleur et al. 2021](#fleur-2021)) |
| Social reasoning | Reasoning may have evolved for producing and evaluating arguments | Mercier and Sperber, *Why do humans reason?* ([Mercier and Sperber 2011](#mercier-2011)) |

For measurement of intelligence and reasoning in humans, see Wilhelm and Engle's *Handbook of Understanding and Measuring Intelligence*. ([Wilhelm and Engle 2005](#wilhelm-2005))

Training results show the parts are separable. Explicit critical-thinking instruction produces measurable gains: a meta-analysis of 341 effect sizes found about \(g = 0.30\). ([Abrami et al. 2015](#abrami-2015)) Working-memory training shows little or no transfer to fluid intelligence, according to a 2024 meta-analysis. ([Rodas et al. 2024](#rodas-2024))

### Components


| Component | Content |
| --- | --- |
| Capacity | working memory, attention, relational complexity |
| Representation | models of possibilities and of causal and relational structure |
| Inference | deduction, induction, abduction, analogy, probabilistic updating |
| Knowledge | logic, probability, statistics, causal concepts, domain knowledge |
| Control | recognizing when intuition is inadequate and engaging deliberate reasoning |
| Epistemic disposition | seeking counterevidence, considering alternatives, updating, calibrating confidence |
| Metacognition | detecting uncertainty and errors in one's own reasoning |

Note that "disposition" here is used in the psychologists' sense of a thinking tendency. In the sense of [capabilities as dispositions]({{< ref "ai/props/concepts/capabilities-as-dispositions" >}}), every row is a disposition.

## From human constructs to LLMs


| Human construct | AI analogue | What to measure |
| --- | --- | --- |
| Capacity, working memory | Effective internal state plus available inference compute | Performance as problem complexity and compute budget increase |
| Mental representations | Internal representations, chain of thought, latent reasoning state | Whether the right variables and relations are represented and composed correctly |
| Inference strategies | Decomposition, deduction, search, sampling, backtracking | Generalization to novel compositions; error propagation |
| Knowledge | Parametric knowledge plus retrieved information | Performance when all required premises are supplied |
| Reflective control | Choosing whether and how to reason, search, verify, ask, or use tools | Adaptive allocation of computation |
| Epistemic dispositions | Checking alternatives, testing assumptions | Robustness to misleading hints, distractors, framing |
| Metacognition | Confidence, error detection, abstention, strategy switching | Calibration; recognizing that information is missing |
| External aids | Calculators, code, retrieval, solvers, verifiers | Choosing and correctly using external operations |

### 1. Capacity is partly a compute budget


Capability depends on the trained model and on the computation allowed at inference. OpenAI reported o1 improving with both training-time RL compute and inference-time compute. ([OpenAI 2024](#openai-2024)) Snell et al. showed that allocating test-time compute well can let a smaller model beat a much larger one on some problems. ([Snell et al. 2024](#snell-2024))

But more thinking does not mean monotonically better reasoning:

\[\text{more thinking} \not\Rightarrow \text{better reasoning}\]

Anthropic found tasks where longer reasoning lowers accuracy, which it calls inverse scaling in test-time compute. ([Anthropic 2025](#anthropic-2025)) Apple's controlled puzzles showed collapse as compositional complexity grows; Dellibarda Varela et al. replicate and refine two of those puzzles (Towers of Hanoi, River Crossing) and qualify the conclusions. ([Shojaee et al. 2025](#shojaee-2025); [Dellibarda Varela et al. 2025](#dellibarda-varela-2025)) A 2026 review separates three kinds of inference compute: extending one trajectory, sampling many, and searching over partial ones. ([Hariri et al. 2026](#hariri-2026))

So reasoning capability is better written as \(C(T, B)\), capability on a task distribution \(T\) under budget \(B\), than as one universal score. In dispositional terms, the budget is one more coordinate of \(\pi\).

### 2. Representation matters more than chain of thought


Chain-of-thought prompting showed that generating intermediate tokens greatly improves multi-step performance. ([Wei et al. 2022](#wei-2022)) But written reasoning is not the same as the mechanism. Turpin et al. showed that explanations can hide the factors that actually drove the answer ([Turpin et al. 2023](#turpin-2023)), and later work finds the same for reasoning models: traces are informative, not guaranteed faithful.

Coconut lets models carry intermediate computation in continuous hidden states instead of tokens, with gains on tasks that need branching and backtracking. ([Hao et al. 2024](#hao-2024)) This matches the mental-model view:

\[\text{reasoning} = \text{build a representation} \rightarrow \text{operate on it} \rightarrow \text{evaluate the result}\]

Natural-language chain of thought is one possible representation format.

### 3. Reasoning skill looks like a learned policy over operations


- **Self-consistency**: sample several reasoning paths and aggregate. ([Wang et al. 2022](#wang-2022))
- **Tree of Thoughts**: explore, evaluate, and backtrack over candidate states. ([Yao et al. 2023](#yao-2023))
- **Verifiers**: generate candidates and train a separate judge. ([Cobbe et al. 2021](#cobbe-2021))
- **Process supervision**: reward intermediate steps, not only the final answer. ([Lightman et al. 2024](#lightman-2024))
- **ReAct**: interleave reasoning with actions that gather information ([Yao et al. 2022](#yao-2022)); see also [the ReAct notes]({{< ref "ai-engineering/agents/react/definition-and-lineage" >}}).

These are less about knowing more and more about procedures for using what is known. DeepSeek-R1 showed that RL with verifiable rewards produced reflection, verification, and strategy switching without human-written trajectories. ([Guo et al. 2025](#guo-2025)) A decomposition:

\[\text{reasoning performance} = f(K, R, P, S, V, B)\]

where \(K\) is available knowledge, \(R\) quality of representations, \(P\) the reasoning policy, \(S\) search ability, \(V\) verification ability, and \(B\) the compute budget. This is more useful than calling some models "reasoning models".

### 4. Knowledge and reasoning have to be separated experimentally


A clean reasoning test supplies all premises and varies the required transformation. Otherwise failure could mean either missing knowledge or failure to infer from known facts. Retrieval-augmented systems deliberately combine the two: retrieval supplies premises, reasoning decides what to retrieve and how to combine it. ([Li et al. 2025](#li-2025)) RAG performance is therefore not automatically reasoning capability: retrieval changes the information available, which in dispositional terms changes the system boundary.

### 5. Metacognition may be a separate capability


A strong reasoner should be able to tell whether it understands the problem, whether information is missing, how confident it is, which strategy to use, whether to use a tool, whether to generate alternatives, and when to stop. A 2026 survey organizes LLM metacognition around monitoring and control ([Liu et al. 2026](#liu-2026)); for architectures, see Nolte's review. ([Nolte et al. 2026](#nolte-2026))

Gaps remain. Reasoning models can recognize that information is insufficient and still give an unsupported answer ([Gu et al. 2026](#gu-2026)):

\[\text{error detection} \neq \text{appropriate error response}\]

This mirrors Stanovich: computational ability alone does not ensure that the right process is engaged. ([Stanovich 2011](#stanovich-2011))

## Evaluating reasoning as a profile


The following list proposes task families and demands for a [response profile]({{< ref "ai/props/measurement/measuring-dispositions" >}}#how-to-read-the-notation) of reasoning. Each choice needs a justification and a test.

1. **Novel composition**: known rules combined in unseen ways.
2. **Complexity scaling**: accuracy as inference depth grows.
3. **Compute scaling**: how much extra inference compute helps.
4. **Efficiency**: compute needed for a given success probability.
5. **Search quality**: exploring alternatives and recovering from bad branches.
6. **Verification**: whether detecting a wrong solution is easier than producing a right one.
7. **Robustness**: whether irrelevant premises, misleading hints, or framing change conclusions.
8. **Calibration**: whether confidence tracks correctness.
9. **Abstention and inquiry**: recognizing missing information and asking for it.
10. **Transfer**: whether the procedure carries over to structurally similar, superficially different tasks.

ARC-AGI-2 targets novel abstraction ([ARC Prize](#arc-prize-arc-agi-2)); FrontierMath, Humanity's Last Exam, and OlymMATH push expert difficulty. ([Glazer et al. 2024](#glazer-2024); [Phan et al. 2025](#phan-2025); [Sun et al. 2025](#sun-2025)) Math benchmarks mainly measure mathematical reasoning, and models show clear limits on open argumentative reasoning in natural language. ([Gemechu et al. 2025](#gemechu-2025)) A general reasoning evaluation needs several domains.

The question to ask is not "can LLMs reason?" but **which component fails, under which shift in distribution, and how the failure changes as information and computation vary**.

## Reading


Human reasoning, roughly in order:

1. Jonathan Baron, *Thinking and Deciding* (5th ed., 2023): logic, probability, hypothesis testing, actively open-minded thinking. ([Baron 2023](#baron-2023))
2. Philip Johnson-Laird, *How We Reason*: reasoning as a cognitive mechanism. ([Johnson-Laird 2006](#johnson-laird-2006))
3. Keith Stanovich, *Rationality and the Reflective Mind*: separates computational capacity from reflective control and thinking dispositions. ([Stanovich 2011](#stanovich-2011))
4. Stanovich, West and Toplak, *The Rationality Quotient*: what an assessment of rational thinking would measure. ([Stanovich et al. 2016](#stanovich-2016))
5. Holyoak and Morrison (eds.), *The Oxford Handbook of Thinking and Reasoning*. ([Holyoak and Morrison 2012b](#holyoak-2012b))
6. Oaksford and Chater, *Bayesian Rationality*. ([Oaksford and Chater 2007](#oaksford-2007))
7. Mercier and Sperber, *The Enigma of Reason*. ([Mercier and Sperber 2017](#mercier-2017))

AI reasoning:

1. Russell and Norvig, *Artificial Intelligence: A Modern Approach*: search, constraint satisfaction, logic, probabilistic reasoning, planning. ([Russell and Norvig 2021](#russell-2021))
2. Wei et al., chain-of-thought prompting. ([Wei et al. 2022](#wei-2022))
3. Yao et al., Tree of Thoughts. ([Yao et al. 2023](#yao-2023))
4. Lightman et al., Let's Verify Step by Step. ([Lightman et al. 2024](#lightman-2024))
5. Snell et al., scaling test-time compute. ([Snell et al. 2024](#snell-2024))
6. DeepSeek-R1. ([Guo et al. 2025](#guo-2025))
7. Kambhampati, Stechly and Valmeekam, *(How) do reasoning models reason?*, a skeptical reading of what these results show. ([Kambhampati et al. 2025](#kambhampati-2025))
8. Liu et al. (2026), metacognition in LLMs. ([Liu et al. 2026](#liu-2026))
9. Sumers et al., *Cognitive Architectures for Language Agents*. ([Sumers et al. 2024](#sumers-2024))

Also: Kochenderfer, Wheeler and Wray, *Algorithms for Decision Making* ([Kochenderfer et al. 2022](#kochenderfer-2022)); Pearl, *Causality* ([Pearl 2009](#pearl-2009)); Sebastian Raschka, *Build a Reasoning Model (From Scratch)* (2026), for the engineering side. ([Raschka 2026](#raschka-2026))

## Further reading


- [Cui et al. 2026](/sources/c0787e6b002b3193a564d0d985b75f62.bin), *Measuring the Unmeasurable*
- [Lu et al. 2024](/sources/8d24ac43f69499f7108a7c2837faa72f.bin), *Are Emergent Abilities in Large Language Models just In-Context Learning?* ([arXiv:2309.01809](https://arxiv.org/abs/2309.01809))
- [Zhou et al. 2026](/sources/76e02efd0fb2f02796388644a91327d0.bin), *General scales unlock AI evaluation with explanatory and predictive power* ([doi:10.1038/s41586-026-10303-2](https://doi.org/10.1038/s41586-026-10303-2))
- [Hamilton et al. 2024](/sources/37affd9279cab197f5ec9c63c8af2c8e.bin), *Is neuro-symbolic AI meeting its promises in natural language processing? A structured review* ([doi:10.3233/SW-223228](https://doi.org/10.3233/SW-223228))
- [Gao et al. 2025](/sources/d3f64fccb6acf62b35b4e70d7e0e588b.bin), *Synergizing RAG and Reasoning: A Systematic Review* ([arXiv:2504.15909](https://arxiv.org/abs/2504.15909))
- [Davidson and Sternberg 2003](/sources/86bdc5d428ebe1e2aa85e1413940ba8f.bin), *The Psychology of Problem Solving*
- [Kearns 2025](/sources/b905bdbeb5794014d45a8888fc9b85bd.bin), *Quantifying construct validity in large language model evaluations* ([arXiv:2602.15532](https://arxiv.org/abs/2602.15532))
- [Mohsin et al. 2025](/sources/52ba2872a178acfd074f7a58fbc37efa.bin), *On the Fundamental Limits of LLMs at Scale* ([arXiv:2511.12869](https://arxiv.org/abs/2511.12869))
- [Baddeley et al. 2020](/sources/b130452e34ab0be753e894e35327f6af.bin), *Memory*
- [Binz et al. 2025](/sources/0207741285ce650aba6d4b4eff6e8350.bin), *A foundation model to predict and capture human cognition* ([doi:10.1038/s41586-025-09215-4](https://doi.org/10.1038/s41586-025-09215-4))
- *Reasoning and Agency in Contemporary AI Research*, a ChatGPT Deep Research report
- [Fleming 2020](/sources/8d2c25f86959a22ceddaacca6e9c0c91.bin), *Awareness as inference in a higher-order state space* ([doi:10.1093/nc/niz020](https://doi.org/10.1093/nc/niz020))
- [Nobre and Gresch 2025](/sources/e3bc15ed61f3e0330df638a73650c7bf.bin), *How the brain shifts between external and internal attention* ([doi:10.1016/j.neuron.2025.06.013](https://doi.org/10.1016/j.neuron.2025.06.013))
- [Sandved-Smith et al. 2021](/sources/d6797164b8651f2bb59d8b26e9c8931a.bin), *Towards a computational phenomenology of mental action* ([doi:10.1093/nc/niab018](https://doi.org/10.1093/nc/niab018))
- [Schwieter and Wen 2022](/sources/ead1fef4c544e8e31cb255f2f93b0465.bin), *The Cambridge Handbook of Working Memory and Language* ([doi:10.1017/9781108955638](https://doi.org/10.1017/9781108955638))
- [Mahowald et al. 2024](/sources/d3e4e4f8abb1b5705082eb2c4c76ee17.bin), *Dissociating language and thought in large language models* ([doi:10.1016/j.tics.2024.01.011](https://doi.org/10.1016/j.tics.2024.01.011))
- [Zheng et al. 2025](/sources/36c71a2d45176db9f43db03d50458e9e.bin), *Stabilizing Reinforcement Learning with LLMs* ([arXiv:2512.01374](https://arxiv.org/abs/2512.01374))
- [Kahneman 2011](/sources/6b0f64ff483334496619f7f55334a949.bin), *Thinking, Fast and Slow*
- [Frensch and Funke 1995](/sources/fa071f1fee948fe9ce3ecbd3bafae933.bin), *Complex Problem Solving: The European Perspective*

## References


- <span id="abrami-2015"></span>Abrami, P. C., Bernard, R. M., Borokhovski, E., Waddington, D. I., Wade, C. A., & Persson, T. (2015). [Strategies for Teaching Students to Think Critically: A Meta-Analysis](https://doi.org/10.3102/0034654314551063). Review of Educational Research. [doi:10.3102/0034654314551063](https://doi.org/10.3102/0034654314551063).
- <span id="anthropic-2025"></span>Anthropic (2025). [Inverse scaling in test-time compute](https://alignment.anthropic.com/2025/inverse-scaling/). Alignment Science Blog.
- <span id="arc-prize-arc-agi-2"></span>ARC Prize. [ARC-AGI-2](https://arcprize.org/arc-agi/2).
- <span id="baron-2023"></span>Baron, J. (2023). [Thinking and Deciding](https://www.cambridge.org/highereducation/books/thinking-and-deciding/5EA7EBEACA950A41646043CBC4D04886) (5th ed.). Cambridge University Press.
- <span id="cobbe-2021"></span>Cobbe, K., Kosaraju, V., Bavarian, M., Chen, M., Jun, H., Kaiser, L., Plappert, M., Tworek, J., et al. (2021). [Training Verifiers to Solve Math Word Problems](https://arxiv.org/abs/2110.14168). [arXiv:2110.14168](https://arxiv.org/abs/2110.14168).
- <span id="dellibarda-varela-2025"></span>Dellibarda Varela, I., Romero-Sorozabal, P., Rocon, E., & Cebrian, M. (2025). [Rethinking the Illusion of Thinking](https://arxiv.org/abs/2507.01231). [arXiv:2507.01231](https://arxiv.org/abs/2507.01231). [PDF](/sources/86edf232a4144ab902dd5f19092c91ca.bin).
- <span id="evans-2013"></span>Evans, J. St. B. T., & Stanovich, K. E. (2013). [Dual-Process Theories of Higher Cognition: Advancing the Debate](https://pubmed.ncbi.nlm.nih.gov/26172965/). Perspectives on Psychological Science. [doi:10.1177/1745691612460685](https://doi.org/10.1177/1745691612460685).
- <span id="ferrer-2009"></span>Ferrer, E., O'Hare, E. D., & Bunge, S. A. (2009). [Fluid Reasoning and the Developing Brain](https://pmc.ncbi.nlm.nih.gov/articles/PMC2858618/). Frontiers in Neuroscience. [doi:10.3389/neuro.01.003.2009](https://doi.org/10.3389/neuro.01.003.2009).
- <span id="fleur-2021"></span>Fleur, D. S., Bredeweg, B., & van den Bos, W. (2021). [Metacognition: ideas and insights from neuro- and educational sciences](https://www.nature.com/articles/s41539-021-00089-5). npj Science of Learning. [doi:10.1038/s41539-021-00089-5](https://doi.org/10.1038/s41539-021-00089-5).
- <span id="gemechu-2025"></span>Gemechu, D., Ruiz-Dolz, R., Beyer, H., & Reed, C. (2025). [Natural Language Reasoning in Large Language Models: Analysis and Evaluation](https://aclanthology.org/2025.findings-acl.192/). Findings of ACL 2025.
- <span id="glazer-2024"></span>Glazer, E., Erdil, E., Besiroglu, T., et al. (2024). [FrontierMath: A Benchmark for Evaluating Advanced Mathematical Reasoning in AI](https://arxiv.org/abs/2411.04872). [arXiv:2411.04872](https://arxiv.org/abs/2411.04872).
- <span id="gu-2026"></span>Gu, R., Li, J., Wang, Y., et al. (2026). [Bridging the Detection-to-Abstention Gap in Reasoning Models under Insufficient Information](https://arxiv.org/abs/2605.28070). [arXiv:2605.28070](https://arxiv.org/abs/2605.28070).
- <span id="guo-2025"></span>Guo, D., Yang, D., Zhang, H., Song, J., Wang, P., Zhu, Q., et al. (2025). [DeepSeek-R1 incentivizes reasoning in LLMs through reinforcement learning](https://doi.org/10.1038/s41586-025-09422-z). Nature. [doi:10.1038/s41586-025-09422-z](https://doi.org/10.1038/s41586-025-09422-z).
- <span id="hao-2024"></span>Hao, S., Sukhbaatar, S., Su, D., Li, X., Hu, Z., Weston, J., & Tian, Y. (2024). [Training Large Language Models to Reason in a Continuous Latent Space](https://arxiv.org/abs/2412.06769). [arXiv:2412.06769](https://arxiv.org/abs/2412.06769).
- <span id="hariri-2026"></span>Hariri, M., Chen, W., Shahini, N., et al. (2026). [Test-Time Scaling in Reasoning LLMs: Inference Regimes, Evaluation, and Reproducibility](https://arxiv.org/abs/2608.04001). [arXiv:2608.04001](https://arxiv.org/abs/2608.04001).
- <span id="holyoak-2012a"></span>Holyoak, K. J. (2012a). [Analogy and Relational Reasoning](https://academic.oup.com/edited-volume/34559/chapter/293248246). In K. J. Holyoak & R. G. Morrison (Eds.), *The Oxford Handbook of Thinking and Reasoning*. Oxford University Press.
- <span id="holyoak-2012b"></span>Holyoak, K. J., & Morrison, R. G. (Eds.) (2012b). [The Oxford Handbook of Thinking and Reasoning](https://academic.oup.com/edited-volume/34559). Oxford University Press.
- <span id="johnson-laird-2006"></span>Johnson-Laird, P. N. (2006). [How We Reason](https://academic.oup.com/book/11984). Oxford University Press.
- <span id="johnson-laird-2010"></span>Johnson-Laird, P. N. (2010). [Mental models and human reasoning](https://pmc.ncbi.nlm.nih.gov/articles/PMC2972923/). Proceedings of the National Academy of Sciences. [doi:10.1073/pnas.1012933107](https://doi.org/10.1073/pnas.1012933107).
- <span id="kambhampati-2025"></span>Kambhampati, S., Stechly, K., & Valmeekam, K. (2025). [(How) Do reasoning models reason?](https://nyaspubs.onlinelibrary.wiley.com/doi/abs/10.1111/nyas.15339). Annals of the New York Academy of Sciences. [doi:10.1111/nyas.15339](https://doi.org/10.1111/nyas.15339).
- <span id="kochenderfer-2022"></span>Kochenderfer, M. J., Wheeler, T. A., & Wray, K. H. (2022). [Algorithms for Decision Making](https://mitpress.ublish.com/book/algorithms-for-decision-making). MIT Press.
- <span id="li-2025"></span>Li, Y., Zhang, W., Yang, Y., Huang, W.-C., Wu, Y., Luo, J., et al. (2025). [A Survey of RAG-Reasoning Systems in Large Language Models](https://aclanthology.org/2025.findings-emnlp.648/). Findings of EMNLP 2025.
- <span id="lightman-2024"></span>Lightman, H., Kosaraju, V., Burda, Y., Edwards, H., Baker, B., Lee, T., Leike, J., Schulman, J., Sutskever, I., & Cobbe, K. (2024). [Let's Verify Step by Step](https://proceedings.iclr.cc/paper_files/paper/2024/hash/aca97732e30bcf1303bc22ac3924fd16-Abstract-Conference.html). ICLR 2024.
- <span id="liu-2026"></span>Liu, G. K.-M., Gani, A., Lu, J., Thomas, J., Steyvers, M., & Cohan, A. (2026). [Metacognition in LLMs: Foundations, Progress, and Opportunities](https://arxiv.org/abs/2607.11881). [arXiv:2607.11881](https://arxiv.org/abs/2607.11881).
- <span id="mercier-2011"></span>Mercier, H., & Sperber, D. (2011). [Why do humans reason? Arguments for an argumentative theory](https://www.cambridge.org/core/journals/behavioral-and-brain-sciences/article/abs/why-do-humans-reason-arguments-for-an-argumentative-theory/53E3F3180014E80E8BE9FB7A2DD44049). Behavioral and Brain Sciences. [doi:10.1017/S0140525X10000968](https://doi.org/10.1017/S0140525X10000968).
- <span id="mercier-2017"></span>Mercier, H., & Sperber, D. (2017). *The Enigma of Reason*. Harvard University Press.
- <span id="nolte-2026"></span>Nolte, R., Pomarlan, M., Janssen, A., et al. (2026). [How metacognitive architectures remember their own thoughts: a systematic scoping review](https://doi.org/10.1007/s10462-026-11669-5). Artificial Intelligence Review 59:213. [doi:10.1007/s10462-026-11669-5](https://doi.org/10.1007/s10462-026-11669-5). [PDF](/sources/2af58406e13e42072bca886ec3caf534.bin).
- <span id="oaksford-2007"></span>Oaksford, M., & Chater, N. (2007). [Bayesian Rationality: The Probabilistic Approach to Human Reasoning](https://academic.oup.com/book/4597). Oxford University Press.
- <span id="openai-2024"></span>OpenAI (2024). [Learning to reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/).
- <span id="pearl-2009"></span>Pearl, J. (2009). [Causality: Models, Reasoning, and Inference](https://www.cambridge.org/core/books/causality/B0046844FAE10CBF274D4ACBDAEB5F5B) (2nd ed.). Cambridge University Press.
- <span id="phan-2025"></span>Phan, L., Gatti, A., Han, Z., Li, N., et al. (2025). [Humanity's Last Exam](https://arxiv.org/abs/2501.14249). [arXiv:2501.14249](https://arxiv.org/abs/2501.14249).
- <span id="raschka-2026"></span>Raschka, S. (2026). *Build a Reasoning Model (From Scratch)*. Manning. [PDF](/sources/f3150de6e11ff0d18db1eae975db2f98.bin) (MEAP version 2, 2025).
- <span id="rodas-2024"></span>Rodas, J. A., Asimakopoulou, A. A., & Greene, C. M. (2024). [Can we enhance working memory? Bias and effectiveness in cognitive training studies](https://pubmed.ncbi.nlm.nih.gov/38366265/). Psychonomic Bulletin & Review. [doi:10.3758/s13423-024-02466-8](https://doi.org/10.3758/s13423-024-02466-8).
- <span id="russell-2021"></span>Russell, S., & Norvig, P. (2021). *Artificial Intelligence: A Modern Approach* (4th ed.). Pearson. [PDF](/sources/c85f4853f67516e521a455cdea6aeedc.bin).
- <span id="shojaee-2025"></span>Shojaee, P., Mirzadeh, I., Alizadeh, K., Horton, M., Bengio, S., & Farajtabar, M. (2025). *The Illusion of Thinking: Understanding the Strengths and Limitations of Reasoning Models via the Lens of Problem Complexity*. Apple. [PDF](/sources/a1b801eb54f7be4be97bca840d16bb64.bin).
- <span id="snell-2024"></span>Snell, C., Lee, J., Xu, K., & Kumar, A. (2024). [Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters](https://arxiv.org/abs/2408.03314). [arXiv:2408.03314](https://arxiv.org/abs/2408.03314).
- <span id="stanovich-2011"></span>Stanovich, K. E. (2011). [Rationality and the Reflective Mind](https://academic.oup.com/book/5930). Oxford University Press.
- <span id="stanovich-2023"></span>Stanovich, K. E., & Toplak, M. E. (2023). [Actively Open-Minded Thinking and Its Measurement](https://pmc.ncbi.nlm.nih.gov/articles/PMC9966223/). Journal of Intelligence. [doi:10.3390/jintelligence11020027](https://doi.org/10.3390/jintelligence11020027).
- <span id="stanovich-2000"></span>Stanovich, K. E., & West, R. F. (2000). [Individual differences in reasoning: Implications for the rationality debate?](https://www.cambridge.org/core/journals/behavioral-and-brain-sciences/article/individual-differences-in-reasoning-implications-for-the-rationality-debate/2906AEF620B36C10018DD291F790BE97). Behavioral and Brain Sciences. [doi:10.1017/S0140525X00003435](https://doi.org/10.1017/S0140525X00003435).
- <span id="stanovich-2016"></span>Stanovich, K. E., West, R. F., & Toplak, M. E. (2016). [The Rationality Quotient: Toward a Test of Rational Thinking](https://mitpress.mit.edu/9780262034845/the-rationality-quotient/). MIT Press.
- <span id="sumers-2024"></span>Sumers, T. R., Yao, S., Narasimhan, K., & Griffiths, T. L. (2024). [Cognitive Architectures for Language Agents](https://arxiv.org/abs/2309.02427). Transactions on Machine Learning Research. [arXiv:2309.02427](https://arxiv.org/abs/2309.02427). [PDF](/sources/979eab1fc41b7066edf51770802bf09d.bin).
- <span id="sun-2025"></span>Sun, H., Min, Y., Chen, Z., Zhao, W. X., & Wen, J.-R. (2025). [Challenging the Boundaries of Reasoning: An Olympiad-Level Math Benchmark for Large Language Models](https://arxiv.org/abs/2503.21380). [arXiv:2503.21380](https://arxiv.org/abs/2503.21380).
- <span id="turpin-2023"></span>Turpin, M., Michael, J., Perez, E., & Bowman, S. R. (2023). [Language Models Don't Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting](https://arxiv.org/abs/2305.04388). [arXiv:2305.04388](https://arxiv.org/abs/2305.04388).
- <span id="wang-2022"></span>Wang, X., Wei, J., Schuurmans, D., Le, Q., Chi, E., Narang, S., Chowdhery, A., & Zhou, D. (2022). [Self-Consistency Improves Chain of Thought Reasoning in Language Models](https://arxiv.org/abs/2203.11171). [arXiv:2203.11171](https://arxiv.org/abs/2203.11171).
- <span id="wei-2022"></span>Wei, J., Wang, X., Schuurmans, D., Bosma, M., Ichter, B., Xia, F., Chi, E., Le, Q., et al. (2022). [Chain-of-Thought Prompting Elicits Reasoning in Large Language Models](https://arxiv.org/abs/2201.11903). [arXiv:2201.11903](https://arxiv.org/abs/2201.11903).
- <span id="wilhelm-2005"></span>Wilhelm, O., & Engle, R. W. (Eds.) (2005). *Handbook of Understanding and Measuring Intelligence*. Sage. [PDF](/sources/2375228c6a7957a1808fc25b83be9a33.bin).
- <span id="yao-2022"></span>Yao, S., Zhao, J., Yu, D., Du, N., Shafran, I., Narasimhan, K., & Cao, Y. (2022). [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629). [arXiv:2210.03629](https://arxiv.org/abs/2210.03629).
- <span id="yao-2023"></span>Yao, S., Yu, D., Zhao, J., Shafran, I., Griffiths, T. L., Cao, Y., & Narasimhan, K. (2023). [Tree of Thoughts: Deliberate Problem Solving with Large Language Models](https://arxiv.org/abs/2305.10601). [arXiv:2305.10601](https://arxiv.org/abs/2305.10601).
