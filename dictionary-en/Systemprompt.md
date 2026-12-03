---
title: System Prompt
description: Standing instructions the AI reads before every answer, in Copilot your custom instructions or the instructions of an agent
aliases: [Systemprompt, Custom instructions, Instructions, Agent instructions]
---

A system prompt is a text with standing instructions that the AI reads in the background before every answer. It applies to the whole conversation, and you do not see it in the chat. It defines how the assistant behaves, what it should not do and how it sounds.

The system prompt has layers. The foundation is written by the provider, in the case of Copilot by Microsoft. You cannot read or change it. On top of it come parts you can shape, in three places.

The first is custom instructions in Copilot Chat. Open Settings and more, then Chat settings, then Personalization, and you find the Custom instructions tile. There you write sentences such as “Answer in English”, “I audit management systems, so explain IT terms briefly” or “Use bullet points for meeting summaries”. Copilot applies them in every new chat. As of December 2026 Microsoft still describes personalization as a preview, and your administrator can switch it off for the whole organisation.

The second place is the instructions of an [agent](./Agent.md) in [Agent Builder](./Agent Builder.md). If you describe the agent in plain language, Copilot writes the instructions for you, and you can edit them on the Configure tab. The third place is the Instructions section on the Overview page of an agent in Copilot Studio. In both tools the instructions may be up to 8,000 characters long, and far fewer are usually enough. They are the system prompt of that agent: who it is for, what it may and may not answer, what an answer looks like. Everyone who uses the agent gets them, so they deserve more care than a single [prompt](./Prompt.md).

Standing instructions save work because you do not have to type the same [context](./Kontext.md) into every chat. For recurring tasks with lots of detail, a [prompt template](./Prompt-Vorlage.md) is often the better choice, because it only kicks in when you need it.

A system prompt is not a law. The model follows it most of the time, but not always, especially when the chat gets long or a prompt asks for something different. If an instruction is ignored, repeat it in the chat. And do not rely on instructions alone to keep an agent away from sensitive data. That is the job of permissions and [guardrails](./Guardrails.md).

_Common misconception:_ Many people think a system prompt is something only developers write. In fact, three sentences in your custom instructions or four lines of instructions for an agent are a system prompt.

_In practice:_

> “I have to tell Copilot every single time to answer briefly and in English. Annoying.”
>
> “Put that into your custom instructions, under Chat settings and Personalization. Then it applies in every new chat.”
