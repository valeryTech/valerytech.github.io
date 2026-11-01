---
draft: false
toc: true
title: "Symptoms and Causes Across the Notes on Teams and Practice"
description: "A reading of the notes on teams and the practice of AI engineering, asking whether they are different views of one set of problems and symptoms. Mostly they are. They describe one condition at four scales, a remark, a system, the methods and a company: confidence goes further than the knowledge under it, and what would show this is what is missing. Five symptoms repeat, among them a fix chosen before a cause is known and a gap that someone absorbs while the record shows success. Behind the same symptoms the notes hold three different causes, and each needs a different response: nobody knows, someone knows but the parts are not connected, or it is known and cannot change a decision. Language hides all three. The note also lists what the notes agree to do and four tensions they leave open. The three causes are a proposal and have not been tried on a real case."
linkTitle: "Symptoms and Causes"
---

The notes in [this section]({{< ref "ai-engineering/teams-and-practice" >}}) were written at different times and for different readers. The question here is whether they are different views of one set of problems and symptoms.

Mostly they are. They describe one condition at different scales, and they repeat the same symptoms. But behind the symptoms they hold three different causes, and the notes do not keep these apart.

This is a reading of the other notes, made on 23 December 2026. The quotations are theirs. The grouping, the three causes and the name "absorbed work" are proposals, and none of it has been tried on a real case.

## One condition at four scales


Confidence goes further than the knowledge under it, and what would show this is what is missing.

