---
draft: false
toc: true
title: "5.4 Formal Models for Agent Execution"
description: "Which formalism gives which guarantee when an LLM agent runs: types and effects, contracts, temporal logic, Petri nets and provenance models. Types and effects suit local properties, Hoare-style contracts suit operations that change state, temporal logic suits whole histories, such as no payment before approval, and Colored Petri Nets suit concurrency and resources. The proposal is to compose them instead of declaring one of them the theory. The model may decide that an operation is useful; a runtime outside the model applies explicit rules to decide whether it is legal. A candidate soundness theorem covers the safety and provenance invariants of runs in which the runtime commits a state change only after verifying it. It deliberately does not claim that a model's judgments are true. The suggested next step is to express five to ten difficult agent workflows as Colored Petri Nets and see where the formalism breaks. The argument is a proposal from edited LLM dialogue."
weight: "40"
linkTitle: "5.4 Formal Execution Models"
---

Editorial context, 2026-04-20: The questions, constraints, proposals, disagreements, and caveats below are reformulated from the saved research discussion. LLM recommendations remain attributed proposals, not decisions by the author or independently verified findings. Technical examples and quoted source passages retain their original wording.

## this separation


The proposal is to treat "neuro-symbolic" as one useful lens, but not the whole architecture. The richer opportunity is to borrow the best machinery from several mature theories -- especially ones that already model concurrency, partial failure, uncertainty, invariants, and long-running processes.

The working interpretation is that the most promising move is to make the system explicitly **neuro-symbolic at the operator boundary**: LLMs propose, interpret, classify, and synthesize; a symbolic runtime owns control flow, state, permissions, invariants, lineage, and resource accounting. Recent work is converging on exactly this separation for agent verification.

The working interpretation is that "neuro-symbolic" describes the system, but **Colored Petri Nets + type/effect systems + temporal logic** may give you a much richer computational foundation than LangGraph's generic state/nodes/edges model.

LangGraph already has durable execution, shared state, dynamic `Send`, subgraphs, interrupts and checkpointing, so we shouldn't dismiss it as primitive. Its abstraction is intentionally generic, though: application semantics mostly live inside node code and state schemas. ([Docs by LangChain](https://docs.langchain.com/oss/python/langgraph/graph-api "Graph API overview - Docs by LangChain"))

The proposal is to investigate a stronger machine.

### 1. Petri nets look especially suitable


A Petri net has:

```text
places       = states / available facts / resources
tokens       = actual typed values or resources
transitions  = computations
```


Instead of:

```text
A → B → C
```


you can express:

```text
                  Evidence
                     │
                     │
Task ──→ Retrieve ───┼────→ Analyze
                     │        ▲
Corpus ──────────────┘        │
                              │
                         Model capacity
```


A transition fires only when its required inputs are available.

That naturally represents:

- concurrency;
- joins and synchronization;
- resource constraints;
- multiple instances of the same task;
- producer/consumer relationships;
- deadlocks;
- liveness;
- retries;
- hierarchical workflows.

And **Colored Petri Nets** let tokens have types/values instead of being anonymous dots:

```text
Evidence {
    source
    claim
    authority
    provenance
}
```


So a place can contain:

```text
Evidence<Verified>[]
```


and a transition can require:

```text
Evidence<Verified>
+
Approval<Human>
```


before it can fire.

