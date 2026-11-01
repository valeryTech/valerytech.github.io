---
draft: false
toc: true
title: "Understanding map and flatMap"
description: "What map and flatMap do on Scala's Option, and how to tell which one a step needs. map changes the value inside and keeps the existing Some or None; the functor laws make that precise. The type alone is not enough: a map that always returns None compiles, and only the identity law rules it out. flatMap is map followed by flatten, for a step that may itself produce no result, so the step's own Some or None becomes the outcome. It still cannot turn None back into Some, which needs orElse or getOrElse. Operations that lose information, such as filter and collect, are useful but should not go under the name map. For-comprehensions are rewritten into the same calls."
weight: "10"
linkTitle: "map and flatMap"
---

What `map` and `flatMap` do on `Option`: `map` keeps the Some/None decision as it is, the functor laws make that precise, and `flatMap` is needed when the next step can itself produce no result.

## `map` preserves structure


`map` does not decide what missing data means. It keeps the existing presence/absence decision and transforms only the present value.

There is no single standard name for exactly this property. The usual names are *structure preservation* or *shape preservation*: `map` may change the values inside, never the shape around them. For `Option` the shape is "Some or None", for `List` it is the length and order, for `Either` it is which side you are on. The precise version is the pair of functor laws in the next section. Two related names come up as well:

- *Parametricity* explains why `map` cannot make up a value: given `None`, a generic function has no `B` to put in a `Some`.
- *Naturality* says that `map` commutes with conversions between wrappers, so `opt.map(f).toList == opt.toList.map(f)`.

### Operations that do lose information


Open question: could a deliberately information-losing version of `map` be useful? Yes, but not under the name `map`. Functions that keep the `Option` but forget or reject things are useful all the time:

```scala
Some(3).filter(_ > 5)                                // None: rejects the value
Some("42").flatMap(_.toIntOption)                    // Some(42); Some("x") gives None
List(1, 2, 3).collect { case x if x > 1 => x * 10 }  // List(20, 30)
Right(1).toOption                                    // Either to Option: forgets the error
```


What you shouldn't do is give such a function the name and type of `map`. A `map` that returns `None` for everything already breaks `map(id) = id`. Code written against any functor (Cats' `Functor`, for-comprehensions, refactorings that merge `.map(f).map(g)` into one call) assumes the laws, and a lawless `map` silently changes its meaning.

One information-losing operation is lawful: `opt.map(_ => ())` (Cats calls it `void`) drops the value but keeps the shape, so it loses information without deciding anything about presence.

## The functor laws


The key property is

```text
map(id) = id
```


If `f` does nothing to ordinary values, its extension should do nothing to the `Option` either. The second law is

```text
map(g ∘ f) = map(g) ∘ map(f)
```


Extending a composition should be the same as extending each function separately and then composing them.

