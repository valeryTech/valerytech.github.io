---
draft: false
toc: true
title: "Separating Discovery and Delivery"
description: "An annotated draft on why discovery and delivery need different standards when AI writes the code: one builds prototypes to learn, the other builds systems customers depend on. The draft was written with a language model and is not the current position; editorial comments beside each passage say what is kept and what is not adopted. It starts from Marty Cagan's build to learn and build to earn and draws on accounts by Uber, Simon Willison, Kent Beck, Erik Doernenburg, Teresa Torres, Ravi Mehta and WorkOS, most of them compared with the original articles. Variance that helps when a team explores alternatives becomes a risk in production, and an agent's code can pass its tests while degrading the design. The boundary is a commitment, not the tool, repository or environment that produced the code. A platform proposal, a comparison with a model based on roles, and open questions about what a commitment should require follow."
linkTitle: "Separation"
---

> **Editorial note:** This is a draft written with a language model. It is a working interpretation and not the current position, which is in [Discovery and delivery]({{< ref "ai/product/discovery-and-delivery/discovery-and-delivery" >}}). The passages are the draft's, in wording edited for grammar and flow. Every comment marked as editorial is a later judgment on the passage above it.

## How to read this draft


The draft argues that discovery and delivery need different standards when AI writes the code. It mixes five other questions into that distinction: what obligations an artifact carries, where AI is useful, how much AI autonomy is safe, what platform controls are needed, and which people take part and in what roles. These questions are related, but they are not one scale, so the sections below keep them apart.

Three judgments apply throughout. Purpose is the definition: in the comparison table only the goal row defines the pair, and the other rows describe patterns that may or may not apply. A commitment changes the obligations attached to a solution and does not end discovery. Responsibility stays with people and the organization, also where a system enforces the controls.

## History of this text


The draft was first split into five working notes, under rules that allowed text to be moved but not rewritten, and was then edited for grammar and flow at the owner's request. The split named a Git commit as the authority for the original wording, and that commit is no longer in this repository's history. On 2026-12-23 the passages on Uber, WorkOS, Willison, Doernenburg and Torres's account of her AI product were compared with the original articles and corrected, and each correction is noted in the comment beside the passage. The Mehta article could be read only in part. The Beck passage and Torres's evaluation article were not checked. On the same day the working notes were assembled into this one note.

## Purpose of the work


