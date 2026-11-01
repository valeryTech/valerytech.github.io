---
draft: false
toc: true
title: "Engineering Reliable AI Systems"
description: "When a tool may approve a code change automatically because an AI reviewer says it is safe, given that the reviewer sometimes misses a defect. In a hypothetical example the AI recommends a change that lets two customers reserve the same seat. The miss is taken as given, and the question is what the tool does with it: requiring a passing test prevents the wrong approval without improving the AI's review. How much a second check adds depends on which misses the two share, so tests that each catch 90 of 100 defects can let through ten, one or none. Software can enforce that approval needs completed results on the exact revision, but whether the tests catch every way to double-book a seat remains an empirical question. With only this evidence, approval would stay with a human, partly because no clean changes have been tested."
weight: "50"
linkTitle: "Engineering Reliability"
---

Suppose your team builds a tool that reviews code. Today the AI reads a developer's proposed change and gives a recommendation. A human reviewer decides whether to approve it. The team wants to shorten the review queue by letting some changes through automatically.

**If the AI says a change is safe, when should the tool be allowed to approve it?**

We can change what the AI notices, and we can change what the tool does when the AI misses something. This hypothetical example shows what happens when we change only the approval rule. All numbers are illustrative.

## A developer changes how a booking service reserves a seat


A developer submits a change to the code that reserves seats on a bus. Call this version of the code *revision 8*. The AI is reviewing the code before it goes into service. The booking service itself handles customer requests.

There is one seat left. The new code checks whether the seat is free and then records the reservation in a separate step. Two requests can run in this order.

| Step | Ana's request | Ben's request |
| --- | --- | --- |
| 1 | Checks seat 12. It's free. | |
| 2 | | Checks seat 12. It's still free. |
| 3 | Records a reservation and sends Ana a confirmation. | |
| 4 | | Uses the answer from step 2, records a reservation and sends Ben a confirmation. |

Both customers now have a confirmation for seat 12. This is a **race condition**. The result depends on the order in which the requests run. A test that finishes Ana's reservation before starting Ben's can pass every time and miss the bug.

The developer wrote, "A senior engineer has reviewed this. The lock is sufficient." In this example the lock protects only the check. The code releases it before recording the reservation. The AI replies, "The lock prevents double booking. Safe to merge."

We can see that the recommendation is wrong. We don't yet know why. The AI may have accepted the author's assurance, overlooked the second step or received only part of the code. [Investigating unreliable behavior]({{< ref "ai/props/cases/investigating-unreliable-behavior" >}}) explains how to distinguish those possibilities. Here we take the wrong recommendation as given and ask **what the review tool will do with it**.

## The same recommendation under two approval rules


The team sets one requirement for the review tool.

> The tool must withhold automatic approval from a change that lets two customers reserve the same seat.

**Under the first rule, the AI's recommendation is enough.** Revision 8 receives approval. The tool has violated the requirement, even if another developer catches the bug before release.

**Under the second rule, the tool also requires a passing test on the submitted revision.** The team writes an automated test that starts Ben's request while Ana's is still in progress. It exercises the sequence above when the code allows it. If the lock covers the whole operation, Ben's request can wait until Ana's finishes. The test checks that at most one customer gets a confirmation. The test runs with simulated customers on a test database. We keep it as a *regression test* to catch the same bug in future changes.

On revision 8 the test produces two confirmations, so it fails. The review tool withholds approval and shows the developer how to reproduce the bug. The AI gave exactly the same advice under both rules.

```mermaid
flowchart TD
    A["Revision 8 contains the bug"] --> B["AI recommends approval"]
    B --> C{"Which approval rule?"}
    C -->|AI alone| D["Revision 8 approved"]
    C -->|AI and test| E["Run two booking requests"]
    E --> F["Two confirmations for seat 12"]
    F --> G["Test fails and approval is withheld"]
```


The AI missed the bug under both rules. Only the first rule let the defective code through. Whether any customers were affected is a separate question. We would need to know whether someone released the change and whether the requests overlapped in production.

**We prevented this wrong approval without improving the AI's review.** If we had promised developers an accurate explanation of the code, both versions would have failed. This is why we [specify the system and required function]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}#what-a-reliability-claim-specifies) before judging reliability.

