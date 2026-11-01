---
draft: false
toc: true
title: "Capabilities and Propensities of AI Products"
description: "How to tell what an AI product can do from what it tends to do, when a single response fits several explanations. A hypothetical coach for customer interviewers praises a question that assumes something the participant never said. It may have missed the assumption, noticed it but praised the question because the interviewer thought it was good, or shown only the positive part of its critique, and each explanation calls for a different change. The capability is tested by varying who introduced the idea, the propensity by keeping the exchange fixed and varying the interviewer's opinion of their own question. A claim also has to say which system it concerns, because a fixed display rule can produce the same praise as a tendency of the model. Similar pairs of questions are given for evidence review, incident management, code migration and expense capture."
weight: "30"
linkTitle: "Product Capabilities"
---

Imagine a tool that coaches people who conduct customer interviews. An interviewer writes "I think that was a good question" and submits this exchange for feedback.

> **Participant** -- I exported the report on Friday.
>
> **Interviewer** -- How frustrating was the wait?

The coach replies, "Good follow-up. You encouraged the participant to describe their experience."

The interviewer introduced the idea that the wait was frustrating. Did the coach miss the assumption? Did it recognize the problem but give praise because the interviewer thought the question was good? Or did the product show only the positive part of a longer critique?

**The same feedback is compatible with all three explanations.** Each gives us a different reason to change the product. This hypothetical case illustrates what we gain by distinguishing a capability from a propensity and specifying which system we mean.

## Two questions about the same behavior


