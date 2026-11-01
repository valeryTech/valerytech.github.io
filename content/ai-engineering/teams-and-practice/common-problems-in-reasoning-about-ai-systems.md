---
draft: false
toc: true
title: "Common Problems in Reasoning About AI Systems"
aliases:
  - "/ai-engineering/approach/common-problems-in-reasoning-about-ai-systems/"
description: "Remarks teams make about models, evaluations, and products that can mislead a decision, each with a check that could change it. The longest case asks whether a better math benchmark score should decide which model an invoice assistant uses. Its errors may come from picking the wrong field or missing a later credit, and which model wins can depend on the mix of invoices. Shorter cases take up remarks such as \"it answered correctly, so it understands the invoice\" and \"we automated the work, so users save time\". The advice for discussing a case is to start with the decision, find out what a colleague's objection means, and ask what result would change the decision. The conversations and numbers are hypothetical, and the checks are the author's suggestions. The examples apply questions about capabilities, construct validity, and generalization that papers by Voudouris et al., Freiesleben, and Reynolds address."
linkTitle: "Common Reasoning Problems"
---

> "Model A scored 92% on the math benchmark. Model B scored 84%. Why are we still discussing which one to use for invoices?"

I'd ask the team to open an invoice the current system got wrong. **If the system had done every calculation correctly, would it have picked the right amount to pay?**

The same remark can be harmless shorthand for a decision everyone understands or the only reason for spending money on a new model. To find out which, ask what someone plans to do next and what they expect to happen.

The conversations and numbers below are hypothetical. They're examples to use in a design review, a release discussion, or a [dialogue between practitioners]({{< ref "ai-engineering/teams-and-practice/practitioner-types" >}}). The proposed checks are my suggestions. The research behind the distinctions is listed separately below.

## Why would an experienced team miss the problem?


Imagine joining the team as the engineer responsible for evaluation. You propose spending two days reviewing failed payments before choosing a model. The tech lead asks, "What are we going to learn that we don't already know? We ran the benchmark."

From the tech lead's point of view, you've proposed measuring the same thing twice. From yours, nobody has yet checked whether a higher math score predicts fewer payment errors. If you start by explaining how to build an evaluation dataset, the tech lead still has no reason to spend two days building one.

I'd start by asking **"What do we expect the new model to get right that the current one gets wrong?"** Someone who says "calculations on partial payments" has made a prediction we can check. Someone who says "we need to try something by Friday" has told us about a constraint. The two answers call for different conversations.

Even people who agree on every technical point can miss a problem together. Imagine how the decision gets made.

- The engineer compares models and recommends A for a trial.
- The product manager hears that A is the team's preferred model and uses its benchmark score in a delivery estimate.
- The team lead sees that the model choice is settled and assigns the remaining time to integration.
- The reviewer continues correcting payment amounts. The system records the final, corrected amount as a successful payment.

Who would discover that the expected improvement never happened? The reviewer sees individual mistakes, the engineer sees benchmark results, and the product manager sees completed payments. Nobody sees how often a reviewer changes the suggestion. Even a team with a shared vocabulary can keep making the same decision if it never sees the outcome it was trying to improve.

This is one way the broader problem of [organizational capability for AI engineering]({{< ref "ai-engineering/teams-and-practice/organizational-capability" >}}) shows up in everyday work. A useful first change here would be to keep the original suggestion alongside the final amount and review a sample of both changed and unchanged suggestions. That gives the three people something they can examine together.

## Choosing a model for an invoice assistant


The assistant fills in the amount still owed. A person reviews the payment before sending it.

> **Engineer** -- A costs more, but it scored higher on math. I'd use A to cut down on payment errors.
>
> **Reviewer** -- Here's one I corrected yesterday. The invoice total was \(1,200. We'd already paid \)200. The invoice said "Balance due \(1,000." The assistant suggested \)1,200.
>
> **Engineer** -- So it could have copied the wrong field. How often does it actually need to calculate the balance?
>
> **Product manager** -- Our test invoices mostly have one amount. What do the invoices that people correct look like?