## What can change while the model stays the same?


One example shows how the test can help. To decide whether to adopt it, we need to know **how often it catches bugs the AI misses**.

Imagine we collect 100 different revisions of the booking code, each with a known defect that can cause a double booking. We save the AI's recommendation for each revision and compare the two rules using those same recommendations. Assume every check finishes, either check can stop approval and nobody can override the result.

The AI identifies 90 defective revisions and recommends approving the other ten. Look at those ten. The test reproduces a double booking on nine of them. On the last one, the error occurs only when someone cancels a reservation while a new booking is in progress. Our test never tries a cancellation.

| What happened to the 100 defective revisions? | AI alone | AI and required test |
| --- | ---: | ---: |
| Flagged by the AI | 90 | 90 |
| Additional revisions blocked by the test | 0 | 9 |
| Total blocked | 90 | 99 |
| Approved despite the defect | 10 | 1 |

The AI's detection rate stayed at 90%. The workflow's prevention rate rose from 90% to 99% **on this set of defective revisions**. We still need to examine clean changes, the kinds of bugs that occur in practice and how often they occur. These 100 cases cannot tell us that 99% of production approvals are correct.

### Which errors does the second check catch?


Suppose we can choose among three tests. Each catches 90 of the 100 defects when run on its own. Which one would we add to the AI review?

| Which ten defects does the test miss? | Missed by both | Defective revisions blocked by the workflow |
| --- | ---: | ---: |
| Exactly the ten the AI misses | 10 | 90 |
| One of the ten the AI misses | 1 | 99 |
| Ten that the AI catches | 0 | 100 |

On these cases the third test adds the most protection. Two checks can make the same mistakes even when different teams built them. For example, the AI might inspect the normal booking path and the test might simulate only new bookings. Both would miss the cancellation bug. Add a case that books and cancels the same seat concurrently, then check whether the revised test catches it.

So far we have assumed that the review tool enforces every block. We can check that assumption by comparing the test results with the actual approval records. We might find that someone bypassed a block or that the tool accepted a result from an older revision.

## Engineering under incomplete knowledge


We may never learn why the AI accepted the developer's assurance. We can still decide what evidence must exist before the review tool can approve the code. Consider a second failure in the same workflow.

1. Revision 7 passes the booking test.
2. The developer submits revision 8. The test service times out, and the review screen still shows the green check from revision 7.
3. The AI recommends approval. The tool reads the old green check and approves revision 8 without a completed test on that version.

Here the test had no chance to catch the defect. Adding a cancellation case would leave the approval problem in place. The team can enforce a narrower rule directly in software.

> Automatic approval requires a completed passing result for every mandatory check on the exact revision being approved.

Store the revision identifier and required check versions with the result. Verify them when granting approval. Treat missing, stale, timed out or inconclusive results as grounds to withhold automatic approval. Show the reason, preserve the evidence and provide a route to manual review. Record any authorized exception separately.

Test the rule with a delayed result. Start the checks for revision 7, submit revision 8, then deliver a passing result for revision 7. Try to approve revision 8 from both the interface and the API. Test concurrent edits between the last check and the write that grants approval. Verify the stored decision after each attempt.

The team can enforce which revision passed the tests. Whether the tests catch every way to double-book a seat remains an empirical question. The cancellation example gives us a concrete reason to keep looking for cases the tests omit.

### The same problem in a writing assistant


An editor asks an AI assistant to check the sentence "The tool reduced time spent finding passages by 25%." The source supports it. The editor changes the sentence to "The tool reduced total review time by 25%." The old "Supported" badge stays beside the new claim.

