---
draft: false
toc: true
title: "Type-Driven Design: Stronger Type Systems"
description: "Type systems that can state more than ordinary static types: predicates checked by a solver, types that depend on values, and Scala's richer type features. Start with refinement types: one note explains the concept, how the checking works and its limits, and the next goes through Python, TypeScript, Haskell, Rust, Ada and Scala, where the term also has a second meaning. Dependent types are the step beyond them, with two senses of \"dependent\" told apart. The last note is a reference on the Scala features, from abstract types to multiversal equality."
weight: "50"
linkTitle: "Stronger Type Systems"
---
# Stronger type systems


Type systems that can state more than ordinary static types: predicates checked by a solver, types that depend on values, and Scala's richer type features. Part of [Type Driven Design]({{< ref "type-driven-design" >}}).

- [Refinement Types]({{< ref "type-driven-design/05-stronger-type-systems/refinement-types" >}}): what they are, why bother, how SMT-based checking and Liquid inference work, and their limits.
- [Refinement Types By Language]({{< ref "type-driven-design/05-stronger-type-systems/refinement-types-by-language" >}}): Python, TypeScript, Haskell, Rust, Ada and Scala, and Scala's terminology trap.
- [Towards dependent types]({{< ref "type-driven-design/05-stronger-type-systems/dependent-types" >}}): the progression from ordinary to dependent types, and the two senses of "dependent".
- [Scala Type System]({{< ref "type-driven-design/05-stronger-type-systems/scala-type-system" >}}): abstract types and the currency case study, nominal and structural subtyping, union and intersection types, path-dependent types, type tags, multiversal equality, and encoding contracts.
