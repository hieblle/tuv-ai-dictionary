---
title: Compaction
description: The harness summarises the history when the context window fills up, and the agent carries on with the short version
aliases: [Compaction, Context compaction, Context compression, Conversation history limit]
---

Compaction means that the [harness](./Harness.md) summarises an agent's history so far when the [context window](./Kontextfenster.md) fills up. The [agent](./Agent.md) then continues with the short version instead of the full history. This often happens in the middle of a task and without you triggering it.

The reason: an agent runs longer than a chat. Every tool call, every file it reads and every intermediate result ends up in the context. In a task with 40 steps, the window eventually fills up. Instead of stopping, the harness has the model summarise the history: what the task was, what is done, what is still open. The summary replaces the old history and there is room again. The term comes from coding agents, whose runs can last for hours.

Not every harness summarises. Some simply cut. For Copilot Studio, Microsoft documents this second way as of December 2026: an agent on the Microsoft Copilot harness keeps the last 100 messages of a conversation and drops the oldest. An agent on the standard harness with [generative orchestration](./Generative Orchestration.md) sees only the recent part of the conversation, and Microsoft gives no figure for how much. For you the effect is the same as with compaction, only harder: what was cut is not shortened but gone.

In both cases details get lost. A rule from your second message, such as “all amounts in euros without decimals”, may no longer be there. You know the symptom from [context loss](./Kontextverlust.md): the agent suddenly changes the format, switches the form of address, asks a question that was answered long ago or starts a finished step again. The tricky part: you still see the full conversation on your screen, even though the agent only knows part of it.

What you do about it: put important rules where they survive. In Copilot Studio that is the agent's [instructions](./Instructions.md), which apply to every turn, or a knowledge source the agent can read again, not a message in the chat. An agent with [memory](./Memory.md) can also keep facts beyond one conversation. Cut large tasks into smaller runs, each with a fresh conversation and a clear goal. And after a long run, check the result against the rules from the beginning.

_Common misconception:_ Compaction is not a bug but a workaround so the agent can keep working at all. The problem is not that it happens, but that the rules only lived in the history.

_In practice:_

> “The agent listed the first twenty invoices neatly in euros, and from the twenty-first it suddenly used cents and switched to English.”
>
> “The start of the conversation was compacted or cut, and your format rule went with it. Put the format in the agent's instructions, not in the chat.”
