---
draft: false
toc: true
title: "Organizational Capability for AI Product Engineering"
aliases:
  - "/ai-engineering/approach/my-perspective-2/"
description: "Why a company with ambition, resources, and technical staff can still lack the collective knowledge and judgment to build AI products well. This gap in organizational capability is divided into seven dimensions, from domain knowledge to the ability to learn. It wastes resources: a team with an unreliable assistant may add agents, switch models, or hire before anyone has established the cause. Bringing in expertise may not close the gap, because those who assess an expert's proposals may lack the knowledge to see their value, which is explained with Cohen and Levinthal's concept of absorptive capacity. The answer proposed is a practice of AI product engineering, and beside it a separate capability to develop that expertise within an organization."
linkTitle: "Organizational Capability"
---

I think the problem you're describing is **a gap in organizational capability for AI product engineering**.

The lack of shared language is one manifestation of it. Difficulty understanding the purpose of evaluation is another. Building unnecessarily complex architectures could be a third.

The deeper problem is how an organization acquires, develops, applies, and revises its understanding of AI engineering.

## 1. The problem


I'd formulate it this way.

> A company can have the ambition, resources, and technical personnel to build AI products while lacking the collective knowledge and judgment required to determine what to build, how to build it, how to assess its behavior, and where to invest engineering effort.
>
> This limitation affects both the products the company develops and its ability to improve how it develops them.

An important complication is that **the company may lack the expertise required to recognize its own lack of expertise.**

This creates a problem when someone with relevant experience joins the organization. The people responsible for assessing their recommendations, allocating resources, and establishing priorities may lack the knowledge needed to understand the value of their contribution.

I suspect this is particularly relevant to your situation.

## 2. What the organization might be missing


I'd distinguish seven dimensions.

| Dimension | What it includes |
|---|---|
| **Domain knowledge** | Understanding AI capabilities, limitations, behavioral properties, and sources of uncertainty. |
| **Shared conceptual model** | The concepts, distinctions, terminology, and relationships people use to understand and discuss the work. |
| **Engineering judgment** | Recognizing important problems, choosing approaches, assessing trade-offs, and anticipating failure. |
| **Methods and frameworks** | Approaches to product discovery, system design, experimentation, evaluation, delivery, and operation. |
| **Technical tools and infrastructure** | Software and infrastructure that support investigation, development, evaluation, and improvement. |
| **Organizational arrangements** | Responsibilities, authority, resource allocation, incentives, and collaboration across disciplines. |
| **Learning capability** | The ability to examine assumptions, acquire knowledge, learn from experience, and revise established practices. |

These dimensions can develop independently. A company can have sophisticated infrastructure and poor engineering judgment. It can employ excellent engineers while having leadership that makes poorly informed technical decisions.

It can also have excellent internal alignment around fundamentally incorrect assumptions.

## 3. How this leads to wasted resources


Consider a team developing an AI assistant whose answers are unreliable.

Depending on how the team understands AI engineering, it might decide to do any of the following.

- Introduce a multi-agent architecture.
- Switch to a more expensive model.
- Implement a new retrieval framework.
- Hire additional engineers.
- Invest in prompt optimization.

Each of these could be reasonable. But what if nobody has established why the assistant is unreliable?

Perhaps the underlying problem is ambiguous product requirements, missing information, conflicting business rules, or a task that should be partially handled by conventional software.

The organization can spend months implementing a solution to a problem it hasn't adequately understood.

The consequences accumulate.

| Consequence | How it develops |
|---|---|
| Misallocation of resources | Engineering capacity goes toward interventions with little demonstrated relevance. |
| Unnecessary complexity | New components introduce additional failure modes and maintenance costs. |
| Slow learning | The team makes changes without establishing what improved or why. |
| Poor product decisions | Demonstrations and subjective impressions become the basis for commitments. |
| Dependence on external advice | Vendor recommendations and influential practitioners substitute for independent assessment. |
| Underuse of expertise | Experienced engineers are assigned implementation work while consequential decisions happen elsewhere. |
| Difficulty correcting course | Existing investments make it increasingly expensive to reconsider the original assumptions. |
| Loss of experienced employees | People capable of improving the practice become frustrated and leave. |

The last two consequences can reinforce the original problem. The organization gradually loses its ability to recognize and correct its mistakes.

## 4. Why acquiring expertise is itself a problem


There is an established concept in organizational research called **absorptive capacity**. It describes an organization's ability to recognize the value of new external knowledge, understand it, and apply it. This ability depends partly on the knowledge the organization already possesses. ([Cohen and Levinthal 1990](#cohen-1990))

I think this concept explains part of your experience particularly well.

Imagine that you join a company and propose establishing an evaluation capability.

To evaluate your proposal intelligently, leadership needs some prior understanding of several things.

- Why AI system behavior requires investigation.
- What uncertainty exists in the current product.
- How that uncertainty affects engineering and business decisions.
- What evidence could reduce it.
- How to assess the cost and expected benefit of obtaining that evidence.

Without this foundation, your proposal may appear to be additional engineering overhead.

Meanwhile, a proposal to implement another agent can appear to deliver an immediately recognizable feature.

**The organization may systematically favor work whose value it already understands, even when unfamiliar work would produce substantially greater value.**

This also explains the influence of AI gurus. When people lack the knowledge to assess competing recommendations independently, reputation, popularity, confidence, and compelling demonstrations become substitutes for technical judgment.

## 5. What you would need to introduce


I would describe what you're developing as a **practice of AI product engineering**.

The toolset supporting that practice would include several kinds of instruments.

| Instrument | Purpose |
|---|---|
| Shared vocabulary and domain models | Help people describe and reason about the same phenomena. |
| Explanatory models | Help people understand how AI systems behave and why particular problems arise. |
| Decision frameworks | Help teams determine what questions to ask, what alternatives to consider, and where to invest. |
| Engineering methods | Provide ways to investigate, design, implement, evaluate, and operate systems. |
| Reference implementations and worked examples | Make unfamiliar concepts understandable through concrete experience. |
| Technical infrastructure | Make the methods practical and repeatable. |
| Organizational practices | Establish how knowledge enters planning, design, reviews, and decisions. |

Your [My Perspective on AI Engineering]({{< ref "ai-engineering/approach/my-perspective" >}}) already describes much of this practice.

I would extend your thinking in one direction. You are developing two related capabilities.

1. **The capability to engineer AI products.**
2. **The capability to develop AI engineering expertise within an organization.**

The second includes education, adoption, organizational learning, knowledge transfer, and changes to how decisions are made. It deserves independent consideration.

## References


- <span id="cohen-1990"></span>Cohen, W. M., and Levinthal, D. A. (1990). [Absorptive Capacity: A New Perspective on Learning and Innovation](https://doi.org/10.2307/2393553). DOI:10.2307/2393553.
