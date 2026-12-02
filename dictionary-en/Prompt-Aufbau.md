---
title: Prompt Structure
description: Goal, context, source and expectations, the simple frame the major vendors use to teach prompt writing
aliases: [Prompt-Aufbau, Prompt formula, Anatomy of a prompt, Prompt framework]
---

Prompt structure is a simple frame for what belongs in a good [prompt](./Prompt.md). The major vendors teach it almost identically, only the names of the parts differ. Microsoft describes four parts for Copilot: goal, context, source and expectations. Google describes four for Gemini: persona, task, context and format. OpenAI and Anthropic put it as rules: be clear about what you want, give context and the reason behind it, specify the output you need, and follow up if the first answer misses.

Behind them sit the same questions. What should the AI do? That is the goal, and it is the only part you cannot skip. A prompt with only a clear goal works, just roughly. What is the result for, and for whom? That is the [context](./Kontext.md), the background you would give a new colleague. What should the AI work from? That is the source: a pasted text, an attached file, or in Copilot an email or document from your mailbox. What should the result look like? That is the [output format](./Ausgabeformat.md): length, shape, language and tone. A [persona](./Persona.md) such as “You are an experienced buyer” is an optional fifth part that steers perspective and depth.

An example from the office. Before: “Write a rejection to the applicant.” The AI produces a generic text that could come from any company, probably too long and too stiff. After: “Write a rejection to an applicant for the purchasing clerk position (goal). He reached the second interview, we chose a candidate with more SAP experience, and we want to keep him in mind for future roles (context). Use the tone and structure of the attached rejection from March (source). No more than 120 words, warm, no stock phrases like ‘we regret to inform you’ (expectations).” The second prompt is longer but saves three rounds of corrections.

You do not need to label the parts or keep this order. It is enough that they are there. After a few weeks the frame becomes a habit, and that habit is the core of [prompt engineering](./Prompt Engineering.md). If the first result does not fit, do not start over. Add the missing part in the chat and ask for a revised version. That is [iterating](./Iterieren.md).

_Common misconception:_ A good prompt does not need a fixed formula or every part; it needs a clear goal and as much context as you would give a person.

_In practice:_

> “Copilot keeps writing me these generic texts. I told it clearly that I want a summary.”
>
> “That was only the goal. Tell it who the summary is for, which file it should come from and how long it should be. Then it usually fits first time.”
