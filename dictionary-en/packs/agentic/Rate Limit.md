---
title: Rate Limit
description: An upper limit on how much you may use in a given period, such as messages, tokens or credits; agents reach it faster
aliases: [Rate limit, Usage limit, Quota, Message limit, Capacity, Fair use limit]
---

A rate limit is an upper limit on how much of an AI service you may use in a given period: messages per day, [tokens](./Token.md) per minute or credits per month. When you reach it, you get a message such as “try again later”.

What gets counted differs from product to product. In Microsoft Copilot Chat, some features are subject to fair use limits that depend on your licence (see [Copilot-Lizenzen](./Copilot-Lizenzen.md)). For agents from Copilot Studio there are three kinds of limits, as of December 2026. Quotas cap the requests per minute and per hour in an environment. When one is reached, the user sees a failure notice. Capacity is the amount of [Copilot Credits](./Copilot Credits.md) your organisation has bought. If it is used up and no pay-as-you-go billing is set up, the agents of that environment are blocked and users read: “This agent is currently unavailable. It has reached its usage limit.” An admin can also set a monthly limit for a single agent. And runtime limits on the Microsoft Copilot harness stop a single turn after 90 minutes or 200 tool calls.

An [agent](./Agent.md) does not make one request but many: every step of its loop is a separate call to the model, and every file it reads counts as input. A task that feels like a single question to you can consist of 30 or 50 requests behind the scenes. A [multi-agent system](./Multi-Agent-System.md) multiplies that again. This is why agents hit a limit you never noticed in the chat.

You notice a limit when the agent stops in the middle of a task, shows an error message or does not answer at all. Check what was completed before you restart the run, otherwise the agent repeats the first steps.

What you can do: combine several small questions into one task instead of sending the agent off ten separate times. Give it the right files directly instead of letting it search, because every search costs requests. And before you publish an agent, agree with your admin on a credit limit. If a team regularly hits limits, that is a signal that capacity or licences no longer match how you work.

_Common misconception:_ A rate limit says nothing about the quality of the model. It is a volume rule set by the provider or by your own admin, not a weakness of the AI.

_In practice:_

> “Our agent in Teams only says it is currently unavailable and has reached its usage limit. Yesterday it worked fine.”
>
> “Then the Copilot Credits of the environment are used up, or the agent has hit its monthly limit. Ask the admin to look at the capacity in the Power Platform admin centre.”
