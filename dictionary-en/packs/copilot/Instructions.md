---
title: Instructions
description: The instruction text of an agent in Copilot Studio that sets its role, limits, answer format and procedure
aliases: [Agent instructions, Anweisungen]
---

Instructions are the text in which you tell an agent in [Copilot Studio](./Copilot Studio.md) who it is, what it should do and what it should not do. Technically this is the agent's [system prompt](./Systemprompt.md): it is placed in front of every request, invisibly to the user. You find the field on the agent's Overview page under “Instructions”. It holds up to 8,000 characters.

With [generative orchestration](./Generative Orchestration.md), the agent uses the instructions for three things: deciding which [tools](./Tools.md), [topics](./Topics.md) and [knowledge](./Knowledge.md) sources to call, filling the inputs of a tool, and writing the answer. The orchestrator picks tools, topics and sources first of all by their names and descriptions. A tool called “Create IT ticket”, described as “Use when the user reports a technical problem”, gets chosen. “Flow1” does not. So fix names and descriptions first, and use the instructions for cases that are ambiguous or need a fixed order.

Microsoft's guidance suggests three short parts, written as Markdown sections: constraints (what the agent answers and what it declines), response format (length, structure, what must always be included) and guidance (which source or tool to use when). If you type a slash “/” in the field, you pick a tool, topic, knowledge source, other agent, variable or Power Fx formula from a menu instead of typing its name freely. An agent cannot follow an instruction about a tool or source it does not have, and it will not tell you so.

Some things cannot be steered here. Microsoft advises against instructions that change how citations are shown, because the agent may then discard valid answers. Search behaviour and the fallback message are out of reach too: you change that text in the Fallback system topic. And instructions are no security measure. “Do not give out salary data” is a request to the model, not an access control, and it offers only limited protection against [prompt injection](./Prompt Injection.md). Whatever the agent should not see must not be in its knowledge sources.

Add one rule at a time and repeat the same questions in the [test panel](./Test Panel und Activity Map.md) after each change. Triggers and prompts have instruction fields of their own, see [event trigger](./Event Trigger.md) and [prompt tool](./Prompt Tool.md). All of this describes the standard [harness](./Harness in Copilot Studio.md), as of December 2026.

_Common misconception:_ Longer instructions are not automatically better. Microsoft recommends keeping them as short and simple as possible, because contradictory rules make the agent less predictable.

_In practice:_

> “The agent makes up answers when the audit checklist says nothing. Can I forbid that in the instructions?”
>
> “A sentence helps, but the switch is in the settings: turn off ‘Allow ungrounded responses’ under Generative AI. Then put the contact person into the Fallback topic and test with your standard questions.”
