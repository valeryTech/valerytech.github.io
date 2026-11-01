---
draft: false
toc: true
title: "Discovering Behavioral Properties and Making Product Commitments"
description: "How a team finds out what it has failed to evaluate in an AI product, and when it knows enough to take responsibility for the product's behavior. In the hypothetical example a citation assistant correctly approves a claim, the author then edits the claim, and the approval stays on screen, a situation no test had covered. Reasoning from requirements asks which properties a design would need; reasoning from observations uses open coding, constant comparison and theoretical sampling to ask which properties might explain what happened. Construct, behavioral claim, criterion, finding and production commitment answer different questions and are kept apart. The position reached is that part of what discovery develops is the evaluation itself, and that a team can make a limited, revisable commitment while its understanding remains incomplete."
linkTitle: "Discovery and Commitments"
---

An editor checks the claim "The tool cut the time spent finding passages by 25%." The citation assistant opens the right page and correctly marks the claim as supported. The author later changes the sentence to "The tool cut total review time by 25%." The approval stays on the screen.

Our test of the original verdict passed. We had never tested what happened to a verdict after an edit.

**How do we discover which properties a product needs, and when do we know enough to take responsibility for its behavior?** The two questions affect each other. A proposed commitment directs our attention to certain behaviors. What we observe can change the commitment we are willing to make.

The examples below are hypothetical. The comparisons, diagram and working positions are our synthesis.

## What we may still need to discover


