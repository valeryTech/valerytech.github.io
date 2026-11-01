---
draft: false
toc: true
title: "Dimensions of Type Systems"
description: "How type systems differ, taken one dimension at a time: when type errors are checked, whether the language is safe, and when two types count as the same. Pierce would call dynamic typing dynamic checking, Harper treats a dynamic language as a static one with a single type, and gradual typing mixes static and dynamic checking in one program. Safety, meaning that a language protects its own abstractions, is the useful core of strong typing and a separate question from when checking happens. Nominal equivalence compares types by name, structural equivalence by shape, and newtypes rely on the first. Python and TypeScript ignore their type annotations at run time, so in those languages the only check that actually runs is the one made where values enter typed code, for example from JSON or an untyped caller."
linkTitle: "Dimensions"
---

The terminology varies, so it helps to separate a few dimensions:

- Static vs dynamic: when type errors are checked.
- Safe vs unsafe: whether the language protects its own abstractions. This is the useful core of "strong vs weak".
- Nominal vs structural: whether two types are the same because of their names or because of their shape.
- Inferred vs explicit: whether you have to write the types yourself.
- Expressive vs simple: how precisely the type system can describe valid programs.

And "strong typing" itself isn't necessarily the key property. Python, for example, is often described as strongly typed, but its checks happen mostly at runtime. Haskell, Rust, OCaml, Swift, Kotlin, and TypeScript occupy quite different points in this design space.

## Static, dynamic and gradual checking


Pierce suggests that "dynamically typed" should really be "dynamically checked": a dynamic language has run-time tags that distinguish a string from a number, but no types in his sense, since nothing is proved before the program runs. Harper ([PDF](/sources/844b46f25205adfc27e60dec253a34fc.bin), section 21.4 "Untyped Means Uni-Typed" and chapter 22 "Dynamic Typing") goes further: a dynamic language is a static language with exactly one type, every value belongs to it, and the operations check the tags at run time. On that reading the usual opposition between static and dynamic typing is illusory; it's a question of how many types the checker distinguishes.

Kleppmann ([PDF](/sources/f639f3efb30ff1f78d5f3bec89441c6e.bin), chapter 3, "Schema flexibility in the document model") makes the same comparison for databases. A "schemaless" document store still has a schema, but it's implicit in the code that reads the data (schema-on-read), as opposed to enforced when data is written (schema-on-write). Schema-on-read is like dynamic checking and schema-on-write like static checking, and he calls neither a clear winner. The cost of schema-on-read is that every reader has to handle every old format ever written.

**Gradual typing** mixes the two in one program. In Siek and Taha's original design ([PDF](/sources/734b74265e71583aac0d576dc5cebd93.bin)), an unknown type `?` marks the dynamic parts. A fully annotated program catches all type errors at compile time, and where typed and untyped code meet, the compiler inserts casts, so a program fails with a cast error at the boundary rather than with a type error deep inside typed code. The dynamic parts cost only where they're used ("pay-as-you-go").

Krishnamurthi ([PDF](/sources/175c9cb05c2ba00aa61a8b4132dd630e.bin), "Gradual Typing") separates two schools:

- **Micro gradual typing** lets you annotate any subset of variables, as in Python and TypeScript. It's convenient, but it's unclear what soundness means once typed and untyped code mix within a single expression.
- **Macro gradual typing** has a typed and an untyped sibling language that share a runtime, as in Typed Racket. Values are checked when they cross between modules, which gives a clear guarantee and blame for whoever broke it.

In practice the familiar gradual languages are micro and *erased*. Python's type hints, Ramalho points out ([PDF](/sources/c09d057b50eb8836ae7e40220e951a83.bin), chapter 8, "About Gradual Typing"), don't catch type errors at runtime and don't make code faster: they're read by external checkers, linters and IDEs, and ignored by the interpreter. TypeScript erases its types the same way. So a value annotated `int` can still arrive as a string from an untyped caller or from JSON. That's one reason [Parse Dont Validate]({{< ref "type-driven-design/02-parsing-and-evidence/parse-dont-validate" >}}) matters more, not less, in these languages: the boundary check is the only check that actually runs.

## Safety, and what "strong" means


Pierce's definition of a safe language is one that protects its own abstractions: you can't read past the end of an array, forge a pointer, or treat a closure as an integer. Safety is a separate question from when checking happens:

```text
                 statically checked        dynamically checked
safe             ML, Haskell, Java         Lisp, Scheme, Python
unsafe           C, C++
```


