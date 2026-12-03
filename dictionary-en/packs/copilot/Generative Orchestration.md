---
title: Generative Orchestration
description: Copilot Studio mode in which the agent decides per request which topics, tools, knowledge sources and agents to use
aliases: [Generative orchestration, Classic orchestration, Orchestrator, Planner, Generative mode]
---

Generative orchestration is the mode in [Copilot Studio](./Copilot Studio.md) in which the agent works out for itself how to handle a request. A language model, often called the orchestrator, reads the message and looks at the names and descriptions of all [topics](./Topics.md), [tools](./Tools.md), knowledge sources and other agents. It picks one or several, calls them in sequence, asks the user for anything that is missing and writes the answer from the results. As of December 2026, Microsoft uses both names, generative and classic orchestration. Both belong to the standard [harness](./Harness in Copilot Studio.md); the newer Microsoft Copilot harness always uses its own orchestration and offers no choice.

The counterpart is classic orchestration. There the agent starts the one topic whose trigger phrases most closely match the user's message. Tools run only when a topic calls them. [Knowledge](./Knowledge.md) is used only as a fallback when no topic matches. That is predictable but rigid: what no topic covers, the agent cannot do.

Instead of collecting trigger phrases you write good names and descriptions: what this topic is for, what this tool does, what this source contains. The agent chooses by those, not by your [instructions](./Instructions.md), which set role, tone, limits and procedure. So when the agent ignores a tool, fix its name and description first. “Create IT ticket: use when the user reports a technical problem” gets chosen, “Flow1” does not. The [activity map](./Test Panel und Activity Map.md) shows for every test which parts the agent picked.

New agents use generative orchestration by default. You switch under Settings, Generative AI, Orchestration; admins can turn the mode off for an environment. Many features need it: [event triggers](./Event Trigger.md), web search, the setting “Allow ungrounded responses” and other agents as helpers. If you switch an older agent with many topics, Copilot Studio drafts descriptions from the trigger phrases. Test before you publish.

Known limits, as of December 2026: custom entities do not work as inputs for tools and topics. When two topics fit, the agent does not ask which one you mean but picks one. And it sees only a limited part of the conversation history. For billing, steps on the activity map such as tool calls and topic transitions count as agent actions and cost more Copilot Credits than a classic answer.

_Common misconception:_ Generative orchestration does not make topics redundant. For fixed procedures with mandatory questions a topic remains the right means; the agent only decides when it starts.

_In practice:_

> “Someone asked our agent about a leave request and it started the travel expenses topic. Why?”
>
> “Look at the descriptions of the two topics. With generative orchestration the agent chooses by description, not by trigger phrases. If both just mention ‘requests’, it mixes them up.”
