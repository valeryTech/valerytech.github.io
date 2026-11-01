---
draft: false
toc: true
title: "How Behavioral Concepts Develop from Use"
aliases:
  - "/ai/props/how-our-understanding-of-ai-systems-develops/"
description: "Why our account of an AI system remains partial and fallible throughout its life, and how behavioral concepts earn their place and get revised through use. A Wallet expense-total example separates lacking an answer to a known question, overlooking a question, and holding an inadequate concept such as treating derived totals as literal extraction. Behavioral distinctions and evaluation dimensions are justified backward from what downstream steps and users depend on and corrected forward from surprises in real use, while keeping the observations that suggested a revised concept separate from the fresh cases that test it."
weight: "40"
linkTitle: "Concepts from Use"
---

When we develop an AI system, we also develop our understanding of it. We investigate what it can do, under which conditions it can do it, what affects its behavior and how far we can rely on it for a particular purpose.

Suppose we are building [Wallet]({{< ref "ai/product/operating-model/solution-utility-ladder" >}}#wallet-example), an application that lets people describe an expense in their own words, review a draft transaction and confirm it. We want to reduce the effort of recording expenses. One of our first questions seems straightforward. How accurately does Wallet extract the amount?

A user writes "Lunch 18.50 and 3 tip." Wallet drafts a transaction for 18.50. It has copied an amount from the description exactly. Has it done the job?

To answer, we have to decide what we mean by *extracting the amount*, what the user meant by the two numbers and what Wallet should do when there is more than one plausible reading. We may have built a working prototype and an evaluation before we realize that we have left these questions open.

**How do we develop enough understanding of an AI system to make decisions about it while we are still building and using it?**

## The postulate


**Our understanding of an AI system is partial and fallible throughout its life.** We take this as a working assumption about our knowledge. It leaves open how predictable a particular behavior is and how much we can establish about it.

We bring domain knowledge, experience with similar systems, results from earlier experiments and sometimes guarantees that follow from the design. We also bring assumptions and hypotheses. We may have good grounds for a claim about one version of the system and little reason to extend it to the next. We may even be mistaken about which of our beliefs we have established.

*Incompleteness* and *fallibility* describe different problems. We can accurately describe how Wallet handles expenses with one stated amount and know very little about expenses with several. Our account is incomplete. If we conclude that the first amount in a description is always the total, our account is wrong. We could make that mistake even after reading thousands of drafts if all of them happened to follow that convention.

Experience can give us greater confidence in a particular claim while revealing how much else we have yet to investigate. The following example shows how that happens.

## Three levels of incomplete understanding

### 1. We lack an answer to a known question


For "Lunch 18.50" we expect 18.50 in the amount field. We want to know how often Wallet puts the correct amount in a draft. Suppose we assemble a set of clear expense descriptions, all of which happen to contain a single amount.

We can establish the expected amount for each description and compare it with the draft. We can repeat runs on the same descriptions to see how often the result changes. More observations can improve our estimate for this class of expense.

Looking back, we can state precisely which question we answered. How accurate is Wallet on clear descriptions with a single amount? At the time, we may have thought we were measuring accuracy on clear descriptions in general.

### 2. We haven't identified a relevant question


Suppose we review drafts in which users edited the amount. We find "Lunch 18.50 and 3 tip." The user changed 18.50 to 21.50. Until we saw that correction, it hadn't occurred to us to distinguish descriptions by the number of amounts they contain.

We can now ask how Wallet handles several amounts. Does it tend to copy the first one? Does the order matter? What happens when the user states the tip first? We can vary the wording and order to investigate these possibilities.

We could have kept running the original evaluation indefinitely without ever seeing this problem. Reviewing what people actually submitted gave us a reason to change how we select examples.

### 3. Our existing concepts are inadequate


Consider two descriptions with the same amounts in the same order. Suppose we have confirmed with the users what they meant in each case.

| Description | Relationship between the amounts | Expense total |
|---|---|---|
| "Lunch 18.50 and 3 tip" | The tip is additional. | 21.50 |
| "Lunch 18.50 including 3 tip" | The tip is part of the stated total. | 18.50 |

A system that always copies the first amount gets the second case right. A system that always adds the amounts gets the first one right. If we tested just these two cases, both systems would score 50%. The same score would conceal two different behaviors. Even a correct answer on either case leaves open whether the system distinguished the two relationships.

Adding a category called "multiple amounts" helps us find more cases. We still need to reconsider what we meant by *amount extraction*. In the first description the transaction total appears nowhere in the text. There is no 21.50 to extract.

We can now distinguish several things the product needs to do. It must identify the amounts, classify what each refers to, interpret how they relate and, when necessary, calculate a total. If the relationship is unclear, the product needs a rule for handling that uncertainty. These distinctions describe the task. Whether a particular model performs corresponding steps internally is a separate question.

The distinction changes what we build. In the [Wallet example about setting targets]({{< ref "ai/props/claims/setting-targets-for-ai-system-behavior" >}}#one-target-followed-from-a-want-to-a-commitment), the team decides to show the sum for an additional tip and mark the draft for review. We can ask the model to identify the relationship and have code perform the addition. We can then test the interpretation separately from the arithmetic. A correct calculation still gives the wrong expense if the model says an included tip is additional.

We can encounter these three levels in any order. At the first level we seek an answer. At the second we change the questions we ask. At the third we change the concepts we use to formulate those questions. The [three orders of not knowing]({{< ref "ai-engineering/teams-and-practice/understanding-that-we-do-not-understand" >}}#three-orders-of-not-knowing) address a related question. How can we recognize that we have a gap in our understanding?

## Concepts are justified by what uses them


Engineers in every field work with incomplete knowledge, yet language models let us put a component to work while we are still discovering which features of a task move its behavior. ([Voudouris et al. 2026](#voudouris-2026), §§2.3, 5.2) Teams can demonstrate a prototype before they can predict when its successes will recur, discover new requirements only once people use the product, and spend months refining a measure while treating their first conception of the property as settled. ([Clark and Watson 2019](#clark-2019); [Nahar et al. 2022](#nahar-2022), §§5.2, 8; [Shankar and Husain 2026](#shankar-2026), ch. 1)

That makes premature taxonomies as dangerous as missing ones. In our notes on design and evaluation, a behavioral concept or evaluation dimension earns its place only through what depends on it: a downstream software operation, a human reviewer's decision, or a user outcome.

- **Derive backward from need.** Ask what the consuming step assumes about its input and what happens if that assumption fails. A distinction that changes no design choice, failure diagnosis, or commitment carries justification debt.
- **Revise forward from use.** Because our initial framing of what use needs is itself a conjecture, real inputs and user corrections revise the concepts we started with -- just as seeing `"Lunch 18.50 and 3 tip"` beside `"Lunch 18.50 including 3 tip"` forced us to split literal extraction from relationship interpretation and arithmetic.

## Top down and bottom up


How much structure should we fix before inspecting outputs? Literature on measurement and inquiry pulls in two directions.

**Starting from a stated hypothesis.** Popper holds that observation is always guided by prior expectations, which we make testable by stating conjectures and trying to refute them. ([Popper 1959](#popper-1959), §§30, 85) Voudouris and colleagues require a theory of the disposition to specify which task demands to vary and which to hold constant, and Huyen recommends defining evaluation criteria before building the application. ([Huyen 2025](#huyen-2025), ch. 4; [Voudouris et al. 2026](#voudouris-2026), §2.3) Where a product relies on a known invariant -- such as never writing an unconfirmed expense -- stating and checking it upfront is straightforward.

**Starting from observed cases.** Glaser, Strauss, and Charmaz warn against forcing unfamiliar material into borrowed categories, using tentative *sensitizing concepts* to open inquiry while letting categories emerge from the data. ([Charmaz 2014](#charmaz-2014), ch. 2; [Glaser and Strauss 1967](#glaser-1967), ch. II) Shankar and Husain apply the same stance to AI evaluation by deriving failure modes from open coding of real traces. ([Shankar and Husain 2026](#shankar-2026), ch. 3)

We work bottom up when forming behavioral categories for unfamiliar tasks because locking first conjectures into test selection and judge rubrics hides the very cases that would refute them. At the same time, we hold initial requirements and consumer contracts as explicit hypotheses so surprises can register against them. ([Box et al. 2005](#box-2005), ch. 1; [Giray 2021](#giray-2021), §5.3.1)

One rule keeps concept revision honest: **the observations that suggested a concept are its origin, not its evidence.** The two lunch examples justify redrawing our task concepts and keeping regression cases, whereas establishing whether the revised system handles multi-amount descriptions requires [fixing the test in advance]({{< ref "ai/props/claims/the-life-of-a-claim-about-ai-system-behavior" >}}#fix-in-advance) on fresh cases. ([Lambert and Newman 2023](#lambert-2023), step 3) How much evidence is then enough to act depends on the commitment we plan to make; see [commitments, guarantees, and required evidence]({{< ref "ai/props/understanding/commitments-guarantees-and-evidence" >}}).

## Open questions


- How much do we need to specify before we can recognize that an observation challenges our expectations?
- How can we tell when revising a concept explains more cases and when we are fitting it to the examples we have already seen?
- What would give us reason to believe we have looked widely enough for behaviors our evaluation still overlooks?
- Which changes to the system or its use require us to reconsider an earlier commitment?

## References


- <span id="box-2005"></span>Box, G. E. P., Hunter, J. S., & Hunter, W. G. (2005). [Statistics for Experimenters: Design, Innovation, and Discovery](/sources/e2f5524265840c990c6c14404f1740dc.bin). Second edition, chapter 1. Wiley.
- <span id="charmaz-2014"></span>Charmaz, K. (2014). [Constructing Grounded Theory](/sources/13da3beb3d611915751782b45ab1faf8.bin). Second edition, chapter 2. SAGE.
- <span id="clark-2019"></span>Clark, L. A., & Watson, D. (2019). [Constructing Validity: New Developments in Creating Objective Measuring Instruments](https://doi.org/10.1037/pas0000626). Psychological Assessment, 31(12). [doi:10.1037/pas0000626](https://doi.org/10.1037/pas0000626). [PDF](/sources/7fc85943e4bd06680a1aaf4f357404b6.bin).
- <span id="giray-2021"></span>Giray, G. (2021). [A Software Engineering Perspective on Engineering Machine Learning Systems: State of the Art and Challenges](https://arxiv.org/abs/2012.07919). Journal of Systems and Software. [arXiv:2012.07919](https://arxiv.org/abs/2012.07919). [PDF](/sources/0f5f7e0ddc49ede6bd33eed16dd26a26.bin).
- <span id="glaser-1967"></span>Glaser, B. G. and Strauss, A. L. (1967). [The Discovery of Grounded Theory: Strategies for Qualitative Research](/sources/9770487259f3f344ce2a0749d1c5599c.bin), chapter II. Aldine.
- <span id="huyen-2025"></span>Huyen, C. (2025). [AI Engineering: Building Applications with Foundation Models](/sources/faff32abd78cc0963d6a4a913c8c129e.bin), chapter 4. O'Reilly.
- <span id="lambert-2023"></span>Lambert, L. S., & Newman, D. A. (2023). [Construct Development and Validation in Three Practical Steps: Recommendations for Reviewers, Editors, and Authors](https://doi.org/10.1177/10944281221115374). Organizational Research Methods, 26(4). [doi:10.1177/10944281221115374](https://doi.org/10.1177/10944281221115374). [PDF](/sources/49b689d6cd563df789695944f06ff04c.bin).
- <span id="nahar-2022"></span>Nahar, N., Zhou, S., Lewis, G., & Kästner, C. (2022). [Collaboration Challenges in Building ML-Enabled Systems: Communication, Documentation, Engineering, and Process](https://arxiv.org/abs/2110.10234). ICSE 2022. [arXiv:2110.10234](https://arxiv.org/abs/2110.10234). [PDF](/sources/70096718a34b8c2286d814c4f243183f.bin).
- <span id="popper-1959"></span>Popper, K. (1959). [The Logic of Scientific Discovery](/sources/c68fa1c135c0f988c39d2624f0a61097.bin), sections 30 and 85. Routledge Classics edition (2002).
- <span id="shankar-2026"></span>Shankar, S. and Husain, H. (2026). Evals for AI Engineers, chapters 1 and 3. O'Reilly.
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