When we understand the work well, we can [start with the user's problem]({{< ref "ai/product/from-product-framing-to-behavioral-properties" >}}), propose a solution, identify the capabilities it requires, define and operationalize the constructs, evaluate the system and investigate whether it helps users.

During discovery, any of those steps may raise a question we cannot yet answer.

- Which behavior would help people do their work?
- Which capabilities would the proposed division of work require?
- Which capabilities does the configured system possess, and under what conditions?
- Which undesirable tendencies does it exhibit?
- What would count as acceptable behavior?
- What kinds of failure have we overlooked?
- Can we observe and measure the relevant differences reliably?

**Part of what we develop during discovery is the evaluation itself.** We may start with an editor's concern about a misleading approval and only later work out which situations to compare, what evidence to record and which rule a reviewer could apply.

## Two ways to develop our understanding


| Question | From requirements | From observations |
| --- | --- | --- |
| Where do we start? | Intended behavior, assumptions and risks | Actual executions and interactions |
| How do we reason? | Deductively, by asking what follows if we accept the proposed design and its obligations | Inductively, by generalizing from cases, and abductively, by proposing explanations for what we observed |
| What do we want to learn? | Which properties would this solution require? | Which properties might account for the behavior we see? |
| Which methods help? | Task analysis, conceptualization and experimental design | Open coding, focused coding, constant comparison and theoretical sampling |
| What do we obtain? | Candidate constructs and expectations about behavior | Emerging categories, behavioral patterns and hypotheses |

The [three starting points for an investigation]({{< ref "ai/product/from-product-framing-to-behavioral-properties" >}}#three-ways-to-find-a-property-worth-investigating) include new technical possibilities. A new ability to compare document versions might suggest a solution. We can then ask both what the solution would require and what a prototype actually does. A requirement can imply that changes must be detected while leaving open whether software, a model or an editor should detect them.

```mermaid
flowchart TD
    A["Product intent and assumptions"] --> B["Expected behavior"]
    B --> C["Candidate constructs"]
    C --> D["Designed experiments"]
    D --> E["Observed behavior"]
    E --> F["Open coding and comparison"]
    F --> G["Emerging categories and patterns"]
    G --> C
    G --> H["Reconsider product assumptions"]
    H --> A
    E --> I["Judgments and findings"]
    I --> J["Product and engineering decisions"]
    J --> A
```


We can enter the diagram at an unexpected observation, including one from production. The path to a judgment requires an applicable expectation and enough evidence to assess it. When either is missing, keep the observation and the open question. We can continue comparing cases while that question remains open.

## What happens to a citation verdict after an edit?


Our initial questions concern retrieval, evidence assessment and abstention. Can the assistant find the relevant passages, assess whether they support the claim and withhold a verdict when the evidence is insufficient?

During prototype tests, editors check the current manuscript against the latest supplied sources. Reviewers record three observations. Their initial codes are provisional interpretations.

| Observation | Initial code |
| --- | --- |
| The author changes the claim, but its earlier approval remains visible as current. | Retaining an obsolete verdict |
| A revised paper contradicts an earlier finding, but the assistant continues citing the superseded version as current. | Using superseded evidence |
| A reviewer corrects a source passage, but the conclusions that relied on the error remain unchanged. | Failing to propagate corrections |

In **open coding**, we describe what happened in each case in the language of the work. In **focused coding**, we group related observations under a tentative description, here *handling changes to evidence and conclusions*. Clustering can suggest similar cases. Reviewers need to examine the actual records and decide which similarities affect the judgment.

**Constant comparison** means testing that description against further incidents, successes and near misses. An editor may deliberately be reviewing the edition cited in a historical manuscript. A prior approval may remain visible in a clearly marked history. A source correction may leave the conclusion fully supported. Each case challenges the idea that retaining an earlier verdict is always a failure.

**Theoretical sampling** means choosing the next cases to resolve a question raised by the comparison. Change only the author's claim, then only the source. Compare a correction to the decisive number with an edit to an unrelated paragraph. Include a successful case where the assistant reopens precisely the affected claims. What information was available in that case? Could the product make it available in the cases that failed?

The comparisons suggest several possibilities.

| What we might investigate or require | What would distinguish it? |
| --- | --- |
| **Capability to identify dependencies** | When several conclusions cite the same paper, can the product identify which ones depend on the corrected passage? |
| **Capability to reassess affected conclusions** | Given the affected claims and revised passages, can it distinguish a conclusion that still holds from one that has lost support? |
| **Possible propensity to preserve an accepted conclusion** | With the same revised evidence, does the product endorse a claim more often when shown its earlier approval? Compare with cases where the earlier verdict is hidden or disagrees. |
| **A rule enforced by software** | Bind an approval to a specific claim revision. After an edit, prevent the earlier approval from appearing as current until the claim has been reviewed again. |

A category describes a pattern in the cases we examined. Attributing a disposition adds a prediction about what the system would do in other cases. A screen that displays a cached result could explain all three incidents without the model ever seeing the revision. Check what ran and what each component received before attributing a tendency to the model.

This investigation could change the evaluation cases, the architecture and the scope of the product. Version records may be enough to prevent an obsolete approval from appearing current. Automatically identifying which other conclusions need review is a further capability. We can investigate it separately.

## What changes between discovery and delivery?


The distinction in [Separating Discovery and Delivery]({{< ref "ai/product/discovery-and-delivery/separating-discovery-and-delivery" >}}) concerns what we are trying to learn and what we accept responsibility for. [Discovery and delivery can happen concurrently]({{< ref "ai/product/discovery-and-delivery/discovery-and-delivery" >}}). The same team can deliver reliable passage retrieval while investigating automated judgments of evidential support.

| | Discovery | Delivery and operation |
| --- | --- | --- |
| Central question | What could we reasonably offer? | Are we providing what people can rely on? |
| Behavioral properties | Proposed, emerging and revisable | Some fall within an active commitment. Others remain under investigation. |
| Criteria | Exploratory or provisional where the expectation is still being developed | Stable enough to protect committed behavior and compare versions |
| Evaluation | Discover possibilities, limitations and risks | Verify behavior, detect regressions and investigate incidents |
| Failure analysis | Develop our understanding of the system | Protect existing obligations and discover new problems |
| Decisions | Continue, revise, narrow, commit or stop | Release, improve, maintain, restrict or withdraw |

A rule can be firm during discovery. For example, a prototype may have no authority to change a manuscript. In production, a previously unseen revision history can reopen the question of what a verdict should mean. The purpose of each investigation determines how we use the evidence.

## When can we commit?


| Concept | Question | Citation assistant example |
| --- | --- | --- |
| Construct | What property are we investigating? | Identifying which conclusions depend on changed evidence |
| Behavioral claim | What do we believe the system can or tends to do? | This version can flag affected claims even when several claims cite the same paper. |
| Criterion | What counts as acceptable behavior in a given situation? | If an edit removes the only support for a claim, flag it for review before showing a current approval. |
| Finding | What does the available evidence support? | Suppose the product flagged all directly edited claims in our test but missed a second claim that depended on the same corrected passage. We have no estimate of how often editors encounter this. |
| Production commitment | What behavior will we take responsibility for? | We will show the passage from the specified edition and identify that edition. Editors retain responsibility for assessing support and revisiting related claims. |

This illustrative finding weakens the case for automatic reassessment. We would still need evidence that passage retrieval works and helps editors before offering it. A decision to fund implementation, permission to run a limited trial and a commitment to support the feature in regular use can each require different evidence.

For the [next decision]({{< ref "ai/product/risk-areas/risk-areas-model" >}}#next-commitment), consider the consequences of a mistake, who could be affected, how easy the mistake is to detect and reverse, the cost of operating the feature, and whether exposure can be limited. State which assumptions remain, what happens if they are wrong and who will act on that evidence.

For example, a team could offer passage retrieval only for editions it can identify. If the requested edition is unavailable, it would report that gap and leave the decision with the editor. It could record which edition opened, limit the trial to a small group, and suspend the affected source if it opens the wrong version. A commitment to monitor future revisions would need separate evidence and operating arrangements.

**We can make a limited commitment while our understanding remains incomplete.** The [production commitment]({{< ref "ai/product/operating-model/production-commitment" >}}) states what people can rely on within that scope, how failures will be handled and when to reconsider the decision. The people responsible for the product decide which remaining risks they can accept.

## Four working positions


1. **Our conceptualization develops through investigation.** We derive some properties from tasks and discover others by systematically comparing observations.
2. **Evaluation knowledge evolves alongside the product.** Constructs, categories, criteria, datasets and evaluators are themselves open to investigation and revision.
3. **The purpose of evaluation depends on the decision.** Exploration, characterization, comparison, commitment and regression protection require different evidence.
4. **Production commitments are bounded and revisable.** New evidence can change our understanding of the system, the evaluation method, the product design or the commitment itself.

These extend [our working positions]({{< ref "ai/props/working-positions-on-understanding-ai-systems" >}}). The [methodological note]({{< ref "ai/product/defining-and-evaluating-product-specific-properties" >}}) shows how to move from an observation to a test and how to interpret the result.

## What we draw on


- Cagan describes how prototypes help teams investigate value, usability, feasibility and viability, and how delivering a product creates further engineering obligations. ([Cagan 2026](#cagan-2026))
- Husain and Shankar advise examining traces, describing failures in the product's terms and checking suggested groupings against individual cases. ([Husain and Shankar 2026](#husain-shankar-2026))
- Voudouris and colleagues propose studying dispositions by specifying the system and varying independently described contextual properties to measure changes in behavior. ([Voudouris et al. 2026](#voudouris-2026), §§2, 5)

Our [failure analysis]({{< ref "ai-engineering/evaluation/framework-v1/20-error-analysis" >}}) describes how to develop and challenge categories. [Judgment and findings]({{< ref "ai-engineering/evaluation/framework-v1/30-judgment-and-findings" >}}) distinguishes a judgment about a case, a finding about the evidence and a decision about what to do. The connection between these methods and the scope of a product commitment is our proposal.

## References


- <span id="cagan-2026"></span>Cagan, M. (2026). [Build to Learn vs Build to Earn](https://www.svpg.com/build-to-learn-vs-build-to-earn/). Silicon Valley Product Group. Saved article.
- <span id="husain-shankar-2026"></span>Husain, H., & Shankar, S. (2026). [AI Evals: Everything You Need to Know](https://hamel.dev/blog/posts/evals-faq/). Saved guide.
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
