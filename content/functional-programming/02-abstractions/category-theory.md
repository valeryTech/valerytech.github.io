---
draft: false
toc: true
title: "Category Theory for Functional Programmers"
description: "What category theory gives a functional programmer is mostly vocabulary and laws, and most of its standard constructions have a direct counterpart in code. A type constructor with a lawful map is a functor, currying is an adjunction, and a polymorphic function between two functors, such as headOption, is a natural transformation. The laws of map and of monoids pay off daily; limits, adjoints and representables matter mainly for library design papers and advanced Haskell libraries. Milewski's case for modeling pure languages with category theory gets two caveats: Haskell types also contain nontermination, and combining several effects has a cost. Ends with learning resources, with Milewski's book as the usual starting point."
weight: "80"
linkTitle: "Category Theory"
---

Why category theory is worth knowing for functional programming, the few constructions that show up in everyday FP code, and resources for learning it.

## Why study it


A passage written for mathematicians:

> Often this is just a fun curiosity and not really helpful, but sometimes it can be *a useful new perspective on something you know already*. And knowing the most standard categorical constructions (e.g. categories, functors, natural transformations, limits, adjoints, and representables) can let you see connections between subfields of mathematics more easily.

Most of the constructions it lists have direct counterparts in functional programming:

- **Category**: types as objects and functions as arrows, with `.` (or `andThen`) as composition and `id` as identity.
- **Functor**: a type constructor with a lawful `map`, such as `List` or `Option` ([Functor]({{< ref "functional-programming/02-abstractions/functor" >}})).
- **Natural transformation**: a polymorphic function between two functors, such as `headOption: List[A] => Option[A]`, which works the same way for every `A` ([Natural transformations](#natural-transformations)).
- **Adjunction**: currying. Functions `(A, B) => C` correspond one to one with functions `A => (B => C)` (see [Lambda Calculus]({{< ref "functional-programming/01-foundations/lambda-calculus" >}})).
- **Representable functor**: a functor isomorphic to functions from a fixed type, such as `R => A`, the Reader type.
- **Limits** show up in programming mostly in their simplest forms: product types (pairs, records) and the terminal object (`Unit`).

For a programmer the "useful new perspective" is mostly vocabulary and laws. Knowing that `map` must preserve identity and composition, or that combining in a monoid must be associative, pays off daily and needs very little theory. Limits, adjoints and representables matter mainly when reading library design papers or advanced Haskell libraries.

## Purity and category theory


Milewski, in *Category Theory for Programmers*:

> In a pure functional language like Haskell all functions are pure. Because of that, it's easier to give these languages denotational semantics and model them using category theory. As for other languages, it's always possible to restrict yourself to a pure subset, or reason about side effects separately. Later we'll see how monads let us model all kinds of effects using only pure functions. So we really don't lose anything by restricting ourselves to mathematical functions.

Denotational semantics gives each program a meaning as a mathematical object: a type denotes a set, and a pure function denotes a mathematical function between those sets. Composition of programs is then composition of functions, which is exactly what a category describes. Effects are modelled by changing the arrows: a function `a -> m b` for a monad `m` is an arrow in the Kleisli category of `m`, and monadic composition `>=>` is composition in that category.

Two caveats to the passage:

- "All functions are pure" needs qualifying. Haskell has escape hatches such as `unsafePerformIO`. More importantly for the categorical model, every Haskell type also contains ⊥ (nontermination or `undefined`), and `seq` can tell `undefined` apart from `\x -> undefined x`. So Haskell types and functions don't form a category quite as cleanly as the passage suggests. The usual practice is to reason in an idealised category of total functions and accept that the model ignores ⊥.
- "We really don't lose anything" is strong. Monads can describe any effect, but combining several effects is where the cost shows up: monads don't compose in general, which is why monad transformers, free monads and effect systems exist (see [Why monads]({{< ref "functional-programming/02-abstractions/monads" >}}#why-monads) and [Effect systems]({{< ref "functional-programming/01-foundations/pure-functions-and-effects" >}}#effect-systems)).

## Natural transformations


A natural transformation from functor `F` to functor `G` is a function `F[A] => G[A]` that works for every `A` without inspecting the elements: `headOption: List[A] => Option[A]` in Scala, or `maybeToList :: Maybe a -> [a]` in Haskell. In Haskell its type is `forall a. f a -> g a`; Cats calls it `FunctionK[F, G]`, written `F ~> G`. It satisfies `fmap f . nt = nt . fmap f`: mapping before or after the transformation gives the same result.

In FP code it mostly appears when changing the effect type, for example interpreting a free monad into `IO`, or using `mapK` to move an algebra from one `F` to another.

Related names in Cats:

- `liftTo`, from Cats syntax on `Option` and `Either`: `opt.liftTo[F](error)` turns an `Option[A]` into an `F[A]` for any `F` with an `ApplicativeError`, using the given error when the option is empty. It is close in spirit to a natural transformation, though it needs the error value.
- `transform`: several Cats data types (`EitherT`, `OptionT`) have a `transform` method, which maps over the whole wrapped value rather than being a natural transformation. Open question: which `transform` was meant here is not recorded.

## Associativity and commutativity


Associativity is one of the axioms of a category, together with identity. Composition must satisfy `h . (g . f) == (h . g) . f`, and identity arrows must satisfy `id . f == f == f . id`. Associativity means you never need to say how a chain of compositions is grouped. The same property is what makes a monoid useful: `(a <> b) <> c == a <> (b <> c)` lets a fold, or a parallel reduction, group the work however it likes (see [monoid]({{< ref "functional-programming/02-abstractions/semigroup-monoid" >}}#monoid)).

- Wikipedia, "[Associative property](https://en.wikipedia.org/wiki/Associative_property)"

Commutativity (`a <> b == b <> a`) is an extra property on top of that. It lets you also reorder the elements, for example to combine partial results in whatever order they arrive.

Caveat: commutativity is not part of the definition of a category, and composition is not commutative in general. If `f: A => B` and `g: B => C`, then `g . f` exists but `f . g` usually doesn't even type-check. Many useful monoids aren't commutative either, such as string concatenation and function composition. The word also has a separate use: a *commutative diagram* means that all paths between two objects compose to the same arrow, which has nothing to do with swapping operands.

## Resources


For a programmer, Milewski's *Category Theory for Programmers* is the usual starting point. It was written as a blog series, which the preface link opens, and the library PDF is the edition with Scala examples next to the Haskell ones.

Learning:

- Bartosz Milewski, *Category Theory for Programmers*, the preface of the blog series: [Category Theory for Programmers: The Preface (Bartosz Milewski)](https://bartoszmilewski.com/2014/10/28/category-theory-for-programmers-the-preface/) ([PDF](/sources/0e04926a1bcff6dccfd4b9a974acdff4.bin))
- *[Category Theory for Programmers](https://ctfpis.gitbook.io/project/category-theory-for-programmers)* on GitBook
- Wikibooks, Haskell, "[Category theory](https://en.wikibooks.org/wiki/Haskell/Category_theory)"
- Gabriella439, [LambdaConf slides on categories](https://github.com/Gabriella439/slides/blob/main/lambdaconf/category/category.md)
- Math3ma, "[What is category theory, anyway?](https://www.math3ma.com/blog/what-is-category-theory-anyway)"
- [prathyvsh/category-theory-resources](https://github.com/prathyvsh/category-theory-resources), a list of resources
- Eugenia Cheng, *How to Bake Pi: Easy recipes for understanding complex maths* (2015): a popular-mathematics book that introduces the ideas behind category theory, abstraction and generalisation, through cooking analogies. It was published in the US with a different subtitle. Her later *The Joy of Abstraction* (Library sources) covers the same ground in much more depth and gets as far as functors, natural transformations and the Yoneda lemma.

Reference definitions rather than places to learn from:

- Wikipedia, "[Category theory](https://en.wikipedia.org/wiki/Category_theory)"
- Wolfram MathWorld, "[Category](https://mathworld.wolfram.com/Category.html)"

See also: [Functor]({{< ref "functional-programming/02-abstractions/functor" >}}), [Why monads]({{< ref "functional-programming/02-abstractions/monads" >}}#why-monads), [monoid]({{< ref "functional-programming/02-abstractions/semigroup-monoid" >}}#monoid), [Lambda Calculus]({{< ref "functional-programming/01-foundations/lambda-calculus" >}}) for currying and the curry/apply adjunction, and [Type Classes And Polymorphism]({{< ref "functional-programming/02-abstractions/type-classes-and-polymorphism" >}}).

## Library sources


- [Milewski 2019](/sources/0e04926a1bcff6dccfd4b9a974acdff4.bin), *Category Theory for Programmers (Scala edition)*: the book behind the preface link and the purity passage, with Scala snippets next to the Haskell.
- [Cheng 2023](/sources/6c96caa2813ea61cd17ecd134830bcd3.bin), *The Joy of Abstraction: An Exploration of Math, Category Theory, and Life*: a gentle but rigorous first pass, by the author of *How to Bake Pi*.
- [Simmons 2011](/sources/432efeb21a8882ab77ee92c58e9b8e63.bin), *An Introduction to Category Theory*: a slow textbook with exercises, for limits, colimits and adjunctions.
- [Gibbons 2002](/sources/dc336e1076ce119bd9506a5c9a3d3552.bin), *Calculating Functional Programs*: section 2.7, ". . . and never the twain shall meet", argues that sets and total functions model programs badly, and section 3 moves to pointed CPOs (3.1, "The category Cpo"), at the price of strictness side conditions on the laws; section 1.4 introduces categories, functors and bifunctors for datatypes; on *Purity and category theory*.
- [Allen and Moronuki 2016](/sources/ef73b442d98627834d86e8f39127b0d6.bin), *Haskell Programming from First Principles*: section 16.15, What if we want to do something different?, introduces natural transformations as `type Nat f g = forall a. f a -> g a`, which transform the structure but leave the contents alone and cannot inspect them; on *Natural transformations*.
- [Serrano Mena 2021](/sources/4f6f84b5680da34841126999b31e2ed3.bin), *Book of Monads (2nd edition)*: Part V. Section 17.2, "Categories, Functors, Natural Transformations", defines categories, functors and natural transformations as data plus laws, treats a monoid as a one-object category, and gives `safeHead` as a natural transformation from lists to `Maybe`, on *Natural transformations* and *Associativity and commutativity*; section 18.1, "Adjoint Functors", gives the adjunction between `(t,)` and `(t -> )`, which is currying, on the adjunction item in *Why study it*; section 18.3, "The Kleisli Category", builds the Kleisli category of a monad, with `return` as identity and `<=<` as composition, on *Purity and category theory*.

Further reading:

- [Adamek et al. 2004](/sources/5611339137436ee645c28a0ef1ac0116.bin), *Abstract and Concrete Categories: The Joy of Cats*
