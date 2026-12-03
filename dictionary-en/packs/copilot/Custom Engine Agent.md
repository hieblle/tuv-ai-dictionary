---
title: Custom Engine Agent
description: Agent with its own orchestration instead of Copilot's, built in Copilot Studio or in code, that can still appear in Copilot and Teams
aliases: [Custom engine agents, Custom-Engine-Agent]
---

A custom engine agent is an [agent](./Agent.md) that brings its own engine: its own orchestration, the part that decides which source and which tool comes next, and often its own model. In Copilot and Teams it can look like any other agent, but Copilot does not steer it.

The counterpart is the [declarative agent](./Deklarativer Agent.md), which uses the model and the orchestrator of [Microsoft Copilot](./Microsoft Copilot.md). Microsoft works with exactly this pair: declarative agents come from the Agent Builder, custom engine agents from Copilot Studio or from developers.

There are two ways to build one. The low-code way is [Copilot Studio](./Copilot Studio.md). An agent you build there runs on Copilot Studio's orchestration, and from Copilot's point of view it is a custom engine agent. Microsoft hosts the platform, and you configure knowledge, [tools](./Tools.md) and topics. The exception are “Copilot Chat agents”, which Copilot Studio builds as declarative agents. The pro-code way is for developers. They use the Microsoft 365 Agents SDK, the Teams SDK or [Microsoft Foundry](./Microsoft Foundry.md), choose any model, write the orchestration in code and host the agent themselves, usually in Azure.

Custom engine agents can do things a declarative agent cannot. They can start work without a user message, for example through an [event trigger](./Event Trigger.md), and send messages proactively. They can serve a whole team in a Teams channel or meeting. They can run outside Microsoft 365, for instance on a website. And you decide how much the agent may decide alone, its [level of autonomy](./Autonomiegrad.md).

The price is responsibility. A declarative agent inherits security, compliance and the rules for responsible AI from Microsoft 365. With a custom engine agent, whoever builds and runs it has to ensure them. In Copilot Studio the platform covers a good part, and your admins set limits with environments and data policies. With a coded agent, hosting, [guardrails](./Guardrails.md) and updates are entirely yours. Billing differs too: Copilot Studio agents consume [Copilot Credits](./Copilot Credits.md) unless a Microsoft 365 Copilot licence covers the user, and coded agents add hosting costs.

So pick the simplest thing that works: Agent Builder first, Copilot Studio when the agent must act or start on its own, a developer project only when the platform is in the way.

_Common misconception:_ “Custom” does not mean “better”. For lookup agents over a few documents a declarative agent is built faster and secured out of the box.

_In practice:_

> “Our vendor wants to build the inspection report agent as a custom engine agent in Foundry. Why not just use Copilot Studio?”
>
> “Ask what forces that. If it needs its own fine-tuned model or a customer login, fine. If not, a Copilot Studio agent is a custom engine agent too, and we can maintain it ourselves.”
