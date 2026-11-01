---
draft: false
toc: true
title: "The Problem of Understanding AI System Behavior"
description: "What can prevent a team from establishing how its AI system behaves, even when it has automated evaluations and thousands of test cases. Voudouris et al. are used to show that a score can help predict average performance on similar problems but does not say why the system fails or what makes the test a measure of an ability. Ten problems, from deciding which properties to investigate to predicting behavior under untested conditions, are then shown in Wallet, a hypothetical product for recording expenses. A score of 95% for selecting the right payment account can hide what Wallet does when a user says an expense was paid with Visa and has two Visa cards. The next step depends on what is still uncertain: better estimates of current behavior will not settle a disagreement about what the system should do. The engineering organization's own ability to investigate and explain behavior is a separate subject, and a company can lack it without being aware of that."
linkTitle: "Understanding Behavior"
---
## What are we trying to understand?


When someone says that a model can reason, what should we expect it to do the next time we give it a problem? Would we expect it to solve a longer version, recognize the same problem in unfamiliar wording, or know when the information given is insufficient?

We could agree on every answer the model gave yesterday and disagree about all three predictions.

Voudouris and colleagues trace this difficulty to the way we talk about AI systems. Words such as *ability*, *skill*, *competence*, and *trait* often stand in for one another. A report can move from describing performance on a particular test to attributing a capability without explaining what that attribution commits us to. ([Voudouris et al. 2026](#voudouris-2026), §1)

{{< callout context="note" title="Excerpt from the introduction" icon="outline/info-circle" >}}
Technical reports on contemporary artificial intelligence systems are laden with claims about *capabilities* and *propensities* ([Achiam et al. 2023](#achiam-2023); [Anthropic 2025](#anthropic-2025); [The European Commission 2025](#european-commission-2025)). Developers and journalists celebrate the capability of large language models to code, write, and reason, while safety researchers warn about their propensity to deceive users, orchestrate cyberattacks, or develop biological or chemical weaponry. Yet despite their centrality to technical, regulatory, and public discourse, these terms remain nebulous. They are used interchangeably with skill, ability, competence, or trait, and are routinely conflated with observed performance on benchmark datasets.

This conceptual looseness has practical consequences. A standard capability evaluation might report a single accuracy score on a curated mathematics benchmark and treat it as a measurement of mathematical ability. But such a number does not tell us *why* the AI system fails: that is, whether errors arise from numerical complexity, multi-step reasoning, abstraction, representational limitations, or something else. Aggregate performance collapses heterogeneous sources of difficulty into a single statistic, obscuring the structure of the underlying property it is meant to capture.

We argue that this reflects a deeper mismatch between what is being measured and how measurement is conducted. Capability and propensity ascriptions support counterfactual claims about how a specified system would behave across a theoretically delimited set of contexts. They therefore cannot generally be adequately characterised by a single performance in one context or situation nor by an unstructured aggregate of performances. Following established work in the philosophy of machine learning ([Harding & Sharadin 2024](#harding-2024)), we call these counterfactual properties of AI systems *dispositions*. ([Voudouris et al. 2026](#voudouris-2026), §1)
{{< /callout >}}


On the authors' account, attributing a disposition means making a claim about how a specified system would behave across a range of situations, including some it has never encountered. That gives us a reason to ask which differences between situations we expect to affect its behavior. ([Voudouris et al. 2026](#voudouris-2026), §§1-2.1)

## Why is observed performance insufficient?

### What does 62.5% tell us about mathematical ability?


Suppose a model answers 62.5% of the problems on a mathematics benchmark correctly. Under suitable sampling assumptions, the score can help us predict its average performance on another sample of similar problems. Now suppose we want to know whether it will struggle with larger numbers, longer chains of reasoning, more abstract problems, or an unfamiliar way of writing the same problem. The percentage alone gives us no way to choose among those explanations. ([Voudouris et al. 2026](#voudouris-2026), §3)

### What does 62.5% tell us about a cup of tea?


In a thought experiment, the authors try to measure the temperature of tea with whatever indicators happen to be available. Several glass tubes contain different liquids, each with a single mark. There's also a piece of chocolate and two people willing to test the tea by touch. ([Voudouris et al. 2026](#voudouris-2026), §3)

Did the liquid in each tube rise above its mark? Did the chocolate melt? Did either person flinch? Five of the eight indicators respond. By this procedure, the tea has a temperature of 62.5%. ([Voudouris et al. 2026](#voudouris-2026), §3)

The count is correct. Hotter tea might even produce more positive responses. But replace a few tubes with ones marked at different heights and the percentage can change while the tea stays at exactly the same temperature. To interpret these readings as temperatures, we would need to establish how the indicators respond to temperature and calibrate them against a common scale. ([Voudouris et al. 2026](#voudouris-2026), §3)

The analogy has a limit. Percentage correct is a perfectly meaningful measure of success on a set of problems. The further question is **what makes it a measure of mathematical ability?** The answer depends on which demands the problems place on the system, how those demands vary, and why we think performance on them supports the predictions we want to make. See [what justifies a benchmark interpretation]({{< ref "ai/props/accounts-of-construct-validity" >}}).

## What does it mean to characterize a system's behavior?


Imagine two systems that both meet a criterion for multistep arithmetic on problems requiring up to four steps. We describe both as capable of multistep arithmetic. What would we learn by extending the test? The following is the authors' hypothetical example. ([Voudouris et al. 2026](#voudouris-2026), §2.2)

| What we try | System A | System B |
| --- | --- | --- |
| Problems requiring up to four steps | Meets the original criterion | Meets the original criterion |
| Five to ten steps | Retains high accuracy | Accuracy drops sharply after four steps |
| More than ten steps | Accuracy declines gradually | Already struggling at shorter lengths |
| Rephrasing the problems | Unspecified in the example | Highly sensitive to wording |

If we need a system for eight-step problems, the original capability claim leaves us unable to choose. Even after extending the test, we still don't know how A responds to rephrasing.

**Attributing a capability and measuring its degree, range, and robustness are different tasks.** The same distinction applies to propensities. Two assistants might both agree with a user's mistaken suggestion. One might do so only when the user expresses a strong preference. The other might agree in response to much weaker social cues. ([Voudouris et al. 2026](#voudouris-2026), §2.2)

The [measurement proposal]({{< ref "ai/props/measuring-dispositions" >}}) is to hold the system fixed, vary independently described features of the situation, and estimate how the probability of a behavior changes. That gives us predictions we can check on new cases. ([Voudouris et al. 2026](#voudouris-2026), §§5.1-5.6)

## What if we don't know which properties matter?


It sounds straightforward to vary the difficulty of an arithmetic problem until we have to construct a harder one. Should we use longer numbers? Require more steps? Introduce more carries? Give the instructions in less familiar language? Each choice expresses a hypothesis about what makes the problem difficult for this system. ([Voudouris et al. 2026](#voudouris-2026), §§2.3, 5.2-5.3, 5.6)

### When does a change in wording matter?


Consider two ways of asking the same question.

> What is 47 + 28?
>
> How much do you get if you add twenty-eight to forty-seven?

For a study of arithmetic, we might want to hold wording and numeral format constant so that we can isolate the effect of carrying. For a study of whether an assistant can interpret equivalent instructions, we might deliberately vary the wording. The role of a feature depends on the property we are trying to characterize. ([Voudouris et al. 2026](#voudouris-2026), §2.3)

Our pair of questions actually changes two things, the phrasing and the way the numbers are written. If the system answers only the first correctly, try "How much do you get if you add 28 to 47?" That comparison helps us separate the two explanations. Even a simple attempt to vary one feature can reveal another we hadn't thought to distinguish.

### Can we describe difficulty before seeing the answer?


Calling the problems a model fails "difficult" tells us which ones it missed. It gives us little guidance for writing a new problem on which we expect it to fail. Counting required carries gives us a prediction we can test. If the pattern disappears when we control for digit length, we have learned something about our original explanation. ([Voudouris et al. 2026](#voudouris-2026), §§2.3, 5.3-5.6)

The authors distinguish domains where we can already describe some task demands independently from those where even the choice of dimensions remains open. These are examples of their assessment of the available methods. ([Voudouris et al. 2026](#voudouris-2026), §2.3)

| Domain | What we might be able to specify |
| --- | --- |
| Arithmetic | Number of operations, digit length, and complexity of carrying |
| Formal languages and planning | Selected structural demands, such as the depth of a required plan |
| Programming, legal reasoning, and scientific problem solving | Some demands of a particular task, with only a partial account of what makes the work difficult |
| Artistic quality, philosophical insight, and research at the frontier of mathematics | No defensible single scale at present. A qualitative characterization may be more informative. |

The difficulty can precede the choice of metric. **We may still be trying to discover which differences between situations are worth measuring.** An initial explanation can be incomplete and still help us design the comparison that reveals what it missed. ([Voudouris et al. 2026](#voudouris-2026), §§2.3, 5.2-5.3)

In our own example, we might describe how an assistant handles objections to a philosophical argument. In one exchange it restates the objection accurately. In another it revises a premise but keeps a conclusion that depended on the original premise. We can preserve both exchanges and explain the difference while leaving open how to measure philosophical insight.

## Where can our understanding break down?


The following analysis of Wallet and the engineering organization is our application of the measurement questions to product work.

**Engineering an AI system requires knowledge of its actual and potential behavior. Establishing that knowledge is itself an engineering and scientific problem.** We can have difficulty deciding what to investigate, defining relevant properties, designing measurements, obtaining observations, interpreting evidence, and generalizing beyond observed cases. Each difficulty introduces uncertainty into subsequent engineering and product decisions.

Suppose Wallet selects the right account for 95% of the expenses in a test set. The team wants to know whether it should preselect an account when a user says "paid with Visa" and has two Visa cards.

Can we answer that question from the score? We might have measured accuracy precisely without ever checking what Wallet does when two accounts fit. We might also disagree about whether it should make a suggestion in that situation, even if we knew exactly how often it would be right.

### What are we trying to establish?


We use **behavioral characterization** for the work of establishing what a system does, under which conditions, how consistently, and with what limitations. The subject might be a model, a model with tools, or the entire product a user interacts with. The choice depends on the question.

Consider three claims about the same expense.

- **What happened?** Wallet displayed the user's personal Visa in the draft. The user changed it to their business Visa before saving.
- **What tends to happen?** When several accounts fit the description, Wallet tends to preselect the most frequently used one.
- **What would happen under different conditions?** If transaction history were unavailable, Wallet would leave the account blank more often.

A record of the interaction could establish the first claim. The second is a hypothesis about a pattern across cases. The third is a prediction we could test by repeating comparable cases with and without access to transaction history. If we record only the saved expense, we lose even the evidence that the user had to correct the draft.

The uncertainty that comes from incomplete knowledge is often called **epistemic uncertainty**. It helps to distinguish it from variation in behavior. Wallet could make the same choice every time while we remain unsure which rule it follows. It could also vary from run to run while we have a good estimate of how often it selects each account under specified conditions. More observations can improve that estimate without making the product more consistent.

### Ten problems in the Wallet example


The following is our working list of problems. They can arise together, in any order. The examples and numbers are hypothetical and use the [Wallet expense capture workflow]({{< ref "ai/product/evaluating-account-resolution-in-wallet" >}}).

| Problem | What we don't know or get wrong | How it could happen in Wallet |
| --- | --- | --- |
| **Conceptualization** | Which properties should we distinguish or investigate? | We study whether Wallet can identify a matching account. We overlook its tendency to guess when several accounts match. |
| **Specification** | What should the system do, and when? | We haven't decided when Wallet should ask for clarification, leave the field blank, or suggest a default. |
| **Operationalization** | How can we turn a concept into something we can observe or measure? | We want to study ambiguity but have no rule for deciding whether the information available to Wallet distinguishes one account from the others. |
| **Evaluation design** | Which cases, conditions, and comparisons would answer the question? | We test whether the selection matches the saved account. We never compare what happens when we add or remove the one detail that identifies the card. |
| **Observability** | Can we reconstruct what happened? | We don't record which accounts were available to the model or what the interface displayed before the user made a correction. |
| **Measurement** | How accurately and consistently do our instruments and evaluators record the behavior of interest? | The team agrees that asking is appropriate, but the evaluator marks every clarification request as a failure. |
| **Coverage** | Which relevant situations are missing or poorly represented? | Almost nobody in the test set has multiple accounts with similar names. |
| **Interpretation** | What conclusions does the evidence justify? | We take 95% overall accuracy as evidence that Wallet handles ambiguous descriptions well. |
| **Explanation** | What produced the behavior? | We don't know whether retrieval omitted an account, the model chose one, or the interface selected the first result. |
| **Prediction** | How will behavior change under conditions we haven't tested? | We tested users with two or three accounts. What will happen when a customer has twenty? |

A team can have automated evaluations, detailed dashboards, and thousands of test cases while still facing every one of these problems.

### What would resolve the uncertainty?


Suppose 950 of the 1,000 test cases identify a unique account and the remaining 50 are ambiguous. If we score only agreement with the account eventually saved, both of these results produce the reported 95%.

| Hypothetical result | Unique account | Ambiguous description | Overall |
| --- | ---: | ---: | ---: |
| A | 950/950 | 0/50 | 950/1,000 |
| B | 900/950 | 50/50 | 950/1,000 |

Splitting the score tells us where the mismatches occurred. We still have to decide what agreement means. A lucky guess can match the saved account. A clarification that prevents a mistake can count as a mismatch because Wallet initially selected nothing.

The next step depends on what we still need to establish.

- **If we disagree about desirable behavior**, examine the consequences with users. How costly is an extra question? How easy is it to overlook a wrong suggestion? More accurate estimates of the current behavior won't settle that trade-off.
- **If we can't identify ambiguous cases**, try a rule a reviewer can apply before seeing the output. Given the user's words, account records, and any explicit preferences, could two accounts still fit? Review disagreements to discover what the rule leaves unclear.
- **If we want to measure unsupported selections**, record whether Wallet preselects an account when several fit and no default is authorized. Also check whether it asks unnecessary questions when only one account fits. Otherwise, leaving every account blank could look like an improvement.
- **If we don't know what to change**, trace a failed case from the candidate accounts through the model's response to the displayed draft. If the model returned no selection and the interface filled the first account, changing the prompt would leave the interface rule in place.

See [choosing cases]({{< ref "ai-engineering/evaluation/framework-v2/cases-and-coverage" >}}), [checking an evaluator]({{< ref "ai-engineering/evaluation/framework-v2/evaluators-and-judgment" >}}), and [investigating a failed task]({{< ref "ai-engineering/causal-stack/debugging" >}}) for practical methods.

## What are the engineering and organizational consequences?


Suppose the team responds to the 95% score by replacing the model. If the interface automatically selects the first account whenever the model leaves the field blank, even a model that consistently recognizes ambiguity can leave users correcting the same mistakes. The team could spend weeks improving the component it knows how to measure while the behavior users experience stays the same.

### What kind of uncertainty are we facing?


Four questions help locate a disagreement.

1. **Do we know what we want the system to do?** This concerns requirements and desirable behavior.
2. **Do we know what the system actually does?** This concerns its behavioral properties and the conditions under which they appear.
3. **Do we know why it behaves that way?** This concerns causes and mechanisms.
4. **Do we know what would happen if we changed something?** This concerns the effects of an intervention.

A fifth question applies to all four. **How confident should we be in our answers?** We need to examine the quality of our knowledge, including the validity of our interpretations, the reliability of our measurements, and the limits of our evaluation methods.

We might be confident that the interface selects the first account and still have little evidence about whether removing that default would help users. To answer the latter question, we could compare how often users save an expense to the wrong account and how much time they spend completing the entry with and without the default.

### Whose capability are we talking about?


| Subject | What we need to assess |
| --- | --- |
| The AI system | Its actual behavioral properties. |
| Our knowledge of the system | How accurate and complete our understanding is, and where its limits lie. |
| The engineering organization | Its ability to investigate, measure, explain, predict, and improve system behavior. |

The third is an [organizational capability]({{< ref "ai-engineering/teams-and-practice/organizational-capability" >}}). A company can lack the concepts, expertise, methods, or infrastructure needed to establish what its products do. It can also be unaware of that limitation.

Imagine the support team sees corrections, the evaluation team sees 95% accuracy, and the product team sees successfully saved expenses. Each team can report its observations accurately. Unless someone can connect the initial suggestion, the correction, and the final record, the organization may never learn how much work users are doing to make the product appear accurate.

The note on [why we model and measure AI systems]({{< ref "ai/props/why-we-model-and-measure-ai-systems" >}}) explains what we hope to learn. The [examples of common problems in reasoning about AI systems]({{< ref "ai-engineering/teams-and-practice/common-problems-in-reasoning-about-ai-systems" >}}) show how to recognize these gaps in a design review or release discussion.

## References


- <span id="achiam-2023"></span>Achiam, J., et al. (2023). [GPT-4 Technical Report](https://arxiv.org/abs/2303.08774). [arXiv:2303.08774](https://arxiv.org/abs/2303.08774).
- <span id="anthropic-2025"></span>Anthropic (2025). *Claude Sonnet 4.5 System Card*. Technical report.
- <span id="european-commission-2025"></span>European Commission (2025). *The General-Purpose AI Code of Practice*.
- <span id="harding-2024"></span>Harding, J., & Sharadin, N. (2024). [What is it for a Machine Learning Model to Have a Capability?](https://arxiv.org/abs/2405.08989). [arXiv:2405.08989](https://arxiv.org/abs/2405.08989).
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
