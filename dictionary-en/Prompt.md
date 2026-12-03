---
title: Prompt
description: Your input to the AI, meaning a question, an instruction or material, from which the answer is produced
aliases: [Input, Instruction, Request]
---

A prompt is everything you give the AI in a single step: a question, an instruction, a pasted text, or a combination of these. The word originally means something like “a cue” or “a request”. In Microsoft Copilot Chat, the prompt is simply what you type into the message box and send off. The same goes for Copilot in Word, Outlook or Teams.

The answer can only be as good as the prompt. A [language model](./Sprachmodell.md) does not know the reason behind your question or what you plan to do with the answer. If you write “Make this shorter” without saying what, nothing useful can come of it. If you write “Shorten this email to five sentences and keep the tone friendly” and attach the email, the AI has everything it needs.

A good prompt contains four things. First, the goal: what should exist at the end, a summary, a draft, a list of questions? Second, the [context](./Kontext.md): who is it for, what is it about, what has already happened? Third, the material to work from. Fourth, the [output format](./Ausgabeformat.md): table or running text, how long, which language, which tone. Microsoft teaches these four parts as goal, context, source and expectations, see [prompt structure](./Prompt-Aufbau.md). Not every prompt needs all of them in detail. For a short translation, one sentence is enough. For an audit report or a proposal to a new customer, a paragraph of preparation pays off.

Material belongs directly in the prompt. If you want meeting notes summarised, paste the notes or attach the file. In Copilot Chat you can also type a forward slash (/) and pick a file, and depending on your licence a person, a meeting or an email. Copilot then pulls in the content itself. What Copilot can neither see in the prompt nor find in your work data does not exist for it.

A prompt does not have to be perfect. You can add to it during the conversation and [refine](./Iterieren.md) the answer. For tasks that come up again and again, a [prompt template](./Prompt-Vorlage.md) that you only adapt is worth the effort.

_Common misconception:_ Many people believe a prompt has to be a secret formula or a special command. In fact it is simply a clear work request in full sentences, the kind you would write to a colleague.

_In practice:_

> “Copilot gave me some generic stuff about occupational safety for the customer training. Completely useless.”
>
> “What was in your prompt? If it just says ‘presentation occupational safety’, that is never going to work. Put in which customer, which industry, how many slides, and reference last year's training deck with a slash.”
