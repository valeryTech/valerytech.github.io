---
draft: false
toc: true
title: "Collaborative Writing and Text Assembly"
description: "Brief sketch of a co-writing workflow: split a text into sentences or logical parts, propose several alternatives for each, and assemble the final text. The user picks an option for each part or selects text within the options; whether text selection is the right interaction is left open. The example gives two formulations of one idea, that a query and its answer can be treated as collaborative work on a text until it conveys the user's intent and the needed context. The sketch and the example come from a saved research discussion, which does not say which formulation was finally accepted."
linkTitle: "Collaborative Writing"
---

Editorial context, 2026-04-20: The questions, constraints, proposals, disagreements, and caveats below are reformulated from the saved research discussion. LLM recommendations remain attributed proposals, not decisions by the author or independently verified findings. Technical examples and quoted source passages retain their original wording.

The retained sketch proposes a writing workflow in which the user compares alternatives and assembles a final text. The complete example note follows the workflow, including its revision and removal remark.

The [communication and collaboration passage]({{< ref "ai/design-research/02-human-ai-collaboration/01-augmenting-human-work" >}}#from-rewriting-prompts-to-a-shared-writing-workspace) keeps the meaning requirements and broader product idea together. Related notes discuss [workspaces built from components]({{< ref "ai/design-research/interactive-systems/03-composable-investigation-workspaces" >}}) and [editable intent]({{< ref "ai/design-research/interactive-systems/07-language-intent-and-hybrid-interaction" >}}).

The original sketch path (archived source 021) and example path (archived source 022) now provide navigation. The audit records the source ranges and checksums.

## Original workflow sketch


take paragraph or text as input. example:

Author concern: Competence illusion can affect an experienced software engineer or architect who assumes that a couple of courses and conventional processes are enough to build a reliable AI product from scratch. A product engineer may similarly build a prototype without understanding the engineering effort required for production. Processes matter, and evaluations are a critical part of AI development.

1. separate to sentences and logical parts, for each part propose several alternatives
2. Proposed output assembly: Select preferred options for each part, or selected text within those options, and assemble the result. Open question: Would text selection be the right interaction?
3. assemble it to final text

## Retained examples


The following source text keeps both formulations and the removal remark. The source does not label speakers or establish which formulation was finally accepted.

So, first we could view the query-answer as a collaborative process or work on the text so it will correctly transwer the intent and all required context, info from sender. (which is also could be changed in the process, as well as info required)

We can treat this query-answer interaction as a collaborative process. We should refine the text so it accurately converys user intent and all necessial context. These also could evolve as we work.

Historical author remark: "I've removed first because it doesn't contain much sense here." The retained note still contains both formulations; the remark is context rather than a current deletion instruction.