- **One remark.** "It answered correctly, so it understands the invoice." Each case in [Common Problems]({{< ref "ai-engineering/teams-and-practice/common-problems-in-reasoning-about-ai-systems" >}}) is a remark that carries evidence to a decision it was not taken for.
- **The system.** A wrong conjecture "is an answer we hold, and it feels exactly like knowledge". ([Three orders of not knowing]({{< ref "ai-engineering/teams-and-practice/understanding-that-we-do-not-understand" >}}#three-orders-of-not-knowing))
- **The methods.** "Naming a practice does not settle whether it is suitable." ([When language makes the work sound settled]({{< ref "ai-engineering/teams-and-practice/language-mindset-discipline-0" >}}#when-language-makes-the-work-sound-settled))
- **The company.** It "may lack the expertise required to recognize its own lack of expertise". ([The problem]({{< ref "ai-engineering/teams-and-practice/organizational-capability" >}}#1-the-problem))

The Properties notes name three of these subjects in one table: the system, our knowledge of the system, and the organization's ability to investigate it. ([Whose capability are we talking about?]({{< ref "ai/props/understanding/the-problem-of-understanding-ai-system-behavior" >}}#whose-capability-are-we-talking-about))

Two of the notes rest on authors who say the same thing for a person and for an organization. Dunning says that the extent of our ignorance is invisible to us. ([Dunning 2011](#dunning-2011)) Cohen and Levinthal say that an organization's ability to recognize the value of new knowledge depends on the knowledge it already has. ([Cohen and Levinthal 1990](#cohen-1990)) The notes cite them separately, and setting them side by side is our reading.

## Symptoms that repeat


- **A fix before a cause.** A team with an unreliable assistant adds agents, switches the model or hires, and nobody has established why the assistant is unreliable. ([How this leads to wasted resources]({{< ref "ai-engineering/teams-and-practice/organizational-capability" >}}#3-how-this-leads-to-wasted-resources)) Common Problems has the same remark: "We need a more intelligent model."
- **A number or a demo used for another decision.** An average of 90% approves the one task on which the assistant never succeeded. A run that succeeded after four attempts is shown as the product. In the understanding note, "a demo closes no question" is a sign of an unknown we have not named.
- **A label for the work and not for the knowledge.** "Validated", "ready", "done", "we are in delivery", "owning evaluation". The plan calls the work delivery while the knowledge behind it is still in the state of discovery. ([Between discovery and delivery]({{< ref "ai-engineering/teams-and-practice/understanding-that-we-do-not-understand" >}}#between-discovery-and-delivery))
- **Investigation looks like overhead.** "What are we going to learn that we don't already know? We ran the benchmark." A proposal to build an evaluation capability "may appear to be additional engineering overhead", while another agent looks like a feature.
- **Absorbed work.** Someone closes the gap by hand and the record shows success. The reviewer corrects the amount, and "the system records the final, corrected amount as a successful payment". In the demonstration an engineer chose the failing test, supplied the files and selected the patch. A team that delivers on knowledge still in discovery lets "its users do the discovery". The founder's question in [Practitioner Roles]({{< ref "ai-engineering/teams-and-practice/practitioner-types" >}}) is the same: "What did our engineers do by hand for the pilot that the next ten customers will also need?" The notes do not name this symptom, and it appears in four of them.

## Three causes


The symptoms look the same from outside. A team that switches the model may be in any of three situations, and each needs a different response.

- **Nobody knows.** The unknown has no name yet, so nobody can investigate it. The response is exposure: conjectures stated before we look, conditions varied enough to contradict them, and results read openly. ([Surprise needs an expectation]({{< ref "ai-engineering/teams-and-practice/understanding-that-we-do-not-understand" >}}#surprise-needs-an-expectation))
- **Someone knows, and the parts are not connected.** "The reviewer sees individual mistakes, the engineer sees benchmark results, and the product manager sees completed payments." Each report is accurate and nobody sees the outcome. The response is to make the whole path visible and to look at one concrete case together. ([Why would an experienced team miss the problem?]({{< ref "ai-engineering/teams-and-practice/common-problems-in-reasoning-about-ai-systems" >}}#why-would-an-experienced-team-miss-the-problem))
- **It is known and cannot change a decision.** "A team can have evaluation tools and still be unable to change a product claim or release plan when the results call it into question." Experienced engineers do implementation work "while consequential decisions happen elsewhere". The response is not more evidence. It is authority, time and access, so that findings have "a practical route into decisions". ([What the company must make possible]({{< ref "ai-engineering/teams-and-practice/language-mindset-discipline-0" >}}#what-the-company-must-make-possible))

Two of the notes say on their own that these do not come together. Organizational Capability says that its dimensions "can develop independently": a company can have sophisticated infrastructure and poor engineering judgment. Common Problems shows one objection that means four different things, and adds: "These aren't levels of expertise." A person can understand the statistics and still have no way to see a cost that another team bears.

## Language hides all three


Language is not a fourth cause. It is what lets each of the three go unnoticed. One word covers different work, so nobody sees a difference to discuss. "Owning evaluation" can mean improving the existing scores or asking whether the evaluations capture the required behavior. "Wrong amount" in a report covers a wrong field, a missed deposit, a wrong currency and a later credit. "A title leaves a lot open": two AI engineers disagree about an agent because their last projects taught them different lessons. ([How to vary a role]({{< ref "ai-engineering/teams-and-practice/practitioner-types" >}}#how-to-vary-a-role))

## What the notes agree to do


- **State the expectation before looking, and tie it to a decision.** The same move has three wordings: "conjectures stated before we look", "would you be surprised?" and "what result would change our decision?".
- **Build understanding from concrete cases.** Shared language grows from examining one case together and not from definitions. "A useful discussion gives both people a way to discover that they're wrong."
- **Keep the methods open too.** "There are therefore two things to develop: the product and the practice used to understand and improve it." An evaluation can be carefully reported while its choice of cases stays unexamined.
- **Match the effort to the decision.** "The amount of investigation should fit the decision." Common Problems accepts "the cost of a trial is lower than the cost of finding out in advance" as a sound judgment.

## Tensions left open


- **Experienced judgment and examinable reasoning.** The essays want judgment from experience to influence the work and to stay open to examination. ([Scientific mindset and experienced judgment]({{< ref "ai-engineering/teams-and-practice/language-mindset-discipline-1" >}}#scientific-mindset-and-experienced-judgment)) But the people who assess an expert's proposals may lack the knowledge to see their value. ([Why acquiring expertise is itself a problem]({{< ref "ai-engineering/teams-and-practice/organizational-capability" >}}#4-why-acquiring-expertise-is-itself-a-problem))
- **Shared language and agreeing on the wrong thing.** A company can have "excellent internal alignment around fundamentally incorrect assumptions".
- **Committing and continuing to learn.** The understanding note asks "how much exposure is enough" and has no answer. ([Open questions]({{< ref "ai-engineering/teams-and-practice/understanding-that-we-do-not-understand" >}}#open-questions))
- **Who pays.** The person who raises a concern is often not the one who bears the cost of the mistake, and the person who bears it may not be in the room.

## What this reading leaves out


- **The other side.** Every note is written from the engineer's side. Only Common Problems asks why the other person's view seemed reasonable and whether the one raising the concern has overlooked something.
- **Where the seven dimensions come from.** Organizational Capability is written as a reply to a question. Its seven dimensions are taken here as a proposal and have not been compared with the three causes.
- **A case.** The three causes come from reading. The next step is to take one situation we know and ask which of the three it was.

## References


- <span id="cohen-1990"></span>Cohen, W. M., and Levinthal, D. A. (1990). [Absorptive Capacity: A New Perspective on Learning and Innovation](https://doi.org/10.2307/2393553). Administrative Science Quarterly, 35(1), 128-152. [doi:10.2307/2393553](https://doi.org/10.2307/2393553).
- <span id="dunning-2011"></span>Dunning, D. (2011). [The Dunning-Kruger Effect: On Being Ignorant of One's Own Ignorance](https://doi.org/10.1016/B978-0-12-385522-0.00005-6). Advances in Experimental Social Psychology, 44, 247-296. [doi:10.1016/B978-0-12-385522-0.00005-6](https://doi.org/10.1016/B978-0-12-385522-0.00005-6).
