---
draft: false
toc: true
title: "Intent-Driven Architecture: DDD, Use Cases, and ADRs"
description: "Practices that keep the reason for a system visible in its design: domain language, Event Storming, use cases and decision records. Structural diagrams show how a system is organized, but do not by themselves explain why a component exists. Domain-Driven Design (DDD) starts from the language of the business, and Event Storming works backward from domain events to the user actions and data behind them. Clean Architecture puts entities and use cases at the center, so top-level directories can be named after capabilities such as SubmitLoanApplication instead of Controllers or Views. Architecture Decision Records (ADRs) keep each choice with its reason, context and consequences. A short concept note."
linkTitle: "Intent-Driven"
---

User needs, Jobs-to-be-Done (JTBD), and other product concerns can provide the starting point for reasoning about a software system. Structural diagrams, including C4 views, show how a system is organized. They can leave the forces, factors, and context behind that design unexplained. They do not by themselves explain why a component exists. An interaction such as "the user sends an email and the system responds" still needs to explain which problem the interaction solves.

## Language and DSL


Reasoning starts in domain terms.

DDD is an example of a method for **anchoring** software architecture to the business problem, or "Domain." Rather than starting with databases or static classes, DDD starts with the language of the business.

## DDD practices


**Event Storming:** This is a collaborative workshop technique within the DDD ecosystem. The workshop starts with **Domain Events**: occurrences that matter to users or the business. The workshop then works backward from those events to identify triggers (commands/user actions) and the data needed to make the decisions.

## Clean Architecture (Use-Case Driven Architecture)


Popularized by Robert C. Martin (Uncle Bob) and echoing Ivar Jacobson's earlier work, Clean Architecture dictates that a system's architecture should "scream" its intent, not its framework.

- **The Approach:** At the very center of the architecture are **Entities** (enterprise business rules) and **Use Cases**(application business rules). Frameworks, databases, and UI are pushed to the outer layers as implementation details.
- **Why it fits:** A use-case-driven application can organize its top-level directories around capabilities such as `SubmitLoanApplication` or `RouteDelivery`. The architecture is explicitly organized around the JTBD rather than technical layers such as `Controllers` or `Views`.

## Decision records


Architecture Decision Records (ADRs) record a decision, why it was made, its context, and its consequences. They keep those choices connected to product and domain concerns.

## Library sources


- [Martin 2018](/sources/0f46f5de730b51708bc07368aedb47d5.bin), *Clean Architecture* -- on *Clean Architecture (Use-Case Driven Architecture)*
- [Wlaschin 2018](/sources/3165b993e939de6a47737a073d7633a4.bin), *Domain Modeling Made Functional* -- chapter 1, "Understanding the Domain Through Business Events" (domain events, an Event Storming session worked through, commands triggering workflows) and "Creating a Ubiquitous Language"; chapter 2, "Fighting the Impulse to Do Database-Driven Design" and "...Class-Driven Design"; the chapter 1 sidebar "Workflows, Scenarios, and Use Cases", separating user-centric scenarios and use cases from business processes and workflows; on *DDD practices*, *Language and DSL* and *Clean Architecture (Use-Case Driven Architecture)*

Further reading:

- [Harmel-Law 2025](/sources/0504f0a13beb3cf493c31190f42b04e5.bin), *Facilitating Software Architecture*
- [Buchgeher et al. 2023](/sources/5c446ae84aa48fee878017f550a6970e.bin), *Using Architecture Decision Records in Open Source Projects* ([doi:10.1109/ACCESS.2023.3287654](https://doi.org/10.1109/ACCESS.2023.3287654))
- [Tyree and Akerman 2005](/sources/9d1ceedede8bdd58eda1d3edd575acd6.bin), *Architecture Decisions: Demystifying Architecture*
- [Jacobson et al. 2019](/sources/9b6d010e0b6bd9966283697b3a7e99f6.bin), *The Essentials of Modern Software Engineering*
