---
draft: false
toc: true
title: "Evaluating Product Behavior: Deferred Note"
description: "Evals for an AI product belong to the behavior a team has committed to provide, not to a feature. That behavior is covered by a production commitment, which states what people may rely on in real use and what the team accepts responsibility for. The implementation can change while the behavior stays the same. A gap between the expected and the observed behavior calls for fixing the system or for reconsidering the intent, which goes back to discovery. This is a short deferred note: evaluation isn't developed here yet and is kept separate from the AI product operating model, the author's principles for reasoning about product work when it is not yet known which solution will work or how well it will behave."
linkTitle: "Evaluation (Deferred)"
---

> **Status:** Deferred note. Evaluation is kept separate from the current operating model and is not developed here yet.

## 7. Evals stop being "AI tests"


In a classical architecture, evals are often conceived as:

```text
feature implementation
        ↓
eval suite
        ↓
quality gate
```


A better frame treats them as part of a **behavior management system**:

```text
Product intent
"What does good behavior mean?"
        ↓
Expected behavior
        ↓
Implementation
        ↓
Observe behavior
        ↓
Evaluate it
        ↓
Gap
   ↙          ↘
fix system   reconsider intent
   ↓             ↓
Delivery      Discovery
        ↘     ↙
       evaluate again
```


The critical implication is:

> **The eval system is not attached to the feature. It is attached to the product behavior covered by the production commitment.**

That matters because the implementation can change:

- model;
- prompt;
- orchestration;
- architecture;
- deterministic logic;
- user interaction.

The intended behavior can remain stable while all of those change.

Sometimes production evidence shows that the intended behavior itself was wrong. The finding then goes back into Discovery.
