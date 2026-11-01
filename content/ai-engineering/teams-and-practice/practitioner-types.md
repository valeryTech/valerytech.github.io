---
draft: false
toc: true
title: "Practitioner Roles for AI Engineering Dialogues"
aliases:
  - "/ai-engineering/approach/practitioner-types/"
description: "Fourteen fictional roles for role-play conversations in which people look at different parts of the same AI engineering case. Each role has past work to draw on and a question to bring, and the roles are grouped by what is at issue: what explains the behavior, how we would know the system helped, and who decides what to do next. A title alone leaves a lot open, so two AI engineers can disagree about introducing an agent because their last projects taught them different lessons. A sample dialogue about a coding agent that fixes a failing test on its second edit arrives at a comparison that could show whether the model uses information about the cause of a failure, but not whether it planned in advance. A reusable prompt sets up further conversations."
linkTitle: "Practitioner Roles"
---

Suppose a coding agent recovers from a failed test. One engineer says, "The model revised its plan." Another says, "We wrote a loop that feeds test failures back to the model." Both could be right. What did the model have to figure out, and what had the engineers already decided for it?

That's the kind of question I want to explore through role-play. I usually need two people who would look at different parts of the same case. I add a third when someone needs to challenge an assumption the first two share.

## Choosing the participants


Give each person a piece of work they've done, a judgment they're prepared to make, and a reason they might reconsider. The roles below are fictional starting points. The same engineer could play several of them.

### What explains the behavior?


| Role | Experience to draw on | Question to bring to the dialogue |
|---|---|---|
| Planning researcher | Built a planner that tracks which actions are possible as the world changes. | "Which assumption did the failure invalidate? Show me what changed in the next plan." |
| Researcher studying learned behavior | Trained agents to choose actions from feedback. | "If the usual next step would now make things worse, does the model choose a different one?" |
| Language model researcher | Studied how examples and instructions affect model behavior. | "Did we give it the solution in an example? What happens when we change the wording and keep the problem the same?" |
| Agent engineer | Wrote the code that selects tools, supplies context, retries failures, and decides when to stop. | "Let me walk you through one run. At which steps did the model have a choice?" |
| Research engineer | Tried to reproduce an apparent improvement after several parts of a system changed together. | "Can I reproduce the gain with the old model and the new tools?" |

### How would we know the system helped?


| Role | Experience to draw on | Question to bring to the dialogue |
|---|---|---|
| Domain practitioner | Handles the difficult cases that colleagues send for a second opinion. | "I'd accept either answer here. Why does your test mark one wrong?" |
| Evaluation engineer | Investigated a release that scored better while users reported more failures. | "Show me the cases where the two versions disagree. Which of those would change our release decision?" |
| Product analyst | Compared how people complete a task with and without assistance. | "Who did we leave out when we counted only completed sessions?" |
| Interaction designer | Watched people notice, correct, or overlook mistakes in suggested work. | "At what point could the user have known the suggestion was wrong, and what would it take to undo it?" |
| Engineer on call | Had to reconstruct a failed run from production records. | "If this happens again tomorrow, can I tell which action took effect before I retry it?" |

### Who decides what to do next?


| Role | Experience to draw on | Question to bring to the dialogue |
|---|---|---|
| Product manager | Promised a customer a shorter turnaround time. | "If drafting takes seconds and review still takes two days, where should we spend the next month?" |
| Technical lead | Maintains several workflows built around a changing model. | "Which decisions will we have to verify again every time we change models?" |
| Engineering manager | Has to staff the work after the initial project ends. | "Who can judge new failures, and what work will they stop doing to make time for it?" |
| Founder or CTO | Has to decide whether a successful pilot justifies hiring a team. | "What did our engineers do by hand for the pilot that the next ten customers will also need?" |

## How to vary a role


A title leaves a lot open. Two AI engineers can disagree about whether to introduce an agent because their last projects taught them different lessons.

- **One maintained a fixed workflow.** Customers kept finding legitimate exceptions. Every release added branches, and fixing one path often broke another. This engineer wants the model to choose the next action. Ask which exceptions actually required judgment.
- **The other inherited an agent.** Customers couldn't tell whether an interrupted request had gone through. This engineer wants explicit steps and a record of each action. Ask why keeping that record requires fixing the order of the steps.

Their disagreement might narrow to a design question. Could the model choose the order of investigation while the application records and verifies every change? Either engineer should be able to reject that proposal if it fails on a concrete case.

## Example dialogue about planning


In this fictional example, a coding agent has to fix a failing test. The application runs the tests after every edit and sends the output back to the model. The first edit fails. The model then changes a different file and the tests pass.

**Agent engineer:** "I wrote the retry loop. I didn't tell it which file to edit next. That's the part I'd like to understand."

**Planning researcher:** "What was its first explanation for the bug? If the second edit was already part of the original plan, the failure may have changed nothing."

**Agent engineer:** "We didn't ask for a plan. The failure message names the second file. It could have followed that clue."

**Research engineer:** "Can we find two bugs where the first edit is the same, but the failures point to different causes? I'd replay from just after that edit and vary which failure the model sees."

**Planning researcher:** "Good. Pick a pair where both messages name the same file. Otherwise we still won't know whether it just follows the filename."

That comparison could show whether the model uses information about the cause of failure to choose its next action. It would still leave open whether the model formed a plan in advance. For a team deciding how much test output to include, the first finding might be enough. For a researcher making a claim about planning, the second question remains open.

Related dialogues explore what the language model does inside an agent and what changed in agent architectures with LLMs.

## Other conversations to try


- **What counts as a correct answer?** Give a domain practitioner and an evaluation engineer two conflicting reviews of the same answer. Ask each to describe a situation in which the other review would be right. Then decide whether to revise the instructions, allow several answers, or ask the user for missing information.
- **What does the company expect from an AI engineer?** Play the candidate. Ask a CTO who wants faster delivery and a technical lead who keeps investigating regressions what they'd want you to accomplish in your first month. Ask each what you could postpone. Compare their answers with how a company recognizes and uses AI engineering expertise.

## Reusable prompt


> I'm playing [my role]. You play [one or two roles]. We're discussing [a claim or decision]. Assume we both know [facts, examples, constraints].
>
> Give each participant a relevant work history and a reason for their initial judgment. Keep invented background separate from the facts of the case. If a missing fact would change the answer, ask me for it.
>
> Start with one participant responding to my claim. Let me answer before continuing. Have the next speaker respond to what was just said. Allow agreement and changes of mind. Don't write my lines.
>
> When I ask to wrap up, identify what we agree on, what remains uncertain, and one example or observation that would help us decide. If we understand the facts the same way and still prefer different outcomes, explain the tradeoff.
