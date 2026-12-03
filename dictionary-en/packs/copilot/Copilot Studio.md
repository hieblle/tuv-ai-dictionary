---
title: Copilot Studio
description: Microsoft's low-code tool for building, testing and publishing agents and workflows, formerly called Power Virtual Agents
aliases: [Microsoft Copilot Studio, Power Virtual Agents, PVA]
---

Copilot Studio is Microsoft's tool for building [agents](./Agent.md) that do more than answer questions. You work in a graphical interface at copilotstudio.microsoft.com, mostly without code, and define what the agent knows, what it may do, how it behaves and where people reach it. Until 2023 the product was called Power Virtual Agents.

An agent is made of a few building blocks. [Instructions](./Instructions.md) describe its job in plain language. [Knowledge](./Knowledge.md) is the set of sources it answers from: SharePoint, files, websites, connected business systems. [Tools](./Tools.md) are what it acts with: look up a record, create a ticket, send an email, start an [agent flow](./Agent Flows.md). A [trigger](./Trigger.md) lets it start on its own, for example when an email arrives. [Topics](./Topics.md) are scripted conversation paths for the few cases that must always run the same way. And [channels](./Channels.md) are the places where the finished agent runs: Teams and Microsoft Copilot, SharePoint, a website.

The day-to-day flow: create the agent, write the instructions, add knowledge and tools, test in the test panel, publish and connect a channel.

As of December 2026, everything you build runs on one of three runtimes, called harnesses ([harness in Copilot Studio](./Harness in Copilot Studio.md)). The standard harness is the established way with topics, triggers and agent flows. The Microsoft Copilot harness is the newer one for long, multi-step tasks with files. Older material also calls it the GitHub Copilot harness. The Customer Conversation harness is meant for customer service by chat and phone. The choice matters for cost: on the Microsoft Copilot harness, building and testing already consume [Copilot Credits](./Copilot Credits.md). To work on the standard harness, switch off “New experience” in the interface.

The [Agent Builder in Copilot](./Agent Builder in Copilot.md) is enough for question-and-answer agents for you and your team. You use Copilot Studio when the agent should act in other systems, serve a department or customers, start on its own, or needs a controlled path from test to production.

Licensing: with the paid Copilot licence you can build in Copilot Studio. For licensed users, agents on the standard harness are included in Copilot Chat, Teams and SharePoint. Everything else is billed in Copilot Credits. With a trial licence you can build and test, not publish.

_Common misconception:_ “No code” does not mean “no effort”. An agent with tools needs clear requirements, tests with real cases, permissions and someone responsible for running it, like any other software.

_In practice:_

> “Why should our certificate agent be built in Copilot Studio and not in the Agent Builder?”
>
> “Because it should look up the certificate status in our system and create a task when one expires. That needs tools and a trigger, and those only exist in Copilot Studio.”
