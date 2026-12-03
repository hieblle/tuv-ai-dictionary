---
title: Shadow AI
description: The use of private or unapproved AI tools at work, usually without the organisation’s knowledge
aliases: [Schatten-KI, Shadow IT]
---

Shadow AI is the use of AI tools at work that the organisation has not approved and often does not even know about. Typical cases are a private AI assistant on the work phone, a free translation site or a browser extension that summarises emails.

In your organisation the line is easy to draw. Only the Microsoft tools are approved: Microsoft [Copilot](./Copilot.md) in chat and in the Microsoft 365 apps, [Agent Builder](./Agent Builder.md), Copilot Studio and Power Automate, each with your work account. Everything else is shadow AI as soon as you use it for work. That includes assistants many people know and like from private use, such as ChatGPT, Claude or Gemini. It also includes Copilot itself when you are signed in with a private Microsoft account, and AI note-takers or plugins that you add on your own.

Why so strict? The risk lies less in the tool than in the data and the contract. With a private account there is no contract between your organisation and the provider, no commitment to keep inputs out of [training](./Training.md) and no control over storage and deletion. Customer documents, audit findings or draft reports in such a tool are [data leakage](./Datenabfluss.md) that nobody notices. And nobody can reconstruct later what went where. With the work account, Copilot runs under your organisation’s contract with Microsoft. In Copilot Chat, a green shield at the top of the window shows that this protection is active (as of December 2026).

Shadow AI arises because the tools are useful and the barrier is low. Someone who planned a trip with a private assistant in the evening reaches for it the next morning for the minutes.

The approved route: try the task in Copilot Chat first. If Copilot cannot do it, tell your AI ambassador or IT what is missing. Often an agent or a flow closes the gap. The [AI usage policy](./KI-Richtlinie.md) says what is allowed. If you have already used a private account for work, say so openly, so that the damage can be assessed. Many organisations also use technical controls that warn or block you when you paste work content into an external AI site.

_Common misconception:_ “It is only shadow AI if I enter secret data.” What counts is the tool, not the content. An unapproved assistant stays unapproved even for a harmless text.

_In practice:_

> “I use my private ChatGPT for the report texts, it’s faster than anything we have here.”
>
> “That is shadow AI, even if the result is good. Only the Microsoft tools are approved here. Show me the prompt and we will try it in Copilot Chat with your work account. If something is missing, I will take it to IT.”
