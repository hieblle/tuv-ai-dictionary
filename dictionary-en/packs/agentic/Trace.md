---
title: Trace
description: The record of an agent's steps that shows which tools it called, what came back and what it did with that
aliases: [Trace, Tracing, Activity log, Observability, Activity map, Activity trace]
---

A trace is the record of the steps an [agent](./Agent.md) took on the way to its result: which tools it called with which inputs, what came back, how it judged that and what it did next. In a chat you check an answer. With an agent, the trace lets you also check the path that led there.

As a user you usually see only the sources under an answer. The full trace is for the person who builds the agent. In Copilot Studio it is called the activity map. While you test an agent on the standard harness, the map shows the plan step by step: which knowledge source the agent searched and with which query, which tool it called with which inputs, how long each step took and where an error occurred. Past runs are on the Activity page, including runs started by a trigger. By default you see only your own conversations there. On the Microsoft Copilot harness the same view is called activity trace (as of December 2026). More under [Test Panel und Activity Map](./Test Panel und Activity Map.md).

The trace helps you in three situations. First, when checking a result: did the agent read the current price list or a version from two years ago? With [tool use](./Tool Use.md), the trace states exactly which source was used. Second, when finding faults: if an agent regularly returns wrong figures, the trace shows whether it picks the wrong source, misreads the right one, or reads correctly and calculates wrongly. Third, for security: during a [prompt injection](./Prompt Injection.md), the agent suddenly does something that was not part of the task, such as sending an email to an outside address. In the trace that step stands out, in the final result it often does not.

For organisations, the trace is also part of AI governance. Anyone who later has to explain why an agent sent a reminder or rejected an application needs the record. For high-risk uses, the [EU AI Act](./EU AI Act.md) as a rule requires automatic logging. Have it checked whether that applies to your case. Also clarify how long traces are kept and who may view them, because they often contain the same confidential data as the task itself.

You do not have to read every trace, but when a result surprises you, look there first.

_Common misconception:_ A trace shows what the agent did, not whether it was right. Checking is still your job.

_In practice:_

> “The agent says the calibration certificate is valid until March. Where did it get that from?”
>
> “Open the activity map for that answer. The knowledge step shows the search query and the file it used. If it is last year's list, you know where the error comes from.”
