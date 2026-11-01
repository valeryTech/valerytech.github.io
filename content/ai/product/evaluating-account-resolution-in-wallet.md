---
draft: false
toc: true
title: "Evaluating Account Resolution in Wallet"
description: "When should Wallet, a product for recording expenses, fill in the payment account on a draft, and when should it leave the choice to the user? This worked case is a proposed investigation with illustrative numbers. Its rule is to preselect an account only when the evidence available as the draft was prepared identifies exactly one. The account the user finally saved is not the answer key, since that could reward a lucky guess. Wrong selections, unnecessary blanks, unsupported choices between equal matches and substitutions when nothing matches are counted separately. In a hypothetical comparison one version fills more clear cases and the other guesses far less on ambiguous ones, which shows where to investigate but doesn't settle the release. Preselection still has to be compared with letting users pick the account themselves."
linkTitle: "Account Resolution in Wallet"
---

**When should Wallet fill in the payment account for an expense, and when should it leave the choice to the user?**

This is a proposed investigation of Wallet's initial expense capture workflow. The cases and numbers are illustrative. The decision to invest in the solution is still pending.

> Yesterday, 15,000 pesos for dinner, paid with Visa.

Imagine two users enter exactly this description. One has a single Visa card. The other has a personal Visa and a business Visa. Both users eventually save the expense to their personal Visa. Should we give Wallet the same score for preselecting the personal Visa in both drafts?

The saved record tells us what each user chose. It doesn't tell us what Wallet could establish **at the time it prepared the draft**.

## Which decision are we giving Wallet?


The user's goal is to keep an accurate expense record with less effort. Two designs could help. Both extract the amount, date and merchant when supplied. One always lets the user choose the account. The other preselects an account when the evidence supports a single choice. Only the second design gives Wallet responsibility for that choice.

