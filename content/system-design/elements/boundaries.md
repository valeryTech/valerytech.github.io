---
draft: false
toc: true
title: "Architecture Style and Service Boundaries"
description: "Should a system be one deployable unit or several, where should the boundaries go, and how do you move from one arrangement to the other? A monolith suits a small team, an early product or a domain whose boundaries are still unclear; microservices fit when several teams need to release independently or parts have very different scaling or availability needs; a modular monolith sits between them. A boundary is judged by which data must change atomically, how often changes need coordination, coupling and data ownership, and one that forces most requests to call several services is probably in the wrong place. For migration the main patterns are the strangler application and the anti-corruption layer, with Newman's argument for not migrating when the goals do not require it. Every other design question in the building blocks section, such as who owns the data or how services talk to each other, depends on the answer to this one."
linkTitle: "Boundaries"
---

**Question:** should the system be one deployable unit or several, where should the boundaries go, and how do you move from one arrangement to the other?

Every other hub in this section depends on this answer. Once a design has several services, it needs answers for [Data Across Services]({{< ref "system-design/elements/data-across-services" >}}), [Communication]({{< ref "system-design/elements/communication" >}}), [the request path]({{< ref "system-design/elements/request-path" >}}), [Containing Failure]({{< ref "system-design/elements/containing-failure" >}}), and [Operating Services]({{< ref "system-design/elements/operating-services" >}}).

## Forces


