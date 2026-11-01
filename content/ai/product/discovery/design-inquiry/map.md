---
draft: false
toc: true
title: "Discovery, Prototyping, and Sensemaking: Document Map"
description: "An annotated reading guide for learning through exploration with LLMs, where a prototype can be thrown away and the understanding it produced is kept. The suggested path starts with the operation model of exploratory design inquiry, a provisional model of work that begins with an unclear situation and progressively constructs an understanding of it. Then come the roles of an LLM in discovery, an account of sensemaking and a small interactive example. Each entry gives the author's own view, as of April 2026, of what a note is good for and how far to rely on it. Beyond the discovery notes, the guide points to related ones on human-AI collaboration, inspectable pipelines, retrieval design and AI prototyping at Uber. It also recommends the uncertainty ladder, five different things that \"we do not know whether this will work\" can mean, from whether it can be done at all to whether it is used and changes anything. The five serve as lenses, not as mandatory stages."
linkTitle: "Document Map"
---

The focus is developing our understanding and mental models through exploration. LLMs can make possibilities concrete quickly: small implementations, interfaces, examples, and variations we can play with. A prototype can be disposable while the questions, distinctions, and knowledge it produces remain useful.

Comments below are my interpretation and suggested use of the existing notes (2026-04-19).

## Core discovery notes


- [Operation model]({{< ref "ai/product/discovery/design-inquiry/analysis-or-operation-model" >}}) -- Start here for the working approach. It allows inquiry before a precise problem exists and recognizes better questions and visible possibilities as progress. The model remains provisional.
- [Exploratory design inquiry]({{< ref "ai/product/discovery/design-inquiry/inquiry-research-synthesis" >}}) -- The organized research synthesis behind that approach: framing, sensemaking, co-evolution, design-space exploration, and prototyping. Best for understanding the conceptual foundations.
- [LLM roles in discovery]({{< ref "ai/product/discovery/design-inquiry/discovery-llm-roles" >}}) -- The most direct guidance for using LLMs in exploration. Give the LLM room to make possibilities inspectable and tryable; constructing an example need not establish our direction.
- [dictionary]({{< ref "ai/product/discovery/design-inquiry/dictionary" >}}) -- Clarifies what we are building: design knowledge, inquiry artifacts, and eventually a working system. Useful for distinguishing a prototype from the understanding it helps develop.
- [Discovery Analysis]({{< ref "ai/product/discovery/design-inquiry/discovery-analysis" >}}) -- An intermediate interpretation organizing the approach into foundations, evolving state, inquiry modes, and principles. Helpful commentary alongside the operation model.
- [Discovery research notes]({{< ref "ai/product/discovery/design-inquiry/discovery" >}}) -- Preserve the reasoning and examples behind the synthesis in standalone prose. The main note contains the key statement that the central object being developed is the person's model of the design situation.
- [Uncertainty Ladder]({{< ref "ai/product/discovery/uncertainty-ladder/uncertainty-ladder" >}}) -- Distinguishes possibility, approach, feasibility, operation, and value. Useful for identifying what a probe can teach us; I would use these as lenses rather than mandatory stages.

## Sensemaking and interactive system design


- [Sensemaking and epistemic action]({{< ref "ai/design-research/02-human-ai-collaboration/02-sensemaking-and-epistemic-action" >}}) -- The clearest account of better mental models as an outcome of human-AI work. This gives conceptual language to the learning we seek through interaction.
- [Augmentation literature and reading path]({{< ref "ai/design-research/02-human-ai-collaboration/04-augmentation-literature-and-reading-path" >}}) -- Broader background on tools extending human understanding and collaborative investigation. A route into the literature rather than a prototyping procedure.
- [Exploratory pipeline design]({{< ref "ai/design-research/interactive-systems/10-exploratory-pipeline-design-and-progressive-automation" >}}) -- Apply exploration to uncertain pipeline decisions. Valuable for making behavior inspectable; progressive automation is one possible outcome of inquiry.
- [Inspectable pipeline workbenches]({{< ref "ai/design-research/interactive-systems/11-inspectable-pipeline-workbenches" >}}) -- Concrete proposals for artifacts, interventions, traces, and a RAG playground. Borrow the interaction ideas before committing to the proposed infrastructure.
- [Exploratory pipeline goals and principles]({{< ref "ai/design-research/interactive-systems/12-exploratory-pipeline-design-goals-and-principles" >}}) -- A broader engineering proposal. Recorded interventions still need interpretation and evidence before becoming general rules.
- [Retrieval Design]({{< ref "ai-engineering/context/retrieval/retrieval-design" >}}) -- A concrete application using small baselines, shared artifacts, and interactive comparisons. Particularly useful for turning our knowledge-search examples into something we can investigate.

## Adjacent perspectives


- [Baseline, prototype, and feasibility]({{< ref "ai-engineering/delivery/df-prototype" >}}) -- Relevant when representative workflows and reproducible comparisons become necessary. Its engineering requirements should follow the purpose of the experiment.
- AI prototyping at Uber -- A practitioner account of broader exploration and shared understanding through interactive prototypes. Useful supporting experience; our notes develop the additional emphasis on personal sensemaking and mental models.

## Cross-topic map and search audit


- [How the discovery approaches relate]({{< ref "ai/product/discovery/discovery-relations-and-proposed-changes" >}}) -- Proposed analysis, 2026-04-01. Distinguishes learning within an inquiry, workflow design across cases, and learning across applications; explains how grounded-theory-inspired analysis, prototyping, and LLM roles connect them. Includes concrete proposed edits to the notes.
- [Discovery Directions And Recall Audit]({{< ref "ai/product/discovery/discovery-directions-and-recall-audit" >}}) -- Added 2026-04-01. Connects bottom-up learning across AI projects, capability and workflow design, grounded-theory-inspired failure analysis, and discovery with LLMs. Includes the revised conceptual map, supporting notes, search coverage, and remaining limits.

My suggested starting path: **operation model -> LLM roles -> sensemaking -> a small interactive example**. Preserve what changed in our understanding; let the next inquiry move follow from that.
