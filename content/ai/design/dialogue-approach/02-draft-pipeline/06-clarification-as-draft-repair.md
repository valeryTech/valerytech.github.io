---
draft: false
toc: true
title: "Clarification as Draft Repair"
description: "When an assistant that records expenses asks for a missing required field, it is repairing its draft of the expense, not using a separate fallback. A draft is the structured record of a transaction that is not yet saved, refined until it passes readiness checks and the user confirms it. In the example, \"Lunch yesterday\" has no amount, so the assistant asks for it, the answer becomes a patch to the draft, and the draft is checked again to see whether it is ready for the user to confirm. This is the slot-filling pattern: fill known slots, ask for missing ones, update the frame."
weight: "60"
linkTitle: "Clarification as Repair"
---

[Reading map]({{< ref "ai/design/dialogue-approach/00-index" >}})

## Clarification as draft repair


In this model, asking a question is not a separate fallback. It is a **draft repair operation**.

Example:

```text
User: "Lunch yesterday"
```


Draft:

```json
{
  "type": "expense",
  "amount": null,
  "date": "2026-06-22",
  "category": "dining",
  "missing_fields": ["amount"]
}
```


Policy:

```json
{
  "next_action": "ask_user",
  "question": "How much was lunch?"
}
```


User:

```text
18
```


Patch:

```json
{
  "amount": 18
}
```


Then readiness check runs again.

This is exactly the **slot-filling dialogue** pattern:

```text
System fills known slots.
System asks for missing required slots.
User answers.
System updates the frame.
```


---

Related: [Transaction example: from utterance to execution]({{< ref "ai/design/dialogue-approach/02-draft-pipeline/07-transaction-example" >}}) · [Mapping the draft model to dialogue frameworks]({{< ref "ai/design/dialogue-approach/02-draft-pipeline/08-dialogue-framework-mapping" >}}).

Original text: [02-pipeline.md](/ai/design/dialogue-approach/02-draft-pipeline/06-clarification-as-draft-repair.assets/02-pipeline.txt).
