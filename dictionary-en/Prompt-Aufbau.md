---
title: Prompt Structure
description: Goal, context, source and expectations, the simple frame Microsoft uses to teach prompt writing for Copilot
aliases: [Prompt-Aufbau, Prompt formula, Anatomy of a prompt, Prompt framework]
---

Prompt structure is a simple frame for what belongs in a good [prompt](./Prompt.md). Microsoft teaches it for Copilot in four parts: goal, context, source and expectations. Only the goal is required. A prompt with a clear goal and nothing else works, just roughly. In most cases you need more than the goal to get a result you can use.

Each part answers one question. What should Copilot do? That is the goal. Why do you need it, and who is involved? That is the [context](./Kontext.md), the background you would give a new colleague. What information or samples should Copilot use? That is the source: a pasted text, an attached file, a web page or, depending on your licence, emails, chats and files from your work data. In Copilot Chat you point to a source by typing a forward slash (/) and choosing it from the list. How should Copilot respond? Those are the expectations, in other words the [output format](./Ausgabeformat.md): length, shape, language and tone.

The names vary, the questions do not. As of December 2026, another Microsoft help page calls the four parts goal, context, details and data. Many guides add a [persona](./Persona.md) such as “You are an experienced lead auditor” as an optional part that steers perspective and depth. It is enough to learn one frame.

An example. Before: “Summarise the audit.” Copilot produces a general text, probably too long, and may pick the wrong document. After: “Summarise the findings of last week's internal audit of the warehouse (goal). The readers are the department heads. They were not present and have to decide on corrective actions (context). Use only the attached audit report (source). One page at most, as a table with finding, clause, severity and owner, in a factual tone (expectations).” The second prompt is longer but saves three rounds of corrections.

You do not need to label the parts or keep this order. It is enough that they are there. After a few weeks the frame becomes a habit, and that habit is the core of [prompt engineering](./Prompt Engineering.md). If the first result does not fit, do not start over. Add the missing part in the chat and ask for a revised version. That is [iterating](./Iterieren.md).

_Common misconception:_ A good prompt does not need a fixed formula or every part; it needs a clear goal and as much context as you would give a person.

_In practice:_

> “Copilot keeps writing me these generic texts. I told it clearly that I want a summary.”
>
> “That was only the goal. Tell it who the summary is for, which file it should come from and how long it should be. Then it usually fits first time.”
