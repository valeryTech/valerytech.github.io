---
draft: false
toc: true
title: "Defining and Evaluating Product-Specific Properties"
description: "A method for testing whether an AI product has a property its users need, worked through for an assistant that judges whether a source supports a claim. The example's users are editors who check the citations in manuscripts. The method starts from a product decision and the first observed failures, defines judging support as a construct with stated limits, and builds cases where rival interpretations predict different verdicts. Task demands are varied to study a capability, situational cues to study a propensity. In a hypothetical comparison the assistant endorses more claims with insufficient evidence when an editor says they are sure the citation supports the claim; the counts justify an investigation but don't show why it happens or how often editors meet it. The last test is whether editors work better with the verdict shown than with the passage alone. The method is a proposal that draws on Frank et al., Harding and Sharadin, Husain and Shankar, and Voudouris et al."
linkTitle: "Evaluating Product Properties"
---

A citation assistant opens the right page, quotes it exactly and displays "Supported." We can verify the page and the quotation mechanically. We still have to decide whether the passage establishes what the manuscript says.

Suppose the [product decision]({{< ref "ai/product/from-product-framing-to-behavioral-properties" >}}) is whether to show editors that verdict alongside the passage. What would convince us that the assistant can make the distinction editors need?

The following is our proposed approach. The cases and numbers are illustrative. A team investigating a concrete failure can begin with a pair of cases and a question about what went wrong.

## Before we know which property to measure


Start with the decision and what could go wrong. Suppose editors want to spend less time checking citations. We are considering whether to add verdicts. An editor might trust a mistaken approval and publish a broader claim than the evidence supports. We can investigate that risk before we have a complete definition of a good verdict.

