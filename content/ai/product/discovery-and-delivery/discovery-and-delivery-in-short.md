---
draft: false
toc: true
title: "Discovery and Delivery in Short"
description: "A prototype of an AI feature looks finished in a demo while nobody knows how it behaves on real input. From there a team can build it fully just to learn whether it is any good, release it to everyone as if it were the product, or commit to a date before it knows the thing can be done. Discovery and delivery are the names for two kinds of work that need different standards: one mainly reduces uncertainty, the other builds and operates what people depend on. Work on a behavior moves from the first to the second when a promise is made, that is, when someone starts to rely on it. Cagan and Torres are cited for each point, and they differ on whether confirming the problem belongs to discovery."
linkTitle: "In Short"
---
## The problem


Take a product that turns one typed sentence into an expense record. A prototype that handles twenty example sentences can be built in a day, and in a demo it looks finished. Nobody yet knows what it does with the sentences real users will write, how often it is wrong, or what a wrong record costs the user. Cagan says that even a high-fidelity prototype on live data is still far from a product. ([Cagan 2025b](#cagan-2025b))

Two things are still open at this point, and they cost very different amounts. One is whether the feature is worth having at all: whether people want it, and whether the system can read their sentences well enough. Finding that out should be cheap, because the answer may be no. The other is making the feature something people can rely on, with errors handled, data protected and someone answering for it when it fails. That is expensive, and it is worth paying for only once the first answer is yes.

A team goes wrong when it mixes the two. It can pay the full price first: build the feature to production quality and only then learn that people do not want it, or that the system cannot do it well enough. Cagan says that building and launching an idea is generally the slowest and most expensive way to validate it. ([Cagan 2012a](#cagan-2012a)) It can hand people the cheap version as if it were the reliable one: release the prototype to everyone, so that they rely on something nobody has made reliable. Cagan says that paying customers who come to feel used as test subjects cost revenue and reputation. ([Cagan 2026b](#cagan-2026b)) Or it can promise the reliable version before it has the answer: commit to a date and a feature before it knows the thing can be done, usually because management asks for delivery while the team is still finding out. Cagan says commitments cause grief for this reason. ([Cagan 2012b](#cagan-2012b))

## The distinction


Discovery and delivery are the names for these two kinds of work. Discovery is work done mainly to reduce uncertainty that matters to a decision: here, to find out whether the feature is worth having. Delivery is work done mainly to build and operate behavior that people depend on. Cagan says that we build in both, to learn in one and to earn in the other. ([Cagan 2026a](#cagan-2026a)) The fuller definition is in [Discovery and delivery]({{< ref "ai/product/discovery-and-delivery/discovery-and-delivery" >}}).

Discovery work is good if it teaches something quickly and cheaply. It may take shortcuts, as long as the people exposed to it agreed to that, and Cagan's way to move fast is to test with customers who opted in. ([Cagan 2015](#cagan-2015)) Delivery work is good if others can rely on the result. So the same prototype can be good enough for discovery and not acceptable as a product.

In the example, trying the twenty sentences is discovery: it answers whether the idea is worth pursuing. Running the prototype for thirty users who agreed to try it is still discovery, and it needs limits and a way to stop it. Making sure that nothing is saved before the user confirms it, and supporting the feature for everyone, is delivery.

The two are not phases of a project and not two teams. Cagan says both are continuous and that we learn from delivery as well. ([Cagan 2026a](#cagan-2026a)) In his account the product manager and the designer spend most of their time on discovery and the engineers most of theirs on delivery, each takes part in both, and what he warns against is one group that learns and another that builds. ([Cagan 2020](#cagan-2020)) Torres says that discovery feeds delivery and delivery feeds discovery. ([Torres 2021](#torres-2021), ch. 11)

Discovery ends in evidence and not in proof. Torres says a product team's goal is to mitigate risk and not to seek truth. ([Torres 2021](#torres-2021), ch. 10) The evidence has to be enough for the next commitment, given the cost of that commitment, its consequences and how easily it can be reversed.

## When work moves from discovery to delivery


The move does not happen once for a whole project. It happens for one behavior at a time, so a project usually has some behaviors in delivery and others still in discovery. In the example, the rule that nothing is saved before confirmation can be tested completely and promised early. That the system reads a sentence correctly can be promised only for the kinds of sentence it has been tested on.

The move happens when a promise is made, that is, when someone starts to rely on something. Users and customers rely on a behavior. The business relies on a date and a deliverable, which Cagan calls a high-integrity commitment. ([Cagan 2012b](#cagan-2012b)) It is like a change of phase in physics: the work before and after can look alike, and what differs is what the team now owes.

To check whether a promise has been made, ask whether the team can say who and what is supported, what happens when the system cannot provide the behavior, and how failures are detected and handled. If people already rely on something and the team cannot say these things, a promise was made without anyone deciding to make it. Cagan requires that a prototype on live traffic be clearly marked, to the team and to the company, as a test and not as something to sell and support. ([Cagan 2012c](#cagan-2012c))

Before a promise is made, two things should be in place. The bar was agreed before the test, which Torres asks for as a guard against confirmation bias. ([Torres 2021](#torres-2021), ch. 10) And the evidence meets that bar for a promise of that size.

A promise can be narrow at first and widen later, for example from common expenses to all kinds of transaction, or from a few users to everyone. Each widening is a new promise and needs its own evidence. Torres says that testing in production is a natural progression of discovery and also where delivery begins. ([Torres 2021](#torres-2021), ch. 11) Cagan describes one intelligent product as a gradually expanding rollout with continuous learning. ([Cagan 2025a](#cagan-2025a))

## Where Cagan and Torres differ


Cagan does not count confirming that the problem is real as discovery. For him the problem is usually given, and the work is to find a solution. ([Cagan 2026b](#cagan-2026b)) Torres counts framing the problem among the most important steps. ([Torres 2021](#torres-2021), ch. 2) The comparison with Cagan and Torres goes through this and the other differences.

## References


- <span id="cagan-2012a"></span>Cagan, M. (2012a). [Dual-Track Agile](https://www.svpg.com/dual-track-agile/). Silicon Valley Product Group.
- <span id="cagan-2012b"></span>Cagan, M. (2012b). [High-Integrity Commitments](https://www.svpg.com/managing-commitments-in-an-agile-team/). Silicon Valley Product Group.
- <span id="cagan-2012c"></span>Cagan, M. (2012c). [Live-Data Prototypes vs. Production](https://www.svpg.com/live-data-prototypes-vs-production/). Silicon Valley Product Group.
- <span id="cagan-2015"></span>Cagan, M. (2015). [Discovery vs. Delivery](https://www.svpg.com/discovery-vs-delivery/). Silicon Valley Product Group.
- <span id="cagan-2020"></span>Cagan, M. (2020). [Discovery - Delivery](https://www.svpg.com/discovery-delivery/). Silicon Valley Product Group.
- <span id="cagan-2025a"></span>Cagan, M. (2025a). [Creating Intelligent Products](https://www.svpg.com/creating-intelligent-products/). Silicon Valley Product Group.
- <span id="cagan-2025b"></span>Cagan, M. (2025b). [Prototypes vs Products](https://www.svpg.com/prototypes-vs-products/). Silicon Valley Product Group.
- <span id="cagan-2026a"></span>Cagan, M. (2026a). [Build to Learn vs Build to Earn](https://www.svpg.com/build-to-learn-vs-build-to-earn/). Silicon Valley Product Group.
- <span id="cagan-2026b"></span>Cagan, M. (2026b). [Build To Learn FAQ](https://www.svpg.com/build-to-learn-faq/). Silicon Valley Product Group.
- <span id="torres-2021"></span>Torres, T. (2021). [Continuous Discovery Habits: Discover Products That Create Customer Value and Business Value](https://www.amazon.com/dp/1736633309). Product Talk. [PDF](/sources/7da877bd5ca7620f294dacd1868d315b.bin).
