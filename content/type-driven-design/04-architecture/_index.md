---
draft: false
toc: true
title: "Type-Driven Design: Architecture"
description: "How a domain modeled in types becomes a program: behaviour described as algebras, interpreters supplied for them, and effects kept at the edges. Start with functional domain modeling, which follows Ghosh in treating a module as an algebra with laws. Two notes are about supplying the interpreters: one compares Reader, free monads, ZIO and algebraic effects, and the other covers tagless final alone, with its rules for production code and two critiques. The remaining note, on declarative specifications, is broader than types: it asks what makes a specification declarative and what that leaves the engine free to decide."
weight: "40"
linkTitle: "Architecture"
---
# Architecture


How a typed domain becomes a program: domain behaviour described as algebras, interpreters supplied for them, and effects kept at the edges. Part of [Type Driven Design]({{< ref "type-driven-design" >}}).

- [Functional Domain Modeling]({{< ref "type-driven-design/04-architecture/functional-domain-modeling" >}}): Ghosh's principles, keeping effects out of the domain, modules as algebras with laws, composing effectful operations, commands and events, and bounded contexts.
- [Effects, interpreters and wiring]({{< ref "type-driven-design/04-architecture/effects-and-interpreters" >}}): ways to wire an algebra, Reader and Kleisli, free monads, ZIO's type, algebraic effects, and initial and final embedded DSLs.
- [Tagless Final]({{< ref "type-driven-design/04-architecture/tagless-final" >}}): the encoding and its EDSL origin, the expression problem, rules for production code, and two critiques.
- [Declarative Design]({{< ref "type-driven-design/04-architecture/declarative-design" >}}): declarative specifications and engines, four senses of "declarative", DSLs, MDE and ontologies, and key contributors.
