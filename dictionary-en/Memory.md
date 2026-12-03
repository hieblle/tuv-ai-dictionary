---
title: Memory
description: An AI’s memory across chats, where it stores preferences, projects and facts about you and uses them again later
aliases: [Gedächtnis, Long-term memory, Persistent memory, Personalisation]
---

Memory is an AI’s ability to remember things across individual chats: your role, your preferred tone, ongoing projects, decisions from last week. In the next conversation the AI still knows this without you repeating it.

This is different from the [context window](./Kontextfenster.md) and from the chat history. The context window is the short-term memory within one conversation: everything said in this chat, but nothing beyond it. The history is the list of old chats you can reopen. Memory sits in between: the AI writes selected facts to a store and brings them into a new chat when they are relevant.

In Microsoft Copilot the feature is called Copilot Memory, and you find it in the chat settings under Personalization (as of December 2026). It has three parts, each with its own switch. Saved memories are individual facts that Copilot picks up from your chats or that you ask it to keep. Custom instructions are rules you write once and that apply to every answer, such as “Answer briefly and name the clause of the standard”. Chat history lets Copilot draw on details from earlier conversations. You can view and delete what is stored. Microsoft still labels the feature as a preview. With the add-on licence, Copilot also knows your work environment, meaning your mail, calendar and files, but that is not memory: it is looked up fresh each time, see [grounding](./Grounding.md).

For [agents](./Agent.md), memory is the difference between a new colleague on their first day and one who knows the ropes. Not every agent has it. In Copilot Studio it depends on the experience the agent is built on, and many agents start every conversation from zero. Then the place for lasting knowledge is the agent’s instructions and its knowledge sources.

Data protection: what gets stored is whatever the AI considers worth remembering or whatever you tell it. That can include customer names or health details you mentioned in passing. So check the list regularly. Deleting a chat does not delete the saved memories that came from it. And admins can switch the feature off for the organisation, but according to Microsoft they cannot restrict what kind of information ends up in it. Stored [personal data](./Personenbezogene Daten.md) falls under the [GDPR](./DSGVO und KI.md) like any other.

_Common misconception:_ Memory does not mean the AI knows everything from every chat. It stores only selected facts, and whatever was not stored is gone in the next chat.

_In practice:_

> “Copilot knew on its own today that I need answers in English. How?”
>
> “That is memory. You mentioned it once last week and it remembered. Check the settings under Personalization to see what else is stored.”
