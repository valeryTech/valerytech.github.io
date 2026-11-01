---
draft: false
toc: true
title: "Discovery-Delivery Interface and the Solution as Central Object"
description: "What passes between discovery and delivery when one team does both, and what it is that changes state. This is the part of a working draft on the empowered-team model that concerns discovery and delivery, kept with editorial comments; it is not the current position. The interface is conceptual and works in both directions, and it is not a handoff. An earlier version names four things that cross it: a sufficiently defined solution, evidence that justifies the investment, shared understanding, and additional delivery requirements. A later proposal names three: a candidate solution, the evidence for it with the remaining risk, and known constraints. Shared understanding is then a property of the team. A second proposal makes the solution, and not the feature, the central object: discovery and delivery are activities, and the solution moves from idea and prototype to a live product. The draft also proposes the experiment as the unit of work during uncertain AI discovery."
linkTitle: "Interface and Solution"
---

> **Editorial note:** This is the part of a working draft on the empowered-team model that concerns discovery and delivery. It was partly written with a language model, and it is not the current position, which is in [Discovery and delivery]({{< ref "ai/product/discovery-and-delivery/discovery-and-delivery" >}}). The draft's comparison of feature teams and empowered teams is in [Feature team and empowered team]({{< ref "ai/product/operating-model/comparisons/feature-team-and-empowered-team" >}}), and its capability funnel is in [Capability funnel]({{< ref "ai/product/operating-model/working-notes/capability-funnel" >}}). Comments marked as editorial are later judgments.

## Purpose, not chronology


When an empowered team is given a problem by product strategy, its build-to-learn work is primarily solution discovery. The team still has to understand the problem, and exploring solutions may deepen that understanding.

Discovery and delivery are a conceptual model, not serialized phases. Both happen continuously, and learning also happens during delivery and after deployment.

The distinction is therefore about **purpose of work**, not chronology:

- Discovery: build something primarily to reduce uncertainty.
- Delivery: build something primarily to operate for customers.

