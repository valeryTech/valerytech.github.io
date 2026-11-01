---
draft: false
toc: true
title: "Building Functional Programs"
description: "How real programs are built from pure functions, in six notes on errors, effects, program structure, streams, concurrency and testing. The first is on returning errors as values instead of throwing. Two notes deal with effects: one explains the effect types themselves in Haskell IO, Cats Effect and ZIO, the other compares ways to organize a program that has several effects and replaceable dependencies. The rest cover streams with fs2 and conduit, parallelism and concurrency, and property-based testing with QuickCheck and ScalaCheck."
weight: "30"
linkTitle: "Building Programs"
---

How real programs are built from pure functions: errors as values, effect systems, program structure, streams, concurrency and property-based testing. Part of [Functional Programming]({{< ref "functional-programming" >}}).

- [Error handling as values]({{< ref "functional-programming/03-building-programs/error-handling" >}})
- [Effect Systems]({{< ref "functional-programming/03-building-programs/effect-systems" >}})
- [Structuring Effectful Programs]({{< ref "functional-programming/03-building-programs/structuring-effectful-programs" >}})
- [Streams]({{< ref "functional-programming/03-building-programs/streams" >}})
- [Concurrency and parallelism]({{< ref "functional-programming/03-building-programs/concurrency" >}})
- [Property Based Testing]({{< ref "functional-programming/03-building-programs/property-based-testing" >}})
