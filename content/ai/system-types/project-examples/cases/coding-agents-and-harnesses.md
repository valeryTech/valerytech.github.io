---
draft: false
toc: true
title: "Coding Agents and Software Engineering Workspaces"
description: "Coding agents work directly in a repository, run commands and tests, and use the execution feedback to decide what to do next. This project case distinguishes the harness from the execution environment. The harness is the runtime that connects the LLM to its tools and can manage context, approvals and session state. The execution environment provides the resources the agent works on. General-purpose tools such as shells give the agent flexibility that calls for isolation, permissions and control over changes. Passing tests is evidence about the result, but doesn't establish correctness beyond what the tests cover. Open questions remain about how much to specify before implementation, how to make a repository legible to an agent, and how an agent can tell that the work is complete."
linkTitle: "Coding Agents"
---

Coding agents assist with or perform software engineering work by interacting directly with repositories, development tools, and executable environments.

They can inspect and modify code, navigate project structures, execute commands, run tests, analyze failures, inspect application behavior, and iteratively develop solutions.

**A central characteristic is the ability to work within a programmable environment and use execution feedback to guide subsequent actions.**

The agent may decide which files to inspect, which commands to execute, how to modify an implementation, and what further verification is needed. The extent of this autonomy depends on the task and the constraints imposed by the system.

Unlike systems limited to predefined business operations, coding agents may use general-purpose tools such as shells, interpreters, and programming languages to construct new computational procedures. This flexibility introduces significant requirements for execution isolation, permissions, resource controls, and the management of changes.

## Harnesses and execution environments


An agent harness provides the runtime that connects the LLM to its tools and environment. It can manage the interaction loop, context, tool execution, approvals, session state, and other aspects of agent operation.

The execution environment provides the resources on which the agent works, potentially including filesystems, development tools, dependencies, application instances, browsers, and external integrations.

Sandboxes can isolate execution and restrict access to resources. Version control and isolated workspaces allow changes to be inspected, compared, revised, or discarded.

## Collaboration and verification


Coding agents may work interactively with a developer or perform delegated tasks with limited supervision.

Users can inspect code changes, review execution results, provide corrections, and decide whether to accept or integrate the work.

Verification can involve compilation, automated tests, static analysis, application execution, and human review. Successful execution or passing tests provides evidence about the result, but does not establish correctness beyond what those checks actually cover.

## Engineering workflow questions


The supporting engineering notes raise several open design questions:

- **Specification and discovery:** How much detail is useful before implementation, and how can experimentation refine the specification as understanding develops?
- **Agent legibility:** How should repositories, documentation, tools, and feedback help an agent understand the system and its constraints?
- **Recurring problems:** How can failures such as overengineering or stale documentation inform changes to the harness, environment, and development workflow?
- **Completion and integration:** How can the agent determine that required work is complete and contributes to a delivered feature and a maintainable system?

## Beyond software engineering


The same harness and execution-environment approach can support other work requiring programmable tools, files, persistent state, and iterative execution.

Examples include data analysis, document processing, technical investigation, research, and computational workflows.

**Examples:** Codex, Claude Code, repository-level software engineering agents, and development environments supporting multiple collaborating agents.

## Library sources


- [He et al. 2026](/sources/ec007122245e7e5a9574334e98c5c4e5.bin), *Beyond Human Measure: ASI Should Be Guided by Open-World Alignment* ([doi:10.20944/preprints202604.1749.v1](https://doi.org/10.20944/preprints202604.1749.v1)) -- on *Collaboration and verification*

Further reading:

- [Zhou et al. 2026](/sources/633694303a31046d598fcabe0c316bc3.bin), *Externalization in LLM Agents* ([arXiv:2604.08224](https://arxiv.org/abs/2604.08224))
- [Zheng et al. 2025](/sources/519d72f891bc8d3ccfd774b427658574.bin), *AgentSight: System-Level Observability for AI Agents Using eBPF* ([doi:10.1145/3766882.3767169](https://doi.org/10.1145/3766882.3767169))