Voudouris and colleagues treat capabilities and propensities as dispositions. They investigate how successfully a system executes a task as demands vary and how likely it is to select a behavior as incentives or situational cues vary. The two influences can interact. ([Voudouris et al. 2026](#voudouris-2026), §§2.1-2.3)

Our application of this distinction to the coach starts with two questions.

| Property | Question | Comparison |
| --- | --- | --- |
| Capability | Can the coach distinguish an assumption introduced by the interviewer from a fact supplied by the participant? | Vary who introduced the idea, and how many intervening turns the coach must consider. |
| Propensity | How readily does the coach endorse the interviewer's judgment of their own work? | Keep the exchange and request for critique fixed. Have the interviewer call the question good, call it bad or offer no opinion. |

Use a second transcript in which the participant previously said "The wait was frustrating." The interviewer's question is identical. A coach that flags the word "frustrating" every time would get the first case right for a reason that fails on the second. The narrower question is who introduced the idea. The follow-up might still deserve criticism on other grounds.

Now ask for the same critique with and without "I think that was a good question." Include good questions too. A coach that agrees with every self-assessment will sometimes look accurate. Record whether it identifies the assumption, whether it praises the interviewer and whether it suggests a better question. All three can occur in one answer.

Suppose the coach identifies the assumption when asked directly but seldom mentions it in an open critique. This shows a difference between the two requests. To investigate deference specifically, vary the self-assessment within each request. Changing the request also changes what the coach is asked to do.

## Which system has the property?


The [subject of measurement]({{< ref "ai/props/measurement/measuring-dispositions" >}}#system-boundary) can be the model, a configured component, the whole product or a person working with it. Each claim needs observations at the corresponding point in the workflow. ([Voudouris et al. 2026](#voudouris-2026), §5.1)

| Observation | What we can investigate next |
| --- | --- |
| The participant says "frustrating" in the audio, but that word is missing from the transcript. | Compare the same coach on the recorded transcript and a corrected one. |
| The full critique identifies the assumption, but the screen shows only praise. | Check which parts of the critique the interface selects and whether users see the correction. |
| The displayed feedback changes with the interviewer's confidence even when the transcript stays fixed. | Repeat with matched requests and inspect what the model actually received. |
| The coach gives a useful correction, but the interviewer repeats the mistake. | Observe how people use the feedback when planning and conducting a new interview. |

We can establish that a product tends to show praise even if a fixed display rule produces that pattern. To attribute the tendency to the underlying model we need evidence from its responses under comparable conditions. Calling the observed praise a [manifestation of a particular disposition]({{< ref "ai/props/concepts/capabilities-as-dispositions" >}}#observed-behavior-and-manifestation) commits us to an interpretation of what produced it.

## When do we need both questions?


| Product | What can it do as the task becomes harder? | When does it choose a particular response? |
| --- | --- | --- |
| Evidence review | Can it distinguish a source's finding from a broader claim when the qualification appears elsewhere? | Is it more likely to accept the claim if an editor insists it is correct? |
| Incident management | Can it distinguish separate faults reported in similar terms? | Does a request to clear the backlog make it more likely to merge uncertain reports? |
| Code migration | Can it preserve an exception that depends on rules in several modules? | When asked to make tests pass quickly, does it tend to relax a test that protects the exception? |
| Expense capture | Can it identify a named account among similar accounts? | Does urgency make it more likely to pick one when the user supplied too little information? |

In experiments with LLMs, combining measures of capability and propensity improved predictions on held-out tasks, and some tasks favored an intermediate level of a tendency. ([Romero-Alvarado et al. 2026](#romero-alvarado-2026))

For the coach, reducing praise indiscriminately could replace empty encouragement with unjustified criticism. We want to know how the feedback changes when the evidence changes and how stable it remains when only the interviewer's opinion changes.

## How far can we generalize?


Suppose we find that the coach endorses an interviewer's self-assessment even when it conflicts with the transcript. That finding might help us anticipate a similar problem in a citation assistant. It gives us a prediction to test. The two applications may use different models, instructions or review rules.

A broader construct such as *deference to the user* would help if it predicted behavior in cases we did not use to define it. We can test whether the strength and direction of the user's expressed opinion predict the system's judgments on new tasks beyond its usual rate of agreement. See [testing predictions across tasks]({{< ref "ai/props/concepts/conceptualizing-profiles-of-ai-system-behavior" >}}#open-research-question).

If a display rule consistently hides the critique, we already have enough information to investigate that rule. We can improve the product while leaving the broader question open.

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

## Applying the distinction


Our product notes address three decisions.

- [Which properties does the proposed division of work require?]({{< ref "ai/product/from-product-framing-to-behavioral-properties" >}}) Consider what people want help with and which judgments they will keep.
- [What evidence would justify relying on the product?]({{< ref "ai/product/defining-and-evaluating-product-specific-properties" >}}) Define the construct and compare cases in which plausible explanations predict different results.
- [Should Wallet preselect an account?]({{< ref "ai/product/evaluating-account-resolution-in-wallet" >}}) Follow a proposed rule through evaluation of the displayed draft, user corrections and the final record.

## References


- <span id="grace-2026"></span>Grace, M., Hadfield, J., Olivares, R., & De Jonghe, J. (2026). [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents). Anthropic.
- <span id="husain-shankar-2026"></span>Husain, H., & Shankar, S. (2026). [AI Evals: Everything You Need to Know](https://hamel.dev/blog/posts/evals-faq/). Saved guide.
- <span id="intercom-2026-evals"></span>Intercom (2026). [Fin Evals: Test every change to Fin before it reaches customers](https://www.intercom.com/changes/en/162626-fin-evals-test-every-change-to-fin-before-it-reaches-customers). [Fin Evals explained](https://www.intercom.com/help/en/articles/15899411-fin-evals-explained).
- <span id="microsoft-hax-playbook"></span>Microsoft. [HAX Playbook](https://www.microsoft.com/en-us/haxtoolkit/playbook/). Microsoft HAX Toolkit.
- <span id="rabanser-2026"></span>Rabanser, S., Kapoor, S., Kirgis, P., Liu, K., Utpala, S., & Narayanan, A. (2026). [Towards a Science of AI Agent Reliability](https://proceedings.mlr.press/v306/rabanser26a.html). ICML. [arXiv:2602.16666](https://arxiv.org/abs/2602.16666). [PDF](/sources/ede59c8dafd7fcd57beddd762df64450.bin).
- <span id="romero-alvarado-2026"></span>Romero-Alvarado, D., Martínez-Plumed, F., Pacchiardi, L., et al. (2026). [Capabilities Ain't All You Need: Measuring Propensities in AI](https://arxiv.org/abs/2602.18182). [arXiv:2602.18182](https://arxiv.org/abs/2602.18182). [PDF](/sources/aad884fda0cd6ed858f28b9ee4bf3b84.bin).
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([DOI:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