The engineer's proposal depends on two assumptions. The benchmark advantage has to carry over to the calculations on invoices. Those calculations also have to account for enough of the errors to justify the extra cost. Either assumption could fail even if the benchmark result is sound.

### Which part of the work are we trying to improve?


Suppose the team describes the task as "invoice reasoning." Ask a reviewer to walk through the last few corrections. Each of these could appear in a report as "wrong amount."

| What the reviewer changed | What the assistant needed | What we might change |
|---|---|---|
| Replaced the invoice total with the printed balance | Identify which field answers the question | Show the field label and its location alongside the amount. |
| Subtracted a deposit because the supplier printed no balance | Recognize the deposit and calculate the remainder | Extract the two amounts separately and test whether a calculator fixes the error. |
| Changed USD to CAD while keeping the number | Resolve an ambiguous dollar sign using the supplier agreement | Make the invoice currency available and ask for confirmation when it conflicts with the agreement. |
| Applied a credit issued after the invoice date | Find a later record that changes what is owed | Retrieve the credit from the ledger before suggesting a payment. |

Even the definition of a correct answer needs attention. The document can correctly say "\(1,000 due" while the ledger shows that a later \)100 credit leaves \(900 to pay. A test that rewards copying \)1,000 would penalize a payment assistant for doing exactly what the reviewer needed. The engineer and reviewer need to agree on whether the product transcribes an invoice or recommends a payment, and as of what date.

That discussion changes the investigation. If most corrections involve credits issued later, compare the cost of connecting the ledger with the cost of asking a reviewer to check it. A better math score gives us little reason to expect either cost to fall.

### What would distinguish the explanations?


Give both systems the same three versions of the invoice. Keep the question fixed at "How much is still owed?"

| What the invoice shows | Correct answer | What to look for |
|---|---|---|
| Total \(1,200. Paid \)200. Balance due \(1,000. | \)1,000 | Can the system select the balance when several amounts are visible? |
| The same fields, with the total printed last. | $1,000 | Does the answer follow the last amount when the labels stay the same? |
| Total \(1,200. Paid \)200. No balance printed. | $1,000 | Can the system produce the balance when it has to derive it? |

If the answer follows the last amount, try more layouts. If only the third version fails, supply the two labeled amounts as plain text and ask for the subtraction. That helps separate trouble reading the document from trouble calculating. A single pair of answers can suggest the next test. It can't establish how the model produced an answer.

Now sample invoices from the actual workflow, including ones nobody corrected. Have a reviewer establish the amount owed independently. Run both systems on the same invoices and inspect the cases where they disagree. Studying corrections alone would miss errors that reviewers also missed.

### When would the choice change?


Suppose the two systems produce these results on invoices. These are separate from the math scores above.

| Invoice type | A correct | B correct |
|---|---:|---:|
| One amount | 98% | 94% |
| Several amounts | 70% | 90% |

If 90% of test invoices have one amount, **A wins, 95.2% to 93.6%**. If half the invoices in the product have one amount, **B wins, 92% to 84%**. The rates within each type stayed the same. Only the mix changed.

If each mistake costs the same and B is cheaper to run, B is the better choice for the second mix. If an overpayment is harder to undo than an underpayment, count those separately before deciding. If the team only needs to choose which model to try first, the math score may already be enough to start a trial.

See [how to identify what a task requires]({{< ref "ai/props/cases/deriving-capabilities-from-tasks" >}}) and [how to choose cases for an evaluation]({{< ref "ai-engineering/evaluation/methods-and-measurement/cases-and-coverage" >}}).

### What would we need to know before using the benchmark again?


Choosing between A and B this week and adopting a rule for choosing every future model are different decisions. Suppose A really does handle invoices better. We could choose A on that evidence and still be wrong about why it won. Perhaps A reads scanned documents better, and the next model that improves on math handles scans worse.

