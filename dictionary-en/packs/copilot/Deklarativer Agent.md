---
title: Declarative Agent
description: Agent that runs on Copilot's own model and orchestration and is set up only with instructions, knowledge and actions
aliases: [Declarative agents, Copilot Chat agent, Copilot agent, Copilot extension, Deklarativer Agent]
---

A declarative agent is an [agent](./Agent.md) that runs on the model and the orchestration of [Microsoft Copilot](./Microsoft Copilot.md). You build no AI system of your own. You describe what the agent should know, do and avoid, and Copilot handles the rest. That is what “declarative” means: you declare the goal instead of programming the way.

Microsoft sorts agents for Copilot into two kinds: declarative agents and [custom engine agents](./Custom Engine Agent.md), which bring their own orchestration. Every agent you build in the [Agent Builder in Copilot](./Agent Builder in Copilot.md) is a declarative agent.

A few building blocks make up such an agent. [Instructions](./Instructions.md) define who the agent is, how it answers and what it must not do. [Knowledge](./Knowledge.md) names the sources it answers from: SharePoint sites and libraries, OneDrive files, Teams chats, websites or data brought in through [Copilot connectors](./Copilot Connectors.md). Conversation starters show users what they can ask. Actions let the agent do something in another system, through an [API plugin](./API-Plugin.md) or an [MCP](./MCP.md) server. The Agent Builder cannot add such actions. For those you copy the agent to [Copilot Studio](./Copilot Studio.md) or hand it to developers.

The agent runs where Copilot runs: in [Microsoft Copilot Chat](./Microsoft Copilot Chat.md), in Teams, Word, Excel and Outlook. Because it inherits model, security and compliance from Microsoft 365, you host nothing. It only sees data the signed-in user may see anyway.

A note on names, as of December 2026. Microsoft's documentation still says “declarative agent”. Copilot Studio has labelled the same kind of agent “Copilot Chat agent” since late October 2026, and Microsoft announced topics, connected agents and evaluations for them there. Earlier names were “Copilot agent” and “Copilot extension”.

Two limits are worth knowing. A declarative agent is always started by a person in a chat. It cannot react to an incoming email by itself. That takes an [autonomous agent](./Autonomer Agent.md). And it uses the model and the orchestration Microsoft provides. If you need your own control logic or your own model, you need a custom engine agent.

For most needs in a department the declarative route is enough: an agent that explains the travel expense policy, or one that answers questions about a testing standard from the approved library.

_Common misconception:_ A declarative agent is not a stripped-down agent. It uses the same model and the same orchestration as Copilot itself, only with your instructions and your knowledge.

_In practice:_

> “IT says our audit FAQ agent is a declarative agent. Does that mean it is less capable?”
>
> “No. It runs on regular Copilot, just with our instructions and the audit handbook as knowledge. That is why it was ready so quickly. It only gets tight once it has to create something in another system.”