SVPG explicitly says learning continues in production and that the ultimate test of whether the problem was solved and outcome achieved can only happen once the product is live. ([Cagan 2026b](#cagan-2026b))

## Interface


The key point is that it is a **conceptual interface inside one team**, not a handoff between phases or groups. Discovery and delivery run continuously and the same cross-functional team owns both. The model warns against one group learning and another group executing. **Discovery and delivery are two continuous, parallel activities of the same cross-functional team**. ([Cagan 2020c](#cagan-2020c))

"We have enough evidence that this solution is worth building" or "We have sufficient evidence to believe this solution will work."

We can now place a candidate solution at the Discovery-Delivery interface and ask a very concrete question: **what evidence should exist before we spend Delivery capacity productizing it, and which uncertainties can only be resolved after it becomes live?**

- Discovery asks: Do we have enough evidence that this is the solution worth building?
- Delivery asks: Can we turn this into the production-quality solution customers can depend on?

Cagan describes the transition as: once the team has evidence that it knows the solution it needs, engineers build the production-quality software. In the newer material, the prototype is the primary way the discovered solution is communicated -- "prototype as spec" -- with use cases and non-functional requirements supplementing it where needed. ([Cagan 2015](#cagan-2015); [Cagan 2026b](#cagan-2026b))

So our interface can be modeled as:

DISCOVERY: effective solution + evidence + prototype + shared team understanding + relevant constraints / NFRs -> conceptual interface -> DELIVERY

But this is **not a handoff**. The same PM, designer, and engineers are responsible for both activities; having one group learn and another group execute is an anti-pattern.

This is a **two-way interface**.

Discovery influences Delivery:

- what solution to productize;
- intended customer experience;
- known risks and constraints;
- evidence about value/usability/feasibility/viability.

Delivery influences Discovery:

- engineering knowledge shapes feasible solution ideas;
- implementation can reveal constraints;
- production generates much richer usage data;
- actual outcomes can show that the solution hypothesis was wrong.

### What crosses the interface?


There seem to be four things.

**1. A solution, sufficiently defined.** Discovery has moved from many possible approaches to a particular solution that the team believes is worth productizing.

We use prototype as the main representation of that solution -- **"prototype as spec."** The prototype communicates what the intended experience should be.

**2. Evidence that justifies the investment.** The decision to productize isn't simply: prototype works -> delivery

Discovery tests the solution against the four risks. Cagan explicitly says the team seeks "evidence (or, when necessary, proof)" that something is worth building and deploying. ([Cagan 2025](#cagan-2025)) The amount and kind of evidence depend on the risk.

So conceptually:

Solution S + Evidence Evalue + Evidence Eusability + Evidence Efeasibility + Evidence Eviability │ ▼ decision: worth production investment?

**3. Shared understanding.** This is easy to miss. The engineers who will productize the solution are already participating in discovery. They have seen prototype iterations, assessed feasibility, contributed technical ideas, and developed an understanding of why the solution looks the way it does.

When engineers have interacted with the discovery prototype, asked questions, and identified missing use cases, later implementation is faster and has fewer expensive detours.

**4. Additional delivery requirements.** The prototype doesn't necessarily encode everything required for production.

A PRD may supplement the prototype with things that are hard to represent there -- for example specific use cases and non-functional requirements such as expected scale. The warning is that the PRD supplements discovery; it doesn't replace discovery. ([Cagan 2026b](#cagan-2026b))

> **Editorial comment:** This is the earlier four-part version. The same team does both kinds of work, and the interface is not a handoff. The three-part version below was the one selected when the draft was first sorted, because shared understanding is a property of the continuing team and not something passed between groups.

## A three-part interface


Interface refinement proposal: simplify the current four-part interface because its items are different kinds of things.

The earlier formulation above says that Discovery -> Delivery carries a sufficiently defined solution, evidence, shared understanding, and additional delivery requirements. Proposed three-part formulation:

```text
                     DISCOVERY
                  build to learn
                        │
                        │
                        ▼
              ┌───────────────────┐
              │ Candidate solution│
              │                   │
              │ Evidence / risk   │
              │ profile           │
              │                   │
              │ Known constraints │
              └───────────────────┘
                        │
                        ▼
                     DELIVERY
                  build to operate
```


More precisely:

|What crosses|Meaning|
|---|---|
|**Candidate solution**|What we currently believe should be productized. A prototype may be its main representation.|
|**Evidence / risk profile**|Why we believe it is worth the production investment, plus material uncertainty that remains.|
|**Known constraints**|Business and technical conditions Delivery must respect: scale, security, compliance, integrations, etc.|

The **risk profile** can stay deliberately abstract:

```text
Risk profile

Value       ───── evidence / remaining uncertainty
Usability   ───── evidence / remaining uncertainty
Feasibility ───── evidence / remaining uncertainty
Viability   ───── evidence / remaining uncertainty
```


Those four dimensions come directly from the Four Big Risks: whether users choose it, can use it, engineering can build it with the available technology/time/skills, and whether it works for the business. The important principle is to address these risks early and collaboratively. ([Cagan 2017](#cagan-2017))

Proposal: remove **shared understanding** from the list of things "passed." It is important, but in this model it is a property of the team, not an interface artifact. The earlier formulation establishes that Discovery and Delivery are continuous activities of the same cross-functional team and explicitly warns against treating this as a handoff.

Proposed interface wording:

> **Delivery begins from a candidate solution, the evidence supporting it, its remaining risk profile, and the constraints already known.**

And the two-way nature remains:

```text
Discovery                           Delivery
─────────                           ────────

solution hypothesis ─────────────► production implementation
evidence / risk profile ─────────►
known constraints ───────────────►

                  ◄────────────── implementation findings
                  ◄────────────── operational constraints
                  ◄────────────── production evidence
                  ◄────────────── measured outcomes
```


This fits the earlier distinction: Discovery primarily reduces uncertainty; Delivery primarily creates something customers can depend on.

Terminology proposal: avoid saying that the four risks are fully "passed." Discovery only needs **enough evidence to justify the next investment**. The earlier formulation includes an important limitation: even an "effective solution" at the end of Discovery hasn't proved the business outcome; that ultimately requires a live product.

That gives us a fairly clean conceptual model:

```text
Problem + desired outcome
          │
          ▼
      DISCOVERY
          │
          │  candidate solution
          │  evidence + risk profile
          │  known constraints
          ▼
      DELIVERY
          │
          ▼
     Live product
          │
          ▼
  Outcome evidence
          │
          └──────────────► Discovery
```


Proposed level of detail for the main model: explain prototype-as-spec, NFRs, experiment design, evidence strength, and individual risk tests in supporting material about how the interface works.

## Central Object


SVPG describes features as **potential solutions to problems**, and elsewhere defines a feature as output: a particular approach to a solution that someone wants built. ([Cagan 2016](#cagan-2016))

Proposal: stop making "feature" the main lifecycle object.

The more useful central concept is **solution**.

And we could present the model as Discovery and Delivery are activities. The phase transformations happen to the solution.

```text
ACTIVITIES                         STATES OF THE SOLUTION

Discovery ───────────────┐         idea
                         │         prototype
Delivery ────────────────┘         discovered solution
                                   production solution
                                   live product
```


Discovery moves from an idea that could solve a problem to a prototype of an effective solution; once there is a solution worth building, the team proceeds to production-quality delivery.

| Concept                         | Meaning                                                                                                             |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| **Problem**                     | Condition we have been asked to change                                                                              |
| **Outcome**                     | How we know the problem has been meaningfully improved                                                              |
| **Solution idea**               | One possible approach to solving the problem                                                                        |
| **Prototype**                   | Cheap representation/implementation used to learn about that solution                                               |
| **Effective solution**          | A solution for which we have enough evidence on value, usability, feasibility, and viability to justify building it |
| **Production solution/product** | Commercial-quality implementation created through delivery                                                          |
| **Capability**                  | An ability the live product now provides to a user or system                                                        |
| **Feature**                     | A concrete piece of product output that implements some part of the solution/capability                             |

### But "effective solution" needs care


There's a subtle issue in SVPG's language.

At the end of discovery, they call it an **effective solution**: valuable, usable, feasible, and viable.

But discovery hasn't actually proved the business outcome.

Cagan explicitly says the ultimate test of whether the problem was solved and the necessary outcome achieved can only happen once the product is live. ([Cagan 2026b](#cagan-2026b))

> **Editorial comment:** Two claims are made here. One is that the solution is more useful than the feature as the main object. The other is the sequence of solution states. The state names are not settled and are not part of the current model.

## The experiment as the unit of work


During uncertain AI discovery, the primary unit of work is the **experiment**. The capability funnel organizes evidence from those experiments. The feature becomes the primary unit only after the team has enough evidence to productize the approach.

> **Editorial comment:** This claim conflicts with the model in which the team commits to a production behavior, so it is kept as an alternative.

## References


- <span id="cagan-2015"></span>Cagan, M. (2015). [Discovery vs. Delivery](https://www.svpg.com/discovery-vs-delivery/). Silicon Valley Product Group.
- <span id="cagan-2016"></span>Cagan, M. (2016). [Product Success](https://www.svpg.com/product-success/). Silicon Valley Product Group.
- <span id="cagan-2017"></span>Cagan, M. (2017). [The Four Big Risks](https://www.svpg.com/four-big-risks/). Silicon Valley Product Group.
- <span id="cagan-2020c"></span>Cagan, M. (2020c). [Discovery - Delivery](https://www.svpg.com/discovery-delivery/). Silicon Valley Product Group.
- <span id="cagan-2025"></span>Cagan, M. (2025). [Product, Design and AI](https://www.svpg.com/product-design-and-ai/). Silicon Valley Product Group.
- <span id="cagan-2026b"></span>Cagan, M. (2026b). [Build To Learn FAQ](https://www.svpg.com/build-to-learn-faq/). Silicon Valley Product Group.