In Scala syntax these read `opt.map(identity) == opt` and `opt.map(f andThen g) == opt.map(f).map(g)`. Note the order: `g ∘ f` means "apply `f`, then `g`". The word "extension" fits well: `map` turns a function on plain values `A => B` into a function on wrappers `Option[A] => Option[B]`, and the laws say that this conversion respects doing nothing and respects chaining. The Haskell form of the same laws is in [Functor: Laws]({{< ref "functional-programming/02-abstractions/functor" >}}#laws).

How the ideas fit together:

```text
"preserves Some/None"
    ↓
structure/context preservation
    ↓
formalized by
    ↓
functor laws (safe refactoring, generic code over any functor)

"can't invent B when given None"
    ↓
parametricity / consequence of the generic type

"may deliberately turn Some into None"
    ↓
filtering / validation / effectful transformation
    ↓
usually filter, collect, flatMap, etc.
```


Two points sharpen this picture:

- Parametricity rules out inventing a `B` from `None`, but it does not rule out dropping a value: `def map[A, B](o: Option[A])(f: A => B): Option[B] = None` type-checks. The identity law is what excludes it. In Haskell the two together go further: for a given type there is at most one `fmap` that satisfies the identity law, and the composition law then follows from parametricity.
- What the laws buy you, concretely, is safe refactoring (merging or splitting `map` calls, moving code in and out of a `map`) and generic code that behaves the same for every functor.

## `flatMap`


Sometimes preserving the `Option` structure is exactly what is needed, and sometimes the next computation needs to change that structure. That is the motivation for `flatMap`.

We need `flatMap` when the transformation we want to run on the contained value already returns an `Option`. That usually happens because the next operation can fail, find nothing, reject the value, or otherwise decide that there is no result. Its type is then `A => Option[B]`. Passing it to `map` gives a nested `Option[Option[B]]`, because `map` can only put the step's result back into the existing `Some`; it can't let the step decide presence. `flatMap` is `map` followed by `flatten`: it lets the step's own `Some` or `None` become the result.

```scala
def parse(s: String): Option[Int] = s.toIntOption

Some("42").map(parse)      // Some(Some(42)): Option[Option[Int]]
Some("42").flatMap(parse)  // Some(42)
Some("x").flatMap(parse)   // None: the step decided there is no result
None.flatMap(parse)        // None: parse is never called
```


The progression is:

```text
map
A => B

"I can definitely produce B if you give me A."
```

```text
flatMap
A => Option[B]

"Even if you give me A, I may or may not be able to produce B."
```


So `map` covers "presence is already decided", and `flatMap` covers "the next step may change it". What `flatMap` still can't do is turn `None` back into `Some`, since the function only runs on a present value. Recovery needs `orElse` or `getOrElse`.

## In Scala


On `Option`, `map` and `flatMap` are ordinary methods, roughly:

```scala
def map[B](f: A => B): Option[B] = this match
  case Some(a) => Some(f(a))
  case None    => None

def flatMap[B](f: A => Option[B]): Option[B] = this match
  case Some(a) => f(a)
  case None    => None
```


Collections follow the same pattern: `List(1, 2).map(x => x * 10)` is `List(10, 20)`, and `List(1, 2).flatMap(x => List(x, x))` is `List(1, 1, 2, 2)`. `List.flatMap` accepts any function returning something iterable, so `List("1", "x").flatMap(_.toIntOption)` gives `List(1)`.

The compiler turns for-comprehensions into these calls. Every generator but the last becomes `flatMap`, the last becomes `map`, and an `if` guard becomes `withFilter`:

```scala
for { a <- oa; b <- ob } yield a + b
// becomes
oa.flatMap(a => ob.map(b => a + b))
```


That is why any type with suitable `map` and `flatMap` methods works in a for-comprehension, as [Why monads]({{< ref "functional-programming/02-abstractions/monads" >}}#why-monads) notes.

See also: [Functor]({{< ref "functional-programming/02-abstractions/functor" >}}) for the same ideas in Haskell's `Functor` class, [Option]({{< ref "functional-programming/02-abstractions/monads" >}}#option) for `Option` as a monad, [Applicative]({{< ref "functional-programming/02-abstractions/applicative" >}}) for combining several independent `Option` values, and [Error handling as values]({{< ref "functional-programming/03-building-programs/error-handling" >}}) for `Either`.

## Library sources


- [Pilquist et al. 2023](/sources/075d81d6390bbb592aa1a8ba0a5f967d.bin), *Functional Programming in Scala (2nd edition)*: chapter 4, Handling errors without exceptions, builds `map`, `flatMap`, `filter` and `getOrElse` for `Option` as exercises (4.3.1) and explains for-comprehensions (4.3.2); chapter 11, section 11.1, "Functors: Generalizing the map function", and section 11.1.1, "Functor laws", state `x.map(a => a) == x` and `x.map(f).map(g) == x.map(f andThen g)` as structure preservation (`map` cannot throw, drop elements or turn `Some` into `None`).
- [Welsh et al. 2020](/sources/08cab18bbc8a17a6885874831fe8c431.bin), *Scala with Cats*: the chapters on functors and monads state these laws in Scala and generalize `map` and `flatMap` beyond `Option`.
- Płachta 2022, *Grokking Functional Programming*: chapter 5, Sequential programs: `flatten` and `flatMap` on lists, how `flatMap` can change the size of a list, nested `flatMap`s rewritten as for comprehensions, and `Option` for parsing; chapter 6 continues with `Option` and `Either`.
- [Schwarz 2023](/sources/a8b1df01cd99fb5b51b25c76ace67da8.bin), *Kleisli composition, flatMap, join, map, unit*: slides showing how Kleisli composition, `flatMap`, `join` (`flatten` in Scala), `map` and `unit` can each be defined from the others, with Scala 3 code for `Option` and `List`.
- [Allen and Moronuki 2016](/sources/ef73b442d98627834d86e8f39127b0d6.bin), *Haskell Programming from First Principles*: section 18.2, Sorry -- Monad is not a burrito: fmapping a function `a -> m b` gives an extra layer `m (m b)`, `join` removes it, and bind is `fmap` followed by `join`; only Monad lets the mapped function change the structure; on *`flatMap`*.
- [Serrano Mena 2021](/sources/4f6f84b5680da34841126999b31e2ed3.bin), *Book of Monads (2nd edition)*: section 5.1.1, "Functor Laws", reads the laws as preserving the container's structure and shows that an `fmap` returning `[]` for everything breaks `fmap id = id`, on *`map` preserves structure*, *Operations that do lose information* and *The functor laws*; sections 1.3, "Both, Maybe? I Don't Think That's an Option", and 1.4, "Two for the Price of One", derive bind for `Option` from `map` plus `flatten`, and list `flatMap` as `concat (map f xs)`, on *`flatMap`*.

Further reading:

- [Odersky et al. 2021](/sources/6d5d72f2cd796c67b467228f976d4a33.bin), *Programming in Scala (5th edition)*
- [Wlaschin 2018](/sources/3165b993e939de6a47737a073d7633a4.bin), *Domain Modeling Made Functional*: chapter 10, Implementation: Working with Errors, section "Chaining Result-Generating Functions": `bind` adapts a function that can fail, and `map` adapts one that can't, so both fit a pipeline of `Result`s; the same split as `map` versus `flatMap` here, for `Result` instead of `Option`; on *`flatMap`*.