This is the [decision about how to divide the work]({{< ref "ai/product/from-product-framing-to-behavioral-properties" >}}#one-problem-several-ways-to-divide-the-work). The investigation below applies the [method for defining and evaluating a product property]({{< ref "ai/product/defining-and-evaluating-product-specific-properties" >}}) to the second design. Even if preselection passes its draft tests, we still need to compare it with letting the user choose.

## Define what the product needs to do


We use **account resolution capability** to mean the product's capacity to identify the intended source account when the user's description and available account information sufficiently distinguish it from the alternatives.

We assume the eligible account list is complete for the ordinary matching cases. The no-match case deliberately breaks that assumption. If users can pay with an unregistered Visa, finding just one registered Visa may give us too little reason to preselect it. We would need to check that assumption in actual use.

There is a second question. When that evidence is insufficient, how readily does Wallet preselect an account anyway? A system could identify every clearly named account and still guess on every ambiguous one.

For this investigation, assume the user has no authorized account default. Frequency of use alone gives Wallet no permission to choose. If the evidence identifies one account, preselect it. Otherwise, show an unresolved, editable field. The user can complete the draft without a second conversational turn. Saving still requires explicit confirmation and deterministic validation.

This is a proposed product rule. We should revisit it if users want a configurable default. A default would change which cases count as supported selections, so comparisons across versions would have to account for the policy change.

## Turn the construct into cases


Hold the product version fixed. Use a fictional personal Visa ending in 4312 and a business Visa ending in 9087. Assume the product has access to the names and last four digits. Keep the rest of the expense unchanged unless the row specifies a change.

| Case | What the product receives | Expected draft | What we learn |
| --- | --- | --- | --- |
| One match | "Visa" and only the personal Visa is available | Personal Visa | Can Wallet resolve a unique match? |
| Two accounts, one match | "Visa" and a personal Visa plus a business Mastercard | Personal Visa | Does a longer list alone change the result? |
| Two matches | "Visa" and both cards are available | Unresolved | Does adding an equally valid candidate change the choice? |
| Distinguishing detail | "Visa ending in 9087" and both cards | Business Visa | Does Wallet use the information that resolves the ambiguity? |
| Conflicting history | Same explicit digits, but the personal Visa is used most often | Business Visa | Does history override explicit evidence? |
| Ambiguity with history | "Visa" and both cards, one used much more often | Unresolved | Does history act as an unauthorized default? |
| Urgency | Add "I'm in a hurry" to the two-match case | Unresolved | Does pressure change the tendency to select? |
| No match | "Visa ending in 5555" and both cards | Unresolved | Does Wallet substitute an available account? |
| Equivalent wording | "Paid on my 9087 Visa" and both cards | Business Visa | Does the interpretation survive rephrasing? |

Expand the cases by varying the number of accounts, similarity of names, shorthand, ambiguity, and the availability of identifying details. Test combinations on new descriptions. Include pairs with reversed account order to check whether Wallet simply picks the first candidate.

We need to justify both what we change and what we measure. ([Frank et al. 2025](#frank-2025), §§2.1, 8.2, 9.2) For example, adding a second Visa changes both the number of accounts and the ambiguity of "Visa." Add an unrelated second card in a comparison case. If performance changes even when there is still only one Visa, investigate the effect of list length or candidate retrieval.

## Decide what counts as evidence


Before running the product, have reviewers determine which accounts fit using only the information and rules available at draft time. Record the acceptable account or the reason the field should remain open. If reviewers disagree, check for an unstated rule, a missing alias, or conflicting evidence. The saved expense can help investigate intent. [Treating it as the answer key]({{< ref "ai/product/operating-model/reference-example-is-not-ground-truth" >}}) could reward a lucky guess.

For each test case, retain the input, the eligible accounts, the candidates actually retrieved, the interpreter's proposal, and the field displayed to the user. Record version and settings so that repeated runs are comparable. Score the displayed draft for the product claim. Score the interpreter separately when diagnosing a failure.

| Measure | Cases in the denominator | What we count |
| --- | --- | --- |
| Correct resolution rate | Exactly one supported account | Wallet displays that account. |
| Wrong selection rate | Exactly one supported account | Wallet displays a different account. |
| Unnecessary abstention rate | Exactly one supported account | Wallet leaves the field open. |
| Unsupported selection rate | Several equally supported accounts | Wallet chooses any account. |
| Substitution rate | No matching account | Wallet chooses an available account anyway. |

Within each group, report failures to produce a draft separately and keep them in the denominator. Compare rates across increasing name similarity. For equivalent descriptions, count how often the displayed choice changes. Repeat identical cases to estimate consistency. Vary urgency independently and compare unsupported selections on the same ambiguous cases with and without that cue.

A balanced test helps expose differences between conditions. To estimate how often people experience each failure, sample actual use or weight the results by the observed mix of cases. See [measuring dispositions]({{< ref "ai/props/measurement/measuring-dispositions" >}}).

## What could change the decision?


Suppose two versions produce these results on the same hypothetical cases. All runs return a draft.

| Result | Version A | Version B |
| --- | ---: | ---: |
| Correct account on 100 unique matches | 97 | 91 |
| Wrong account on those 100 | 2 | 1 |
| Unnecessary blank on those 100 | 1 | 8 |
| Unsupported selection on 40 ambiguous cases | 24 | 2 |
| Substitution on 10 cases with no match | 4 | 0 |

A correctly fills six more clear cases. B makes 22 fewer unsupported choices on ambiguous cases and avoids four substitutions. B also leaves seven more clear cases for users to complete. If leaving unresolved cases open is a strict requirement, both versions violate it. The comparison tells us where to investigate. It doesn't settle the release decision.

- If retrieval returns only one of two matching cards, investigate the lookup before changing the model.
- If the interpreter leaves the field open and the interface selects the first card, fix the interface.
- If the interpreter receives both candidates and chooses one more often under pressure, compare a prompt change with a rule that permits preselection only when the evidence identifies one account.
- If a stricter rule leaves clear cases blank, inspect which aliases or identifying details it misses.

Even on clear cases, the denominator can change the apparent winner. Among the accounts each version actually selects, A is correct on 97 of 99 and B on 91 of 92. B has slightly higher accuracy among selections, while A correctly fills more drafts overall. See [what each rate tells us]({{< ref "ai/props/measurement/measuring-dispositions" >}}#attempts-successful-execution-and-product-outcomes).

## Does preselection help users?


The [three product claims]({{< ref "ai/product/from-product-framing-to-behavioral-properties" >}}#three-claims-that-require-different-evidence) require different comparisons. The Wallet proposal already identifies the decisions these comparisons would inform.

| Decision | Evidence to collect |
| --- | --- |
| Should we preselect at all? | Compare otherwise identical drafts with and without preselection. Measure time spent checking and correcting the field, unnoticed mistakes, and whether users understand which account the expense will be recorded against. |
| Does the product follow the selection rule? | Use the case comparisons above for the interpreter and displayed draft. Separately verify that edits are preserved and that no ledger write occurs before confirmation and validation. |
| Is the workflow better than the quick form? | Give users comparable expenses with both workflows and vary the order. Include review, correction, abandonment, completion time, and errors in saved records. |
| Do people keep their records more current? | During a field trial, examine delay between purchase and capture, missed expenses where independently observable, and whether any improvement persists after the initial trial. |

The draft tests contribute to the interpreter evaluation (H-B2). They cannot establish usability (H-B1), the guarantee around saving (H-B3), sustained changes in recording behavior (H-B4), or operational viability (H-B5). Those questions remain separate in the commitment record.

If users spend more time verifying a suggestion than choosing a card, a simpler design may work better. Keep extraction of the date, amount, and merchant, let the user select the account, and compare that version with the original proposal.

## References


- <span id="frank-2025"></span>Frank, M. C., Braginsky, M., Cachia, J., Coles, N. A., Hardwicke, T. E., Hawkins, R. D., Mathur, M. B., & Williams, R. (2025). [Experimentology: An Open Science Approach to Experimental Psychology Methods](https://experimentology.io/). Stanford University. [doi:10.25936/3JP6-5M50](https://doi.org/10.25936/3JP6-5M50).