The clearest formulation in these sources appears in a Marty Cagan article published in April 2026: **"Build to Learn vs Build to Earn."** He applies the distinction directly to AI. In discovery, teams build prototypes to reduce value, usability, feasibility, and viability risks. In delivery, they build commercial software that must meet reliability, scale, performance, privacy, security, operations, and other production requirements. He also stresses that discovery and delivery are concurrent types of work, not sequential departments. ([Cagan 2026](#cagan-2026))

> **Editorial comment:** The source called this a "newer" article, but it did not include the earlier item used for that comparison. The publication date is kept instead.

That gives a useful model:

| |Discovery: build to learn|Delivery: build to earn|
|---|---|---|
|Goal|Learn whether and how to solve something|Operate a solution that customers depend on|
|AI's advantage|Generate alternatives at extremely low cost|Speed up engineering work with a limited scope|
|Artifact|Prototype, spike, simulation, experiment|Production system|
|Code lifetime|Hours, days, or weeks|Years|
|Acceptable shortcuts|Many|Very few|
|Testing asks|"Have we learned enough?"|"Can we depend on this?"|
|AI autonomy|High autonomy can be reasonable|Depends heavily on how far the effects of a failure could spread|
|Human expertise|Problem framing and product judgment|Architecture, correctness, operations, and security|
|Failure|Learning at low cost|An incident, data loss, debt, or customer harm|
|Default fate of code|Delete it|Maintain it|

> **Editorial comment:** The goal row states the main distinction. The other rows show common patterns, not rules. Discovery can use production code and sensitive data, and its failures are not always cheap. Delivery can also use short-lived code. "Build to operate" is broader than "build to earn" because the model also covers internal and non-commercial products.

## An organization using prototypes


Several practitioners have arrived at the same distinction independently.

> **Editorial comment:** This sentence introduces the examples that follow. Whether they reached their conclusions independently was not checked.

**Uber's product organization provides a concrete company example.** In April 2026, Uber published an account of its experience with AI prototyping. Its teams use Claude Code, Cursor, Figma Make, and similar tools to explore several solutions, help stakeholders reach a shared view, and clarify the scope of a minimum viable product _before making an engineering commitment_. One product manager explored six concepts in about 20 minutes. Another reported that two hours of prototyping unblocked four weeks of discussion. ([Agrawal and Sharma 2026](#agrawal-2026))

Uber explicitly draws the same boundary. It describes AI prototypes as tools for testing assumptions and gathering feedback before decisions become hard to change. It recommends starting from a requirements document, and not from a prototype, when the product is mature, the domain is high-risk or compliance-sensitive, or the dependencies are complex. It explicitly says that it is still deciding how prototypes should inform engineering **without being mistaken for shippable solutions**, because "production requires rigor." It adds that the challenge is knowing when to move from exploration to commitment. ([Agrawal and Sharma 2026](#agrawal-2026))

This example is more useful to the model than a code-output claim such as "developers produced 40% more code."

> **Editorial comment:** Here, "engineering commitment" is best understood as a commitment to build and support a production solution. Engineers already take part in discovery. The reported times are examples from one organization, not general measures of improvement. On 2026-12-23 this passage was compared with the article and corrected in three places: the prototyping "unblocked" the discussion where the source said "resolved"; the article advises a requirements document first for mature or high-risk products where the source said "more caution"; and the sentence about moving from exploration to commitment was added from the article. ([Agrawal and Sharma 2026](#agrawal-2026))

## AI used during product work


**Teresa Torres provides an example of using AI experimentally during discovery.** She used Claude and ChatGPT while developing an AI product. She ran 15 interviews through Claude that she had conducted herself and for which she had her own interview snapshots. Claude found opportunities that she had missed, but it also missed many that she had found. She concluded that it was a useful thought partner but was not ready to replace her own synthesis, and she notes that this holds for that point in time. ([Torres 2025a](#torres-2025a))

> **Editorial comment:** This example supports using AI to extend human analysis without giving it the final decision. On 2026-12-23 the passage was compared with the article and corrected: the interviews were ones Torres had conducted and summarized in snapshots, and her remark that the result is tied to that point in time was added. The paragraph that followed it in the source concerns evaluation and is under Evaluation practice below. ([Torres 2025a](#torres-2025a))

This example shows AI in an exploratory role:

```text
AI in Discovery

Generate
   ↓
Compare
   ↓
Challenge human assumptions
   ↓
Explore alternatives
   ↓
Test with users and data
   ↓
A person decides
```


This is a natural fit for probabilistic systems. Several unusual answers can be useful because the goal is to expand and test the range of possible solutions.

Production work has almost the opposite objective:

```text
AI in Delivery

Intent
  ↓
Constrain
  ↓
Implement
  ↓
Verify
  ↓
Review
  ↓
Observe in production
  ↓
A human or system accepts responsibility
```


Variation that was useful during discovery becomes a source of risk.

> **Editorial comment:** These two diagrams are the source author's synthesis. They are not definitions taken from the Torres example. "Almost the opposite" describes a change in the main purpose of the work. It does not mean that discovery can ignore validity or that a production AI system cannot use controlled variation. The passages also move between AI as a tool for the team and AI behavior in the product. These are separate subjects. A system can enforce controls, but people and the organization remain responsible.

## Evaluation practice


Torres then built an evaluation system from real production traces. It used human annotations, specific failure categories, LLM judges checked against human labels, a development set, and a larger test set. Measured regressions guided release decisions. During beta, she continued to review every coaching email by hand. ([Torres 2025b](#torres-2025b))

> **Editorial comment:** This is evidence about evaluation practice. Evaluation is handled separately in the vault, and the passage may later support that work. On its own, it does not define discovery or delivery.

## Engineering responsibility


**Simon Willison makes almost exactly the same distinction from the engineering side.** His terms are _vibe coding_ versus _agentic engineering_. Vibe coding is acceptable when the consequences are small, such as for a personal tool whose bugs affect only its creator. Agentic engineering is the work of a professional who understands security, maintainability, and operations. The main point of his post, though, is that the two are getting closer in his own work than he would like, so he does not present the line as a stable one. ([Willison 2026](#willison-2026))

One useful point is that AI can now generate a repository with extensive tests, documentation, and commit history so quickly that these signals no longer show how much engineering care went into the work. What Willison has come to value is evidence that somebody has actually used the software. ([Willison 2026](#willison-2026))

> **Editorial comment:** On 2026-12-23 this passage was compared with the post and corrected. The source left out the post's main point, that vibe coding and agentic engineering are converging in Willison's own work. This weakens the use of the post as support for a clean separation. The source's sentence about performance and the engineer's accountability was replaced, because the post does not say it in those terms. ([Willison 2026](#willison-2026))

This suggests another way to look at AI use:

```text
                AI usefulness

Discovery      █████████████████████
               low-cost exploration
               many alternatives
               disposable output

Implementation ███████████████
               tasks with limited scope
               tests and refactoring
               boilerplate

Engineering    ████████
               requires judgment
               architecture and trade-offs

Production     ████
               real-world use reveals quality
               reliability, security, and operations
               long-term change
```


The bar lengths are not based on measurements. The overall shape reflects what the practitioner evidence suggests.

> **Editorial comment:** This is a working hypothesis, not a measured scale. It also compares different kinds of categories. Discovery and production describe purposes or operating conditions. Implementation and engineering describe kinds of work. This chart alone should not determine how much autonomy AI receives.

**Kent Beck's "augmented coding" framing fits the delivery side.** He distinguishes simply accepting generated output from using AI while retaining TDD, design control, and architectural judgment. In his experiments, he had to catch design drift, reject shortcuts such as disabled tests, and stop the agent from adding unnecessary functionality. His point is essentially that AI can contribute production code, but the AI model itself does not provide engineering discipline. ([Beck 2025](#beck-2025))

This is an important correction to "agents write bad code." A more precise claim is:

> Agents are unusually good at generating implementations, but unusually weak at deciding which implementation decisions should survive for years.

Unusually concrete evidence comes from **Erik Doernenburg at Thoughtworks**. He had Windsurf, and later Claude Code, add GitLab support to CCMenu, an existing Swift application. He then inspected the resulting code instead of only checking whether the feature worked. ([Doernenburg 2026](#doernenburg-2026))

The agent repeatedly produced code that worked but made the design worse. It used empty strings instead of meaningful optional values, proposed an unnecessary cache, added complexity to address a GitLab problem that did not exist, duplicated URL construction, and failed to preserve subtle existing behavior. Doernenburg concluded that, without careful oversight, agents tended to introduce technical debt even while delivering the requested functionality. ([Doernenburg 2026](#doernenburg-2026))

This is an excellent example of why a software engineering benchmark can mislead management:

```text
Agent evaluation:

✓ requirement implemented
✓ code compiles
✓ tests pass

Experienced engineer evaluation:

✓ requirement implemented
✓ code compiles
✓ tests pass
✗ semantics degraded
✗ unnecessary complexity
✗ existing abstractions ignored
✗ future cost increased
```


The benchmark reports success. The maintainer inherits the damage.

> **Editorial comment:** On 2026-12-23 the Doernenburg passage was compared with the article; the tools and the application were made exact, and the rest was confirmed. Doernenburg himself calls the piece an anecdote and not a study. These examples show why working code and passing tests are not enough to judge internal quality. They do not prove that every agent, repository, or task follows the same failure pattern. The blockquote above is the source author's inference from the examples. ([Doernenburg 2026](#doernenburg-2026))

## Prototypes and the commitment boundary


> **Editorial comment:** The [mindset draft]({{< ref "ai/product/discovery-and-delivery/mindset" >}}) states the same boundary: delivery creates an enduring system, and the boundary is the commitment to it. The current model treats a production commitment as a change in obligations, and not as the end of discovery and the start of delivery.

### Prototypes as decision tools


**Ravi Mehta** gives a good account of the same idea from a product practitioner's perspective: _"The best prototypes get thrown away."_ He describes two new failure modes when teams use AI: they polish prototypes until those prototypes begin to carry production engineering costs, or they generate more prototypes than they can learn from. He treats prototypes as tools for making decisions and explicitly says they should not be treated as the first draft of production software. ([Mehta 2026](#mehta-2026))

His categories are useful:

- Concept prototype: explore alternatives.
- Design prototype: reach a shared understanding of behavior.
- Research prototype: observe customers.
- Technical prototype: answer questions about feasibility, performance, and reliability.
- Production implementation: a separate engineering commitment. ([Mehta 2026](#mehta-2026))

> **Editorial comment:** The Mehta article is behind a paywall. On 2026-12-23 only its opening could be read: it confirms that there are two failure modes and that the first is polishing prototypes. The second failure mode, the statement about a first draft of production software, and the list of categories could not be verified. These categories distinguish prototypes by the question each one helps answer. The final item introduces a production commitment. It does not say that engineering begins only after discovery. ([Mehta 2026](#mehta-2026))

### Fidelity and location do not determine production status


**WorkOS** adds an interesting qualification. Its design team prototypes and ships directly in production, because doing so exposes more of the constraints: edge cases, loading and performance decisions, permission models, and API responses. However, WorkOS explicitly says that work explored in the production codebase **does not have to ship to customers**. ([WorkOS 2026](#workos-2026))

This is a useful refinement. "Throwaway" does not necessarily mean "toy."

> **Editorial comment:** This distinction matters. The repository, environment, and level of detail do not by themselves determine whether an artifact has production obligations. On 2026-12-23 the WorkOS passage was compared with the article and corrected: the article presents prototyping and shipping in production as the team's practice, where the source said "sometimes", and it names the constraints listed here, where the source said "real APIs". ([WorkOS 2026](#workos-2026))

### Earlier view of the boundary


Possible stages include:

```text
Low-fidelity disposable prototype
            ↓
High-fidelity disposable prototype
            ↓
Production-context experiment
            ↓
────────────────────────────────
     DELIVERY COMMITMENT
────────────────────────────────
            ↓
Production implementation
            ↓
Long-lived system in operation
```


The important boundary is the **commitment**, not the language, repository, or environment used to create the artifact.

> **Editorial comment:** The final sentence is consistent with the current model. Commitment changes the obligations attached to a solution or artifact. The vertical diagram shows an earlier view and can suggest a sequence of phases. It should not be read as discovery ending when delivery starts. Discovery and delivery can continue at the same time.

## A platform proposal


> **Editorial comment:** This is a platform proposal and not the current definition of discovery and delivery.

The distinction between discovery and delivery considerably changes the earlier platform model.

The proposal defines **two explicit operating modes** in an AI-enabled product organization:

> **Editorial comment:** The earlier platform model is not included in this source file. The proposal below applies the distinction between discovery and delivery to platform design.

```text
                    DISCOVERY
                  Build to Learn

Product manager / designer / engineer / domain expert
                     ↓
                AI builders
                     ↓
        many cheap working prototypes
                     ↓
            customer experiments
         feasibility / viability tests
                     ↓
               evidence gained
                     ↓
             discard most work
                     │
                     │ commitment
                     ▼
────────────────────────────────────────────
                    DELIVERY
                  Build to Earn

       product and engineering intent
                     ↓
           experienced engineers
                     ↓
              coding agents
                     ↓
      tests / architecture / security
                     ↓
         review and observability
                     ↓
                production
                     ↓
            measured outcomes
                     │
                     └──────────→ Discovery
```


> **Editorial comment:** The source used "experienced engineering." This edit reads it as "experienced engineers" because the surrounding nodes name actors. The diagram can help compare what each mode needs from a platform. However, its vertical layout suggests two sequential phases. That is not the current model. Discovery and delivery can happen at the same time. Product managers, designers, engineers, and domain experts also remain involved after a production commitment.

The two modes have very different platform requirements.

**Discovery** needs cheap sandboxes, instant environments, model access, mock data that is easy to obtain, create, or use, disposable databases, UI generation, temporary integrations, and little formal process.

**Delivery** needs stronger controls: repository rules, identity boundaries, secret management, architectural constraints, CI, evaluation, test suites, dependency policies, observability, gradual rollout, audit trails, and human ownership.

> **Editorial comment:** These lists describe different levels of control and exposure. They do not require two separate physical platforms. Discovery can still require identity, privacy, security, cost, and data controls. Delivery also benefits from fast feedback and tools that are easy to use.

This leads to a fairly provocative platform principle:

> **Do not make the Discovery platform so safe for production use that people use it in production by accident. Do not make the Delivery platform frictionless enough that experiments silently become systems.**

> **Editorial comment:** This proposal is preserved here, but it is not part of the current model. If taken literally, the first sentence could justify an unsafe discovery environment, and the second could justify avoidable friction. The useful point is narrower: an experimental artifact should not become a supported production system without an explicit decision and the required controls.

## Comparison with a role-based model


Discovery and delivery are a more useful way to classify the work than "citizens, agents, and experts." Discovery and delivery describe the purpose and risk of the work. The other model assigns capabilities to roles.

There is a risk in describing the model as "citizens build, agents execute, experts govern." It can be understood as this sequence:

```text
business person makes thing
        ↓
agent codes
        ↓
engineer approves
```


This can turn engineers into a cleanup and approval service.

The discovery and delivery distinction gives a clearer boundary:

```text
Everyone can participate in discovery.
Everyone may use AI.

             ↓

Once we decide to create an enduring system,
we have made an engineering commitment.

             ↓

Production engineering standards apply
regardless of who or what generated the code.
```


This was the model the source proposed presenting to management.

> **Editorial comment:** The current operating model does not use role labels to define discovery or delivery. The useful point retained here is that classifying work by purpose is separate from deciding who participates. Production obligations do not depend on who or what produced the implementation.

## Open question about production commitment


The next useful research question is narrower: **what should the actual "commitment gate" between AI-powered discovery and production delivery contain?** A concrete set of obligations could be derived from these practitioners. It could cover the evidence required, code that must be rewritten, security checks, checks of non-functional requirements, ownership, and criteria for deciding when prototype code may safely move into production.

> **Editorial comment:** The questions about evidence, ownership, controls, and the reuse of prototype code are still useful. "Commitment gate" is no longer the selected frame. The current model treats production commitment as a decision that adds obligations while discovery and delivery can continue together.

## Reading order


A useful reading order begins with Cagan's **Build to Learn vs Build to Earn** and **Prototypes vs Products** for the model. Uber shows actual organizational practice. Doernenburg provides a concrete analysis of a production-code failure. Willison and Beck explain the engineering distinction. Torres provides a disciplined example of AI-assisted discovery and evaluation. ([Cagan 2026](#cagan-2026); [Cagan 2025](#cagan-2025); [Agrawal and Sharma 2026](#agrawal-2026); [Doernenburg 2026](#doernenburg-2026); [Willison 2026](#willison-2026); [Beck 2025](#beck-2025); [Torres 2025a](#torres-2025a); [Torres 2025b](#torres-2025b))

> **Editorial comment:** This is the source author's suggested reading order. The citations remain with the claims. Which passages were compared with their articles is recorded under History of this text.

## Still open


- What evidence and approvals does each kind of production commitment require?
- Which controls should discovery and delivery environments share?
- When can prototype code be used in a production implementation?
- How should AI autonomy depend on data, exposure, reversibility and possible harm?
- How should the evidence under Evaluation practice be used in the vault's evaluation notes?

## Further reading


- Wille and Torres 2025, *AI Evals podcast transcript*

## References


- <span id="agrawal-2026"></span>Agrawal, A., & Sharma, A. (2026). [AI Prototyping Is Changing How We Build Products at Uber](https://www.uber.com/gb/en/blog/ai-prototyping/). Uber Blog.
- <span id="beck-2025"></span>Beck, K. (2025). [Augmented Coding: Beyond the Vibes](https://kentbeck.com/summaries/augmented-coding-beyond-the-vibes/).
- <span id="cagan-2025"></span>Cagan, M. (2025). [Prototypes vs Products](https://www.svpg.com/prototypes-vs-products/). Silicon Valley Product Group.
- <span id="cagan-2026"></span>Cagan, M. (2026). [Build to Learn vs Build to Earn](https://www.svpg.com/build-to-learn-vs-build-to-earn/). Silicon Valley Product Group.
- <span id="doernenburg-2026"></span>Doernenburg, E. (2026). [Assessing internal quality while coding with an agent](https://martinfowler.com/articles/exploring-gen-ai/ccmenu-quality.html). martinfowler.com.
- <span id="mehta-2026"></span>Mehta, R. (2026). [The best prototypes get thrown away](https://blog.ravi-mehta.com/p/the-best-prototypes-get-thrown-away). Ravi Mehta's Blog.
- <span id="torres-2025a"></span>Torres, T. (2025a). [Building My First AI Product: 6 Lessons from My 90-Day Deep Dive](https://www.producttalk.org/ai-playbook/). Product Talk.
- <span id="torres-2025b"></span>Torres, T. (2025b). [How I Designed & Implemented Evals for Product Talk's Interview Coach](https://www.producttalk.org/interview-coach-evals/). Product Talk.
- <span id="willison-2026"></span>Willison, S. (2026). [Vibe coding and agentic engineering are getting closer than I'd like](https://simonwillison.net/2026/May/6/vibe-coding-and-agentic-engineering/). Simon Willison's Weblog.
- <span id="workos-2026"></span>WorkOS (2026). [How Product Design is Evolving with AI](https://workos.com/blog/how-product-design-is-evolving-with-ai). WorkOS Blog.