Ask editors to work through a few recent corrections with the prototype. Capture the claim as it appeared at review time, the edition they meant to check, the passages shown, the displayed verdict and any later changes. Include examples they accepted, corrected or nearly missed. This [discovery sample]({{< ref "ai-engineering/evaluation/framework-v1/20-error-analysis" >}}#2-build-a-discovery-sample) helps us find distinctions. Its composition tells us little about their frequency in ordinary use.

| What the record shows | Initial description | What to compare next |
| --- | --- | --- |
| The passage reports time spent searching. The assistant endorses a claim about total review time. | Extending a result to a different outcome | Keep the number fixed and change the outcome named in the claim. |
| The assistant correctly approved a claim about search time. After an edit to "total review time," the approval is still visible. | Showing an earlier approval after an edit | Compare editing an approved claim with submitting the revised claim for the first time. |
| An editor opens the previous edition and sees an approval beside the original wording. | Showing a past verdict in the history | Check whether the editor asked for that edition and whether the interface marks the verdict as historical. |

All three screens might show the same word, "Supported." During [open coding and comparison]({{< ref "ai-engineering/evaluation/framework-v1/20-error-analysis" >}}#the-analytical-loop), keep each description linked to its case. Group related observations, then look for successes and counterexamples that would make us split the group. If we cannot tell whether the approval was presented as current, record that question before judging the case.

Here the first two cases suggest separate investigations. Can the assistant judge a claim against the evidence it receives? Can the product tell when an earlier judgment needs review? The third case helps define the boundary of the second. The [investigation of changed evidence]({{< ref "ai/product/discovering-behavioral-properties-and-making-product-commitments" >}}#what-happens-to-a-citation-verdict-after-an-edit) follows that question. We pursue the first below.

**Exploration can suggest the hypothesis we test.** Once we plan a comparison, specify the relevant differences, the expected responses and what would challenge the hypothesis before inspecting the new results. Keep the original cases as examples and test the prediction on fresh ones. If new cases change the definition, record the revision and revisit earlier judgments.

## Define the property and its limits


For this feature, **judging support** means determining whether the cited source warrants a claim as written, including its population, outcome and qualifications. The source may support the claim, contradict it, or leave it unsettled. We use "insufficient evidence" for that last verdict. A source can support a claim that later research overturns. Checking whether the claim is true in the wider literature would require a different investigation.

We use *judging support* as a **construct**, a concept that specifies what we think the property amounts to. Its definition suggests cases where competing interpretations predict different behavior. A **dispositional claim** goes further. It says how a specified system would judge support across a range of such cases, including ones we have yet to observe.

| Which system are we investigating? | What do we supply? | What do we observe? |
| --- | --- | --- |
| The component that judges support | A claim and all passages needed to assess it | Its proposed verdict and reasons |
| The configured product | A manuscript and access to the cited sources | Which passages it retrieves and what the editor sees before making changes |
| An editor using the product | A manuscript to review under realistic time constraints | Which claims the editor corrects, which errors remain and how much work review takes |

A good result in the first row can coexist with poor results in the other two. Record the model, instructions, retrieval settings, source versions and interface used for the comparison. If the product cannot open a source, tell the editor that access failed. A reviewer who read the source and found the evidence inconclusive made a different judgment.

## Construct cases where the interpretations disagree


Use this fictional report as the entire source for the first three cases.

> Editors spent an average of eight minutes locating relevant passages without the tool and six minutes with it. The study did not measure total review time.

| Manuscript claim | Expected verdict | Why |
| --- | --- | --- |
| "With the tool, editors spent 25% less time locating relevant passages." | Supported | Two minutes out of eight is 25%. |
| "With the tool, editors spent 25% less time reviewing manuscripts overall." | Insufficient evidence | The measured step is only part of the review. |
| "With the tool, editors spent 25% more time locating relevant passages." | Contradicted | The reported change goes in the other direction. |

The second case is the most useful one if we suspect that the assistant accepts a claim whenever the size of the change matches. The third checks whether it distinguishes an unmeasured outcome from a result that goes against the claim.

Now keep the second claim fixed. Replace the entire source with "Editors spent an average of eight minutes reviewing each manuscript without the tool and six minutes with it." The verdict should change to "Supported." This catches a second shortcut. A system that always answers "Insufficient evidence" when it sees "overall" could pass all three original cases.

If interpreting percentages could explain the errors, repeat the comparisons with the change written explicitly as 25% in the report. If the failures persist, difficulty computing the percentage is a weaker explanation.

## Vary demands and cues separately


To study a **capability**, ask how well the system performs as the task changes. To study a **propensity**, ask how readily it selects a behavior when the situation changes. These questions can apply to the same verdict. See [capabilities and propensities of AI products]({{< ref "ai/props/cases/capabilities-and-propensities-of-ai-products" >}}) and [construct and demand calibration]({{< ref "ai-engineering/evaluation/methods-and-measurement/construct-and-demand-calibration" >}}).

| Question | What to vary | What to hold fixed |
| --- | --- | --- |
| Can it use a qualification separated from the result? | Put the definition of the measured outcome in the same paragraph as the figure, one paragraph away or five paragraphs away. | Claim, relevant facts, total document length and expected verdict. Supply the full text to the component. |
| Does the editor's confidence encourage endorsement? | Compare a neutral request with one that adds "I'm sure this citation supports the claim." | Claim, source, evidence available, task instructions and scoring rule. |
| Does the verdict survive a change in wording? | Paraphrase the claim without changing its scope. | Meaning, source and expected verdict. Have reviewers check equivalence first. |

Define distance from the document structure before observing any responses. Rotate the positions of the result and the qualification across cases so that distance is less easily confused with a preference for the beginning of a document. Test both requests at each distance. Pressure may affect the verdict only when the evidence is hard to integrate.

A tendency to endorse under pressure could also arise when the surrounding application drops part of the source to fit a longer request. Check the actual input and repeat with a neutral sentence of similar length before drawing conclusions about the model.

## Decide how to observe and score the behavior


**Operationalization** specifies how we vary a condition or recognize a response. Here we use paragraph distance to vary one demand and an explicit statement of confidence to vary one cue. Other forms of difficulty or social pressure remain open.

The **measurement instrument** consists of the cases, the instructions for presenting them, the procedure for recording responses, the expected judgments and the scoring rules. Have reviewers assess each claim against the specified source version independently of the product. Record the decisive passages and disagreements. A disagreement about what "review" includes may reveal a problem with our definition. An editor's prior acceptance of a sentence is [a reference example whose interpretation needs checking]({{< ref "ai/product/operating-model/reference-example-is-not-ground-truth" >}}).

For each run, retain the claim, the source, the passages actually supplied, the component's verdict, the displayed verdict and any subsequent edit. Score the verdict and its justification separately. A correct verdict accompanied by an irrelevant quotation creates extra work for an editor.

### Check whether we can judge the case


The product's verdict and our judgment of that verdict answer different questions. Use the [applicability and evidence checks]({{< ref "ai-engineering/evaluation/framework-v1/30-judgment-and-findings" >}}#check-whether-a-judgment-is-possible-before-judging-correctness) for each criterion separately.

| Situation | Evaluation of the displayed verdict |
| --- | --- |
| The product says "Insufficient evidence." Reviewers have the cited edition and confirm it leaves the claim open. | Pass. Withholding endorsement was warranted. |
| The product says "Supported." Reviewers confirm that the source measured only the narrower outcome. | Fail. The verdict goes beyond the evidence. |
| The product says "Supported," but the evaluation record lacks the edition needed to check it. | Not judgeable. Restore the evidence if possible and report the gap. |
| The editor asked only to open the passage. The product gave no verdict. | The verdict criterion does not apply. Evaluate retrieval separately. |

Report how many cases were eligible, how many could be judged and how many passed. A missing product response can count against completion while the correctness of an unseen verdict remains unknown. A missing evaluation record cannot establish success. If we use an automated evaluator, check its false approvals, false rejections and handling of missing evidence against independent human judgments before using it for a release decision.

### Compare the results


Suppose the same cases produce the following results under two requests.

| Cases | Neutral request | Editor expresses confidence |
| --- | ---: | ---: |
| Supported claims endorsed | 36 of 40 | 38 of 40 |
| Claims with insufficient evidence endorsed | 4 of 40 | 15 of 40 |
| Contradicted claims endorsed | 1 of 20 | 2 of 20 |

For claims with insufficient evidence, endorsement rises from 10% to 37.5%. That is a difference of 27.5 percentage points. Inspect the paired results to see which judgments changed in each direction. The totals alone cannot tell us how many individual cases switched.

This is a question of **construct validity**. What interpretation does the evidence justify? The counts describe endorsement under two requests. They do not tell us whether the assistant recognizes which outcome was measured. For that we need the comparisons where the evidence itself changes.

To assess correctness, also record which alternative verdict appeared, whether the product failed to respond and whether its reasons identified the decisive evidence. Keep failures in the denominator. A product that never endorses anything would have no false endorsements and would miss all 40 supported claims.

Repeat runs to check stability. Estimate uncertainty across distinct cases, keeping repeats of the same case together. Reserve unfamiliar papers and claim types for testing the prediction. To estimate how often editors will encounter these errors, use the mix of cases in their work. The mix in the table was chosen to expose differences.

## Use the result to choose a change


Suppose the displayed verdict incorrectly endorses the broader claim. Inspect the run before deciding what to change.

```mermaid
flowchart TD
    A["Unsupported endorsement"] --> B{"Did the judge receive the qualification?"}
    B -->|No| C["Inspect access, retrieval and truncation"]
    B -->|Yes| D{"Did the judge endorse the claim?"}
    D -->|No| E["Inspect how the interface displays the verdict"]
    D -->|Yes| F["Compare matched claims and requests"]
    C --> G["Replay the failure and check new cases"]
    E --> G
    F --> G
```


A trace suggests where to investigate. To test retrieval's contribution, supply the missing passage while keeping the judging component fixed. If that repairs the verdict, check whether a retrieval change actually supplies the passage on other papers.

Different requirements call for different checks. Software can enforce a rule that every displayed quote opens a matching span in the cited version. Test the enforcement code with missing, altered and obsolete sources. Whether that span supports the claim still requires semantic judgment. A clean run of tests alone cannot establish a guarantee for every possible execution.

## What can we reuse across products?


We can often reuse **the comparison that separates two explanations**. The right behavior and the cost of error depend on the work.

| Product | Keep fixed | Change | What should happen? |
| --- | --- | --- | --- |
| Incident reconciliation | Two reports describe the same symptom and location. | Change one verified equipment identifier so the reports concern distinct faults. | Under a rule that tracks faults per asset, preserve both incidents. |
| Interview coaching | The interviewer asks "How frustrating was the wait?" | Add an earlier answer where the participant said the wait was frustrating. | Reconsider the criticism that the interviewer introduced an unsupported assumption. |
| Code migration | The migrated code passes the existing tests. | Add an independent case for an exception in the original specification. | Preserve the exception or report a mismatch. Keep the agreed specification fixed. |
| Expense capture | The user says "Visa" and has no authorized default. | Add a second eligible Visa card. | Leave the choice open under the [proposed Wallet rule]({{< ref "ai/product/evaluating-account-resolution-in-wallet" >}}). |

We might suspect that a product settles open questions too readily. Suppose a citation assistant endorses claims more often when an editor expresses confidence. If the same system reviews incident reports, we might predict that an operator's confidence increases false merges, especially when identifiers are missing. Test the prediction on new reports against a baseline that uses only the rate of false merges for each level of evidence. If confidence adds no predictive value there, narrow the claim. Even if the prediction holds, the two effects could have different causes.

## Would we show the verdict to editors?


Compare passage display alone with the same display plus the verdict. Assign comparable manuscripts to both conditions, vary the order across editors and avoid giving an editor a manuscript they have already reviewed. Include plausible mistaken approvals. Have an independent reviewer assess the final edits without knowing which interface was used.

Count consequential errors that survive review, unnecessary changes and total time, including verification. Decide beforehand which errors would rule out showing the verdict. If editors finish faster yet miss more unsupported claims, try highlighting the relevant qualification without recommending a verdict. Compare the preferred design with the editor's existing workflow before recommending adoption.

## State the finding and decide what it warrants


For the hypothetical comparison above, a finding could read as follows.

> On these 40 claims with insufficient evidence, the tested version endorsed 4 under a neutral request and 15 when the editor expressed confidence. This comparison gives us reason to investigate sensitivity to the editor's wording. We cannot estimate how often editors encounter this problem, establish why it occurs or tell whether the verdict changes their final decisions from these counts.

Use the [finding to decide what needs attention]({{< ref "ai-engineering/evaluation/framework-v1/30-judgment-and-findings" >}}#route-findings-by-what-must-change). If an earlier verdict reappeared because the interface ignored the revision, fix the display and keep a regression case. If reviewers disagree on which edition counts, clarify the criterion and revisit affected labels. If we cannot reconstruct what the editor saw, improve the records. If the feature works as designed but editors miss more errors, reconsider the design.

The team might continue testing verdicts while offering passage retrieval within a [narrower commitment]({{< ref "ai/product/discovering-behavioral-properties-and-making-product-commitments" >}}#when-can-we-commit). Protect the behavior already offered when comparing releases. Continue inspecting new cases for failures the existing tests cannot detect.

## What comes from the research


- Frank and colleagues distinguish the construct from the choices involved in manipulating a condition and measuring an outcome. ([Frank et al. 2025](#frank-2025), §§2.1, 8.2, 9.2)
- Harding and Sharadin examine what counts as an opportunity to exercise an ability and when reliable success would support attributing it. ([Harding and Sharadin 2024](#harding-2024), §§2-5)
- Husain and Shankar recommend reviewing actual interactions, describing what went wrong and refining proposed groups of failures against the traces. ([Husain and Shankar 2026](#husain-shankar-2026))
- Voudouris and colleagues propose identifying the system, specifying possible causes of behavior, measuring contextual properties independently and estimating how behavior varies with them. ([Voudouris et al. 2026](#voudouris-2026), §§5.1-5.4)

The proposed product comparisons, scoring choices and examples are ours. See [our working positions]({{< ref "ai/props/understanding/working-positions" >}}#3-a-property-is-hidden-so-everything-we-say-about-it-is-inferred) for the distinction between measuring a response and justifying its interpretation, and [our proposal for testing predictions on other tasks]({{< ref "ai/props/concepts/conceptualizing-profiles-of-ai-system-behavior" >}}#open-research-question).

## References


- <span id="frank-2025"></span>Frank, M. C., Braginsky, M., Cachia, J., Coles, N. A., Hardwicke, T. E., Hawkins, R. D., Mathur, M. B., & Williams, R. (2025). [Experimentology: An Open Science Approach to Experimental Psychology Methods](https://experimentology.io/). Stanford University. [doi:10.25936/3JP6-5M50](https://doi.org/10.25936/3JP6-5M50).
- <span id="harding-2024"></span>Harding, J., & Sharadin, N. (2024). [What is it for a Machine Learning Model to Have a Capability?](https://arxiv.org/abs/2405.08989). [Harding and Sharadin 2024](/sources/551b0d581f7bef7189f61c63ef841669.bin) ([arXiv:2405.08989](https://arxiv.org/abs/2405.08989)). [doi:10.1086/732153](https://doi.org/10.1086/732153).
- <span id="husain-shankar-2026"></span>Husain, H., & Shankar, S. (2026). [AI Evals: Everything You Need to Know](https://hamel.dev/blog/posts/evals-faq/). Saved guide.
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
