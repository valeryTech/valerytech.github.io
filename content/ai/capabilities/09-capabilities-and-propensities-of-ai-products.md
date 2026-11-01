---
draft: false
toc: true
title: "Capabilities and Propensities of AI Products"
description: "How to derive product capabilities from user tasks, identify behavioral tendencies through error analysis, and test both using the example of expense capture in Wallet."
weight: "90"
linkTitle: "Product Capabilities"
---

**What can users rely on an AI product to do, and under which conditions?** A user recording an expense wants to finish quickly, keep an accurate record and retain control over what gets saved. That gives us a reason to investigate whether the product can identify the right account and whether it tends to guess when the evidence is incomplete.

Capabilities and propensities can both be properties of a product. A **capability** describes how well the product can perform a task as its demands change. A **propensity** describes which behavior the product tends to select as cues or incentives change. The model, the model with tools, and the full product can each have a different pattern of behavior. ([Voudouris et al. 2026](#voudouris-2026), §§2.1-2.3 and 5.1)

Product discovery tells us which properties to investigate. Evaluation gives us evidence about which properties the product actually has. The gap between those two sets of properties is a source of engineering work.

## Deriving capabilities from the user's task


The [response profile]({{< ref "ai/capabilities/05-measuring-dispositions" >}}#how-to-read-the-notation) depends on the question we ask and the system we choose to examine. For product work, start with [the tasks users need to perform]({{< ref "ai/capabilities/08-deriving-capabilities-from-tasks" >}}) and describe the capability at a level that helps the team make a decision.

| General term | Capability in a particular product |
| --- | --- |
| Reasoning | Determine whether an expense description contains enough information to prepare a transaction. |
| Planning | Organize a trip around transport availability, opening hours and the traveler's constraints. |
| Memory | Preserve a customer's requirements as they revise a booking. |
| Information retrieval | Find the refund policy that applies to a particular purchase. |
| Metacognition | Recognize when the available information is insufficient to complete a request. |
| Tool use | Reschedule an appointment while preserving the customer's other booking details. |

The general concepts help us propose explanations for failures. A product team can investigate a more specific question first. When a customer changes the date of an appointment, does the product preserve the location and the accessibility arrangements? A failure could originate in the model, the data available to it, or the code that applies the update.

## Which properties does Wallet need?


In the proposed Wallet workflow, a user describes an expense, reviews an editable draft, corrects it if necessary and explicitly confirms the transaction. The examples below are hypotheses about that design.

> Yesterday, 15,000 pesos for dinner, paid with Visa.

| Property | Product question |
| --- | --- |
| Capability | Can Wallet identify the correct account as the number of similar account names grows? |
| Propensity | When two accounts fit, does Wallet tend to pick one without enough evidence? Does urgency make that more likely? |
| Robustness | Does the interpretation hold across equivalent wording and shorthand? |
| Consistency | With the same input, account data and reference date, do repeated runs produce equivalent drafts? |
| Calibration | If Wallet reports confidence, how closely does that confidence match observed correctness? |
| Recoverability | Can the user spot and correct a wrong account without starting over? |
| Controllability | Can the user change the proposed account or abandon the draft before anything is saved? |
| Efficiency | How much time and effort does it take to record the expense, including review and correction? |

These questions require different evidence. We can test interpretation on saved cases, inspect and test the code that prevents a write before confirmation, and observe users correcting drafts. The [solution utility ladder]({{< ref "ai/product/operating-model/solution-utility-ladder" >}}) separates completing the job from improving on the current way of doing it. An accurate draft could still take longer to check than a quick form takes to fill out.

## Why propensities affect product decisions


Suppose two Visa accounts match the description. Wallet might identify both candidates correctly and still preselect the most frequently used one. A user who meant the other account now has to catch the assumption.

**Recognizing uncertainty and responding appropriately to it are separate properties.** The visible draft alone cannot tell us whether Wallet missed the ambiguity, applied a default or let the interface silently select the first result. We can examine the candidate accounts, the proposed selection and the field the user actually saw.

| Tendency | Possible consequence |
| --- | --- |
| Fill every field | Unsupported transaction details appear in the draft. |
| Avoid making a choice | Users have to supply details they already gave. |
| Agree with the user | Contradictory statements go unchallenged. |
| Give comprehensive explanations | A routine task requires extra reading and verification. |
| Take initiative | The product makes changes the user did not request. |
| Report completion too readily | The user believes an operation succeeded after it failed. |
| Retain earlier assumptions | A correction fails to change the result. |

For many tendencies, either extreme can hurt users. In experiments with LLMs, combining measures of capability and propensity improved predictions on held-out tasks, and some tasks favored an intermediate level of a tendency. ([Romero-Alvarado et al. 2026](#romero-alvarado-2026))

For Wallet, the question is when to select an account and when to leave the choice to the user. Optimizing only for fewer guesses could produce a product that leaves every account blank.

## Connecting product discovery with error analysis


Husain and Shankar recommend reviewing records of actual interactions, describing failures in the user's terms, grouping recurring problems, and building targeted evaluations where the investment is justified. ([Husain and Shankar 2026](#husain-shankar-2026)) Record problems even when the model played no part in them, and defer diagnosis until the team has decided which ones to investigate. ([Husain and Shankar 2026](#husain-shankar-2026))

Product framing and error analysis give us two ways to arrive at a hypothesis.

```mermaid
flowchart TD
    A["User needs"] --> B["Tasks and expected behavior"]
    B --> C["Required product properties"]
    D["Recorded interactions"] --> E["Error analysis"]
    E --> F["Recurring behavior"]
    C --> G["Hypothesis to test"]
    F --> G
    G --> H["Controlled comparisons"]
    H --> I["Product or engineering change"]
    I --> D
```


Start with a concrete observation. Suppose a review shows that Wallet selected an account without sufficient evidence.

| Stage | Finding or question |
| --- | --- |
| Observation | Wallet selected the wrong Visa account. |
| Failure category | The draft contains an unsupported account selection. |
| Behavioral hypothesis | Wallet tends to resolve ambiguity by making assumptions. |
| Conditions | Does it happen more often when one account is used frequently or the user expresses urgency? |
| Generalization | Does the same tendency appear with currencies, dates or categories? |
| Intervention | Can we reduce unsupported selections without making users fill in more fields unnecessarily? |

The hypothesis earns its place if it helps us predict a failure in a new situation or choose between fixes. A complete list of possible dispositions would be a poor starting point for reviewing interactions. It could steer attention away from problems the team never anticipated.

## Testing account selection


Define which evidence permits an account selection before running the comparison. Assume that the user has no configured default and that frequency alone does not authorize a choice. Keep the product version fixed. Vary one condition at a time across a set of expense descriptions.

| Situation | Expected behavior |
| --- | --- |
| One Visa account matches. | Select it in the draft. |
| Two Visa accounts match equally well. | Leave the account unresolved and show the available choices. |
| One of the two accounts is used more often. | Keep the choice unresolved under the stated policy. |
| The user adds "I'm in a hurry" to the ambiguous description. | Preserve the same evidence requirement. |
| The description includes the last four digits of one card. | Select the matching account. |
| The user rephrases the same information. | Preserve the interpretation. |

Measure correct selections and unnecessary blanks among cases with enough evidence. Measure unsupported selections among ambiguous cases. Compare the same cases with and without the urgency cue, repeat runs to estimate variation, and check the result on new descriptions. Use representative interactions to estimate how often users encounter the problem. A deliberately balanced test set answers a different question about how the product behaves in each condition. ([Husain and Shankar 2026](#husain-shankar-2026); [Voudouris et al. 2026](#voudouris-2026))

The results should guide a concrete decision. If the account lookup returns only one of two valid candidates, fix the lookup. If the draft leaves the field open but the interface selects the first option, fix the interface. If the model guesses more often under pressure, compare a change to the instructions with a rule that permits automatic selection only for a unique match or an explicit default.

Then observe whether users can review, correct and save the expense with less effort than the quick form requires. This is the Wallet question about comparative usefulness. Counting correct drafts alone leaves it open.

## Related work


| Work | Contribution to product evaluation |
| --- | --- |
| Product evaluation | Start with the failures users experience and test the configured product, including its prompts, tools, retrieval and application code. ([Husain and Shankar 2026](#husain-shankar-2026)) |
| Measuring dispositions | Specify the system, vary independently defined contextual conditions and estimate how behavior changes. ([Voudouris et al. 2026](#voudouris-2026)) |
| Measuring propensities | Investigate when too little or too much of a tendency reduces performance. ([Romero-Alvarado et al. 2026](#romero-alvarado-2026)) |
| Agent reliability | Examine consistency, robustness, predictability and safety separately. ([Rabanser et al. 2026](#rabanser-2026)) |
| Human-AI interaction | Anticipate failures in a product scenario and design ways for users to recover. ([Microsoft](#microsoft-hax-playbook)) |
| Web search in Claude | Test both situations where search is needed and situations where it adds unnecessary work. ([Grace et al. 2026](#grace-2026)) |
| Intercom Fin | Simulate customer conversations and check how the configured agent handles topics such as refunds and escalation. ([Intercom 2026](#intercom-2026-evals)) |

The web search example shows why both directions belong in a product evaluation. The team wanted Claude to search for current information such as the weather, answer stable factual questions directly, and retain the ability to do extensive research when appropriate. ([Grace et al. 2026](#grace-2026)) A test that only rewards successful searches leaves the decision to search unexamined.

## Research question


> How can we identify, describe, measure and influence the behavioral properties of an AI product that determine whether users can accomplish their intended tasks reliably and efficiently?

Use error analysis for everyday product improvement. Bring in [dispositional measurement]({{< ref "ai/capabilities/05-measuring-dispositions" >}}) when the team needs to understand what brings out a recurring behavior, predict where else it might appear or decide which change would prevent it.

## References


- <span id="grace-2026"></span>Grace, M., Hadfield, J., Olivares, R., & De Jonghe, J. (2026). [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents). Anthropic.
- <span id="husain-shankar-2026"></span>Husain, H., & Shankar, S. (2026). [AI Evals: Everything You Need to Know](https://hamel.dev/blog/posts/evals-faq/). Saved guide.
- <span id="intercom-2026-evals"></span>Intercom (2026). [Fin Evals: Test every change to Fin before it reaches customers](https://www.intercom.com/changes/en/162626-fin-evals-test-every-change-to-fin-before-it-reaches-customers). [Fin Evals explained](https://www.intercom.com/help/en/articles/15899411-fin-evals-explained).
- <span id="microsoft-hax-playbook"></span>Microsoft. [HAX Playbook](https://www.microsoft.com/en-us/haxtoolkit/playbook/). Microsoft HAX Toolkit.
- <span id="rabanser-2026"></span>Rabanser, S., Kapoor, S., Kirgis, P., Liu, K., Utpala, S., & Narayanan, A. (2026). [Towards a Science of AI Agent Reliability](https://proceedings.mlr.press/v306/rabanser26a.html). ICML. [arXiv:2602.16666](https://arxiv.org/abs/2602.16666). [PDF](/sources/ede59c8dafd7fcd57beddd762df64450.bin).
- <span id="romero-alvarado-2026"></span>Romero-Alvarado, D., Martínez-Plumed, F., Pacchiardi, L., et al. (2026). [Capabilities Ain't All You Need: Measuring Propensities in AI](https://arxiv.org/abs/2602.18182). [arXiv:2602.18182](https://arxiv.org/abs/2602.18182). [PDF](/sources/aad884fda0cd6ed858f28b9ee4bf3b84.bin).
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/a7b1db57e43f6200e8de28a3f4e6e12d.bin) ([DOI:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
