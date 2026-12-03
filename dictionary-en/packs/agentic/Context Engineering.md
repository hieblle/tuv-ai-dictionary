---
title: Context Engineering
description: Deliberately assembling the information the AI gets for a task, instead of only polishing the prompt
aliases: [Kontext-Engineering, Context design]
---

Context engineering means deliberately controlling which information the AI gets for a task: which documents, which requirements, which examples, which history. [Prompt engineering](./Prompt Engineering.md) is about how you word your request. Context engineering is about everything that sits around it in the [context](./Kontext.md).

The term arose because the limits of the prompt became visible. For a short question, one good sentence is enough. For a task like “Create the quarterly report for the laboratory”, it is not the wording that decides but the material: the right figures, the report template from last quarter, and the note that two figures are confidential. If that is missing, the best prompt cannot save it. If it is there, a plain instruction is enough.

In everyday work, context engineering mostly means selecting. Not uploading everything there is, but what counts for the task. A [context window](./Kontextfenster.md) is limited, and too much material leads to [context loss](./Kontextverlust.md): the AI then overlooks exactly the paragraph that matters. Good practice is to trim material, leave out what is outdated and put important requirements at the beginning or the end. In Microsoft Copilot Chat, you control the context by attaching or referencing the specific files and emails instead of letting Copilot search through everything.

With agents, context engineering becomes the main job. An [agent](./Agent.md) works over many steps, and at every step it is decided what it currently sees. In Copilot Studio the parts have names: the [instructions](./Instructions.md), the [knowledge](./Knowledge.md) sources searched via [RAG](./RAG.md), the [tools](./Tools.md), on the newer harness also [skills](./Skill.md), and the conversation so far. The agent chooses sources and tools by their names and descriptions. “Audit checklist 2026: the questions we ask per ISO 9001 clause” gets found, “Checklist” does not. Writing these descriptions well is context engineering too. In long conversations the agent only sees the recent part of the history (see [compaction](./Compaction.md)), so lasting rules belong in the instructions.

For you as a user, the rule is simple: before you polish the prompt, check whether the AI has the material a person would need for the task. That is usually where the problem lies.

_Common misconception:_ Many people believe a poor answer is down to the wrong wording in the prompt. More often, the right material is simply missing from the context, or it is surrounded by too much that does not matter.

_In practice:_

> “I have reworded the prompt for the summary of the inspection report five times now, and the result stays superficial.”
>
> “Leave the prompt alone and look at the context. Attach the report, the checklist it was written against and the customer's email with their questions. That is context engineering, and it does more than any wording.”
