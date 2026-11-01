---
draft: false
toc: true
title: "Accounts of Dispositions"
description: "Three philosophical accounts of what it is to have a disposition, such as a glass's fragility, and how each reads the statement that a model can add numbers. The conditional account asks whether the glass would break under a given stimulus, the proportional account asks in what share of relevant cases it would break, and the potentiality account asks how easily it can break, whatever the trigger. The conditional account faces counterexamples: a fink gives or removes the disposition as the stimulus arrives, a mask prevents the breaking, and a mimic produces it without the disposition. Having a disposition is not a process with stages: a suppressed capability is still there but masked, while losing one means that the system has changed. Harding and Sharadin tie a model's capability to reliable success when it tries. The author also looks at attempts, but instead of a yes-or-no verdict reports a response profile, which shows how the probability of success changes across task conditions."
weight: "30"
linkTitle: "Accounts of Dispositions"
---

What makes "this glass is fragile" true even if nobody ever drops it? Philosophers disagree about whether the answer requires a particular stimulus (conditions), how to handle exceptions and what makes one object more fragile than another. ([Choi and Fara 2022](#choi-2022), §§1.1-1.5)

## Three accounts of dispositions


These three accounts illustrate different answers. The comparison uses the same glass throughout.

| Account | How it reads "this glass is fragile" | What the account needs to specify |
| --- | --- | --- |
| Simple conditional analysis | If the glass were struck, it would break. ([Choi and Fara 2022](#choi-2022), §1.2) | Which strike and which background conditions? Protective packing could prevent breakage. |
| Proportion of relevant cases | The glass would break in a sufficiently large proportion of the relevant cases in which it is struck. ([Manley and Wasserman 2008](#manley-2008)) | Which cases count, how much weight does each get, and what proportion is enough? |
| Potentiality | The glass can break easily enough to count as fragile. Breaking identifies the potentiality, so we need no single trigger common to impacts, twisting and thermal shock. ([Vetter 2015](#vetter-2015), ch. 3) | How much potential for breaking counts as fragility in this context? Even a steel beam can break. |

The difference is easiest to see when an object can break in several ways. The conditional account begins with a specified trigger. The proportional account asks how often breaking would occur across relevant cases with that trigger. The potentiality account starts with breaking itself and allows the trigger to vary. ([Choi and Fara 2022](#choi-2022), §§1.2-1.5)

## The simple conditional analysis


One proposed analysis translates an ascription into a counterfactual. ([Choi and Fara 2022](#choi-2022), §1.2)

> **Simple Conditional Analysis (SCA).** An object is disposed to \(M\) when \(C\) if and only if it would \(M\) if \(C\) were the case.

Ryle, Goodman, and Quine held versions of it. ([Ryle 1949](#ryle-1949); [Choi and Fara 2022](#choi-2022))

## Proportion of relevant cases


Manley and Wasserman use stimulus cases specified finely enough to settle what would happen (or to fix an objective single-case chance). ([Manley and Wasserman 2007](#manley-2007); [Manley and Wasserman 2008](#manley-2008)) One glass is more fragile than another if it breaks across a larger share of relevant cases. The hard part is deciding which impacts belong in the reference class and how to weight them: a test dominated by sledgehammer blows makes delicate crystal and thick glass look equally fragile. ([Choi and Fara 2022](#choi-2022), §1.4)

For language-model systems, both across-case variation and single-case chance matter at once. Even with one input, prompt, configuration and starting state held fixed, repeated runs can vary because of stochastic decoding or unrecorded serving differences. An evaluation therefore estimates both a single-case success probability across repeated runs of one input and how that probability changes across varied cases, and when a requirement covers an entire sequence of operations, it asks for the [joint outcome of the series]({{< ref "ai/props/concepts/is-reliability-a-disposition" >}}) rather than cases taken one at a time.

## Potentiality


Vetter identifies a disposition by its manifestation and treats potentiality as a matter of degree. ([Vetter 2015](#vetter-2015), ch. 3) A glass can break from impact or thermal shock. A steel beam can also break, so the mere possibility of breaking leaves open whether either object counts as fragile. The context sets how much potential for breaking is enough. ([Vetter 2015](#vetter-2015), ch. 3)

## Conventional and canonical dispositions


An ordinary word such as *fragile* leaves the circumstances and the change implicit. Philosophers call this a **conventional** description. A **canonical** description makes both explicit, as in "disposed to break when struck." Translating between them already involves a choice. Does "fragile" cover twisting as well as striking? ([Choi and Fara 2022](#choi-2022), §1.1)

## Three kinds of counterexample


The following objections concern the simple conditional analysis. Each separates having a disposition from what would happen if the stimulus occurred. ([Choi and Fara 2022](#choi-2022), §1.2)

| Case | Story | What goes wrong |
| --- | --- | --- |
| **Fink** (Martin) | A device makes a dead wire live just before a conductor touches it. | The wire would conduct if touched because the test itself would change the wire. ([Choi and Fara 2022](#choi-2022), §1.2) |
| **Mask** (Johnston, Bird) | Packing protects a fragile glass from an impact. | The packing can prevent breakage while leaving the glass fragile. ([Choi and Fara 2022](#choi-2022), §1.2) |
| **Mimic** (Lewis and others) | A styrofoam dish makes a sound when struck. The Hater of Styrofoam hears it and tears the dish apart. | The dish would break if struck, yet the breakage tells us about the person's intervention. ([Choi and Fara 2022](#choi-2022), §1.2) |

The examples and their attribution come from the [overview of objections to the conditional analysis]({{< ref "ai/props/input/sep-2022-dispositions" >}}). Philosophers disagree about whether specifying the circumstances more precisely resolves these cases. ([Choi and Fara 2022](#choi-2022), §§1.2-1.3)

## The speaker's conditions


Introduce the person making the ascription. Anna says:

> This glass is fragile.

She probably means: if struck with an ordinary force, in ordinary circumstances, it would break. She does not mean: in absolutely any circumstances, if struck, it would break. If someone wraps the glass in foam, no problem with fragility has been found. We have moved outside the conditions Anna had in mind.

The same works for the mimic. What Anna would mean by "disposed to break when struck" is closer to:

\[\text{strike} \rightarrow \text{the dish's structure fails} \rightarrow \text{break}\]

The Hater case follows a different path:

\[\text{strike} \rightarrow \text{sound} \rightarrow \text{Hater tears the dish}\]

The end state is the same, but it is not the manifestation Anna was talking about.

The strategy of making the stimulus and manifestation more specific can be written as follows. ([Choi and Fara 2022](#choi-2022), §1.3)

\[\text{"}x\text{ is disposed to }M\text{ when }C\text{"} \quad\longrightarrow\quad \text{"}x\text{ is disposed to }M^*\text{ when }C^*\text{"}\]

- \(C^*\) adds background conditions: *struck under ordinary conditions, without a masker*.
- \(M^*\) says how the manifestation must come about: *breaks through the object's own physical response to the strike*.

One response is to specify that the object breaks through its ordinary physical response to an impact. Another is to include the absence of protective packing in the stimulus. The glass can remain fragile even if the more specific claim about breaking while packed is false. ([Choi and Fara 2022](#choi-2022), §§1.3-1.4)

## The limit: how much may go into \(C^*\)?


Getting specific can go too far. Suppose:

\[C^* = \text{struck in conditions where nothing prevents it from breaking}\]

Then the analysis says that the glass is fragile if, struck in conditions where it would break, it would break. That is empty. The counterexamples have been excluded by definition. The SEP raises the same worry about *ceteris paribus* clauses: if "normal conditions" means "unless something prevents the manifestation", the analysis is vacuous. ([Choi and Fara 2022](#choi-2022))

So the question underneath the counterexamples is not whether SCA survives them, but:

> **Who determines what counts as \(C\) and \(M\), and how precisely must they be specified?**

With a conventional word like *fragile* it is plausible that the speaker leaves many conditions implicit. With an explicit canonical phrase, the theorist has to explain why hidden conditions are allowed, and whether they belong to the meaning or are added afterwards to save the analysis.

## Where the literature puts context


| Where context does its work              | Authors                      | Idea                                                                                                                                                                                                                                  |
| ---------------------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The speaker and the context of utterance | Fara, Choi, Aimar            | A habitual statement such as "John smokes" allows exceptions. The context also helps determine which possibilities are relevant. ([Choi and Fara 2022](#choi-2022); [Aimar 2019](#aimar-2019))                                  |
| Implicit qualifications of \(C\) and \(M\)   | Lewis, Gundersen, Steinberg  | The speaker may assume that other conditions stay the same or that the outcome comes about in a particular way. ([Choi and Fara 2022](#choi-2022))                                                                                 |
| The degree or threshold                  | Manley and Wasserman, Vetter | Context sets what proportion of relevant cases is enough ([Manley and Wasserman 2007](#manley-2007); [Manley and Wasserman 2008](#manley-2008)), or how much potentiality counts as "fragile" ([Vetter 2015](#vetter-2015)). |

Aimar distinguishes what a sentence means from what property, if any, makes it true. ([Aimar 2019](#aimar-2019)) Context fixes the **modal base**, the possibilities that count and the features held fixed across them. The manifestation might need a more precise description, such as *breaking easily*. ([Aimar 2019](#aimar-2019))

Ryle treats disposition statements as licenses to draw inferences about what would happen in different circumstances. ([Ryle 1949](#ryle-1949)) That reading leaves open whether the statement names a hidden property. ([Ryle 1949](#ryle-1949); [SEP: Gilbert Ryle](#sep-ryle))

## Having a disposition has no stages


The counterexamples above separate having a disposition from what would happen if the stimulus occurred. Having is the second of the [four things we keep apart]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}#four-things-to-keep-apart), where it is called *possession*, and it differs in kind from the other three.

**Having a disposition is neither an event nor a process.** For Ryle, a thing that possesses a dispositional property is liable to change, or to be in some state, once a certain condition is realised, and possessing the property is distinct from undergoing that change or being in that state. ([Ryle 1949](#ryle-1949), ch. II) A dispositional statement, he says, narrates no incident. ([Ryle 1949](#ryle-1949), ch. V) Voudouris and colleagues make the point with a wine glass, which is fragile because of what it would do if struck and not because it is breaking now, and they describe a disposition as a potentiality that may never be fully actualised. ([Voudouris et al. 2026](#voudouris-2026), §2.1) Nothing goes on in a glass while it is fragile, so there is nothing for a stage to be a stage of. When the ascription note calls possession a standing state, it means a property that holds over a period and has no course.

**A disposition can be gained and lost, and that is a change in its bearer (subject).** Ryle accepts dispositional statements with a tense, such as that a man was a smoker for a year or that a piece of rubber began to lose its elasticity. ([Ryle 1949](#ryle-1949), ch. V) The fink cases depend on the same possibility: the conditions under which an object acquires or loses a disposition can coincide with its stimulus, as when a device makes a dead wire live at the moment it is touched. ([Choi and Fara 2022](#choi-2022), §1.2) The entry sets the mask against this, since the packing prevents the breaking by blocking the process that leads from the strike to the break and leaves the disposition in place. ([Choi and Fara 2022](#choi-2022), §1.2) Two things can therefore happen around a disposition. The bearer changes, and the disposition is gained or lost. The conditions change, and the disposition is manifested, masked or mimicked while the bearer has it throughout. Neither is a stage of having it.

**For an AI system the bearer is a configuration, so gaining and losing are comparisons between two bearers.** Harding and Sharadin call their approach to individuating a model synchronic: fine-tuning changes the model under evaluation, so there is one model before tuning and another after it. ([Harding and Sharadin 2024](#harding-2024), §5.2.2) Voudouris and colleagues classify a change to the weights, the tools, the system prompt or the filters as an intervention on the system, apart from variation of the context. ([Voudouris et al. 2026](#voudouris-2026), §2.3) Harding and Sharadin then compare the two models after tuning on human preferences, and give reasons to think that such tuning leaves the underlying capabilities in place and changes how often the model tries, which makes a capability harder to elicit. ([Harding and Sharadin 2024](#harding-2024), §5.2.2) They read examples placed in the prompt as a prompting strategy that gets the model to try the task, and a prompting strategy is a background condition. ([Harding and Sharadin 2024](#harding-2024), §§2.3, 5.2.1) On that reading a model that succeeds after seeing examples has not gained a capability during the conversation. Ordinary speech treats a product as one continuing thing and says that it gained or lost an ability with a release. The two ways of speaking fix the same date, as [revisiting or retiring a claim]({{< ref "ai/props/claims/the-life-of-a-claim-about-ai-system-behavior" >}}#revisit-or-retire) explains.

Several common expressions sound as if a capability passed through stages. The sorting below is ours.

| What is said | What it reports | Where it is treated |
| --- | --- | --- |
| "The capability showed itself on this run." | A manifestation, which is an event | [Describing one occasion]({{< ref "ai/props/claims/describing-one-occasion-of-ai-system-behavior" >}}) |
| "The capability is latent." | Having without manifesting, during which nothing happens | This section |
| "The filter suppresses the capability." | A mask: the conditions block the manifestation | [Masks and the system boundary](#examples-of-interference-and-misleading-success) |
| "The model lost the capability after fine-tuning." | A change of bearer | Two bearers, compared |
| "The capability is getting stronger." | A difference of degree between bearers or between conditions | [Proportion of relevant cases](#proportion-of-relevant-cases) |
| "The capability emerged in testing." | A change in what we know | [The life of a claim]({{< ref "ai/props/claims/the-life-of-a-claim-about-ai-system-behavior" >}}) |
| "The assistant needs this capability by launch." | A want | [Setting targets]({{< ref "ai/props/claims/setting-targets-for-ai-system-behavior" >}}) |

**What has stages lies elsewhere.** An occasion runs from an input to an outcome, a claim has a life from its statement to its retirement, and a target moves from a want to a commitment. A diagram of the life cycle of a capability is a diagram of one of these, or of a series of bearers such as training checkpoints and releases.

Stored memory can fall on either side. By the [fixed-point rule]({{< ref "ai/props/claims/ascribing-dispositions-to-ai-systems" >}}#subject), state that stays fixed across the use a claim is about belongs to the bearer, and state that varies within that use is a condition to which the bearer responds.

## Applying the accounts to an LLM


What could "the model can add" mean? These are illustrative readings of the same sentence.

- **Conditional.** Which prompt, tools and other conditions (the stimulus) are assumed when we say the model would give the correct sum?
- **Proportional.** Across which pairs of numbers and prompt formats should it succeed, and how often is enough?
- **Potentiality.** Which performance counts as adding, and how readily can the system produce it across different ways of asking?

### Conditional accounts of machine capabilities


Harding and Sharadin propose that a model has a capability if it would reliably succeed at the task when it "tries." ([Harding and Sharadin 2024](#harding-2024)) Their account explains what trying could mean for an LLM and how to compare models fairly. ([Harding and Sharadin 2024](#harding-2024))

The **Conditional Analysis of Model Abilities** (CAMA) makes two qualifications. First, fix what counts as an instance of the task and what success means for each instance. Then ask whether there is some set of background conditions under which the model succeeds reliably across cases when it attempts the task. For a claim about deployment, restrict those conditions to ones available in use. A prompt that works in the lab might never be available to a customer. ([Harding and Sharadin 2024](#harding-2024), §§2.2-2.4, 4.1, 5.1)

An **attempt** is an interpretation of what best explains the output. It carries no assumption of conscious intention. The model can attempt addition and get the sum wrong. It can also give the correct sum while following an instruction to repeat a particular number. ([Harding and Sharadin 2024](#harding-2024), §§3.3, 4.1-4.2)

#### What would distinguish the explanations?


Suppose we ask the model to return 57 whatever the question and then ask for \(23 + 34\). It returns 57. Here are predictions from two explanations of that answer, adapted from the paper. ([Harding and Sharadin 2024](#harding-2024), §§3.3, 4.2)

| Change one thing at a time | If it adds correctly | If it copies the requested number |
| --- | ---: | ---: |
| Original case | 57 | 57 |
| Change 23 to 24 | 58 | 57 |
| Keep the sum and change the instruction to request 61 | 57 | 61 |
| Keep both numbers and rephrase the question | 57 | 57 |

Changing an operand or the requested number separates the predictions. Rephrasing checks stability but leaves both explanations available. Even if the outputs follow the addition column, these comparisons alone cannot distinguish calculation from a lookup table covering all the tested sums.

The authors propose specifying the test for attempts in advance, applying it independently of whether the answer is correct, and assessing success among the attempts under each set of conditions. They warn that this gives weak evidence about the full task if attempts cover only a narrow subset. Their behavioral test is one proposal, and some explanations may require evidence about the model's internal processes. ([Harding and Sharadin 2024](#harding-2024), §§4.2, 5.1)

**Our use of the proposal.** We keep two moves from CAMA and depart on a third. First, we ask "What else would produce the same apparent success?" before attributing a capability. Second, where refusals or unparseable outputs can be identified apart from correctness, we track [attempt rates alongside success given an attempt]({{< ref "ai/props/measurement/measuring-dispositions" >}}#attempts-successful-execution-and-product-outcomes), while evaluating products across all eligible cases. Third, instead of compressing behavior into a yes-or-no capability verdict whenever the model succeeds "reliably" under *some* favorable background prompt, we report how attempt and success probabilities vary across declared conditions in a [response profile]({{< ref "ai/props/concepts/conceptualizing-profiles-of-ai-system-behavior" >}}) and leave acceptable failure thresholds over actual operating conditions to an explicit [reliability requirement]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#where-a-reliability-claim-departs-from-a-capability-ascription).

### Examples of interference and misleading success


- **Implicit conditions.** Which prompt format, which sampling settings, with or without tools, with or without a system prompt. A different evaluator may have different conditions in mind.
- **Masks.** Whether something counts as an external mask or part of the bearer's own failure depends on the system boundary. An output filter that suppresses a base model's right answer masks the model's capability, just as protective packing masks a glass's fragility. ([Voudouris et al. 2026](#voudouris-2026), §5.1; [Fara 2008](#fara-2008)) When the bearer (subject) under test is the deployed product, that filter sits inside the boundary and the missing answer counts directly against what users receive.
- **Mimics.** A memorized answer can satisfy a scoring rule. If the claim is that the model applied an addition procedure, recall can mimic that procedure. If the claim is only that the product returned the right sum, the same response counts as success. The distinction also applies to benchmark cues. ([Chizhov et al. 2025](#chizhov-2025))
- **Finks.** Suppose a test harness replaces the model's weights with a different checkpoint whenever a test begins. If the switch gives the system an ability it previously lacked, the test has changed the property we set out to assess. A model that merely responds differently to an evaluation prompt could have the same disposition throughout. Its sensitivity to the prompt may be part of what we need to measure.
- **Vacuity.** "The model can reason, under conditions where it reasons correctly" is the LLM version of the empty \(C^*\). Conditions have to be fixed before looking at results.

Once we specify what we mean by "can add," a separate question remains. Does our test measure that ability? See [accounts of construct validity]({{< ref "ai/props/measurement/accounts-of-construct-validity" >}}).

## Reading on dispositions


From easiest to most demanding:

1. A short introduction to what philosophers agree on and where analyses of dispositions diverge. ([Friend and Kimpton-Nye 2023](#friend-2023), §2.1.1)
2. Conditional analyses, the distinction between dispositional and categorical properties, and dispositions as causes. ([Mumford 1998](#mumford-1998))
3. The [overview of dispositions]({{< ref "ai/props/input/sep-2022-dispositions" >}}) examines the conditional analysis and objections to it. ([Choi and Fara 2022](#choi-2022))
4. Neil E. Williams, *The Powers Metaphysic* (2019), which argues for a powers-based metaphysics. ([Williams 2019](#williams-2019)) Alexander Bird, *Nature's Metaphysics*, a defense of dispositional essentialism. ([Bird 2007](#bird-2007))
5. Barbara Vetter, *Potentiality: From Dispositions to Modality*, dispositions as what an object *can* do. ([Vetter 2015](#vetter-2015)) George Molnar, *Powers*. ([Molnar 2003](#molnar-2003))

## Further reading


- [Dellibarda Varela et al. 2025](/sources/86edf232a4144ab902dd5f19092c91ca.bin), *Rethinking the Illusion of Thinking* ([arXiv:2507.01231](https://arxiv.org/abs/2507.01231))
- [Lu et al. 2024](/sources/8d24ac43f69499f7108a7c2837faa72f.bin), *Are Emergent Abilities in Large Language Models just In-Context Learning?* ([arXiv:2309.01809](https://arxiv.org/abs/2309.01809))

## References


- <span id="aimar-2019"></span>Aimar, S. (2019). [Disposition ascriptions](https://doi.org/10.1007/s11098-018-1084-9). Philosophical Studies, 176. [doi:10.1007/s11098-018-1084-9](https://doi.org/10.1007/s11098-018-1084-9). [PDF](/sources/666e59fd95c8b7ae1add31356724b4ff.bin).
- <span id="bird-2007"></span>Bird, A. (2007). [Nature's Metaphysics](https://academic.oup.com/book/8067). Oxford University Press.
- <span id="chizhov-2025"></span>Chizhov, P., Nee, M., Langlais, P.-C., & Yamshchikov, I. P. (2025). [What the HellaSwag? On the Validity of Common-Sense Reasoning Benchmarks](https://arxiv.org/abs/2504.07825). [arXiv:2504.07825](https://arxiv.org/abs/2504.07825). [PDF](/sources/0d0f57129a2ce4bb6104c39c80966d31.bin).
- <span id="choi-2022"></span>Choi, S., & Fara, M. (2022). [Dispositions](https://plato.stanford.edu/archives/spr2022/entries/dispositions/). Stanford Encyclopedia of Philosophy, Spring 2022 edition. [Saved copy]({{< ref "ai/props/input/sep-2022-dispositions" >}}).
- <span id="fara-2008"></span>Fara, M. (2008). [Masked Abilities and Compatibilism](https://doi.org/10.1093/mind/fzn078). Mind, 117, 843-865. [doi:10.1093/mind/fzn078](https://doi.org/10.1093/mind/fzn078). [PDF](/sources/c5602312a61902fe78efa5237ab91ac9.bin).
- <span id="friend-2023"></span>Friend, T., & Kimpton-Nye, S. (2023). [Dispositions and Powers](https://www.cambridge.org/core/elements/dispositions-and-powers/B5E3BD78798365332743236ED9913C34). Cambridge University Press. [doi:10.1017/9781009118910](https://doi.org/10.1017/9781009118910).
- <span id="harding-2024"></span>Harding, J., & Sharadin, N. (2024). [What is it for a Machine Learning Model to Have a Capability?](https://arxiv.org/abs/2405.08989). [Harding and Sharadin 2024](/sources/551b0d581f7bef7189f61c63ef841669.bin) ([arXiv:2405.08989](https://arxiv.org/abs/2405.08989)). [doi:10.1086/732153](https://doi.org/10.1086/732153).
- <span id="manley-2007"></span>Manley, D., & Wasserman, R. (2007). [A Gradable Approach to Dispositions](https://academic.oup.com/pq/article-abstract/57/226/68/1557696). The Philosophical Quarterly, 57, 68-75. [doi:10.1111/j.1467-9213.2007.469.x](https://doi.org/10.1111/j.1467-9213.2007.469.x). [PDF](/sources/951bb08b95beab881df30026f6b58a4c.bin).
- <span id="manley-2008"></span>Manley, D., & Wasserman, R. (2008). [On Linking Dispositions and Conditionals](https://academic.oup.com/mind/article-abstract/117/465/59/1210809). Mind, 117, 59-84. [doi:10.1093/mind/fzn003](https://doi.org/10.1093/mind/fzn003).
- <span id="molnar-2003"></span>Molnar, G. (2003). [Powers](https://academic.oup.com/book/1620). Oxford University Press.
- <span id="mumford-1998"></span>Mumford, S. (1998). [Dispositions](https://academic.oup.com/book/5754). Oxford University Press.
- <span id="ryle-1949"></span>Ryle, G. (1949). The Concept of Mind. 60th anniversary edition (2009), with a critical commentary by J. Tanney. [PDF](/sources/e858a20fa17c7e6da53dd7da8794c973.bin).
- <span id="sep-ryle"></span>Stanford Encyclopedia of Philosophy. [Gilbert Ryle](https://plato.stanford.edu/entries/ryle/).
- <span id="vetter-2015"></span>Vetter, B. (2015). [Potentiality: From Dispositions to Modality](https://academic.oup.com/book/26364). Oxford University Press. [doi:10.1093/acprof:oso/9780198714316.001.0001](https://doi.org/10.1093/acprof:oso/9780198714316.001.0001).
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9). Preprint: [arXiv:2603.00063](https://arxiv.org/abs/2603.00063). [PDF](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin).
- <span id="williams-2019"></span>Williams, N. E. (2019). [The Powers Metaphysic](https://academic.oup.com/book/35233). Oxford University Press.
