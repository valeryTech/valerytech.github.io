---
draft: false
toc: true
title: "Discovery and Delivery"
description: "When product work counts as discovery and when as delivery: the two are told apart by their main purpose, not by artifact, environment or time. Discovery mainly reduces uncertainty that matters to a decision; delivery mainly builds and operates behavior intended for production use. A narrow production test can therefore be discovery, and a small monitored release can be both. Discovery doesn't have to remove all uncertainty before delivery work can happen. The question is whether the evidence is sufficient for the next commitment, given its cost, consequences, reversibility and remaining uncertainty. The two keep informing each other without a handoff. Any test in real use still needs a production commitment, which states what people may rely on in real use and what the team accepts responsibility for, and that commitment has to match the test's possible effects."
linkTitle: "Discovery and Delivery"
---

Discovery and delivery are two kinds of work. They are distinguished by their main purpose, not by when they happen.

- **Discovery** is work done mainly to reduce uncertainty that matters to a decision.
- **Delivery** is work done mainly to build and operate product behavior intended for production use.

They can happen at the same time. `Implementation` can expose new questions. Production can provide evidence that cannot be obtained elsewhere. New evidence can change the problem, the solution, or the behavior the product should provide.

## Classify the work by its purpose


An artifact, environment, or technical activity does not determine whether work is discovery or delivery.

For example:

| Work | Main purpose | Kind of work |
| --- | --- | --- |
| Build a prototype to see whether people understand an interaction | Learn whether an assumption is reasonable | Discovery |
| Run a narrow production test to learn about real inputs | Reduce uncertainty using production evidence | Discovery |
| Implement a known authorization rule for supported behavior | Meet a production obligation | Delivery |
| Add rollback and recovery for supported behavior | Operate the product dependably | Delivery |
| Release a small part with monitoring | Provide behavior and learn from real use | Both |

The label matters only when it helps choose the right standard for the work. Discovery still needs controls when it can affect people, data, or production systems. Delivery still needs fast feedback and room to learn.

## Frame before acting, learn after acting


The phrase ["ready-fire-aim"](https://www.svpg.com/build-to-learn-faq/) describes launching changes quickly and hoping useful outcomes follow. That is a poor substitute for knowing which problem a change addresses and what its results would mean. Acting first and defining success afterward makes the results hard to interpret and can turn general customers into unwilling test subjects. The opposite mistake is treating an initial plan as settled and refusing to revise it when implementation or real use reveals something new.

Before acting, frame the next decision: what problem or outcome matters, which assumption or production obligation is at issue, what evidence could change the decision, and how much exposure the action justifies. A small, reversible test may need only brief framing. A consequential production change needs stronger evidence and clearer operating responsibilities.

Discovery can move quickly through controlled tests of named questions. A test involving real users or systems still needs limits, safeguards, observation, and a way to stop it. Delivery can release a narrow scope while learning from use, but the team must first state what people may rely on within that scope and how it will support and recover the behavior: who and what is supported, what happens when the system cannot provide that behavior, and how failures will be detected and handled. The commitment can be narrow, and learning does not end when delivery begins.

In outline, leadership gives the team a problem and a desired outcome, discovery tries to find a solution worth building, delivery creates the production solution, and the team then sees whether the outcome actually happens. This outline is not an order of thinking and doing.

The recurring pattern is **frame the decision -> act within justified limits -> inspect the result -> revise the next commitment**. Discovery and delivery differ in the purpose and obligations of the work, not in whether thinking happens before or after action.

## Use evidence to choose the next commitment


Discovery does not need to remove all uncertainty before delivery work can happen. The question is narrower:

> Is the evidence sufficient for the next commitment, given its cost, consequences, reversibility, and remaining uncertainty?

The next commitment may be:

- another investigation;
- an implementation step;
- a limited production test;
- a narrow release;
- supported production use.

A [Production Commitment]({{< ref "ai/product/operating-model/production-commitment" >}}) adds defined obligations to product behavior in real use. It does not end discovery or begin a separate delivery phase.

Any test involving real use still needs a production commitment that matches how many people or systems it can affect and how serious those effects could be. State what people may rely on, the limits, how the test will be observed, and how it can be stopped or withdrawn.

The [`risk model`]({{< ref "ai/product/risk-areas/risk-areas-model" >}}) explains how assumptions, uncertainty, consequences, and evidence inform this decision.

## Keep information moving in both directions


Discovery can inform delivery with:

- the current understanding of the problem and intended change;
- candidate solutions and alternatives considered;
- important assumptions and consequences if they are false;
- evidence and its limits;
- known constraints and remaining uncertainty.

Delivery can inform discovery with:

- constraints found during implementation;
- behavior observed under real conditions;
- failures and operating limits;
- user responses;
- changes in the target condition and the broader result that motivated the work.

This is not a handoff. It is a continuing exchange between learning, implementation, operation, and observation.

## Reconsider the work when its purpose changes


The same work may change purpose over time.

A prototype created to answer a question may later become a reference for production behavior. Existing production code may be used in an investigation. A delivery task may uncover uncertainty that requires a separate test.

When this happens, restate:

- the decision being made;
- the assumption or obligation involved;
- the evidence needed;
- the standard the work must meet;
- the commitment that may follow.

Do not treat discovery as complete because implementation has started. Do not treat production work as an acceptable default test when cheaper credible evidence is available.

## Library sources


- [Tan et al. 2024](/sources/70b69df084508ef62121bd0664a1d392.bin), *Effective Machine Learning Teams*
