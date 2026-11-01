---
draft: false
toc: true
title: "URL Shortener: Coding-Agent Experiments"
description: "Brief notes on building a minimal URL shortener with coding agents, separate from the system design case itself. The recorded experiment is a prompt that asks Roo-Code's Architect mode for an implementation plan: one service with a database, only the redirect and write paths, and a later move to microservices. Its input was an OpenAPI specification written by Gemini and a full but loosely structured set of notes on the design, and its output was an initial project structure. The rest is unfinished: an idea to find and apply the system prompts of Kiro, another coding agent, and the open question of how to judge the quality of the source code and the project."
linkTitle: "Coding-Agent Experiments"
---

Implementation workflow experiments and prompts, separate from the [system-design case]({{< ref "system-design/projects/url-shortener" >}}). Tool references retain their original experiment context.

# 1. Roo-Code local service


Prompt to Architect mode in roo-code: I need to build and MVP of url-shortener. It will have minimal functionality: just what need to be implemented to enable Redirect and Write Paths from @/docs/url-shortener.md . Api is specified in @/api/openapi.yaml . About structure: it will be one service with db. Later I'll evolve it to microcervice architecture. Provide a plan to implement High-Level Design and write it to 'docs/plan.md' (for example)

Input: openapi spec (by gemini) and review (full not very structured notes)

output: initial structure;

# II. Kiro Code

# Actions


try to find system prompts from kiro and use them to apply kiro workflow

what should I check?

I don't know how to estimate source code / project quality.

use gpt-5 to discover and get into deep dives