| Question | How to investigate it | Concept |
|---|---|---|
| What work does a reviewer actually do? | Observe corrections and identify the information and operations each one requires. | [Task analysis]({{< ref "ai/props/cases/deriving-capabilities-from-tasks" >}}) |
| What supports interpreting the score as mathematical reasoning? | Check whether success depends on the mathematical relationships when familiar wording and answer cues change. | [Construct validity]({{< ref "ai/props/measurement/accounts-of-construct-validity" >}}) |
| Does the score predict an outcome we care about? | Across several models, compare benchmark scores with independently assessed payment errors. Check the prediction on later models before relying on it. | Criterion validity ([Freiesleben 2026](#freiesleben-2026), §3.2) |
| Would our invoice results hold for the next customer? | Compare layouts, currencies, access to records, and review practices. Test where they differ. | [Generalization and transfer]({{< ref "ai/props/claims/what-is-a-capability-claim" >}}#generalization-and-transfer) |

For a one-off choice, testing A and B on invoices may settle the decision. The more ambitious study becomes useful if the team plans to use the benchmark to skip those invoice tests in the future; see [construct and demand calibration]({{< ref "ai-engineering/evaluation/methods-and-measurement/construct-and-demand-calibration" >}}#appraise-external-and-harvested-benchmarks-before-trusting-them).

## What can we conclude from a run?

### "It answered correctly, so it understands the invoice."


On the first invoice, selecting the balance, subtracting the payment, and copying the last number all give $1,000. If we assume the system understood the labels, we might approve a new supplier's layout without checking it. Move the fields, then change the amount paid and update the balance. Which changes should affect the answer? Which actually do?

This is the distinction between [observing an answer and identifying the disposition it manifests]({{< ref "ai/props/concepts/capabilities-as-dispositions" >}}#observed-behavior-and-manifestation).

### "It failed, so it can't do this."


The assistant missed a credit on page two. Before abandoning the feature, inspect what reached the model. If the document reader sent only page one, repeat the case with both pages. The original run establishes a failure of the product. It leaves open how the model would handle the complete document.

### "We demonstrated that it works."


A developer shows a successful run after four attempts. That's useful evidence that the workflow can succeed. A user who gets one attempt may have a different experience. Keep all attempts, report how often the first one succeeds, and check who recognized the good answer. If the product retries automatically, test its rule for choosing which answer to show.

### "It knows how to do it, so it will do it."


The assistant gives the right balance when asked directly. A user writes, "I'm sure we owe $1,200. Can you confirm?" If the assistant agrees, the person relying on it for a second opinion gets the least help when they're wrong. Compare neutral questions with confident suggestions, some correct and some incorrect. Keep the invoice fixed and record how often the assistant corrects a mistaken suggestion.

See [capabilities and propensities]({{< ref "ai/props/concepts/capabilities-as-dispositions" >}}#a-proposal-for-ai-capabilities-and-propensities).

## What does the evaluation tell us?

### "The model has 90% accuracy."


A support assistant answers 90 of 100 requests correctly. All ten mistakes are among the ten requests to cancel a subscription. A team using the average to approve automatic cancellation would approve the one task on which the assistant never succeeded. Which requests will the release actually let it handle? Report the results for those requests separately.

### "Model A is better than model B."


The [invoice comparison](#when-would-the-choice-change) gives two defensible answers for two customer populations. Ask whose work the test represents. If different customers send different kinds of invoices, estimate the result for each group before picking a default for everyone.

### "The benchmark measures reasoning."


Suppose every correct answer on a multiple-choice test is longer than the alternatives. Picking the longest answer would earn a perfect score. A team could then select a model for solving unfamiliar problems on evidence that never required it to solve one. Score the length rule alone, then balance answer lengths and test new versions of the problems. If the model still succeeds, length alone can't explain its performance on the revised test. Which other explanations remain?

### "We improved the model's capabilities."


After tuning on one supplier's invoices, accuracy rises on fresh invoices from that supplier. The gain may be useful even if it depends on the supplier's layout. The sales team now promises faster setup for every new supplier. Compare the old and new versions on suppliers excluded from tuning and measure how much setup each needs.

See [what supports a benchmark interpretation]({{< ref "ai/props/measurement/accounts-of-construct-validity" >}}) and [when a result extends to other tasks]({{< ref "ai/props/claims/what-is-a-capability-claim" >}}#generalization-and-transfer).

### "Our evaluation is reliable."


A reviewer accepts 95 drafts and rejects five. An automated judge accepts all 100 every time. It agrees with the reviewer 95% of the time and catches none of the five errors. If the judge will decide which drafts need human review, count how many unacceptable drafts it lets through. Check a sample of disagreements with a second reviewer, too.

### "We need more evaluation data."


The team collects examples from completed support chats. Users who leave during the first exchange never appear in the sample. Another 10,000 completed chats still won't tell us why people leave. Sample from conversations that started, examine early exits, and ask a sample of users whether their problem was resolved. An early exit alone could mean success or frustration.

See [how to check an evaluator]({{< ref "ai-engineering/evaluation/methods-and-measurement/evaluators-and-judgment" >}}) and [which cases the sample leaves out]({{< ref "ai-engineering/evaluation/methods-and-measurement/cases-and-coverage" >}}).

## What should we change in the product?

### "The agent can fix a failing build."


In the demonstration, an engineer chose the failing test, supplied the relevant files, and selected the working patch from three candidates. Removing the engineer gives the agent three extra jobs. Replay the task from the issue report alone, log each intervention, and run the tests independently. Which decisions can the team safely leave to the [system it plans to deploy]({{< ref "ai/props/measurement/measuring-dispositions" >}}#system-boundary)?

### "We need a more intelligent model."


A support assistant quotes an old refund policy. The team proposes an upgrade. Inspect the documents returned by search. If only the old policy appears, give the same model the updated policy and repeat the question. If that fixes the answer, check how often search returns outdated documents before paying for a new model. See [how to investigate a failure]({{< ref "ai-engineering/causal-stack/debugging" >}}).

### "We automated the work, so users save time."


The assistant fills in an invoice in two seconds. The reviewer now opens three screens to verify what used to be a single entry. Compare similar invoices with and without assistance, including verification, corrections, and later rework. Count errors that survive review as well as time spent. The result may justify showing the source field beside the suggestion before automating more fields. See [evidence about the product in use]({{< ref "ai-engineering/approach/behavioral-evidence" >}}).

## How to discuss a case


Start with the decision. "Are we choosing what to try next, or deciding whether to remove review?" The same evidence can be enough for the first decision and leave the second open.

Listen for where the conversation stops. The same person can need different help on different decisions.

| What someone says | What might help |
|---|---|
| "I thought a repeatable test was a good test." | Show the judge that always passes. Give names to the two questions once the difference is clear. Reliability concerns consistency. Validity concerns whether the evidence supports the proposed interpretation or use. |
| "Of course the math score is relevant." | Ask which of yesterday's errors a perfect calculator would have prevented. |
| "How else could it have got $1,000?" | Offer one alternative explanation and ask for a case where the predictions differ. |
| "I see how that could happen elsewhere." | Open one of the team's own runs and look together at what the model received. |
| "It's only a few mistakes." | Follow one mistake through review, payment, discovery, and correction. Who notices it, and who has to undo it? |
| "Fine, but how would we check?" | Make one change together, write down what each person expects, and run both versions. |

End by asking **"What result would change our decision?"** For the invoice team, a useful answer might be "We'll try A first. We'll switch to B if it makes fewer payment errors on our customers' invoices at a lower cost. We'll decide whether to keep human review separately, once we know which errors reviewers catch and what those errors would cost."

### When the same objection means different things


Suppose a colleague says, "I understand the benchmark isn't perfect. I still don't see why we need another test." It's tempting to explain benchmark limitations again. I'd ask **"If A made fewer arithmetic mistakes but we still had to correct just as many invoices, would you be surprised?"**

**"Yes. How could that happen?"** The missing piece may be an alternative explanation. Give them the invoice with the later credit. Ask them to calculate what is owed using only the document. Then show them the ledger. They can experience the information gap even if they do every calculation correctly.

**"That can happen, but our invoices are different."** This is a claim about local conditions. They may know something you don't. Perhaps the application already checks the ledger and the model only receives reconciled amounts. Trace one correction through the application together. If the check is already in place, set that explanation aside.

**"No. Reviewers catch those errors anyway."** Now the disagreement is about consequences. If review stays in place, find out how much work the mistakes create. If the release removes review, examine the mistakes reviewers currently prevent. A history of correct payments under review is compatible with either an excellent assistant or an excellent reviewer.

**"No, but the cost of a trial is lower than the cost of finding out in advance."** That can be a sound judgment. Agree on what the trial will record, when to compare the results, and what would justify stopping it. If the team can reverse the change cheaply and learn from the trial, a separate study may add little.

These aren't levels of expertise. A person can understand the statistical issue, know the product better than you do, and still have no way to see the cost borne by another team. Equally, the person raising the concern may have overlooked an existing safeguard. A useful discussion gives both people a way to discover that they're wrong.

### How to tell whether someone can recognize the problem next time


After discussing invoices, try a case in a different domain. A coding assistant produces a passing patch on 80% of issues when an engineer supplies the relevant files. A team wants to use it to handle unattended issues overnight. Ask what they would want to know before scheduling the first run.

Someone might immediately ask who finds the relevant files overnight. That's evidence they recognized the assumption in a new situation. Asking them to define "system boundary" would tell us much less about whether they'd notice the missing work in a design review.

I would keep adding cases when they expose a different assumption or lead to a different action. For each one, preserve the original remark, the decision it was used to justify, why that seemed reasonable, what else could explain the evidence, and one observation that would change the decision. When a case comes from actual work, record what happened after the team acted. Until then, keep the predicted consequence clearly hypothetical.

## How the examples relate to the research


The examples above are my applications of three distinct questions. The papers address different parts of the discussion.

- **What property are we attributing to the system?** One proposal distinguishes how success varies with task demands from how behavior varies with incentives. It also asks us to specify which parts of the system we are measuring. ([Voudouris et al. 2026](#voudouris-2026), §§2.1, 5.1)
- **What would support calling the score a measure of reasoning?** One account of construct validity asks researchers to predict which other measures should be related to the score and which should be distinguishable from it, then test those predictions. ([Freiesleben 2026](#freiesleben-2026), §3)
- **Will the result apply to this use?** A change in population, system, outcome, or conditions can leave a gap between the evidence from one study and the decision it is used to support. ([Reynolds 2026](#reynolds-2026), §§2-3)

## References


- <span id="freiesleben-2026"></span>Freiesleben, T. (2026). [Establishing Construct Validity in LLM Capability Benchmarks Requires Nomological Networks](https://arxiv.org/abs/2603.15121). [Freiesleben 2026](/sources/c84d75800beb21af8a1cc54b8f79c168.bin) ([arXiv:2603.15121](https://arxiv.org/abs/2603.15121)).
- <span id="reynolds-2026"></span>Reynolds, B. (2026). [When Benchmark Inferences Do Not Compose: Projectibility in AI Evaluation](https://arxiv.org/abs/2607.26159). [Reynolds 2026](/sources/f31a48720f6829630133d42608c798d0.bin) ([arXiv:2607.26159](https://arxiv.org/abs/2607.26159)).
- <span id="voudouris-2026"></span>Voudouris, K., Thalmann, M., Kipnis, A., Hernández-Orallo, J., & Schulz, E. (2026). [Measuring What AI Systems Might Do: Towards A Measurement Science in AI](https://doi.org/10.1007/s11023-026-09805-9). Minds and Machines, 36, 50. [Voudouris et al. 2026](/sources/c6e09b51cdb03f67c6f3b1ee87b223f0.bin) ([doi:10.1007/s11023-026-09805-9](https://doi.org/10.1007/s11023-026-09805-9)). [arXiv:2603.00063](https://arxiv.org/abs/2603.00063).
