---
draft: false
toc: true
title: "Type-Driven Design: Parsing and Evidence"
description: "How a value earns a stronger type: it is parsed once at a boundary, into a type whose construction is the evidence that it was checked. Start with Parse, Don't Validate, which gives Alexis King's argument and the places where it gets harder. The other two notes build on it. One asks how much the resulting type guarantees, which depends on how the type is built. The other looks at the boundary in a larger system, with its DTOs, database rows and messages, and at formats that change while old data stays as it was written."
weight: "20"
linkTitle: "Parsing and Evidence"
---
# Parsing and evidence


How a value earns a stronger type: by being parsed once at a boundary, into a type whose construction is the evidence. Part of [Type Driven Design]({{< ref "type-driven-design" >}}).

- [Parse, don't validate]({{< ref "type-driven-design/02-parsing-and-evidence/parse-dont-validate" >}}): what's wrong with validating, shotgun parsing, partial functions made total, where to parse, and where it gets harder.
- [How strong the evidence is]({{< ref "type-driven-design/02-parsing-and-evidence/strength-of-evidence" >}}): smart constructors and newtypes, constructive and encapsulated types, hidden constructors, and evidence without runtime cost.
- [Types At The Boundary]({{< ref "type-driven-design/02-parsing-and-evidence/types-at-the-boundary" >}}): trust boundaries, DTOs and serialization, the database as a boundary, evolving types, and tolerant readers.
