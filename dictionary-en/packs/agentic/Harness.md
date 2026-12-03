---
title: Harness
description: The software around the language model that turns the model into an agent, with system prompt, tools and loop
aliases: [Harness, Agent harness, Agent runtime]
---

A harness is the software around the language model that turns the model into an [agent](./Agent.md). The model itself can only read text and write text. Everything else an agent needs comes from the harness: the system prompt, the tools, the handling of context, the approvals and the loop that keeps the whole thing running.

Think of it as the relationship between a skilled employee and their workplace. The [language model](./Sprachmodell.md) is the employee who thinks and writes. The harness is the workplace: the job description ([system prompt](./Systemprompt.md)), access to programs and data ([tool use](./Tool Use.md)), the rule for when an action needs an [approval](./Freigabe.md) first, and the routine that decides after each step what happens next. The harness calls the model, carries out what the model proposes and shows the model the result. Then the cycle starts again until the task is done.

This explains why the same model performs differently in different products. Microsoft Copilot Chat, an agent from the Agent Builder and an agent from Copilot Studio can run on the same model and still behave differently, because the harness provides other tools, other instructions and other limits. If you want to improve an agent, you usually work on the harness, not the model: better instructions, more suitable tools, stricter approvals.

In [Copilot Studio](./Copilot Studio.md) the word appears in the product itself. As of December 2026, Microsoft names three harnesses. The standard harness follows the topics and rules you define and suits predictable, rule-based agents. The Microsoft Copilot harness, which older material still calls the GitHub Copilot harness, takes a goal, breaks it into steps and tries another route when a step fails. It works with files, supports [skills](./Skill.md) and memory and runs each task in a [sandbox](./Sandbox.md). The Customer Conversation harness is built for customer conversations over chat and phone. The choice decides which features you get and how usage is billed, and an agent built on the Microsoft Copilot harness cannot be moved back to the standard harness. The details are under [Harness in Copilot Studio](./Harness in Copilot Studio.md). You choose the model separately.

What happens to a long conversation is also the harness's job. Whether old messages are summarised ([compaction](./Compaction.md)) or simply dropped is decided by the harness, not by the model.

_Common misconception:_ When an agent performs poorly, the model is rarely the reason. Usually the harness lacks the right tools or clear instructions.

_In practice:_

> “Copilot Studio offers several harnesses for my new agent. What is that?”
>
> “The basic setup around the model: tools, rules, the loop. For a lookup agent with clear rules the standard harness is enough. The Microsoft Copilot harness is for long, multi-step tasks, and there even testing can use up Copilot Credits.”
