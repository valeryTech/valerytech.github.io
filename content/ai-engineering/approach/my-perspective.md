---
draft: false
toc: true
title: "My Perspective on AI Engineering"
description: "A personal statement on engineering AI systems so that their behavior can be understood and evaluated, and the systems changed and operated systematically. The behavior of LLM-based and agentic systems cannot be inferred from implementation structure alone, so it is treated as a system-level concern throughout the product lifecycle. Evaluation, grounded in representative traces and application-specific failures, provides evidence for decisions; the surrounding engineering practices provide the means to act on them. Three principles make this possible: honesty about what is known, willingness to learn and change, and trust and cooperation. The depth of evidence and control follows the consequences of being wrong."
linkTitle: "My Perspective"
---
# Opening Statement


> AI projects are cross-disciplinary work. They involve much more than AI engineering, adding more AI components, or implementing increasingly elaborate architectures.

> A central part of this work is developing the capability to understand and characterize how the product actually behaves. I treat evaluation broadly: as a maintained subsystem of people, practices, data, methods, and software, together with the structures required to turn observations of product behavior into evidence that forms the basis for product decisions.

> Around this are organizational mechanisms and operating models; people, shared language, and ways of working through disagreement and misalignment; scientific rigor in how questions are investigated and claims are supported; and the combination of scientific and engineering methods needed to develop, operate, and improve the product.

## The engineering problem


My focus is on how to engineer AI systems so that **its behaviour can be understood and evaluated**, and **the system itself can be changed and operated systematically**.

This matters because the behaviour of LLM-based and agentic systems cannot be inferred from implementation structure alone. And relatively small changes in prompts or runtime context can materially affect behaviour, which also emerges from interactions across multiple components. Many important behavioural expectations cannot be specified completely in advance.

In other words, **AI systems have particular behavioural properties:** prompt/context sensitivity, partial specification, compositional behaviour, runtime drift, non-local change effects, weak attribution. So gaps in the surrounding engineering system quickly affect the ability to develop, change, and operate the product with confidence.

I therefore treat **AI behaviour as a system-level concern** throughout the product lifecycle: how required behaviour is specified, how it is established across realistic conditions, how failures are reconstructed and attributed, how the effects of changes are understood, how release decisions are supported by evidence, and how production experience informs subsequent system evolution.

This has shaped how I approach AI product design and delivery. I keep the problem and intended outcome explicit when making decisions about the solution, its scope, required behaviour and evaluation. What we learn through experimentation, implementation and production can lead us to revise those decisions or our understanding of the problem.

## Evaluation


Putting these pieces in place is not enough. Each of these practices has to account for the behavioural properties of LLM-based systems. For example, an evaluation system built around generic metrics may still miss the failures that actually matter to the product. Useful evaluation needs to be grounded in real system behaviour, representative traces, and application-specific failure modes.

Evaluation plays a central role in this engineering system. It combines a technical subsystem with the methods and discipline needed to identify the behaviours and failure modes that matter, translate them into evaluation criteria and representative test cases, and interpret what the evidence supports. Lessons from experimentation and production feed back into evaluation and guide changes to the system.

**Evaluation provides evidence for product and engineering decisions; the surrounding engineering practices provide the means to act on those decisions.** My approach includes both. More info is in [Evaluation in AI product development]({{< ref "ai-engineering/approach/evaluations" >}}).

## Enabling principles


**Honesty about what we know.** People need to distinguish what they know from what they assume, acknowledge uncertainty, failures and limits, and avoid claiming more than the evidence supports.

**Willingness to learn and change.** People need to investigate what they don't understand, test their ideas, and reconsider their thinking and decisions as they learn.

**Trust and cooperation.** People need to be able to question ideas, report problems, ask for help and contribute knowledge across roles. The team's response needs to make those actions possible.

## Discovery / Delivery Operating model


I'm developing a companion discovery and delivery framework as one way to organise this work. Discovery reduces uncertainty about possible solutions, while delivery takes responsibility for building and operating product behaviour within a committed scope. Both continue as the team learns from experiments, implementation and production use.

I aim to move quickly by shortening the path from an important question to credible evidence and a decision. When time is tight, I choose the smallest useful next step: a quick test for an uncertain choice, or a narrow production release that we can support. Before acting, I make the question, limits and failure response clear enough for that step. The depth of evidence and control reflects the consequences of being wrong, and what we learn informs the next commitment.

## Library sources


- [Nahar et al. 2022](/sources/70096718a34b8c2286d814c4f243183f.bin), *Collaboration Challenges in Building ML-Enabled Systems* ([arXiv:2110.10234](https://arxiv.org/abs/2110.10234))
