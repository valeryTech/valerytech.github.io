---
draft: false
toc: true
title: "3. Language and Compiler"
description: "Having a model write a program in a restricted, typed language, so that a compiler can check it before anything runs. In the recurring proposal, the compiler accepts the program or returns diagnostics the model can repair from, and a deterministic runner executes it. The guiding question is how much agent correctness can be converted into program validity. A compiler can show that a program is well formed and permitted, but not that a claim is supported or an answer is good. The main notes design the language: its types and checks, its place between agent and services, and how programs are written in it. Others give Unmesh Joshi's case for small domain-specific languages (DSLs) or compare formalisms, candidate projects and earlier work. A separate application is behavioral compilation, which derives a constrained program from an LLM's direct solutions to a task. Most notes are edited LLM dialogues that make proposals, not decisions. Start with 3.2, on the typed DSL and compiler."
weight: "40"
linkTitle: "3. Language and Compiler"
---
