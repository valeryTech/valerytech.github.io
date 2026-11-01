---
draft: false
toc: true
title: "URL Shortener Design Case"
description: "A practice case on designing a service that creates short links and redirects them to the original URL, with a working design and its supplements. The working design holds the core requirements, API, read and write flows and deep-dive questions. Next to it are the proposed quality targets with their reasoning, and an interview checklist with estimates and a degradation plan. Other notes take additional perspectives: requirements and product context, consistency and replication, experiments with coding agents, earlier design variants, and key generation. The files contain different assumptions, so choose one coherent set for an attempt and record it. An availability percentage doesn't by itself prescribe an architecture, and a consistency choice needs an operation and a behavior that users can see."
linkTitle: "URL Shortener"
---
## Working design


- [URL-shortener design]({{< ref "system-design/projects/url-shortener/url-shortener" >}}): core requirements, API, baseline read/write flows, and deep-dive questions.
- [NFR explorations]({{< ref "system-design/projects/url-shortener/url-shortener-nfrs" >}}): competing workload and service-target assumptions, with their reasoning.
- [Interview checklist and design skeleton]({{< ref "system-design/projects/url-shortener/url-shortener-additional" >}}): estimation, completion checks, and degradation planning.

## Additional perspectives


- [Requirements and product context]({{< ref "system-design/projects/url-shortener/url-shortener-useful" >}}): core value, enablers, enhancements, user stories, and business context.
- [Consistency and NFR exploration]({{< ref "system-design/projects/url-shortener/url-shortener-nfrs-v0" >}}): reader/writer archetypes, replication, transactional outbox, PACELC, and latency tiers.
- [Implementation experiments with coding agents]({{< ref "system-design/projects/url-shortener/url-shortener-agentic" >}}): Roo-Code and Kiro workflow notes.
- [Earlier full design variants]({{< ref "system-design/archive/url-shortener-design-v0" >}}): preserves the read-first and write-first explanations and original open questions.
- Earlier key-generation review: pre-generated keys, allocation, and concurrency.

The design files contain different assumptions. Choose a coherent set for an attempt and record it explicitly. In particular, availability percentages do not by themselves prescribe a deployment architecture, and a consistency choice needs an operation and user-visible behavior.
