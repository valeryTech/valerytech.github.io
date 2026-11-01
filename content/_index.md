---
title: Systems & Engineering
description: "Notes by Valery Yuda on evaluating AI systems, designing applications with language models, and understanding how people use and improve them."
date: 2023-09-07T16:33:54+02:00
lastmod: 2026-04-27T00:00:00-03:00
draft: false
seo:
  title: Systems & Engineering
  canonical: ""
  robots: ""
---

<div class="homepage-layout">
<div class="homepage-intro">

I build and explore complex systems that bring together people, software, data, and different forms of AI. My focus is how these parts work together: how responsibilities are shared, how information flows, and how the system's behavior and results can be evaluated and improved.

AI can play different roles across [different types of projects]({{< ref "ai/system-types/project-examples/ai-project-examples-and-design-model" >}}), from assistants and copilots to investigation tools, delegated operations, and analytical or decision systems. These pages collect practical guides, design explorations, and ideas I am still working through.

{{< callout context="note" title="Why I share these notes" icon="outline/info-circle" >}}
I share these notes because I believe they can contribute to the development of AI engineering as a discipline. Many contain original observations, ideas, and insights that could be useful to other engineers, even in an unfinished form.

Some are working drafts, open questions, or conversations with LLMs. I don't want valuable ideas to remain unpublished simply because I haven't found the time to turn them into polished articles. I'd rather share them as they develop, giving others an opportunity to learn from them, question them, and build on them.
{{< /callout >}}

</div>
<aside class="homepage-explore" aria-labelledby="start-here">

## Start here

<div class="selected-readings-stack">

{{< card-grid >}}
{{< link-card
  title="Evaluation"
  description="Design cases, collect evidence, judge results, and investigate failures in AI systems."
  href="/ai-engineering/evaluation/"
>}}
{{< /card-grid >}}

{{< card-grid >}}
{{< link-card
  title="Capabilities and dispositions"
  description="What it means for an AI system to have a capability, and what evidence supports a claim about its behavior."
  href="/ai/props/"
>}}
{{< /card-grid >}}

{{< card-grid >}}
{{< link-card
  title="AI product work"
  description="Discovery and delivery, product risk, and when a team can let people rely on an AI product's behavior."
  href="/ai/product/"
>}}
{{< /card-grid >}}

{{< card-grid >}}
{{< link-card
  title="Coding agents"
  description="How a team works with coding agents and what it builds around them, while staying responsible for the project."
  href="/ai-engineering/agents/"
>}}
{{< /card-grid >}}

{{< card-grid >}}
{{< link-card
  title="Beyond RAG"
  description="RAG as one pattern, not an architecture: design and judge retrieval by the task that uses its results."
  href="/ai-engineering/context/retrieval/beyond-rag/"
>}}
{{< /card-grid >}}

{{< card-grid >}}
{{< link-card
  title="AI"
  description="Notes on AI product design, human–AI collaboration, interfaces, and research questions."
  href="/ai/"
>}}
{{< /card-grid >}}

{{< card-grid >}}
{{< link-card
  title="Phased: current project"
  description="Building an AI product together with its evaluation subsystem, for AI engineers and product managers."
  href="/projects/phased/"
>}}
{{< /card-grid >}}

</div>

## Selected notes

- [Evaluation concepts](https://github.com/valery-judah/phased/blob/main/docs/evaluation/evaluation-concepts.md): the words for each stage of an experiment in Phased, from the question to the finding.
- [Run model](https://github.com/valery-judah/phased/blob/main/docs/evaluation/run-model.md): what a run is in Phased, how it goes, and what its record must hold.
- [AI Evaluation]({{< ref "ai-engineering/evaluation/framework-v1/introduction" >}}): what an evaluation should help you decide.
- [Evidence Model]({{< ref "ai-engineering/evaluation/framework-v1/evidence-model" >}}): what a run records and what that evidence supports.

</aside>
<div class="homepage-details not-prose">
<section class="homepage-detail homepage-browse" aria-labelledby="more-notes">

## More notes

- [AI Engineering]({{< ref "ai-engineering" >}})
- [System Design]({{< ref "system-design" >}})
- [AI Design Research]({{< ref "ai/design-research" >}})
- [Selected implementations]({{< ref "research/selected-implementations" >}})

</section>
<section class="homepage-detail homepage-reading" aria-labelledby="reading-guide">

## Reading guide

Find your way through the notebook and see how to assess the ideas and evidence.

- [Reading map]({{< ref "research" >}})
- [About these notes]({{< ref "reading-and-evaluating" >}})

</section>
<section class="homepage-detail homepage-about" aria-labelledby="about-me">

## About me

I'm Valery Yuda. I write about AI evaluation, product design, and software systems.

- [Profile and background]({{< ref "about" >}})
- [valery.yuda@gmail.com](mailto:valery.yuda@gmail.com)

</section>
</div>
</div>
