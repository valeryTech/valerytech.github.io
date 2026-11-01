---
draft: false
toc: true
title: "Behavioral Properties, Profiles, and Reliability"
description: "Six notes asking what it means for an AI system to have a behavioral property, a response profile, behavioral stability, or operational reliability. They define capabilities and propensities as dispositions, test when finer terms like skill or trait add value, and compare philosophical accounts of dispositions and their counterexamples. They then show how response profiles track behavior across conditions, formalize operational reliability through an exposure functional across fixed-input, envelope, and deployment regimes, and reconcile its dispositional status. Start with Capabilities as Dispositions."
weight: "20"
linkTitle: "Concepts"
---

These six notes in [Properties of AI Systems]({{< ref "ai/props" >}}) examine what a behavioral property of an AI system is, how dispositions and response profiles represent it, and where behavioral stability and operational reliability fit beside capabilities and propensities.

- [Capabilities as dispositions]({{< ref "ai/props/concepts/capabilities-as-dispositions" >}}) distinguishes a property from its manifestation, defines capabilities and propensities as dispositions, and says why we distinguish them.
- [Conceptualizing the behavioral properties of AI systems]({{< ref "ai/props/concepts/conceptualizing-the-behavioral-properties-of-ai-systems" >}}) asks when distinctions among abilities, capabilities, skills, competences, propensities, traits, and values help us understand a system.
- [Accounts of dispositions]({{< ref "ai/props/concepts/accounts-of-dispositions" >}}) compares conditional, proportional, and potentiality accounts of what it means to have a disposition, along with mimics, masks, finks, and background conditions.
- [Conceptualizing profiles of AI system behavior]({{< ref "ai/props/concepts/conceptualizing-profiles-of-ai-system-behavior" >}}) explains what a response profile is, how capability, propensity, and invariance profiles relate to exposure reliability, what a profile leaves open, and whether profiles predict transfer better than aggregate scores.
- [Conceptualizing reliability in AI systems]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}) separates accuracy-orthogonal behavioral stability from operational reliability \(R_{S,F}(c, h)\) across fixed-input, supported-envelope, and deployment regimes, including safe abstention under a required function.
- [Is reliability a disposition?]({{< ref "ai/props/concepts/is-reliability-a-disposition" >}}) uses the exposure functional to reconcile the derived multi-occasion sequence disposition of a system with its expected performance in deployment, and decomposes within-case stochasticity from between-case profile variance.

## Following one example through reliability


The same code review agent can miss a defect in two products, one that approves the change and one that catches the miss in a required test. Follow that thread in order: [conceptualizing reliability]({{< ref "ai/props/concepts/conceptualizing-reliability-in-ai-systems" >}}), [investigating unreliable behavior]({{< ref "ai/props/cases/investigating-unreliable-behavior" >}}), [engineering reliable AI systems]({{< ref "ai/props/cases/engineering-reliable-ai-systems" >}}), and [is reliability a disposition?]({{< ref "ai/props/concepts/is-reliability-a-disposition" >}}).
