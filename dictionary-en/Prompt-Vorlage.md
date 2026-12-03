---
title: Prompt Template
description: A reusable prompt for a recurring task that the team only has to fill in
aliases: [Prompt-Vorlage, Saved prompt]
---

A prompt template is a ready-made [prompt](./Prompt.md) for a task that comes up regularly. Instead of working out each time how to explain the meeting minutes, the quote email or the course description to the AI, you take the template, insert the current details and send it. The template contains everything that has proven to work: goal, context, [persona](./Persona.md), [output format](./Ausgabeformat.md) and often an example.

This is what a template looks like. It has fixed parts and gaps. “Create meeting minutes from the following transcript for the management team. Structure: participants, decisions, open items with owner and deadline. Factual, no filler words, one page at most. Transcript: [insert here].” You fill the gap at the end, the rest stays as it is. Someone using the template for the first time gets the same result as the colleague who wrote it.

The benefit for teams is twofold. First, time: the groundwork from many rounds of [iterating](./Iterieren.md) goes into the template once and does not have to be repeated. Second, consistency: minutes from sales then look like minutes from purchasing, no matter who produced them.

Templates need a home. Copilot offers one. Once a prompt has run in Copilot Chat, you can save it. It then appears among your prompts in the Copilot Prompt Gallery, which you open below the message box. From there you can, depending on your licence, share it with a team in Microsoft Teams or copy a link to it. As of December 2026, parts of the product and of the Microsoft help pages call the gallery Prompt Lab. A collection that is looked after for a whole team is a [prompt library](./Prompt-Bibliothek.md). And when the fixed part of a template grows long or always needs the same documents, the next step is an agent in [Agent Builder](./Agent Builder.md): its instructions hold the fixed part, and the user only supplies what changes.

A good template grows out of practice. Take a prompt that produced a good result after three rounds, replace the task-specific parts with gaps, and let a colleague test it. If they can work with it without any explanation, the template is done. Collecting such templates and passing them on is a typical task of AI ambassadors.

_Common misconception:_ “A template has to be written by experts.” Good templates come from the people who do the task every day, because they know what matters.

_In practice:_

> “Our status reports look different every week, depending on who made them with Copilot.”
>
> “Then let’s build a prompt template. Word it properly once, save it in Copilot and share it with our team. Then everyone uses the same one and it looks the same every week.”