This is already being explored specifically for long-running agent systems. HASH, for example, is experimenting with Petri nets as an orchestration formalism for multi-agent AI because they give explicit concurrency, decomposition and control. ([HASH](https://hash.ai/blog/petri-nets-for-agentic-ai "Petri Net-Powered Agents - HASH Blog"))

That makes Petri nets much more interesting to me than simply inventing a richer graph API.

### 2. Time and compute fit naturally


The earlier resource observation becomes much cleaner.

Tokens can represent resources:

```text
GPU tokens
LLM-call budget
money
API quota
human attention
```


For example:

```text
DeepScan
requires:

Question
CorpusPartition
8 × ComputeToken
$BudgetToken

produces:

Evidence
CoverageCertificate
```


If only four compute tokens exist, only four scans execute concurrently.

You could use extensions such as:

```text
Timed Petri nets
Stochastic Petri nets
Colored Petri nets
Hierarchical Petri nets
```


without changing the fundamental model.

That is already a much richer apparatus than:

```text
node()
edge()
state
```

### 3. Add a type/effect system above it


The recommendation is not to make Petri nets responsible for every property.

Let the language have types:

```text
Evidence
Claim
Approval
Source
Task
Result
```


and effects:

```text
effects {
    llm
    network_read
    filesystem_write
    financial_write
    probabilistic
    irreversible
}
```


Plus domain-specific effects:

```text
epistemic {
    incomplete_coverage
    unverified_authority
    unresolved_conflict
}
```


Then:

```text
publish : Finding<Verified> -> Report
```


cannot accept:

```text
Finding<CoverageIncomplete>
```


and:

```text
deploy
```


may require:

```text
Approval
+
TestsPassed
+
RollbackAvailable
```


This gives the compiler static reasoning that a bare graph representation doesn't provide.

Recent work on agent verification is already heading in this direction: LLMs synthesize candidate structured programs/specifications, while symbolic systems reject invalid ones. AutoSpec+ uses an LLM for specification generation and a symbolic verifier as a deterministic critic. ([ACL Anthology](https://aclanthology.org/2026.acl-demo.66/ "Formally Specifying the Intended Behavior of the Program: LLM-Driven Neuro-Symbolic Program Specification Synthesis - ACL Anthology"))

### 4. Temporal logic handles properties about the execution history


Types tell you about local operations.

Some guarantees concern sequences over time:

> Every external write must eventually be verified.

> A payment cannot occur before approval.

> Once a secret enters an untrusted context, it can never reach an external tool.

> Every started investigation must eventually produce either a result or an explicit failure.

Those are temporal properties.

Something conceptually like:

```text
always(
    financial_write ->
        previously(human_approval)
)
```


and:

```text
always(
    external_write ->
        eventually(verify_result)
)
```


This is where LTL/CTL and model checking become useful.

Current agent-verification research is explicitly treating the LLM as a nondeterministic component inside a formally observable transition system and applying temporal-logic checking to the surrounding orchestration. ([Preprints](https://www.preprints.org/manuscript/202604.1029 "AgentVerify: Compositional Formal Verification of AI Agent Safety Properties via LTL Model Checking[v1] | Preprints.org"))

That's almost exactly the architecture we're discussing.

### 8. Process calculi as a possible underlying layer


Things like CSP, π-calculus and actor semantics are powerful for:

- concurrent independent agents;
- message channels;
- dynamic agent creation;
- synchronization;
- distributed protocols.

There is current formal work explicitly combining concurrency theory with epistemic models for dynamic multi-agent systems. ([Springer](https://link.springer.com/article/10.1007/s10849-026-09461-3 "Bridging concurrency theory and epistemic models: a formal framework for dynamic multi-agent systems | Journal of Logic, Language and Information | Springer Nature Link"))

But the recommendation is not to make users write π-calculus.

It might eventually provide formal semantics for some lower-level runtime behavior.

Petri nets are much easier to:

- visualize;
- compile;
- simulate;
- monitor;
- explain to engineers.

### 9. Behavior trees are useful for one particular class of agents


Robotics has already dealt with long-running agents that must:

```text
act
fail
retry
choose fallback
recover
continue
```


Behavior trees encode that very nicely.

Recent work combines LLM planning with formal planners and behavior trees specifically because flat LLM-generated plans become difficult to manage for long-horizon execution. ([arXiv](https://arxiv.org/abs/2603.01113 "From Dialogue to Execution: Mixture-of-Agents Assisted Interactive Planning for Behavior Tree-Based Long-Horizon Robot Execution"))

One tentative proposal is to treat a behavior tree as another compilable sublanguage:

```text
retry {
    primary_action
    fallback_action
}
```


rather than the universal runtime model.

## Formal foundations and architectural synthesis


The proposal is to resist selecting one existing formalism and declaring it *the* theory. Different formalisms correspond to different kinds of guarantees. The architecture becomes cleaner if they compose.

**Type and effect systems** are the right starting point for local, compositional properties. Classical effect systems extend ordinary types with information about what an expression may do; Lucassen and Gifford's 1988 work is an early foundational example. ([Lucassen and Gifford 1988](#lucassen-1988)) For agent programs, a modern effect row might be:

```text
classify :
    Document
    -> Probabilistic<Classification>
       ! { neural }

read_customer :
    CustomerId
    -> Customer
       ! { external_read, pii }

refund :
    Money
    -> Receipt
       ! { external_write, financial, irreversible }
```


The research extension is to make effects cover more than side effects:

```text
{
    neural,
    external_read,
    external_write,
    probabilistic,
    privacy<PII>,
    authority<finance>,
    irreversible,
    incomplete_coverage,
    semantic_judgement
}
```


A final value can then carry both a value type and established/refuted properties:

```text
Finding<
    provenance = complete,
    coverage   = complete,
    authority  = resolved,
    conflicts  = resolved
>
```


That generalises the epistemic type/effect idea in the compiler notes from investigations to arbitrary agentic computation. ([Project note](#project-note))

**Hoare-style contracts** are a good fit for state-changing operators. Hoare logic's basic idea is that an operation is related to a precondition and a postcondition; ToolGate demonstrates how naturally that maps to agent tool calls. ([Liu et al. 2026](#liu-2026); [Hoare 1969](#hoare-1969)) A bank operation could be expressed schematically as:

```text
refund(order, amount)

requires:
    authenticated(user)
    owns(user, order)
    refundable(order)
    amount <= remaining_refundable(order)

ensures:
    refunded(order) increases by amount
    receipt exists
```


The model may decide that `refund` is useful. The symbolic runtime decides whether the transition is legal.

**Temporal logic** handles properties that cannot be decided from one operation in isolation. Pnueli's temporal-logic work supplied the classical foundation for reasoning about behaviour over execution traces; Agent-C demonstrates the direct modern application to agents. ([Pnueli 1977](#pnueli-1977); [Kamath et al. 2025](#kamath-2025)) Examples include:

```text
always(
    financial_write
    -> previously(human_approval)
)

always(
    external_write
    -> eventually(verify_outcome)
)

always(
    secret_loaded
    -> not eventually(send_to_untrusted_tool)
)
```


Safety properties such as "payment never happens before approval" are usually easier than liveness properties such as "every started job eventually completes", because neural operators, humans and external services can stall indefinitely. That distinction should be explicit in the research programme.

**Colored Petri Nets are attractive as an intermediate representation for concurrency and resources.** Petri-net workflow research has long used tokens, places and transitions to model concurrency, synchronisation, deadlock and workflow correctness. ([van der Aalst 1998](#van-der-aalst-1998)) For this project, coloured tokens could carry typed values:

```text
Task<Order>
Approval<Human>
Budget<USD>
GPUCapacity
Evidence<Verified>
```


and a transition might require a combination before firing. The proposal is to use Petri nets primarily as a **lower-level control/resource semantics**, not as the whole language. They are weaker as a natural home for rich types, authority lattices, provenance expressions, source-level abstractions and probabilistic quality contracts.

**Provenance should be semantic, not just logging.** W3C PROV distinguishes entities, activities and agents and specifies relations such as derivation and generation; its constraint model gives a basis for checking whether a provenance history is consistent. ([W3C 2013](#w3c-2013-prov-primer); [Cheney et al. 2013](#cheney-2013)) Database provenance research goes further by making lineage compositional through query operations. For agentic programs, that suggests each value carries a derivation object:

```text
FinalDecision
    <- generated_by Synthesis#42
    <- used Claim#9
    <- supported_by Evidence#71
    <- extracted_by ModelCall#183
    <- from SourceSpan#819
```


For an operations agent, the same machinery could answer "which observations and model calls led to this remediation?" For a coding agent: "which requirements and repository observations caused this patch?"

**The database/compiler analogy is deeper than a metaphor.** DSPy establishes a modern precedent for declaring an LM computation and compiling/optimising its implementation. ([Khattab et al. 2024](#khattab-2024)) RUBICON brings explicit database algebra, source wrappers, intermediate results and optimisation into agentic data access. ([Wenz et al. 2026](#wenz-2026)) The proposed separation can therefore be formalised as:

```text
Source program
    ↓
typed + effect-checked AST
    ↓
logical agent plan
    ↓
proof / runtime obligations
    ↓
cost-quality optimiser
    ↓
physical plan
    ↓
durable execution
```


A logical operation:

```text
find_evidence[
    coverage = complete,
    authority = verified
]
```


could have multiple physical implementations, while the compiler requires each implementation to refine the same logical contract. A similar mechanism could select among small/frontier models, deterministic parsers, database queries, human review, retrieval methods or redundant model adjudication.

This gives a plausible central **soundness theorem** for the programme:

> If a source program type-checks under contract environment Γ, each physical operator implements the declared logical contract, and the runtime commits only verified state transitions, then every committed execution trace preserves the statically declared safety and provenance invariants.

That statement deliberately does **not** prove that arbitrary model-generated semantic judgements are true. ToolGate, Agent-C and SEVerA demonstrate ways to prove or enforce properties of state, sequence or output shape/content when those properties are formally decidable; they do not turn open-ended semantic interpretation into theorem proving. ([Liu et al. 2026](#liu-2026); [Kamath et al. 2025](#kamath-2025); [Banerjee et al. 2026](#banerjee-2026))

This boundary may be one of the strongest intellectual positions for the programme:

> **Neural operations remain uncertain. Their authority to change the world does not.**

The unresolved theoretical opportunity is then to treat the uncertainty itself more seriously. Current formal systems mostly convert the neural component into a source of candidate values and verify those values against hard predicates. A richer language could distinguish, for example:

```text
Deterministic<T>
Probabilistic<T>
Estimated<T, quality_distribution>
Certified<T, property>
```


and reason about a composition containing both hard guarantees and empirical reliability targets. SEVerA's explicit separation of hard constraints from a soft optimisation objective is one useful starting point. ([Banerjee et al. 2026](#banerjee-2026))

<!-- Navigation added during reassembly on 2026-03-30. Source arguments are retained with editorial wording, 2026-04-20; quoted source passages remain exact. -->

## References


These entries are copied from the [shared bibliography]({{< ref "ai/design-research/06-research-reports/01-programmable-probabilistic-agent-computation" >}}#references).

- <span id="banerjee-2026"></span>Banerjee, Debangshu, Changming Xu, and Gagandeep Singh (2026). [SEVerA: Verified Synthesis of Self-Evolving Agents](https://arxiv.org/abs/2603.25111). arXiv:2603.25111.
- <span id="cheney-2013"></span>Cheney, James, Paolo Missier, and Luc Moreau, eds. (2013). [Constraints of the PROV Data Model](https://www.w3.org/TR/prov-constraints/). W3C Recommendation.
- <span id="hoare-1969"></span>Hoare, C. A. R. (1969). [An Axiomatic Basis for Computer Programming](https://doi.org/10.1145/363235.363259). *Communications of the ACM* 12(10):576-580. doi:10.1145/363235.363259.
- <span id="kamath-2025"></span>Kamath, Adharsh, et al. (2025). [Enforcing Temporal Constraints for LLM Agents](https://arxiv.org/abs/2512.23738). arXiv:2512.23738 (Agent-C).
- <span id="khattab-2024"></span>Khattab, Omar, et al. (2024). [DSPy: Compiling Declarative Language Model Calls into State-of-the-Art Pipelines](https://proceedings.iclr.cc/paper_files/paper/2024/hash/f1cf02ce09757f57c3b93c0db83181e0-Abstract-Conference.html). ICLR 2024.
- <span id="liu-2026"></span>Liu, Yanming, et al. (2026). [ToolGate: Contract-Grounded and Verified Tool Execution for LLMs](https://aclanthology.org/2026.findings-acl.470/). Findings of ACL 2026.
- <span id="lucassen-1988"></span>Lucassen, John M., and David K. Gifford (1988). [Polymorphic Effect Systems](https://doi.org/10.1145/73560.73564). POPL 1988, pp. 47-57. doi:10.1145/73560.73564.
- <span id="pnueli-1977"></span>Pnueli, Amir (1977). [The Temporal Logic of Programs](https://doi.org/10.1109/SFCS.1977.32). FOCS 1977, pp. 46-57. doi:10.1109/SFCS.1977.32.
- <span id="project-note"></span>Project note (user-provided, not published).
- <span id="van-der-aalst-1998"></span>van der Aalst, W. M. P. (1998). [The Application of Petri Nets to Workflow Management](https://doi.org/10.1142/S0218126698000043). *Journal of Circuits, Systems and Computers* 8(1):21-66. doi:10.1142/S0218126698000043.
- <span id="w3c-2013-prov-primer"></span>W3C (2013). [PROV Model Primer](https://www.w3.org/TR/prov-primer/). W3C Working Group Note.
- <span id="wenz-2026"></span>Wenz, Fabian, Felix Treutwein, Kai Arenja, Çagatay Demiralp, and Michael Stonebraker (2026). [An Alternate Agentic AI Architecture (It's About the Data)](https://arxiv.org/abs/2604.21413). arXiv:2604.21413 (RUBICON).

## A DSL could hide almost all of that machinery


The user might write something fairly normal:

```text
agent investigate(question: Question) {

    evidence = parallel {
        lexical(question)
        semantic(question)
        generated_questions(question)
    }
    | merge
    | verify_sources

    claims = extract_claims(evidence)

    conflicts = claims
        | find_conflicts

    require coverage(evidence) >= 0.99
    require unresolved(conflicts) == 0

    return synthesize(claims)
}
```


The compiler could lower it into:

```text
typed AST
   ↓
Petri/dataflow net
   ↓
resource allocation
   ↓
temporal monitors
   ↓
physical operators
```


while the UI can show the higher-level representation.

The LLM can manipulate the same AST:

> add another counterevidence branch

> parallelize these two stages

> require human approval here

> spend another $5 trying to close requirement R7

and every mutation goes back through the compiler/verifier.

The working interpretation is that **Colored Petri Nets deserve the deepest investigation next**. They give us several things we've independently discovered we need -- typed state, concurrency, joins, resources, long-running computation, formal analysis and a visual representation -- in one mature formalism.

The recommendation is not to declare "our runtime is a Petri net engine" yet. But the proposal is to try to express 5-10 difficult agent workflows as Colored Petri Nets and see where the formalism breaks. Whatever can't be expressed cleanly would tell us what additional algebra the language actually needs.

## Library sources


- [Bauer and Pretnar 2014](/sources/49566a54818cd0aa2c57c411fd26357f.bin), *An Effect System for Algebraic Effects and Handlers* ([arXiv:1306.6316](https://arxiv.org/abs/1306.6316)) -- on *Formal foundations and architectural synthesis*
- [Khattab et al. 2023](/sources/dce6a336b5540ff4b3606105310db867.bin), *DSPy* ([arXiv:2310.03714](https://arxiv.org/abs/2310.03714)) -- on *Formal foundations and architectural synthesis*
- [Xavier et al. 2026](/sources/ec7f81db2ffcdffa5a3e856e2b83530f.bin), *Agentproof: Static Verification of Agent Workflow Graphs* ([arXiv:2603.20356](https://arxiv.org/abs/2603.20356)) -- on *4. Temporal logic handles properties about the execution history*
- [Cassandras and Lafortune 2021](/sources/2c2e1d2efa2e11f07ab8aee64f1875ca.bin), *Introduction to Discrete Event Systems* ([doi:10.1007/978-3-030-72274-6](https://doi.org/10.1007/978-3-030-72274-6)) -- on *1. Petri nets look especially suitable*
- [Dinu et al. 2024](/sources/2a14b3704dd17a8b46067815a9b6cc54.bin), *SymbolicAI* ([arXiv:2402.00854](https://arxiv.org/abs/2402.00854)) -- on *this separation*

Further reading:

- [Tan et al. 2026](/sources/3a1329f99a61c00c71bbcfc4c9d7e7f6.bin), *Etas: An Effect-Typed Language for Agent Systems* ([arXiv:2607.17780](https://arxiv.org/abs/2607.17780))
