---
title: Output Format
description: Telling the AI what the result should look like, such as table, list, email, length, language or tone
aliases: [Ausgabeformat, Format, Response format, Expectations]
---

The output format is the form in which the AI should deliver its result. Table or running text, bullet points or full sentences, three sentences or a page, email or memo, German or English, formal or casual. If you do not say, the AI decides for itself, and its default choice is often longer and more general than you need. In the frame Microsoft teaches for Copilot prompts, this part is called expectations.

The format belongs in the [prompt](./Prompt.md), ideally as a separate sentence at the end. “Answer as a table with the columns supplier, price, delivery time.” “Write an email of at most 120 words, subject line included.” “Summarise the minutes in five bullet points, each no longer than one line.” The model usually follows this precisely, because format instructions are unambiguous. It is less precise with length: “about 100 words” is more likely to be respected than an exact number.

The format also controls what you can do with the result afterwards. A table can be copied into Excel. A finished email with a subject line can be pasted into Outlook. In Copilot Chat you can also ask for the file itself, for example “put it in a Word document” or “create an Excel spreadsheet from it”. If you say up front what the result is for, you save yourself the rebuilding afterwards. “I am putting this on a PowerPoint slide, so at most five bullet points of eight words each” produces something that fits on the slide.

Tone is part of the format. “Factual”, “friendly but firm”, “for colleagues without prior knowledge”, instructions like these work. Where words are not enough, [few-shot prompting](./Few-Shot Prompting.md) helps: a sample text shows the tone more precisely than any description. And if the result still misses the form, you say so in the next step and have it [refined](./Iterieren.md).

For tasks that come up often, it is worth writing the format down once, in a [prompt template](./Prompt-Vorlage.md) or in the [system prompt](./Systemprompt.md). If you build an agent, the response format is a fixed part of its instructions, for example finding, evidence, clause, severity, recommended action. Then the whole team gets minutes, findings or status reports in the same structure.

_Common misconception:_ Many people accept the first form the AI chooses and then rebuild it themselves. One sentence about the format in the prompt saves exactly that work.

_In practice:_

> “Copilot always gives me a huge wall of text for the supplier overview. But I need it for Excel.”
>
> “Then tell it the output format. Add: as a table, columns name, price, delivery time, rating. Or ask it to create the Excel file straight away.”
