---
draft: false
toc: true
title: "Repository Expert: A Read-Only Code Assistant"
description: "Repository Expert is a planned read-only assistant that answers questions about one repository and cites the code it relies on. It is the first product of Code Intelligence, the author's design for an engineering assistant that reasons about a codebase as a connected software system. Four design notes describe Repository Expert. The roadmap builds it in stages, from a command-line tool with hand-picked context to a continuously indexed, code-aware system. The requirements say who it is for, what it must and must not do, and how it may fail. The evaluation note defines a golden dataset, metrics and release gates, and the deployment note compares ways to distribute and scale it. Start with the roadmap, which gives the stages that the requirements and deployment notes refer to."
linkTitle: "Repository Expert"
---

The repository expert is the first product of the [Code Intelligence]({{< ref "projects/code-intelligence" >}}) project: a read-only assistant that answers questions about one repository and cites the code it relies on.

- [Roadmap]({{< ref "projects/code-intelligence/repository-expert/roadmap" >}}): staged build from a manual-context CLI to a continuously indexed, code-aware system; workstreams and first artifacts.
- [Requirements]({{< ref "projects/code-intelligence/repository-expert/requirements" >}}): users, functional and non-functional requirements, guardrails, failure modes.
- [Evaluation]({{< ref "projects/code-intelligence/repository-expert/evaluation" >}}): stratified golden dataset, retrieval and generation metrics, release gates, pipeline.
- [Deployment]({{< ref "projects/code-intelligence/repository-expert/deployment" >}}): distribution patterns, service topology, scaling stages, interfaces to fix early.
