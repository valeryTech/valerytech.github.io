---
draft: false
toc: true
title: "Draft Pipeline for Task Assistance"
description: "A proposed design for an assistant that turns a short message into a saved transaction by refining a structured draft until the user confirms it. The worked example is Quick Add, which records expenses from natural language. The LLM proposes values, tools ground them in the user's real accounts and categories, the backend validates, the user confirms, and only then does an executor write. Separate notes cover the draft record and its states, the policy that chooses the next step, grounding, field provenance, and clarification as repair of the draft. Others compare the design with frame-based dialogue, Rasa and Lex, and collect open ideas about workflow autonomy. Start with the refinement loop, then read the transaction example, which follows \"Coffee yesterday\" from utterance to execution."
weight: "20"
linkTitle: "Draft Pipeline"
---
