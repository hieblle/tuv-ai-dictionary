---
title: Copilot Memory
description: Personalisation in Microsoft Copilot through saved memories, chat history, work insights and custom instructions across chats
aliases: [Memory in Copilot, Memory in Work IQ, Copilot personalization and memory, Saved memories, Custom instructions, Enhanced personalization]
---

Copilot Memory is the personalisation feature in [Microsoft Copilot](./Microsoft Copilot.md). Copilot remembers things about you that apply beyond a single chat: your role, your preferred language, how you like your summaries. In the next conversation it uses them without you repeating yourself. The general principle is described under [memory](./Memory.md). Microsoft's help pages also call the feature “memory in Work IQ”.

Personalisation has several parts. Saved memories are individual facts. Copilot suggests saving something that seems important, or you say it outright: “Remember that I audit management systems and need findings with the clause number.” A notice “Memory updated” confirms it. Custom instructions are rules for every answer, such as “Answer briefly and in German”. From your chat history Copilot infers what matters to you. Work insights come from your work content, for example your writing style in emails. Ask “What do you know about me?” to see a summary.

You manage all of this in the Copilot app under Settings and more, then Chat settings, then Personalization. There you view and delete saved memories or switch the parts off. Deleting a chat does not delete the memories that came from it. A temporary chat neither uses nor updates memory, but your organisation's retention rules can still apply to it.

According to Microsoft, memories are stored in a hidden folder of your Exchange mailbox, so inside your organisation's Microsoft 365. Admins control the feature through the setting Enhanced personalization. It is on by default. If it is off, you cannot turn memory on. As of December 2026 Microsoft's admin documentation still lists personalisation and memory as a preview. It is available in [Microsoft Copilot Chat](./Microsoft Copilot Chat.md) with and without the paid licence.

Day to day, memory saves repetition. But it also collects what you mention in passing: customer names, a sick note, a conflict in the team. Look at the list regularly and delete what does not belong there ([personal data](./Personenbezogene Daten.md)).

One compliance detail: according to Microsoft, the usual retention policies do not apply to memories, and memory actions create no audit log entries. Admins can still find and delete saved memories through eDiscovery. Whoever is responsible for data protection should know this.

_Common misconception:_ Memory is not grounding. What Copilot finds in your mailbox and files comes fresh from [Microsoft Graph](./Microsoft Graph.md) each time. Memory holds only selected facts about you and your preferences.

_In practice:_

> “Copilot suddenly writes my email drafts in English, and I never asked for that.”
>
> “Check Personalization in the chat settings. It probably saved something from an English project. Delete that memory, or write in your custom instructions that emails should be in German.”