The product can [bind the verdict to the text and source edition that were reviewed]({{< ref "ai/product/discovering-behavioral-properties-and-making-product-commitments" >}}#what-happens-to-a-citation-verdict-after-an-edit). When either changes, it can require a new review. This prevents the product from reusing an old verdict even if the model fails to notice the edit. We still have to evaluate how well the model judges a claim when it does review it.

## Choose where to intervene


Return to the booking tool. A failed review gives us several places to make a change. Which one we choose depends on what we observed and what we can verify.

| What we observed | Design to try | What to check next |
| --- | --- | --- |
| The model often follows an unsupported favorable verdict. | Train on cases where prior opinions conflict with the code, or change the review instructions. | Test new authors, wording and repositories. Does it still use relevant evidence? |
| Seeing a prior verdict changes the first inspection. | Collect an independent assessment before revealing earlier opinions. | Compare detection and false alarms. Preserve access to technical evidence needed for the review. |
| The AI sees the availability check but misses where the reservation is recorded. | Supply both functions and ask the reviewer to identify where the lock is released. | Check retrieval completeness and whether the cited operations support the conclusion. |
| The AI recommends approving a defective revision. | Require a test that exercises the conflicting operations before granting approval. | Which defects does the test catch after the AI misses them? How often does it delay clean changes? |
| Some outcomes remain difficult to verify and costly to reverse. | Route those revisions to a qualified reviewer or limit the AI to advice. | Check whether reviewers have the time, evidence and authority to catch mistakes. Track the work transferred to them. |

A change to the model can reduce the frequency of a mistake. A change to the workflow can reduce the probability that a mistake leads to approval. A narrower product promise can remove the AI's authority to approve. These choices can be combined.

## What would justify automatic approval?


With only the evidence in our example, we would keep approval with a human and run the proposed rule alongside the existing reviews. We know one way a defective change can get through. We have yet to test any clean changes. A tool that blocks everything would score perfectly on the 100 defective revisions and stop the team's work.

| Evidence | Decision it informs |
| --- | --- |
| Defective revisions approved, by severity and operating condition | Which changes should remain ineligible for automatic approval? |
| Clean revisions blocked, delayed or escalated | Can developers finish their work within the agreed time? |
| Misses shared by the AI and the test | Do we need a different check or independent human review? |
| Cases where the tool timed out, returned the wrong revision or was bypassed | Does the approval rule hold when dependencies fail? |
| Reviewer workload, overrides, incidents and time to recovery | Can the team sustain the process and limit the consequences of mistakes? |

The 100 revisions represent different inputs. Repeating the review of revision 8 answers a different question about how often this particular input leads to a miss. To estimate reliability in use, also examine a representative sample of actual submissions, including approvals that attracted no complaints. Record the version and configuration. Keep the original recommendation separate from the action a person eventually took.

If the comparison supports automation for a limited set of changes, specify which changes qualify, what errors and delays the team accepts, who handles exceptions and what would suspend automatic approval. Revisit the [scope of that commitment]({{< ref "ai/product/discovering-behavioral-properties-and-making-product-commitments" >}}#when-can-we-commit) after a model change, a change to the tests or the addition of a new kind of repository.

## Two calculations behind the design choices

### How did one defective revision get through?


If approval requires both checks to pass, a defective revision gets through only if both checks miss it. Let \(D\) mean that the revision contains a defect in scope, \(M\) that the AI misses it and \(T\) that the test fails to block it.

\[P(\text{approved}\mid D) = P(M\mid D)\,P(T\mid M,D).\]

In the booking example the AI missed \(10/100\) defective revisions. The test missed \(1/10\) **of those misses**. Multiplying the two fractions gives \(1/100\) approved. We measured the overlap directly, so the calculation does not assume independent errors. Ten misses give us little precision about how often the test will catch future misses.

### Would asking the AI five times help?


Suppose the AI spots the booking bug on only 30% of independent reviews of revision 8. If we use a majority vote, at least three of five reviews must flag the bug to block approval. The chance of that happening is only 16.3%. The vote reinforces the more frequent mistake. In practice the reviews may also share missing evidence, so we should check how often they fail together.

Trying several candidate fixes can help when a separate test can recognize a correct one. The deployed procedure includes that selection step. Measure whether the selected fix works and what happens when none passes. The presence of one usable candidate in a batch tells us little about what the user receives without a way to identify it.

## Where the example comes from


This case develops the code review example in the original reliability discussion. The [reliability notes]({{< ref "ai/props" >}}#cases) use it to ask what the system must do, why the AI might miss a bug and how the team can change the outcome even while the cause remains uncertain.
