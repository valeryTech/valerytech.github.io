---
draft: false
toc: true
title: "Questions to Probe an Agent Architecture Proposal"
description: "Eight hard questions for anyone proposing an agent architecture built on a DSL, a compiler, and a type and effect model. They ask which 10% you would build in six weeks, what you would leave to Postgres, Temporal or LangGraph, which production failure the model catches and which it cannot, and what would make you abandon the DSL thesis. The rest concern where empirical evaluation begins, incremental migration of an existing product, 10,000 concurrent workflows, and which guarantees survive retries, duplicate tool calls, stale state and partial external failure. No answers are given."
linkTitle: "Probing Questions"
---

Questions worth probing hard:

> You have six weeks. Which 10% of this architecture do you actually build?

> What do you use Postgres/Temporal/LangGraph for, and what do you refuse to build yourself?

> Show me a production failure that your type/effect model catches and one it cannot catch.

> Where does the formal model stop and empirical evaluation begin?

> What would make you abandon the DSL/compiler thesis?

> How do you migrate an existing messy agent product into this architecture incrementally?

> What happens at 10,000 concurrent workflows?

> Which guarantees survive retries, duplicate tool calls, stale state, and partial external failure?