- **Independent deployment and team autonomy:** teams that release on their own schedule need parts they can change and deploy alone. Team structure and system structure tend to mirror each other (Conway's law).
- **Different scaling needs:** a function with a distinct load profile can scale separately. See functional decomposition in [scalability]({{< ref "system-design/nfr/scalability" >}}#four-scaling-strategies).
- **Fault isolation:** a failure in one service need not take down the others, provided failure is [contained]({{< ref "system-design/elements/containing-failure" >}}).
- **Cost of distribution:** network calls, partial failure, cross-service consistency, and more to deploy and observe.
- **Cohesion and change:** things that change together should stay together. A feature that needs changes in several services needs coordinated releases.

## Architectural style


| Pattern | Mechanism | Fits when | Costs and what it leads to |
| --- | --- | --- | --- |
| Monolithic architecture | The application is one deployable unit. It can still be modular inside. | A small team, an early product, or a domain whose boundaries are still unclear. | Every change ships together; one scaling profile; without modular discipline the code loses its internal boundaries. |
| Microservice architecture | A collection of independently deployable, loosely coupled services, each owning its data. | Several teams need to release independently, or parts of the system have very different scaling, availability, or technology needs. | Everything in the other hubs: distributed data, communication, discovery, failure handling, deployment, and observability. |

**Defining properties of microservices** (from the Newman excerpts in [collected reading]({{< ref "system-design/to-sort/architecture-reading-notes" >}})):

- **Independent deployability:** this is how releases are normally done, not only something that is possible.
- **Modeled around a business domain:** cross-service changes are expensive, so boundaries should make them rare.
- **Owning their own state:** other services ask for data through the service's interface.
- **Information hiding:** the implementation can change freely as long as the networked interface stays compatible.

A **modular monolith** sits between the two: boundaries are enforced inside one deployable unit. Modularity concerns what can change independently, not only how the system is divided. See [The Golden Age of Modularity](https://vladikk.com/2025/03/30/golden-age-of-modularity/).

**In an interview:** the [extended framework collection]({{< ref "system-design/interview/frameworks/extended-collection" >}}) advises designing a basic working system first, such as a monolith. It lists defaulting to microservices, or bringing Kafka, Kubernetes, and microservices to a small-scale problem, among common interview errors and biases. Walkthroughs often draw separate services anyway. Treat them as a logical decomposition and say whether they need to be deployed separately.

## Where to draw boundaries


| Pattern | Mechanism | Fits when | Costs and what it leads to |
| --- | --- | --- | --- |
| Decompose by business capability | Services correspond to what the business does, such as order management or delivery. | Capabilities are stable and recognizable. | Capabilities can be coarse; requires understanding the business. |
| Decompose by subdomain | Services correspond to domain-driven design subdomains (core, supporting, generic) and their bounded contexts. | The domain is complex enough to justify modeling it. | Modeling effort; boundaries shift as understanding improves. |
| Self-contained service | A service can answer synchronous requests without waiting for other services. | A request path must stay available when other services are down. | Relies on local copies of other services' data, so it is eventually consistent. See [CQRS and command-side replicas]({{< ref "system-design/elements/data-across-services" >}}#queries-that-need-several-services). |
| Service per team | Each team owns one service. | Team boundaries match domain boundaries; autonomy is the main goal. | The team structure determines the service size. |

**Heuristics for a boundary:**

- **Atomic invariants:** keep data that must change atomically in one service.
- **Coordinated changes:** cut where changes rarely need coordination.
- **Coupling:** balance integration strength, distance, and volatility (Khononov). Strong coupling is acceptable between components that are close together or rarely change. See [Coupling and Modularity]({{< ref "engineering/architecture/coupling" >}}) for the full model.
- **Ownership:** check who owns the data each operation needs. A boundary that forces most requests to call several services is probably in the wrong place.

## Refactoring to services


| Pattern | Mechanism | Fits when | Costs and what it leads to |
| --- | --- | --- | --- |
| Strangler application | Route functionality incrementally to new services around the existing system until the old one can be retired. | An existing system must keep running during the migration. | Two systems run in parallel for a long time; a routing layer to maintain. |
| Anti-corruption layer | A translation layer between the new service's model and the legacy model. | The legacy model would otherwise leak into the new design. | Translation code to maintain. |

Newman (2020) adds:

- **branch by abstraction:** replace an implementation behind an abstraction inside the monolith;
- **parallel run:** run old and new implementations side by side and compare their results (see the [deployment notes]({{< ref "engineering/platform/deployment" >}}));
- **decorating collaborator** and **change data capture;**
- a chapter on decomposing the database.

He also argues for not migrating when the goals do not require it.

## Leads to


- Private data per service leads to [Data Across Services]({{< ref "system-design/elements/data-across-services" >}}).
- Services that call each other lead to [Communication]({{< ref "system-design/elements/communication" >}}) and [the request path]({{< ref "system-design/elements/request-path" >}}).
- More deployable units lead to [Operating Services]({{< ref "system-design/elements/operating-services" >}}) and [Containing Failure]({{< ref "system-design/elements/containing-failure" >}}).

## Seen in cases


- [Ticketmaster]({{< ref "system-design/projects/ticketmaster" >}}): separates event browsing from booking. The two have different load and consistency needs.
- [Scalability]({{< ref "system-design/nfr/scalability" >}}): functional decomposition as one of four scaling strategies.
- **AI and RAG:** the [boundary map in design pressure]({{< ref "engineering/eng-exp/design-pressure" >}}) splits a single-turn RAG and tool assistant into modules that can each be tested with fixtures. The boundaries are at code scale, but they are chosen by the same question: what must change and be verified independently.

## Gaps


- A worked decomposition of one case by capability and by subdomain, comparing the results.
- Domain-driven design: bounded contexts and context mapping. The ACL is one context-mapping pattern.
- Team structure: Newman, chapter 15.

## Sources


- [Monolithic architecture](https://microservices.io/patterns/monolithic.html), [microservice architecture](https://microservices.io/patterns/microservices.html), [decompose by business capability](https://microservices.io/patterns/decomposition/decompose-by-business-capability.html), [decompose by subdomain](https://microservices.io/patterns/decomposition/decompose-by-subdomain.html), [self-contained service](https://microservices.io/patterns/decomposition/self-contained-service.html), [service per team](https://microservices.io/patterns/decomposition/service-per-team.html), [strangler application](https://microservices.io/patterns/refactoring/strangler-application.html), [anti-corruption layer](https://microservices.io/patterns/refactoring/anti-corruption-layer.html) -- microservices.io. Full [pattern index](https://microservices.io/patterns/index.html).
- [Microservices -- Martin Fowler and James Lewis](https://martinfowler.com/articles/microservices.html) and [Microservices and the First Law of Distributed Objects](https://www.martinfowler.com/articles/distributed-objects-microservices.html).
- The microservices chapter of *Fundamentals of Software Architecture* (Richards and Ford).
- [Video](https://www.youtube.com/watch?v=LcJKxPXYudE): noted as good, including its comments.
- Richardson 2019: chapter 2 (decomposition), chapter 13 (refactoring). Newman 2021: chapters 1-3 and 15. Newman 2020: chapters 1-3.

## Library sources


- [Newman 2020](/sources/bd80be1c01a1cbf103cccdc8957f91bc.bin), *Monolith to Microservices: Evolutionary Patterns to Transform Your Monolith* -- on *Refactoring to services*
- [Newman 2021](/sources/af58a5432d5991ea30cd296ba11a12dc.bin), *Building Microservices: Designing Fine-Grained Systems, Second Edition* -- on *Architectural style*
- [Richardson 2019](/sources/cdfacd78fbf9383e0e2361fff5f38b30.bin), *Microservices Patterns: With Examples in Java* -- chapters 2 and 13
- [Khononov 2025](/sources/d01916d843bdf15a2ab54159c7c865bf.bin), *Balancing Coupling in Software Design* -- on *Where to draw boundaries*
- [Wlaschin 2018](/sources/3165b993e939de6a47737a073d7633a4.bin), *Domain Modeling Made Functional* -- chapter 1, "Creating a Solution Using Bounded Contexts" (guidelines for drawing contexts, context maps, core, supportive and generic domains), and chapter 3, "Bounded Contexts as Autonomous Software Components" (monolith first, the distributed monolith) and "Contracts Between Bounded Contexts" (shared kernel, customer/supplier, conformist, anti-corruption layer); on *Where to draw boundaries*, *Refactoring to services* and *Gaps*

Further reading:

- [Richards and Ford 2025](/sources/2d49b5a0c9a1eb1beeb05703a3d3d23e.bin), *Fundamentals of Software Architecture, 2nd Edition*
- [Dragoni et al. 2017](/sources/08a96eab194a02c3a45d2dff355561ee.bin), *Microservices: yesterday, today, and tomorrow* ([arXiv:1606.04036](https://arxiv.org/abs/1606.04036))
- Gandhi et al. 2024, *Head First Software Architecture*
