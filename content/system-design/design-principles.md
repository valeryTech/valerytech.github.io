---
draft: false
toc: true
title: "System Design Principles"
description: "Four principles for architectural choices: start with context, use feedback, make interactions and ownership explicit, and compare choices in their setting. The starting point is that design is contextual, so the users, boundaries, workload, organization and expected changes determine which trade-offs matter. In practice this means choosing what to build according to what you need to learn, showing for each important flow who calls whom and which component owns the state, and stating what evidence or change in requirements would make you revisit a choice. Microservices bring questions of their own, to be asked before a service boundary is added to a design. A reading list follows, with architecture views such as the C4 model, writers such as Ruth Malan and Vlad Khononov, and engineering case studies from Netflix."
document_status: "canonical"
linkTitle: "Design Principles"
---

System design is contextual: the users, boundaries, workload, organization, and expected changes determine which trade-offs matter. A design describes both the parts and their interactions over time.

## Start with the context


Identify what is inside the system, what is outside it, and what crosses the boundary. Connect technical choices to user needs and the few [architectural characteristics]({{< ref "system-design/nfr/non-functional-requirements" >}}) that drive this design.

Include the lifecycle in the analysis: how data is created, read, changed, and removed; how the system is deployed and operated; and how the design might evolve. The relevant architecture views depend on the question being examined.

## Use feedback to improve the design


Keep the feedback loop short. A whole-team whiteboard session, a concrete request trace, a prototype, or a small implementation can expose gaps in the current model. Treat mistakes as information for the next iteration.

An MVP or proof of concept can help test assumptions about requirements and constraints. Choose what to build according to what you need to learn. See [Minimum Viable Product, Revisited](https://tidyfirst.substack.com/p/minimum-viable-product-revisited).

## Make interactions and ownership explicit


For each important flow, show who calls whom, what information crosses the boundary, and which component owns the state. These questions connect the diagram to behavior.

Microservices bring particular questions about inter-process communication, state ownership, consistency across services, independent deployment, and distributed tracing. Use these questions to examine a service boundary before adding it to a design. Each has a hub: [Boundaries]({{< ref "system-design/elements/boundaries" >}}), [Communication]({{< ref "system-design/elements/communication" >}}), [Data Across Services]({{< ref "system-design/elements/data-across-services" >}}), and [Operating Services]({{< ref "system-design/elements/operating-services" >}}).

Modularity concerns what can change independently as well as how the system is divided. See [The Golden Age of Modularity](https://vladikk.com/2025/03/30/golden-age-of-modularity/).

## Compare choices in their setting


Name the problem, the constraints, the plausible alternatives, and the consequence of each choice. Select an approach and state what evidence or change in requirements would make you revisit it.

Use the [Problem Solving Checklist]({{< ref "system-design/problem-solving-checklist" >}}) alongside any of the [interview frameworks]({{< ref "system-design/interview/frameworks" >}}). Keep a practical toolbox and use short questions or flash cards to recall it during design work.

## Models and further reading


- **Architecture views:** [C4 model](https://c4model.com/) and the [Zachman framework](https://en.wikipedia.org/wiki/Zachman_Framework); the original notes also mention TOGAF.
- **Distributed-system topics to study:** consistency models, the CAP theorem, and the [C10k problem](https://en.wikipedia.org/wiki/C10k_problem). Follow the [Pattern Map]({{< ref "system-design/elements/pattern-map" >}}) for related topics.
- **Architecture writers:** [Ruth Malan](https://www.ruthmalan.com/), Vlad Khononov's "Balancing," [Diana Montalion](https://www.youtube.com/watch?v=m7cWdYVAzX0), and [Christian Posta](https://blog.christianposta.com/).
- **Operational and cost perspectives:** [The Frugal Architect](https://thefrugalarchitect.com/) and the [AWS Architecture Center](https://aws.amazon.com/architecture).
- **Engineering case studies:** Netflix's [distributed counter](https://netflixtechblog.com/netflixs-distributed-counter-abstraction-8d0c45eb66b2), [data gateway](https://netflixtechblog.medium.com/data-gateway-a-platform-for-growing-and-protecting-the-data-tier-f1ed8db8f5c6), and [adaptive concurrency limits](https://medium.com/@NetflixTechBlog/performance-under-load-3e6fa9a60581).

See the [resource catalog]({{< ref "system-design/resources" >}}) for more courses, talks, and papers. The [earlier principles note]({{< ref "system-design/archive/architecture-principles-v0" >}}) preserves the original wording and links.

## Library sources


- [Malan 2024](/sources/03dc32f4732b19bc4efbd0397d834ee8.bin), *System Design and Software Architecture* -- on *System Design Principles*
- [Khononov 2025](/sources/d01916d843bdf15a2ab54159c7c865bf.bin), *Balancing Coupling in Software Design* -- on *Models and further reading*

Further reading:

- [Brown 2026](/sources/98db09f724a7584933b9628fbab6dd54.bin), *The C4 Model: Visualizing Software Architecture*
- [Dragoni et al. 2017](/sources/08a96eab194a02c3a45d2dff355561ee.bin), *Microservices: yesterday, today, and tomorrow* ([arXiv:1606.04036](https://arxiv.org/abs/1606.04036))
- [Shahin et al. 2014](/sources/01d5f2119350ceab0319f4458392fb35.bin), *A systematic review of software architecture visualization techniques* ([doi:10.1016/j.jss.2014.03.071](https://doi.org/10.1016/j.jss.2014.03.071))
- [Beck 2023](/sources/ae99c238fe03cba552ab952028d77230.bin), *Tidy First? A Personal Exercise in Empirical Software Design*
- [Montalion 2024](/sources/4e131c4b627c9e4081b5866388a1ecc2.bin), *Learning Systems Thinking*