(Pierce's table, with Python in place of Perl and PostScript.) The empty corner is empty because once a language checks some operations at run time, checking all of them costs little.

"Strong typing" is usually a loose name for the safe row. Sebesta ([PDF](/sources/0d1e41edfd02fae6c9aa5352f2229b01.bin), section 6.14 "Strong Typing") gives a precise version: a language is strongly typed if type errors are always detected, at compile time or run time. By that test C and C++ aren't strongly typed, because their unions aren't checked, and implicit coercions (`"5" + 1` in JavaScript) weaken a language because they turn would-be type errors into silent conversions. Scott and Aldrich (PDF, section 7.1 "Overview") note why low-level code sometimes has to break type safety on purpose (an allocator like `malloc` views the same bytes as free space, metadata and user records in turn) and contrast C leaving those loopholes open everywhere with Rust and C# confining them to explicit `unsafe` blocks.

## Nominal and structural equivalence


When are two types the same? Sebesta (section 6.15 "Type Equivalence") gives the two standard answers:

- **Name equivalence**: two types are the same only if they have the same name. A `Celsius` and a `Fahrenheit` that both wrap a float are different types, and mixing them is an error.
- **Structure equivalence**: two types are the same if they have the same shape. `Celsius` and `Fahrenheit` would be interchangeable, which is exactly the bug you wanted to prevent.

Every newtype in this section relies on name equivalence. Sebesta's examples show how old the idea is: Ada's derived type `type Celsius is new Float` is a newtype, and Ada's `subtype Small is Integer range 0..99` is a range-constrained type checked at run time, an early relative of [Refinement Types]({{< ref "type-driven-design/05-stronger-type-systems/refinement-types" >}}). C's `typedef` is the counterexample: it creates only an alias, so it gives no protection.

Pierce (section 19.3 "Nominal and Structural Type Systems") adds a practical reason most mainstream languages are nominal: the type names double as run-time tags, which makes casts, `instanceof` and pattern matching cheap. Structural systems are more flexible and closer to the mathematics. Ramalho (chapter 13, "The Typing Map") lays out the whole space as a grid:

```text
                  structural                      nominal
runtime check     duck typing                     goose typing
                  (any object with .quack())      (isinstance against an ABC)
static check      static duck typing              static typing
                  (typing.Protocol, Go interfaces) (classes and declared interfaces)
```


Scala supports both, with nominal as the default; Scott and Aldrich (section 7.2.1, Example 7.22) point to Scala 3's `opaque type` as a clean split by visibility, using structural equivalence with the underlying representation inside the defining scope and name equivalence outside it. See [Scala Type System]({{< ref "type-driven-design/05-stronger-type-systems/scala-type-system" >}}#nominal-and-structural-subtyping) and [Newtypes And Simple Values]({{< ref "type-driven-design/03-domain-modeling/newtypes-and-simple-values" >}}#scala-value-classes-and-opaque-types).

## Library sources


- [Pierce 2002](/sources/61c011d4c2037767a1b6df1b6fde20de.bin), *Types and Programming Languages* -- section 1.1 on "dynamically typed" as "dynamically checked"; section 1.2 on language safety, with the table of safe and unsafe, statically and dynamically checked languages; section 19.3 on nominal and structural type systems; on *Static, dynamic and gradual checking*, *Safety, and what "strong" means* and *Nominal and structural equivalence*
- [Krishnamurthi 2025](/sources/175c9cb05c2ba00aa61a8b4132dd630e.bin), *Programming Languages: Application and Interpretation*, version 3 -- "Gradual Typing": micro and macro gradual typing; on *Static, dynamic and gradual checking*
- [Sebesta 2019](/sources/0d1e41edfd02fae6c9aa5352f2229b01.bin), *Concepts of Programming Languages, 12th Edition* -- section 6.14 "Strong Typing" and section 6.15 "Type Equivalence" (name and structure equivalence, Ada derived types and subtypes); on *Safety, and what "strong" means* and *Nominal and structural equivalence*
- Scott et al. 2025, *Programming Language Pragmatics, 5th Edition* -- section 7.1, "Overview" (Sidebar 7.1 on systems code and `unsafe` blocks, and coercions weakening strong typing) and section 7.2.1, "Type Equivalence" (Example 7.22 on Scala `opaque type` aliases switching from structural equivalence inside their defining module to name equivalence outside); on *Safety, and what "strong" means* and *Nominal and structural equivalence*
- [Harper 2016](/sources/844b46f25205adfc27e60dec253a34fc.bin), *Practical Foundations for Programming Languages, 2nd Edition* -- section 21.4 "Untyped Means Uni-Typed" and chapter 22 "Dynamic Typing"; on *Static, dynamic and gradual checking*
- [Siek et al. 2006](/sources/734b74265e71583aac0d576dc5cebd93.bin), *Gradual Typing for Functional Languages* -- the unknown type, consistency instead of equality, casts at the typed-untyped boundary; on *Static, dynamic and gradual checking*
- [Ramalho 2022](/sources/c09d057b50eb8836ae7e40220e951a83.bin), *Fluent Python, 2nd Edition* -- chapter 8, "About Gradual Typing"; chapter 13, "The Typing Map"; on *Static, dynamic and gradual checking* and *Nominal and structural equivalence*
- [Kleppmann et al. 2026](/sources/f639f3efb30ff1f78d5f3bec89441c6e.bin), *Designing Data-Intensive Applications, 2nd Edition* -- chapter 3, "Schema flexibility in the document model": schema-on-read and schema-on-write as dynamic and static checking; on *Static, dynamic and gradual checking*

Further reading:

- [Maguire 2018](/sources/405eaf932837c8349209bea8675e06e4.bin), *Thinking with Types: Type-Level Programming in Haskell* -- section 7.1.1, "Dynamic Types": a `Dynamic` existential over `Typeable`, a Python-style `+` built on it, and the conclusion that a dynamic language has a single type; on *Static, dynamic and gradual checking*
