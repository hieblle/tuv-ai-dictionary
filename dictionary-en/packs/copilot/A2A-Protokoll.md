---
title: A2A Protocol
description: Open standard through which a Copilot Studio agent hands tasks to external agents on other platforms
aliases: [Agent2Agent, Agent-to-agent protocol, A2A agent, A2A, A2A client channel]
---

The A2A protocol (Agent2Agent) is an open standard for how one agent talks to another. It defines how an agent sends a task and how the other accepts it, asks back and delivers the result. Google started the standard; today it is maintained by the Linux Foundation. In Copilot Studio you use it to attach an agent on another platform as a [connected agent](./Child Agents und Connected Agents.md).

[MCP](./MCP.md) connects an agent to tools: query a database, create a ticket, read a file. A2A connects an agent to another agent that thinks, plans and uses tools of its own. With MCP your agent receives a list of functions, with A2A a counterpart it can hand a whole task to. Microsoft sums up the choice like this: for an API use a custom connector, for tools use an MCP server, for an external agent use A2A.

Every A2A agent publishes an agent card, a small file at a fixed address that states what the agent can do. In Copilot Studio you go to Agents, choose “Add agent” and then “A2A agent”, enter the agent's endpoint address and set the sign-in: none, an API key or OAuth 2.0. Copilot Studio reads name and description from the card. The connection runs on the connector infrastructure, so data policies apply. With every request Copilot Studio sends a context ID and the chat history so far, so the external agent can follow the conversation. The result comes back to your main agent as a [handoff](./Handoff.md).

This direction, Copilot Studio as the agent that asks, has been generally available on the standard harness since April 2026. The opposite direction is new: as of December 2026, agents on the newer Microsoft Copilot harness can be offered to outside callers through an “A2A client” channel. That is a preview, visible only in environments with early release features. Agents built in [Microsoft Foundry](./Microsoft Foundry.md) can offer an A2A endpoint as well.

For your organisation this means: before connecting, check who owns the external agent, what data you send it and which [agent identity](./Agent-Identität.md) it acts under. The chat history travels with the task, and the external agent works outside your control. Microsoft states that the responsibility for a connected external agent lies with you.

_Common misconception:_ A2A does not replace MCP and MCP does not replace A2A. The two standards solve different problems and are often used together.

_In practice:_

> “Our calibration lab partner offers its scheduling agent over A2A. Is that the same as an MCP server?”
>
> “No. Over MCP you would get its functions; over A2A you hand it the whole question and it answers like a colleague. But first clarify with IT which data may leave the house.”
