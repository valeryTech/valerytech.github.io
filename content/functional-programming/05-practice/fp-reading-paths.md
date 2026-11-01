---
draft: false
toc: true
title: "Functional Programming Reading Paths"
description: "Which functional programming books to read, and in what order, for four goals: Scala, Haskell, designing applications, and theory. The entries say what each book covers, which concept notes it supports and, for the longer books, what to skim or skip. The Scala path runs from Grokking Functional Programming to Volpe's Practical FP in Scala and Functional Event-Driven Architecture, with Zionomicon as a ZIO branch in place of or after Essential Effects. The Haskell path starts with Allen and Moronuki for the full drill, or with Skinner if functional programming is already familiar, and ends with type-level programming. The design path starts with Wlaschin, then takes Ghosh for Scala or Granin for Haskell. The theory path (lambda calculus, folds, category theory) isn't needed to write functional programs and is best read alongside the practical ones. Articles, courses, talks, blogs and slide decks outside the paths are listed at the end."
weight: "10"
linkTitle: "Reading Paths"
---

Study material for functional programming, grouped by goal: four reading paths through the books in the local library, followed by other links collected for study (articles, books, courses, talks and slides). The chapter references come from the tables of contents of the library books. Language-specific resources are in [Haskell: Resources]({{< ref "functional-programming/04-languages/haskell" >}}#resources), [Scala: Sources]({{< ref "functional-programming/04-languages/scala" >}}#sources) and [Effect Systems]({{< ref "functional-programming/03-building-programs/effect-systems" >}}).

## Choosing a path

```text
Scala, first steps to production
    Plachta → Pilquist (FPiS 2e) → Welsh (Scala with Cats)
            → Rosien (Essential Effects) → Volpe (Practical FP in Scala)
            → Volpe (Functional Event-Driven Architecture)
    ZIO branch: Zionomicon, in place of or after Rosien

Haskell
    Allen and Moronuki, or Skinner → Bragilevsky → Maguire
    branches: Marlow (parallelism and concurrency),
              Serrano Mena (Book of Monads; Almost Standard Libraries)

Designing applications functionally
    Wlaschin → Ghosh (Scala) or Granin (Haskell)

Theory
    lambda calculus: Rojas → Sestoft → Pierce, ch. 5
    folds:           Hutton → Gibbons (Origami)
    categories:      Milewski
```


The Scala and Haskell paths teach the same concepts and can be read side by side. For example, the Monoid, Monad and Applicative chapters of *Functional Programming in Scala* (ch. 10-12) cover the same ground as chapters 15-21 of *Haskell Programming from First Principles*. Exercises for all paths are collected in [Exercises And Projects]({{< ref "functional-programming/05-practice/exercises-and-projects" >}}).

## Scala: from first steps to production


This path goes from pure functions to a deployed service on the Typelevel stack (Cats, Cats Effect, fs2), with ZIO as an alternative at the effect-system step. The books differ in Scala version: Plachta, Pilquist and *Functional Event-Driven Architecture* use Scala 3, while Welsh and *Practical FP in Scala* use Scala 2.13, so their `implicit` code needs translating to `given` and `using`. See [Scala]({{< ref "functional-programming/04-languages/scala" >}}) for the language itself.

1. **Michał Płachta, _Grokking Functional Programming_** (Płachta 2022). The gentlest start. It teaches FP from scratch in Scala 3 with small problems and gets as far as Cats Effect `IO`, fs2 streams and ScalaCheck. Part 1 (ch. 1-4) covers pure functions, immutable values and functions as values (`map`, `filter`, `foldLeft`); Part 2 covers `flatMap` and for comprehensions (ch. 5), `Option` and `Either` (ch. 6), newtypes and ADTs (ch. 7), `IO` (ch. 8), streams (ch. 9), and `Ref` and fibers (ch. 10); Part 3 covers program design with `Resource` (ch. 11) and testing, including property-based tests (ch. 12).
    Supports [Pure Functions And Effects]({{< ref "functional-programming/01-foundations/pure-functions-and-effects" >}}), [Functions And Composition]({{< ref "functional-programming/01-foundations/functions-and-composition" >}}), [Recursion And Folds]({{< ref "functional-programming/01-foundations/recursion-and-folds" >}}), [map and flatMap]({{< ref "functional-programming/02-abstractions/map-flatmap" >}}), [Error handling as values]({{< ref "functional-programming/03-building-programs/error-handling" >}}), [Streams]({{< ref "functional-programming/03-building-programs/streams" >}}), [Concurrency and parallelism]({{< ref "functional-programming/03-building-programs/concurrency" >}}) and [Property Based Testing]({{< ref "functional-programming/03-building-programs/property-based-testing" >}}).
    Readers who already write Scala can skim Part 1, including the Java comparisons in ch. 4, and start at ch. 5. The book never uses the words "monad" or "functor"; the next two books name the patterns it teaches.
2. **Michael Pilquist, Rúnar Bjarnason and Paul Chiusano, _Functional Programming in Scala_, 2nd edition** ([Pilquist et al. 2023](/sources/075d81d6390bbb592aa1a8ba0a5f967d.bin)). The core book of the path, updated for Scala 3. You build everything yourself through exercises: functional data structures, `Option` and `Either`, laziness and state (Part 1, ch. 1-6); three combinator libraries designed from their algebra, for parallelism, property-based testing and parsing (Part 2, ch. 7-9); monoids, monads, applicative and traversable functors (Part 3, ch. 10-12); and an `IO` type, local mutation and stream processing (Part 4, ch. 13-15).
    Supports [Pure Functions And Effects]({{< ref "functional-programming/01-foundations/pure-functions-and-effects" >}}) (ch. 1, 3, 4, 13, 14), [Functions And Composition]({{< ref "functional-programming/01-foundations/functions-and-composition" >}}) (ch. 2, 11), [Recursion And Folds]({{< ref "functional-programming/01-foundations/recursion-and-folds" >}}) (ch. 2, 3, 10), [Type Classes And Polymorphism]({{< ref "functional-programming/02-abstractions/type-classes-and-polymorphism" >}}) (ch. 2, 10-13), [Scala]({{< ref "functional-programming/04-languages/scala" >}}) (ch. 2, 3, 5, 10, 11), [Error handling as values]({{< ref "functional-programming/03-building-programs/error-handling" >}}) (ch. 4, 12), [map and flatMap]({{< ref "functional-programming/02-abstractions/map-flatmap" >}}) (ch. 4, 11), [Evaluation And Laziness]({{< ref "functional-programming/01-foundations/evaluation-and-laziness" >}}) (ch. 5), [Concurrency and parallelism]({{< ref "functional-programming/03-building-programs/concurrency" >}}) (ch. 7), [Property Based Testing]({{< ref "functional-programming/03-building-programs/property-based-testing" >}}) (ch. 8), [Semigroup and monoid]({{< ref "functional-programming/02-abstractions/semigroup-monoid" >}}) (ch. 10), [Functor]({{< ref "functional-programming/02-abstractions/functor" >}}) and [Monads]({{< ref "functional-programming/02-abstractions/monads" >}}) (ch. 4, 6, 11, 13), [Applicative]({{< ref "functional-programming/02-abstractions/applicative" >}}) and [Traversable and traverse]({{< ref "functional-programming/02-abstractions/traversable" >}}) (ch. 12), [Structuring Effectful Programs]({{< ref "functional-programming/03-building-programs/structuring-effectful-programs" >}}) (ch. 12, 13), [Effect Systems]({{< ref "functional-programming/03-building-programs/effect-systems" >}}) (ch. 13) and [Streams]({{< ref "functional-programming/03-building-programs/streams" >}}) (ch. 5, 15).
    Do the exercises; reading without them loses most of the value. Part 2 is the hardest stretch and can be read after Part 3. Ch. 13-15 explain how an `IO` type and a pull-based stream work inside; read them for understanding, then use Cats Effect and fs2 in practice. The companion booklet ([Bjarnason 2015](/sources/8fd5eb08346cd7c9f4841b40b9d1bc34.bin)) has chapter notes and exercise hints written for the first edition; its chapter titles match the second edition.
3. **Noel Welsh and Dave Gurnell, _Scala with Cats_** ([Welsh 2020](/sources/08cab18bbc8a17a6885874831fe8c431.bin)). The same abstractions as Part 3 of the previous book, this time as the Cats library provides them. Written for Scala 2.13 and Cats 2.1. Part I covers type classes (ch. 1), monoids and semigroups (ch. 2), functors, including contravariant and invariant ones (ch. 3), monads, including `Id`, `Either` with `MonadError`, `Eval`, `Writer`, `Reader` and `State` (ch. 4), monad transformers (ch. 5), `Semigroupal` and `Applicative` (ch. 6), and `Foldable` and `Traverse` (ch. 7). Part II has four case studies.
    Supports [Type Classes And Polymorphism]({{< ref "functional-programming/02-abstractions/type-classes-and-polymorphism" >}}), [Semigroup and monoid]({{< ref "functional-programming/02-abstractions/semigroup-monoid" >}}), [Functor]({{< ref "functional-programming/02-abstractions/functor" >}}), [Monads]({{< ref "functional-programming/02-abstractions/monads" >}}), [Applicative]({{< ref "functional-programming/02-abstractions/applicative" >}}), [Traversable and traverse]({{< ref "functional-programming/02-abstractions/traversable" >}}) and [Error handling as values]({{< ref "functional-programming/03-building-programs/error-handling" >}}).
    Read ch. 1-7 in order; sections 3.6-3.7 (contravariant and invariant functors) can wait. Of the case studies, data validation (ch. 10) matters most for [Error handling as values]({{< ref "functional-programming/03-building-programs/error-handling" >}}); map-reduce (ch. 9) is a short exercise in monoids and `foldMap`; CRDTs (ch. 11) are optional.
4. **Adam Rosien, _Essential Effects_** ([Rosien 2021](/sources/26d28e80e57cc7f4abab6120e2fa075d.bin)). A short, focused book on Cats Effect. It starts from the substitution model and the "effect pattern" (ch. 1), then covers `IO` (ch. 2), parallel execution with `parMapN` and `parTraverse` (ch. 3), fibers, cancellation and racing (ch. 4), execution contexts for blocking work (ch. 5), callbacks and `Future` (ch. 6), `Resource` (ch. 7), testing (ch. 8), `Ref` and `Deferred` (ch. 9), and ends with a job-scheduler case study (ch. 10).
    Supports [Pure Functions And Effects]({{< ref "functional-programming/01-foundations/pure-functions-and-effects" >}}), [Effect Systems]({{< ref "functional-programming/03-building-programs/effect-systems" >}}), [Concurrency and parallelism]({{< ref "functional-programming/03-building-programs/concurrency" >}}) and [Structuring Effectful Programs]({{< ref "functional-programming/03-building-programs/structuring-effectful-programs" >}}).
    The library copy is a 2021 draft that covers Cats Effect 2 and 3 and marks where they differ. Follow the Cats Effect 3 version wherever the two differ; appendix C lists the changes.
5. **Gabriel Volpe, _Practical FP in Scala_, 2nd edition** ([Volpe 2021](/sources/8d99795fc4918b121b81f2e2c2630d26.bin)). How to build a real service: a shopping-cart backend with Cats Effect 3, http4s, Skunk and Redis. Ch. 1 collects best practices (newtypes and refinement types, state in `Ref`, anti-patterns such as Boolean blindness, error handling with `MonadError`); ch. 2 explains tagless final; ch. 3-10 build and ship the application (business logic, HTTP, type-class derivation, persistence, testing, assembly, deployment); a bonus chapter covers MTL and optics.
    Supports [Structuring Effectful Programs]({{< ref "functional-programming/03-building-programs/structuring-effectful-programs" >}}), [Type Classes And Polymorphism]({{< ref "functional-programming/02-abstractions/type-classes-and-polymorphism" >}}), [Error handling as values]({{< ref "functional-programming/03-building-programs/error-handling" >}}), [Property Based Testing]({{< ref "functional-programming/03-building-programs/property-based-testing" >}}) (ch. 8, with ScalaCheck generators and the Weaver test framework) and [Parse, don't validate]({{< ref "type-driven-design/02-parsing-and-evidence/parse-dont-validate" >}}) (ch. 1).
    Ch. 1, 2, 4 and 8 carry the ideas; ch. 5-7 and 9 are mostly about specific libraries; ch. 10 (Docker, CI, Nix) can be skipped unless you deploy. Schwarz's short deck on `traverse_` in the shopping-cart code ([Schwarz 2023](/sources/7db35ac9992f5f7595f2721fe55387e5.bin)) is a companion for [Traversable and traverse]({{< ref "functional-programming/02-abstractions/traversable" >}}).
6. **Gabriel Volpe, _Functional Event-Driven Architecture_** ([Volpe 2023](/sources/42ef10a33c54df6756cd49d40ee34101.bin)). The follow-up, in Scala 3 and built around fs2 and Apache Pulsar. Part I explains event-driven architecture, CQRS and event sourcing, idempotence and atomicity in distributed systems, and schema evolution (ch. 1-3); Part II is a Scala 3 refresher (domain modeling, type classes, dependent types; ch. 4) and a chapter on effectful streams (state machines, resources, pipelines, producer-consumer; ch. 5); Part III builds a trading system with tracing and monitoring (ch. 6-8).
    Supports [Streams]({{< ref "functional-programming/03-building-programs/streams" >}}), [Concurrency and parallelism]({{< ref "functional-programming/03-building-programs/concurrency" >}}) and [Structuring Effectful Programs]({{< ref "functional-programming/03-building-programs/structuring-effectful-programs" >}}).
    Ch. 5 is the core for this section. Part I is useful background on its own. The bonus web-app chapter (ch. 9, Elm and Scala.js) is optional.

**ZIO branch: John De Goes, Adam Fraser and Milad Khajavi, _Zionomicon_** ([De Goes 2025](/sources/4115845a430bc3f50ff12c191a45fd53.bin)). The ZIO counterpart to Rosien and Volpe together, updated for ZIO 2.1. It covers the ZIO error model (ch. 3), fibers, interruption and supervision (ch. 5-8), concurrent structures (`Ref`, `Promise`, `Queue`, `Hub`, `Semaphore`; ch. 9-13), resources and scopes (ch. 14-16), dependency injection with layers (ch. 17-19), software transactional memory (ch. 21-23), retries and error-management practice (ch. 24-26), ZStream (ch. 27-33), the runtime and observability (ch. 37-39) and testing, including property-based testing (ch. 40-47). Appendix 3 is on functional design.

Supports [Effect Systems]({{< ref "functional-programming/03-building-programs/effect-systems" >}}), [Concurrency and parallelism]({{< ref "functional-programming/03-building-programs/concurrency" >}}), [Streams]({{< ref "functional-programming/03-building-programs/streams" >}}), [Error handling as values]({{< ref "functional-programming/03-building-programs/error-handling" >}}), [Structuring Effectful Programs]({{< ref "functional-programming/03-building-programs/structuring-effectful-programs" >}}) and [Property Based Testing]({{< ref "functional-programming/03-building-programs/property-based-testing" >}}).

It is long and reads best as a reference: ch. 1-9 in order, then the parts you need. Ch. 34-36 (schemas, ZIO HTTP, gRPC) are library-specific. Cats Effect and ZIO solve the same problems, so take this branch in place of, or after, Rosien rather than alongside it.

## Haskell: from first principles to type-level programming


This path learns the language with one long introductory book, consolidates it with an intermediate book on real applications, and ends with type-level programming. Haskell names the abstractions directly, so it pairs well with the Scala path. See [Haskell]({{< ref "functional-programming/04-languages/haskell" >}}) for the language notes and ecosystem.

1. Start with one of two introductions.
	- **Christopher Allen and Julie Moronuki, _Haskell Programming from First Principles_** ([Allen and Moronuki 2016](/sources/ef73b442d98627834d86e8f39127b0d6.bin)). The thorough route, at over 1,100 pages and with exercises in every chapter. It begins with the lambda calculus (ch. 1), then types, type classes, recursion, lists and folds (ch. 2-10), algebraic datatypes and `Maybe`/`Either` (ch. 11-12), testing with QuickCheck (ch. 14), the type-class tower from `Semigroup` and `Monoid` through `Functor`, `Applicative`, `Monad`, `Foldable` and `Traversable` (ch. 15-21), `Reader` and `State` (ch. 22-23), parser combinators, composing types and monad transformers (ch. 24-26), non-strictness (ch. 27), and IO and exceptions (ch. 29-30).
      Supports nearly every concept note: [Lambda Calculus]({{< ref "functional-programming/01-foundations/lambda-calculus" >}}) (ch. 1), [Recursion And Folds]({{< ref "functional-programming/01-foundations/recursion-and-folds" >}}) (ch. 8, 10, 20), [Semigroup and monoid]({{< ref "functional-programming/02-abstractions/semigroup-monoid" >}}) (ch. 15), [Functor]({{< ref "functional-programming/02-abstractions/functor" >}}) (ch. 16), [Applicative]({{< ref "functional-programming/02-abstractions/applicative" >}}) (ch. 17), [Monads]({{< ref "functional-programming/02-abstractions/monads" >}}) (ch. 18, 22-23), [Traversable and traverse]({{< ref "functional-programming/02-abstractions/traversable" >}}) (ch. 21), [Structuring Effectful Programs]({{< ref "functional-programming/03-building-programs/structuring-effectful-programs" >}}) (ch. 25-26), [Evaluation And Laziness]({{< ref "functional-programming/01-foundations/evaluation-and-laziness" >}}) (ch. 27) and [Property Based Testing]({{< ref "functional-programming/03-building-programs/property-based-testing" >}}) (ch. 14).
      Readers who know FP from Scala can move quickly through ch. 2-5. Ch. 13 (building projects) is tooling and may be dated; check the tool versions against current practice.
	- **Rebecca Skinner, _Effective Haskell_** ([Skinner 2023](/sources/47da28f54846d377221bfd47a62316ff.bin)). The practical route, targeting GHC 9.4. It reaches IO early (ch. 7) and puts `Functor`, `Applicative`, `Monad` and their laws in a single chapter (ch. 9); later chapters cover mutable references and laziness in IO (ch. 10), serialization (ch. 11-12), monad transformer stacks (ch. 13), performance with memoization, `ST` and vectors (ch. 14), and type-level programming with kinds, type families and GADTs (ch. 15).
      Supports [Haskell]({{< ref "functional-programming/04-languages/haskell" >}}), [Type Classes And Polymorphism]({{< ref "functional-programming/02-abstractions/type-classes-and-polymorphism" >}}), [Functor]({{< ref "functional-programming/02-abstractions/functor" >}}), [Applicative]({{< ref "functional-programming/02-abstractions/applicative" >}}), [Monads]({{< ref "functional-programming/02-abstractions/monads" >}}), [Structuring Effectful Programs]({{< ref "functional-programming/03-building-programs/structuring-effectful-programs" >}}), [Evaluation And Laziness]({{< ref "functional-programming/01-foundations/evaluation-and-laziness" >}}) (ch. 10) and [Error handling as values]({{< ref "functional-programming/03-building-programs/error-handling" >}}) (ch. 8, 13), and, in the type-driven-design section, [Newtypes And Simple Values]({{< ref "type-driven-design/03-domain-modeling/newtypes-and-simple-values" >}}) (ch. 4, "Creating Type Aliases"), [How strong the evidence is]({{< ref "type-driven-design/02-parsing-and-evidence/strength-of-evidence" >}}) and [Workflows And States]({{< ref "type-driven-design/03-domain-modeling/workflows-and-states" >}}) (ch. 5, "Choosing What to Export").
      It has no chapter on property-based testing; take that from Allen and Moronuki (ch. 14) or Bragilevsky (ch. 8).
    Choose Allen and Moronuki for the full drill, Skinner if FP is already familiar and the goal is working Haskell.
2. **Vitaly Bragilevsky, _Haskell in Depth_** ([Bragilevsky 2021](/sources/ffe3ac8b34a3561966d61969ca73f474.bin)). The intermediate step: how Haskell applications are built and maintained. Part 2 covers projects and packages (ch. 4), `Reader`, `Writer` and `State` in practice (ch. 5) and monad transformer stacks (ch. 6); Part 3 covers error handling and logging (ch. 7), tests with Hspec and property tests with Hedgehog (ch. 8), memory and evaluation at run time (ch. 9), and benchmarking and profiling (ch. 10); Part 4 covers data kinds, type families, GADTs and rank-N types (ch. 11), generics and Template Haskell (ch. 12), and types for web APIs and singletons (ch. 13); Part 5 covers streaming pipelines (ch. 14), databases (ch. 15) and concurrency, including `async` and STM (ch. 16).
    Supports [Structuring Effectful Programs]({{< ref "functional-programming/03-building-programs/structuring-effectful-programs" >}}), [Error handling as values]({{< ref "functional-programming/03-building-programs/error-handling" >}}), [Property Based Testing]({{< ref "functional-programming/03-building-programs/property-based-testing" >}}), [Evaluation And Laziness]({{< ref "functional-programming/01-foundations/evaluation-and-laziness" >}}), [Type Classes And Polymorphism]({{< ref "functional-programming/02-abstractions/type-classes-and-polymorphism" >}}), [Streams]({{< ref "functional-programming/03-building-programs/streams" >}}) and [Concurrency and parallelism]({{< ref "functional-programming/03-building-programs/concurrency" >}}).
    Part 1 overlaps the first book and can be skimmed; ch. 4 and ch. 15 are tooling and library walkthroughs; Part 4 overlaps Maguire, so read one of the two first.
3. **Sandy Maguire, _Thinking with Types_** ([Maguire 2018](/sources/405eaf932837c8349209bea8675e06e4.bin)). Type-level programming in GHC. Part I is the algebra behind types, kinds and variance (ch. 1-3); Part II covers GADTs, rank-N and existential types, and roles (ch. 4-8); Part III covers type families, extensible data, custom type errors, generics, indexed monads and dependent types (ch. 9-15).
    Supports [Type Classes And Polymorphism]({{< ref "functional-programming/02-abstractions/type-classes-and-polymorphism" >}}) and, in the type-driven-design section, [What belongs in the type system]({{< ref "type-driven-design/01-foundations/what-belongs-in-types" >}}), [Algebraic Data Types]({{< ref "type-driven-design/03-domain-modeling/algebraic-data-types" >}}) and [Towards dependent types]({{< ref "type-driven-design/05-stronger-type-systems/dependent-types" >}}).
    Part I is worth reading for anyone, including Scala programmers. Part III is aimed at library authors; ch. 14-15 are optional.

Branches, to read when the topic comes up:

- **Simon Marlow, _Parallel and Concurrent Programming in Haskell_** ([Marlow 2013](/sources/f44aab56157033a976c5cd07d5bcb688.bin)). Part I is parallelism: the `Eval` monad and evaluation strategies, which depend on weak head normal form (ch. 2-3), the `Par` monad (ch. 4), Repa and Accelerate (ch. 5-6). Part II is concurrency: threads and `MVar`s, overlapping I/O, cancellation and timeouts, STM, higher-level abstractions and network servers (ch. 7-12).
  Supports [Concurrency and parallelism]({{< ref "functional-programming/03-building-programs/concurrency" >}}) and [Evaluation And Laziness]({{< ref "functional-programming/01-foundations/evaluation-and-laziness" >}}). Ch. 2-4 and 7-12 are the core. Ch. 5-6 and 14 (distributed programming) rely on specific libraries; check their current status before working through them. Part II is good background for the fiber and STM chapters of Rosien and the Zionomicon.
- **Alejandro Serrano Mena, _Book of Monads_, 2nd edition** ([Serrano Mena 2021](/sources/4f6f84b5680da34841126999b31e2ed3.bin)). Everything about monads in one place: discovering them, notation, applicatives and traversables, and the laws (Part I); `Reader`, `Writer`, `State`, failure, mutability and continuations (Part II); why monads do not compose, transformers and MTL style (Part III); custom monads in final, initial and operational style, free monads and extensible effects (Part IV); and the theory, monoids and adjunctions (Part V).
  Supports [Monads]({{< ref "functional-programming/02-abstractions/monads" >}}), [Applicative]({{< ref "functional-programming/02-abstractions/applicative" >}}), [Traversable and traverse]({{< ref "functional-programming/02-abstractions/traversable" >}}), [Structuring Effectful Programs]({{< ref "functional-programming/03-building-programs/structuring-effectful-programs" >}}), [Effect Systems]({{< ref "functional-programming/03-building-programs/effect-systems" >}}) and [Category Theory]({{< ref "functional-programming/02-abstractions/category-theory" >}}). Part I repeats what the introductions cover; Parts III and IV are the reason to read it. Part V is a bridge to the theory path.
- **Alejandro Serrano Mena, _Haskell: Almost Standard Libraries_** ([Serrano Mena 2022](/sources/5c1001bd2c4b75b2ff640e61358fc71a.bin)). A survey of the libraries most Haskell code uses beyond `base`: containers, text and bytes, serialization, validation and parsing, optics, exceptions and resources, streaming (ch. 15), `async` (ch. 18), web applications, effect architectures such as `RIO` and effect systems (ch. 22), and testing, including property-based testing (ch. 23).
  Supports [Haskell]({{< ref "functional-programming/04-languages/haskell" >}}), [Effect Systems]({{< ref "functional-programming/03-building-programs/effect-systems" >}}), [Streams]({{< ref "functional-programming/03-building-programs/streams" >}}), [Concurrency and parallelism]({{< ref "functional-programming/03-building-programs/concurrency" >}}), [Property Based Testing]({{< ref "functional-programming/03-building-programs/property-based-testing" >}}), [Structuring Effectful Programs]({{< ref "functional-programming/03-building-programs/structuring-effectful-programs" >}}) (ch. 22.1-22.2), [Evaluation And Laziness]({{< ref "functional-programming/01-foundations/evaluation-and-laziness" >}}) (ch. 11), [Error handling as values]({{< ref "functional-programming/03-building-programs/error-handling" >}}) (ch. 9.1, 12), [Parse, don't validate]({{< ref "type-driven-design/02-parsing-and-evidence/parse-dont-validate" >}}) (ch. 9.1), [Type Classes And Polymorphism]({{< ref "functional-programming/02-abstractions/type-classes-and-polymorphism" >}}) (ch. 25.3) and the optics section of [FP links to sort]({{< ref "functional-programming/05-practice/to-sort" >}}#lenses-and-optics) (ch. 10). A reference: read the chapter you need when a project needs it.
- **Jeremy Gibbons and Oege de Moor (eds), _The Fun of Programming_** (Gibbons and de Moor 2003). Twelve chapters, each one technique or application: Okasaki on heaps (persistence and laziness), QuickCheck, origami, contracts, images, phantom types and more. Supports [Recursion And Folds]({{< ref "functional-programming/01-foundations/recursion-and-folds" >}}), [Property Based Testing]({{< ref "functional-programming/03-building-programs/property-based-testing" >}}) and [Pure Functions And Effects]({{< ref "functional-programming/01-foundations/pure-functions-and-effects" >}}).

## Designing applications functionally


These books are about the shape of whole programs: domain types, workflows, where effects go and how modules depend on each other. The type-driven-design section covers the domain-modeling side in more depth; see [its reading paths]({{< ref "type-driven-design/reading-paths" >}}), [Functional Domain Modeling]({{< ref "type-driven-design/04-architecture/functional-domain-modeling" >}}) and [Domain Modeling With Types]({{< ref "type-driven-design/03-domain-modeling/domain-modeling-with-types" >}}).

1. **Scott Wlaschin, _Domain Modeling Made Functional_** ([Wlaschin 2018](/sources/3165b993e939de6a47737a073d7633a4.bin)). The starting point, in F#. Domain-driven design and a functional architecture (ch. 1-3), domain modeling with types and invariants (ch. 4-6), workflows as pipelines of functions (ch. 7-9), errors as values (ch. 10), serialization and persistence at the edges (ch. 11-12), and evolving the design (ch. 13).
    Supports [Functional Domain Modeling]({{< ref "type-driven-design/04-architecture/functional-domain-modeling" >}}), [Domain Modeling With Types]({{< ref "type-driven-design/03-domain-modeling/domain-modeling-with-types" >}}), [Functions And Composition]({{< ref "functional-programming/01-foundations/functions-and-composition" >}}), [Error handling as values]({{< ref "functional-programming/03-building-programs/error-handling" >}}) and [Functional core, imperative shell]({{< ref "functional-programming/01-foundations/pure-functions-and-effects" >}}#functional-core-imperative-shell).
    Readers who know DDD can skim ch. 1-2. Ch. 4-6 and 9-10 are the core. Schwarz's slides ([Schwarz 2020](/sources/f1c14b872d21423c5ed67709396f62c6.bin)) translate the early modeling chapters into Scala 3.
2. Then one of two books, depending on the language.
	- **Debasish Ghosh, _Functional and Reactive Domain Modeling_** ([Ghosh 2017](/sources/50beef97eed4ab65bbee6a1c7ea06890.bin)). The Scala version, written with Scalaz and Akka. It designs domain services as algebras (ch. 3), uses functional patterns such as functors, applicatives and monads in domain code (ch. 4), modularizes with type classes and free monads (ch. 5), makes the model reactive with futures, actors and Akka Streams (ch. 6-7), and covers event sourcing (ch. 8) and property-based testing with ScalaCheck (ch. 9).
      Supports [Functional Domain Modeling]({{< ref "type-driven-design/04-architecture/functional-domain-modeling" >}}), [Structuring Effectful Programs]({{< ref "functional-programming/03-building-programs/structuring-effectful-programs" >}}), [Streams]({{< ref "functional-programming/03-building-programs/streams" >}}) and [Property Based Testing]({{< ref "functional-programming/03-building-programs/property-based-testing" >}}).
      The ideas in ch. 3-5 and 8 have aged better than the library code; current Scala FP code mostly uses Cats Effect or ZIO instead of Scalaz and Akka. Volpe's books (Scala path, steps 5-6) show the same ideas on today's stack.
	- **Alexander Granin, _Functional Design and Architecture_** ([Granin 2025](/sources/1c38a03f85e649d3dcd0ebb0dbcbe9ea.bin)). The Haskell version, and the broadest on architecture. It covers functional declarative design (ch. 1-2), building an MVP end to end, with services behind the Service Handle pattern (ch. 3-4), embedded DSLs and domain modeling with free monads (ch. 5-6), stateful and reactive applications (ch. 7-8), and, for real-world software, a concurrent application framework, persistence, error handling and dependency inversion, business logic and testing (ch. 9-15).
      Supports [Structuring Effectful Programs]({{< ref "functional-programming/03-building-programs/structuring-effectful-programs" >}}), [Effect Systems]({{< ref "functional-programming/03-building-programs/effect-systems" >}}) and [Error handling as values]({{< ref "functional-programming/03-building-programs/error-handling" >}}).
      The free-monad approach of Part 3 is the book's distinctive idea; compare it with tagless final in Volpe (*Practical FP in Scala*, ch. 2) and with the `ReaderT` pattern in [Haskell]({{< ref "functional-programming/04-languages/haskell" >}}). It is also the book listed under [Books](#books), now in the library.

## Theory: lambda calculus, folds and category theory


None of this is needed to write functional programs, but it explains why the patterns work and makes the papers readable. Read it alongside the practical paths rather than first.

Lambda calculus and evaluation:

1. **Raúl Rojas, _A Tutorial Introduction to the Lambda Calculus_** ([Rojas 1997](/sources/6cdd15e9eea3ac6741f1d3ac57cce6c5.bin)). Nine pages: reduction, Church numerals and booleans, and recursion through the fixed-point combinator. Supports [Lambda Calculus]({{< ref "functional-programming/01-foundations/lambda-calculus" >}}).
2. **Peter Sestoft, _Demonstrating Lambda Calculus Reduction_** ([Sestoft 2002](/sources/55183c5cf7fa57638ba1ff493dfe555e.bin)). The reduction strategies (call-by-value, call-by-name, normal and applicative order) side by side. Supports [Lambda Calculus]({{< ref "functional-programming/01-foundations/lambda-calculus" >}}) and [Evaluation And Laziness]({{< ref "functional-programming/01-foundations/evaluation-and-laziness" >}}).
3. **Benjamin Pierce, _Types and Programming Languages_** ([Pierce 2002](/sources/61c011d4c2037767a1b6df1b6fde20de.bin)), ch. 5 (the untyped lambda calculus) and ch. 9 (the simply typed lambda calculus). Precise definitions of substitution and evaluation. The rest of the book belongs to the type-driven-design path.
4. For lazy evaluation in GHC specifically, Takenobu's illustrated slides ([Takenobu 2016](/sources/22c1dc525b3bb9e65e3f34eda868a965.bin)) cover weak head normal form, thunks and graph reduction; they are a draft. Hughes's *Why Functional Programming Matters* ([Hughes 1990](/sources/a88f5c889d6f70309316ef0660f67635.bin)) makes the case for laziness and higher-order functions as tools for modularity. Both support [Evaluation And Laziness]({{< ref "functional-programming/01-foundations/evaluation-and-laziness" >}}).
5. Cunningham's evaluation-model chapter ([Cunningham 2022](/sources/03f5a1670784f5bcdf040f3e142fb3f3.bin)) is a ten-page bridge from the substitution model to graph reduction and cost (sections 8.3-8.4). Supports [Evaluation And Laziness]({{< ref "functional-programming/01-foundations/evaluation-and-laziness" >}}).

Folds and recursion schemes:

0. Elliott's 35-slide talk *Folds and unfolds all around us* ([Elliott 2013](/sources/132018bb8c1d444e5d126368b7d230fc.bin)): folds, unfolds and hylomorphisms on lists and trees, then the generic `Fix`-based versions; a one-hour preview of the papers below.
1. **Graham Hutton, _A Tutorial on the Universality and Expressiveness of Fold_** ([Hutton 1999](/sources/ef79cb2cda8798acfb994029dcd0acce.bin)). The universal property of `fold` as a proof and definition principle. Supports [Recursion And Folds]({{< ref "functional-programming/01-foundations/recursion-and-folds" >}}).
2. **Jeremy Gibbons, _Origami Programming_** ([Gibbons 2003](/sources/8750c095920302e17588058b6c7a4fd6.bin)). Folds and unfolds over lists and trees as a structured alternative to direct recursion. Supports [Recursion And Folds]({{< ref "functional-programming/01-foundations/recursion-and-folds" >}}).
3. For proofs about list functions, Zhang's short structural-induction tutorial ([Zhang 2021](/sources/045b287b4f91e1969ef5ff22ae89f360.bin)). For the textbook behind the Bird school, Bird's *Introduction to Functional Programming using Haskell* (Bird 1998): induction over numbers and lists (sections 3.2, 4.1.2), folds and their laws, including duality and fusion (4.5-4.6), and efficiency under lazy evaluation (ch. 7). It is the step before Bird and Gibbons; its Haskell predates Haskell 2010 (n+k patterns, no Applicative). For equational reasoning applied to algorithm design, Bird and Gibbons ([Bird and Gibbons 2020](/sources/c4f62226daeec327477fd1a5a1e478c0.bin)), with nearly 300 exercises. The Meijer, Fokkinga and Paterson "bananas" paper ([Meijer et al. 1991](/sources/36627dc30e95e8d847bcf4342043e960.bin)) is the classic on recursion schemes, but the library copy has only its first 5 pages.
4. Gibbons and Oliveira's *The Essence of the Iterator Pattern* ([Gibbons and Oliveira 2009](/sources/0887110810ff7a2b58876a95a1481907.bin)) shows `traverse` capturing both mapping and accumulation. Supports [Traversable and traverse]({{< ref "functional-programming/02-abstractions/traversable" >}}) and [Applicative]({{< ref "functional-programming/02-abstractions/applicative" >}}).

Category theory:

1. **Bartosz Milewski, _Category Theory for Programmers_, Scala edition** ([Milewski 2019](/sources/0e04926a1bcff6dccfd4b9a974acdff4.bin)). The programmer's route, with Haskell and Scala examples. Part One (ch. 1-10) covers composition, types and functions, Kleisli categories, products and coproducts, algebraic data types, functors and natural transformations; Part Two (ch. 11-16) covers limits, free monoids, representable functors and the Yoneda lemma; Part Three (ch. 17-31) covers adjunctions, monads, comonads, F-algebras and more advanced material.
    Supports [Category Theory]({{< ref "functional-programming/02-abstractions/category-theory" >}}), [Functions And Composition]({{< ref "functional-programming/01-foundations/functions-and-composition" >}}), [Functor]({{< ref "functional-programming/02-abstractions/functor" >}}), [Monads]({{< ref "functional-programming/02-abstractions/monads" >}}) and [Semigroup and monoid]({{< ref "functional-programming/02-abstractions/semigroup-monoid" >}}), and [Recursion And Folds]({{< ref "functional-programming/01-foundations/recursion-and-folds" >}}) through F-algebras (ch. 24).
    Part One is the core. In Part Three, read ch. 18 (adjunctions), ch. 20-22 (monads) and ch. 24 (F-algebras); ch. 26-30 (ends, Kan extensions, enriched categories, topoi, Lawvere theories) are for readers going on to the mathematics. Ch. 4 pairs with Schwarz's Kleisli deck ([Schwarz 2023](/sources/a8b1df01cd99fb5b51b25c76ace67da8.bin)), which derives `flatMap`, `join` and Kleisli composition from each other.
2. For a gentler, mathematics-first account, Cheng's *The Joy of Abstraction* ([Cheng 2023](/sources/6c96caa2813ea61cd17ecd134830bcd3.bin)). Simmons ([Simmons 2011](/sources/432efeb21a8882ab77ee92c58e9b8e63.bin)) and Adámek, Herrlich and Strecker ([Adámek et al. 2004](/sources/5611339137436ee645c28a0ef1ac0116.bin)) are mathematicians' texts, useful only as references. Part V of the *Book of Monads* (Haskell path) bridges monads and the theory. See [Category theory: Resources]({{< ref "functional-programming/02-abstractions/category-theory" >}}#resources) for the online material.

## Other resources


General FP links collected for study, grouped by kind. Labels come from the URL or from the jot next to the link; links marked "topic not checked" had neither to go on.

### Articles


Functors, applicatives and monads:

- sidburn.github.io, "Understanding map" (2016): [Understanding map (David Raab)](https://sidburn.github.io/blog/2016/03/27/understanding-map)
- sidburn.github.io, "Applicative functors" (2016): [Applicative functors (David Raab)](https://sidburn.github.io/blog/2016/03/31/applicative-functors)
- sidburn.github.io, "Understanding bind" (2016): [Understanding bind (David Raab)](https://sidburn.github.io/blog/2016/04/03/understanding-bind)
- adit.io, "Functors, applicatives, and monads in pictures" (2013): [Functors, applicatives, and monads in pictures (adit.io)](https://www.adit.io/posts/2013-04-17-functors,_applicatives,_and_monads_in_pictures.html)
- OSlash wiki, a version of the same pictures article: [Functors, Applicatives, And Monads In Pictures (OSlash wiki)](https://github.com/dbrattli/OSlash/wiki/Functors,-Applicatives,-And-Monads-In-Pictures)
- Manning free content, "[Lists as context: a deeper look at the Applicative type class](https://freecontent.manning.com/lists-as-context-a-deeper-look-at-the-applicative-type-class/)"

Other articles:

- Lazy lists, a Twitter thread by justinhj: [Lazy lists (justinhj, Twitter thread)](https://twitter.com/justinhj/status/1594482044834545664?t=6Kghx8FmQKitTQAepWfJRw&s=35)
- Manning free content, article index: [Manning free content articles](https://freecontent.manning.com/articles/)
- Medium (The Pragmatic Programmers), "Thinking functionally with Haskell: types, tests, we need a new word", noted as interesting: [Thinking Functionally with Haskell: Types? Tests? We Need a New Word](https://medium.com/pragmatic-programmers/thinking-functionally-with-haskell-types-tests-we-need-a-new-word-cdbaf54ddef7)
- SoftwareMill, "[Principles of developing applications in Scala](https://softwaremill.com/principles-of-developing-applications-in-scala/)"
- Graham Hutton, "Programming language semantics: It's easy as 1,2,3", *Journal of Functional Programming* (2023). It takes the smallest interesting language, integers and addition, and uses it to present the main styles of semantics side by side: denotational, small-step and big-step operational semantics, abstract machines and compilation, each written as a short Haskell program. A good companion to [Evaluation And Laziness]({{< ref "functional-programming/01-foundations/evaluation-and-laziness" >}}) and [Lambda Calculus]({{< ref "functional-programming/01-foundations/lambda-calculus" >}}).

### Books


- [ ] Get the new books:
	- Philipp Hagenlocker, *Learn Haskell by Example* (Manning). Project-based; not in the local library.
	- Alexander Granin, *Functional Design and Architecture* (Manning), on structuring larger Haskell applications. Now in the library as [Granin 2025](/sources/1c38a03f85e649d3dcd0ebb0dbcbe9ea.bin); see [Designing applications functionally](#designing-applications-functionally).

  Check the edition and year of *Learn Haskell by Example* before buying.
- *How to Design Programs* (2023-8-14 edition, online): [How to Design Programs, Second Edition](https://htdp.org/2023-8-14/Book/index.html)

### Courses


- Coursera, Scala specialization: [Functional Programming in Scala (Coursera)](https://www.coursera.org/specializations/scala)
- [ ] Do the CIS 194 course (University of Pennsylvania, Spring 2013 lectures): [CIS 194 lecture notes and assignments (Penn, Spring 2013)](https://www.seas.upenn.edu/~cis1940/spring13/lectures.html)
- Educative, Haskell tutorial: [Haskell Tutorial: get started with functional programming](https://www.educative.io/blog/haskell-tutorial)
- [ ] Work through John De Goes's course repositories:
	- [foundations-scala](https://github.com/jdegoes/foundations-scala/tree/main)
	- [functional-design](https://github.com/jdegoes/functional-design)
	- [foundations-streaming](https://github.com/jdegoes/foundations-streaming)
	- [advanced-functional-design](https://github.com/jdegoes/advanced-functional-design)
	- [functional-effects](https://github.com/jdegoes/functional-effects)
	- [zio-workshop](https://github.com/jdegoes/zio-workshop)
	- [functional-data-modeling](https://github.com/jdegoes/functional-data-modeling)

### Talks and conferences


Talks:

- Video, topic not checked: <https://www.youtube.com/watch?v=to8ISIQjETk>
- Listed under a "Haskell live coding" jot, topics not checked:
	- a big playlist: <https://www.youtube.com/watch?v=xiBSb0A_3SQ&list=PLyQXlWxYAh8_9_Q-XeyIF4CmQbE9b0Oc0&index=53>
	- a playlist: <https://www.youtube.com/playlist?list=PLIpl4GKFQR6dZKCoIb59b7v2AMb6yj4gd>
	- a video: <https://www.youtube.com/watch?v=ColY2dknvJs>

Conference channels:

- Compose conference: [Compose conference YouTube channel](https://www.youtube.com/@composeconference4383)
- LambdaConf: [LambdaConf YouTube channel](https://www.youtube.com/@LambdaConf)
- Skills Matter, several playlists: [Skills Matter YouTube playlists](https://www.youtube.com/@skills_matter/playlists)
- Scala Days: [Scala Days YouTube channel](https://www.youtube.com/@ScalaDaysConferences)

### Journals and blogs


- The *Journal of Functional Programming* (JFP), published by Cambridge University Press, is the main journal of the field; the Hutton paper above appeared there. Most new research appears first at conferences, above all ICFP, whose papers are published in the journal *Proceedings of the ACM on Programming Languages* (PACMPL).
- Earl Douglas's blog: [Earl Douglas's blog](https://earldouglas.com/posts.html)

### Slides


Philip Schwarz's slide decks. Several are saved in the library (see Library sources), including *Monads do not Compose*, which motivates monad transformers, the topic of the last deck below.

- [ ] Work through the decks on Speaker Deck: [Philip Schwarz's decks on Speaker Deck](https://speakerdeck.com/philipschwarz?page=2)
- FP Illuminated, slide decks in reverse chronological order: [FP Illuminated slide decks, reverse chronological order](http://fpilluminated.com/assets/slide-decks-in-reverse-chronological-order.html)
- SlideShare, "[Monad transformers, part 1](https://www.slideshare.net/pjschwarz/monad-transformers-part-1)"

See also: [Haskell: Resources]({{< ref "functional-programming/04-languages/haskell" >}}#resources), [Scala: Sources]({{< ref "functional-programming/04-languages/scala" >}}#sources), [Effect Systems]({{< ref "functional-programming/03-building-programs/effect-systems" >}}), [Exercises And Projects]({{< ref "functional-programming/05-practice/exercises-and-projects" >}}), [Category theory: Resources]({{< ref "functional-programming/02-abstractions/category-theory" >}}#resources).

## Library sources


- [Hughes 1990](/sources/a88f5c889d6f70309316ef0660f67635.bin), *Why Functional Programming Matters*: the classic general argument for FP, through higher-order functions and laziness.
	- Also in *Theory*, lambda calculus and evaluation, item 4.
- [Schwarz 2019](/sources/e08d684028ca8873968d5625f4173f0a.bin), *Monads do not Compose*: slides showing why monads need transformers to compose; on the monad-transformers deck under Slides.
	- Also a companion to Part III of the *Book of Monads* and ch. 5 of *Scala with Cats* on monad transformers.
- [Allen and Moronuki 2016](/sources/ef73b442d98627834d86e8f39127b0d6.bin), *Haskell Programming from First Principles*: an alternative to *Learn Haskell by Example*, listed under Books.
	- Step 1 of *Haskell*, the thorough option.
- [Pilquist et al. 2023](/sources/075d81d6390bbb592aa1a8ba0a5f967d.bin), *Functional Programming in Scala (2nd edition)*
	- Step 2 of *Scala*: Parts 1-4, with the exercises.
- [Schwarz 2023](/sources/7db35ac9992f5f7595f2721fe55387e5.bin), *A sighting of traverse_ in Practical FP in Scala*
	- On step 5 of *Scala*, as a companion to *Practical FP in Scala*.
- [Schwarz 2020](/sources/f1c14b872d21423c5ed67709396f62c6.bin), *Scala 3 by Example: ADTs for DDD, Part 1*
	- On step 1 of *Designing applications functionally*, translating Wlaschin's early chapters to Scala 3.
- Płachta 2022, *Grokking Functional Programming*: step 1 of *Scala*.
- [Bjarnason 2015](/sources/8fd5eb08346cd7c9f4841b40b9d1bc34.bin), *A companion booklet to Functional Programming in Scala*: chapter notes and hints, on step 2 of *Scala*.
- [Welsh 2020](/sources/08cab18bbc8a17a6885874831fe8c431.bin), *Scala with Cats*: step 3 of *Scala*.
- [Rosien 2021](/sources/26d28e80e57cc7f4abab6120e2fa075d.bin), *Essential Effects*: step 4 of *Scala*.
- [Volpe 2021](/sources/8d99795fc4918b121b81f2e2c2630d26.bin), *Practical FP in Scala, 2nd Edition*: step 5 of *Scala*.
- [Volpe 2023](/sources/42ef10a33c54df6756cd49d40ee34101.bin), *Functional Event-Driven Architecture*: step 6 of *Scala*.
- [De Goes 2025](/sources/4115845a430bc3f50ff12c191a45fd53.bin), *Zionomicon*: the ZIO branch of *Scala*.
- [Skinner 2023](/sources/47da28f54846d377221bfd47a62316ff.bin), *Effective Haskell*: step 1 of *Haskell*, the practical option.
- [Bragilevsky 2021](/sources/ffe3ac8b34a3561966d61969ca73f474.bin), *Haskell in Depth*: step 2 of *Haskell*.
- [Maguire 2018](/sources/405eaf932837c8349209bea8675e06e4.bin), *Thinking with Types*: step 3 of *Haskell*.
- [Marlow 2013](/sources/f44aab56157033a976c5cd07d5bcb688.bin), *Parallel and Concurrent Programming in Haskell*: a branch of *Haskell*.
- [Serrano Mena 2021](/sources/4f6f84b5680da34841126999b31e2ed3.bin), *Book of Monads, 2nd Edition*: a branch of *Haskell*.
- [Serrano Mena 2022](/sources/5c1001bd2c4b75b2ff640e61358fc71a.bin), *Haskell: Almost Standard Libraries*: a branch of *Haskell*.
- [Wlaschin 2018](/sources/3165b993e939de6a47737a073d7633a4.bin), *Domain Modeling Made Functional*: step 1 of *Designing applications functionally*.
- [Ghosh 2017](/sources/50beef97eed4ab65bbee6a1c7ea06890.bin), *Functional and Reactive Domain Modeling*: step 2 of *Designing applications functionally*, for Scala.
- [Granin 2025](/sources/1c38a03f85e649d3dcd0ebb0dbcbe9ea.bin), *Functional Design and Architecture*: step 2 of *Designing applications functionally*, for Haskell.
- [Rojas 1997](/sources/6cdd15e9eea3ac6741f1d3ac57cce6c5.bin), *A Tutorial Introduction to the Lambda Calculus*: *Theory*, lambda calculus, item 1.
- [Sestoft 2002](/sources/55183c5cf7fa57638ba1ff493dfe555e.bin), *Demonstrating Lambda Calculus Reduction*: *Theory*, lambda calculus, item 2.
- [Pierce 2002](/sources/61c011d4c2037767a1b6df1b6fde20de.bin), *Types and Programming Languages*: *Theory*, lambda calculus, item 3 (ch. 5 and 9).
- [Takenobu 2016](/sources/22c1dc525b3bb9e65e3f34eda868a965.bin), *Lazy Evaluation Illustrated for Haskell Divers*: *Theory*, lambda calculus and evaluation, item 4.
- [Hutton 1999](/sources/ef79cb2cda8798acfb994029dcd0acce.bin), *A Tutorial on the Universality and Expressiveness of Fold*: *Theory*, folds, item 1.
- [Gibbons 2003](/sources/8750c095920302e17588058b6c7a4fd6.bin), *Origami Programming*: *Theory*, folds, item 2.
- [Zhang 2021](/sources/045b287b4f91e1969ef5ff22ae89f360.bin), structural induction tutorial: *Theory*, folds, item 3.
- Bird 1998, *Introduction to Functional Programming using Haskell (2nd edition)*: *Theory*, folds, item 3: induction (sections 3.2, 4.1.2), folds and their laws (4.5-4.6) and efficiency under lazy evaluation (ch. 7).
- [Bird and Gibbons 2020](/sources/c4f62226daeec327477fd1a5a1e478c0.bin), *Algorithm Design with Haskell*: *Theory*, folds, item 3.
- [Meijer et al. 1991](/sources/36627dc30e95e8d847bcf4342043e960.bin), *Functional Programming with Bananas, Lenses, Envelopes and Barbed Wire* (partial copy): *Theory*, folds, item 3.
- [Gibbons and Oliveira 2009](/sources/0887110810ff7a2b58876a95a1481907.bin), *The Essence of the Iterator Pattern*: *Theory*, folds, item 4.
- [Milewski 2019](/sources/0e04926a1bcff6dccfd4b9a974acdff4.bin), *Category Theory for Programmers, Scala Edition*: *Theory*, category theory, item 1.
- [Schwarz 2023](/sources/a8b1df01cd99fb5b51b25c76ace67da8.bin), *Kleisli composition, flatMap, join, map, unit*: *Theory*, category theory, item 1.
- [Cheng 2023](/sources/6c96caa2813ea61cd17ecd134830bcd3.bin), *The Joy of Abstraction*: *Theory*, category theory, item 2.
- [Simmons 2011](/sources/432efeb21a8882ab77ee92c58e9b8e63.bin), *An Introduction to Category Theory*: *Theory*, category theory, item 2, as a reference.
- [Adámek et al. 2004](/sources/5611339137436ee645c28a0ef1ac0116.bin), *Abstract and Concrete Categories: The Joy of Cats*: *Theory*, category theory, item 2, as a reference.

Further reading:

- [Schwarz 2019](/sources/493522ed6da51ba8e5c22be9f5d4ffcf.bin), *State Monad*
- [Krishnamurthi 2025](/sources/175c9cb05c2ba00aa61a8b4132dd630e.bin), *Programming Languages: Application and Interpretation (PLAI), version 3*
- [Harper 2016](/sources/844b46f25205adfc27e60dec253a34fc.bin), *Practical Foundations for Programming Languages (2nd edition)*
- [Cunningham 2022](/sources/03f5a1670784f5bcdf040f3e142fb3f3.bin), *Exploring Languages with Interpreters and Functional Programming, Chapter 8: Evaluation Model*: sections 8.3, "Substitution Model", and 8.4, "Time and Space Complexity"; *Theory*, lambda calculus and evaluation, item 5.
- [Elliott 2013](/sources/132018bb8c1d444e5d126368b7d230fc.bin), *Folds and unfolds all around us*: slides 6-19, folds, unfolds and hylomorphisms, then the generic `Fix` versions; *Theory*, folds, entry point (item 0).
- [Gibbons 2002](/sources/dc336e1076ce119bd9506a5c9a3d3552.bin), *Calculating Functional Programs*: sections 1.4, "The categorical approach to datatypes", 2.3, "Folds", and 2.6, "Co-datatypes and unfolds": folds as unique maps from initial algebras and unfolds as unique maps into final co-algebras, in lecture notes with exercises; the F-algebra material that Milewski covers in ch. 24; for *Theory*, after the folds path.
- Gibbons and de Moor 2003, *The Fun of Programming*: twelve chapters, each one technique or application; a branch of *Haskell*.
