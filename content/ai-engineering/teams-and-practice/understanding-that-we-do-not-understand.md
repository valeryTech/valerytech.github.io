---
draft: false
toc: true
title: "Understanding That We Do Not Understand"
aliases:
  - "/ai/understanding-that-we-do-not-understand/"
description: "How a team can notice what it does not understand about a system that already feels familiar and passes its evaluations. The question of what we fail to know cannot be answered by examining our own knowledge, so the proposed question is whether we have a way by which what we do not know can reach us. There are three orders of not knowing: we know that we do not know, we do not know that we do not know, and we have no way of finding out. Looking inward cannot find the second, because a wrong belief feels the same as a right one and a question never asked leaves no gap. An unknown shows itself as a surprise, which needs conjectures written down beforehand, conditions varied enough to contradict them and results read openly. The responses are to investigate named unknowns, expose ourselves to unnamed ones, and limit the consequences of what stays unknown. The frame is a proposal that draws on Armour, Kahneman and Dunning, among others, and has not been checked against a real project."
linkTitle: "Not Understanding"
---

After some months with a system we feel that we know it. We have seen it answer many times and the evaluations pass. Two effects known from psychology are at work in this feeling.

- **The illusion of explanatory depth.** People are sure that they understand how a familiar thing works until they are asked to explain it step by step. Rozenblit and Keil asked people to rate how well they understood ordinary devices, then to write the explanation, and the ratings fell. ([Rozenblit and Keil 2002](#rozenblit-2002)) With a system it is the same: we are familiar with it, and familiarity feels like understanding.
- **What you see is all there is.** We judge how well we know a system by what we have seen of it: the traces we read and the cases in the evaluation set. What we have not seen does not enter this judgment, so our knowledge feels more complete than it is. The name is Kahneman's. ([Kahneman 2011](#kahneman-2011), ch. 7)

So how can we understand that there is something we do not understand, and how can we really estimate the risks?

The question first came up for discovery and delivery. In discovery we do not know the risk or what the product can and cannot do, and a team has to tell where it is. But the question does not belong to that pair. It comes up wherever we build on something we know only in part: a system, an evaluation, a concept, our own way of working. So we treat it on its own here, and discovery and delivery are [one place where it shows](#between-discovery-and-delivery).

The frame we propose is this. The question is not what we fail to know, because that cannot be answered from inside. The question is whether we have a way by which what we do not know can reach us.

The frame and its parts are proposals. They are put together from our other notes and from the authors below, and none of them has been checked against a real project.

## Three orders of not knowing


- **First order: we know that we do not know.** The question has a name, so we can work on it: we name the uncertainty and test it.
- **Second order: we do not know that we do not know.** [Our postulate]({{< ref "ai/props/understanding/how-behavioral-concepts-develop" >}}) distinguishes two ways this can happen. We may overlook a question entirely, or we may be so confident in a mistaken answer that we see no reason to investigate it.
- **Third order: we have no way of finding out.** There is no process by which a second-order unknown could show itself. This is where "what do we need to do" lives.

The numbering is Armour's. He calls the first order lack of knowledge, where we have the question, and the second lack of awareness, where we do not even have the question. ([Armour 2000](#armour-2000)) He says that many projects start in the second order, and that it explains the programmer who is sure for months that the work is ninety percent complete. ([Armour 2000](#armour-2000)) The third he calls lack of process: we know no suitably efficient way to find out what we do not know that we do not know. ([Armour 2000](#armour-2000)) In his view a development methodology is a process of this kind, and its main job is to show where knowledge is lacking. ([Armour 2000](#armour-2000)) Such a process does not give the answer. It gives the question, which means that it turns the second order into the first. ([Armour 2000](#armour-2000)) He takes the second and third orders to be the critical ones: most of the effort of building goes into the second, and most of the effort spent on process goes into the third. ([Armour 2000](#armour-2000))

Other authors separate the same two forms of the second order. Kerwin's map of ignorance has unknown unknowns, and beside them error: the things we think we know but do not. ([Kerwin 1993](#kerwin-1993)) Dunning says that our ignorance is hidden from us in two ways: much of it lies among the unknown unknowns, and the rest is disguised by beliefs that are mistaken. ([Dunning 2011](#dunning-2011))

## Looking inward does not help


A wrong belief and a right one feel the same to the person who holds them, and a question never asked leaves no gap. So a team's reflection on its own state cannot find second-order unknowns. Dunning calls this meta-ignorance: the extent of our ignorance is invisible to us. ([Dunning 2011](#dunning-2011)) Kahneman says that subjective confidence is a feeling. It reflects how coherent the story is and how easily it comes to mind, and it is not a reasoned estimate that the judgment is correct. ([Kahneman 2011](#kahneman-2011), ch. 20) The story is built from the information in front of us, which is the second effect named at the start. ([Kahneman 2011](#kahneman-2011), ch. 7)

The same holds for a model. Lakkaraju and colleagues define a model's unknown unknowns as the cases where it is highly confident and wrong, so they cannot be found by asking the model how sure it is. Their method looks for them from outside, with an oracle that gives the true labels. ([Lakkaraju et al. 2017](#lakkaraju-2017))

One test still works from inside, and only for the first order. We ask whether a confidence can be explained: what it rests on, for which claim, under which conditions, with which instrument, and when the evidence was taken. ([Confidence should be explainable]({{< ref "ai-engineering/teams-and-practice/language-mindset-discipline-1" >}}#language-and-engineering-responsibility)) Where we cannot say this, we do not know, whatever the plan says. Two things make confidence look better than it is.

- **The instrument.** A weak evaluation gives good numbers, and an evaluator that catches no failures agrees with everything. So we [check the measurement first]({{< ref "ai/product/discovery/uncertainty-ladder/uncertainty-ladder" >}}#check-the-measurement-first).
- **Time.** Evidence was taken on one system at one date. When the model, the prompt or the data changes, it describes a system we no longer have. The ladder says that [negative verdicts expire]({{< ref "ai/product/discovery/uncertainty-ladder/uncertainty-ladder" >}}#verdicts-expire), and we think positive ones do too.

A confidence that passes this test can still be wrong. For that we need something from outside: a result, a user, another person. Our notes on principles say it in one line: "increase contact with reality and with disagreement". (Design mechanisms that expose unknown unknowns)

## Surprise needs an expectation


An unknown shows itself as a surprise, and a surprise is the difference between what we expected and what happened. If we never said what we expected, nothing can surprise us, because any result can be explained afterwards. Kuhn says the same of science: a discovery begins when someone becomes aware of an anomaly, which means that nature has violated the expectations the paradigm induced. ([Kuhn 1962](#kuhn-1962), ch. VI)

So three things have to be in place.

1. **Conjectures stated before we look.** The postulate calls what we hold conjectures. Here they have to be written down.
2. **Conditions varied enough to contradict them.** Real inputs, hard cases, people outside the work.
3. **Results read openly.** A fixed metric can only answer a question we already asked. It cannot show a new kind of thing. This is why reading traces matters, and it is a deeper reason for [working position 4]({{< ref "ai/props/understanding/working-positions" >}}#4-we-design-evaluations-around-the-decisions-and-commitments-they-must-inform).

When the three are in place, the second order shows through signs:

- new kinds of failure keep appearing when we read the results;
- a result surprises us;
- the goal keeps being rewritten;
- a demo closes no question;
- people who know the domain cannot say how likely success is.

The ladder has a fuller table of [signs that an unknown was misjudged]({{< ref "ai/product/discovery/uncertainty-ladder/uncertainty-ladder" >}}#signs-that-a-rung-has-been-misjudged). The list here is our own grouping.

Shankar and Husain give the first sign a measure. They read traces until saturation, the point at which more traces stop showing new categories of error. ([Shankar and Husain 2026](#shankar-2026), ch. 3) Saturation is reached on the traces that were sampled, so a kind of request that is missing from the set leaves its failures unseen. And when there are no signs, this does not show that we know. It may show that we have not looked.

## Three responses


- **A named unknown we investigate.** The [uncertainty ladder]({{< ref "ai/product/discovery/uncertainty-ladder/uncertainty-ladder" >}}) says which kind of unknown it is and what evidence would close it.
- **An unnamed one we cannot investigate, so we expose ourselves to it.** We set up the three things above and keep them working.
- **What still remains we bound by design.** This is [working position 6]({{< ref "ai/props/understanding/working-positions" >}}#6-we-decide-what-to-guarantee-and-what-to-leave-as-a-disposition).

The second order is never closed. "The list is complete" stays a claim about the cases we sampled. ([Setting targets for AI system behavior]({{< ref "ai/props/claims/setting-targets-for-ai-system-behavior" >}}))

**Exposing.** Other authors describe ways of doing it, and they agree that the unknown is brought in from outside the plan.

- Loch, De Meyer and Pich call it unforeseeable uncertainty and give two responses: learning, where the plan is revised as the project shows what it is, and selectionism, where several alternatives run side by side and compete. ([Loch et al. 2006](#loch-2006))
- Feduzi and Runde go back to Bacon: we test a hypothesis by proposing alternatives to it and trying to eliminate them. ([Feduzi and Runde 2014](#feduzi-2014))
- Klein's premortem asks a team to suppose that the project has already failed and to say why. ([Klein 2007](#klein-2007))
- Ramasesh and Browning argue that many unknown unknowns were knowable, and they call the work of turning them into known unknowns directed recognition. ([Ramasesh and Browning 2014](#ramasesh-2014))
- Shankar and Husain divide the checks: tests before a release guard against the failures already found, and monitoring of live traffic is there for the ones nobody anticipated. ([Shankar and Husain 2026](#shankar-2026), ch. 9)

**Bounding.** Our risk model keeps two things apart. Uncertainty is how limited our knowledge is. Risk is why the uncertainty matters, recorded as the consequence if an assumption is false. ([Risk and consequence]({{< ref "ai/product/risk-areas/risk-areas-model" >}}#risk-and-consequence)) The two are not equally hard to estimate. The consequence comes mostly from the product: who is affected, how badly, and whether it can be undone. We can work this out without knowing the system well. How likely the failure is depends on the system, and this is the part we may not know. So where we cannot estimate it, we do not pretend to. We bound the consequence: a narrow commitment, a review, an action that can be undone. ([Match commitment to evidence, consequences and reversibility]({{< ref "ai/product/operating-model/operating-model" >}}#5-match-commitment-to-evidence-consequences-and-reversibility))

This is also what a [production commitment]({{< ref "ai/product/operating-model/production-commitment" >}}) does. It does not close the uncertainty. It accepts what remains within limits and says what will be observed. ([Delivery begins with accepted uncertainty]({{< ref "ai/product/discovery-and-delivery/mindset" >}}#5-delivery-begins-with-accepted-uncertainty))

## Between discovery and delivery


This is the place where the question first came up. In discovery we do not know the risk or what the product can and cannot do. The question is when we can commit, and then we deliver. So a team has to tell where it is.

Our notes define [discovery and delivery]({{< ref "ai/product/discovery-and-delivery/discovery-and-delivery" >}}) by the purpose of the work: discovery reduces uncertainty, and delivery builds and operates behavior that people rely on. The remark that discovery is where we do not know the risk speaks of something else, the state of our knowledge.

The uncertainty ladder joins the two. Work on an open unknown is discovery, and work to meet an obligation on a closed one is delivery. ([Relation to the other notes]({{< ref "ai/product/discovery/uncertainty-ladder/uncertainty-ladder" >}}#relation-to-the-other-notes)) So everything depends on whether the unknown is really closed, and this is where a team goes wrong. The plan calls the work delivery, while the knowledge behind it is still in the state of discovery. The plan labels the work and not the knowledge, so the team does not see the mismatch from inside. The ladder describes the same thing for a whole organization: [roadmaps with dates assume that the early unknowns are closed]({{< ref "ai/product/discovery/uncertainty-ladder/uncertainty-ladder" >}}#organizational-mismatch).

Armour notes that one process of the third order is always available: we build the system, and the customer tells us everything we did not know. ([Armour 2000](#armour-2000)) This is why he asks for a suitably efficient process. ([Armour 2000](#armour-2000)) In our terms, a team that delivers on knowledge still in the state of discovery has chosen this process without saying so, and its users do the discovery.

A project is also not at one point. The ladder says that "which rung are we on" cannot be answered for a whole undertaking. It can be answered for a claim: one behavior, in one stated situation, at one stated bar. ([Ask per claim, not per undertaking]({{< ref "ai/product/discovery/uncertainty-ladder/uncertainty-ladder" >}}#ask-per-claim-not-per-undertaking)) So a team stands in many places at once. For some claims it knows enough to commit, and for others it has not started to learn. One word for the whole, such as "we are in delivery", hides the claims that are behind.

With the three orders, the question "where are we" becomes three questions:

- for each claim, which unknowns are open and what closes them;
- whether we wrote down what we expected, and when a result last contradicted it;
- for what we cannot find, whether a miss is bounded.

A team that has not been surprised for a long time either knows its system or has no way for a surprise to reach it. It cannot tell which by looking at itself, but it can check whether the three things are in place.

## Open questions


- **Who sees the mismatch.** If the team does not see it from inside, it may take someone outside the work to see it. We do not know who that is or how it would be arranged.
- **Whether the signs can be trusted.** They come from reasoning and from other people's accounts. They should be checked on [our own cases]({{< ref "ai/product/discovery/uncertainty-ladder/uncertainty-ladder-applied" >}}).
- **How much exposure is enough.** Varied conditions and outside readers cost time, and no amount of them shows that nothing is left. We have not said how a team decides that it has looked enough for the next commitment.
- **Whether the third order has a second order of its own.** We may believe that our way of finding out works when it does not. The principles note says that a practice should itself be evaluated as a hypothesis.

See also [discovery and delivery distinguished by purpose and not by order]({{< ref "ai/product/discovery-and-delivery/discovery-and-delivery" >}}#frame-before-acting-learn-after-acting) and [working position 7]({{< ref "ai/props/understanding/working-positions" >}}#7-we-separate-discovery-and-delivery).

## References


- <span id="armour-2000"></span>Armour, P. G. (2000). [The Five Orders of Ignorance](https://doi.org/10.1145/352183.352194). Communications of the ACM, 43(10), 17-20. [Armour 2000](/sources/920988d7905c05fa338945c6bac109ea.bin) ([doi:10.1145/352183.352194](https://doi.org/10.1145/352183.352194)).
- <span id="dunning-2011"></span>Dunning, D. (2011). [The Dunning-Kruger Effect: On Being Ignorant of One's Own Ignorance](https://doi.org/10.1016/B978-0-12-385522-0.00005-6). Advances in Experimental Social Psychology, 44, 247-296. [doi:10.1016/B978-0-12-385522-0.00005-6](https://doi.org/10.1016/B978-0-12-385522-0.00005-6).
- <span id="feduzi-2014"></span>Feduzi, A. and Runde, J. (2014). [Uncovering unknown unknowns: Towards a Baconian approach to management decision-making](https://doi.org/10.1016/j.obhdp.2014.04.001). Organizational Behavior and Human Decision Processes, 124(2), 268-283. [doi:10.1016/j.obhdp.2014.04.001](https://doi.org/10.1016/j.obhdp.2014.04.001).
- <span id="kahneman-2011"></span>Kahneman, D. (2011). [Thinking, Fast and Slow](/sources/6b0f64ff483334496619f7f55334a949.bin), chapters 7 and 20. Farrar, Straus and Giroux.
- <span id="kerwin-1993"></span>Kerwin, A. (1993). [None Too Solid: Medical Ignorance](https://doi.org/10.1177/107554709301500204). Knowledge: Creation, Diffusion, Utilization, 15(2), 166-185. [doi:10.1177/107554709301500204](https://doi.org/10.1177/107554709301500204).
- <span id="klein-2007"></span>Klein, G. (2007). Performing a Project Premortem. Harvard Business Review, 85(9), 18-19.
- <span id="kuhn-1962"></span>Kuhn, T. S. (1962). The Structure of Scientific Revolutions, chapter VI. University of Chicago Press.
- <span id="lakkaraju-2017"></span>Lakkaraju, H., Kamar, E., Caruana, R. and Horvitz, E. (2017). [Identifying Unknown Unknowns in the Open World: Representations and Policies for Guided Exploration](https://arxiv.org/abs/1610.09064). AAAI 2017. [arXiv:1610.09064](https://arxiv.org/abs/1610.09064).
- <span id="loch-2006"></span>Loch, C. H., De Meyer, A. and Pich, M. T. (2006). Managing the Unknown: A New Approach to Managing High Uncertainty and Risk in Projects. Wiley.
- <span id="ramasesh-2014"></span>Ramasesh, R. V. and Browning, T. R. (2014). [A conceptual framework for tackling knowable unknown unknowns in project management](https://doi.org/10.1016/j.jom.2014.03.003). Journal of Operations Management, 32(4), 190-204. [doi:10.1016/j.jom.2014.03.003](https://doi.org/10.1016/j.jom.2014.03.003).
- <span id="rozenblit-2002"></span>Rozenblit, L. and Keil, F. (2002). [The misunderstood limits of folk science: an illusion of explanatory depth](https://doi.org/10.1207/s15516709cog2605_1). Cognitive Science, 26(5), 521-562. [doi:10.1207/s15516709cog2605_1](https://doi.org/10.1207/s15516709cog2605_1).
- <span id="shankar-2026"></span>Shankar, S. and Husain, H. (2026). Evals for AI Engineers, chapters 3 and 9. O'Reilly.
