---
title: MCP
description: Model Context Protocol, a standard through which agents connect tools and data sources, much like USB for devices
aliases: [Model Context Protocol, MCP server]
---

MCP stands for Model Context Protocol. It is an open standard that defines how an AI system connects to tools and data sources. Think of it like USB: one plug that fits many devices. The standard was published by Anthropic in 2024 and is now supported by Microsoft and other vendors.

Before MCP, the problem was variety. Every AI product needed its own connection to every target system. With MCP, the provider of a system sets up one MCP server, and any AI that speaks the standard can use it. The server describes which tools it offers, such as “search ticket”, “read ticket” or “create ticket”, and what information each one needs. The [agent](./Agent.md) reads this description and then knows how to phrase the call ([tool use](./Tool Use.md)).

In a Microsoft workplace you meet MCP mainly when you build agents. In Copilot Studio an MCP server is one of the types of [tools](./Tools.md): you add a tool, choose Model Context Protocol and connect an existing server through a wizard. From then on, every tool the server publishes is available to your agent, and changes on the server show up automatically. As of December 2026 this requires [generative orchestration](./Generative Orchestration.md), and Copilot Studio supports the tools and resources of a server. The details are under [MCP in Copilot Studio](./MCP in Copilot Studio.md). As a user in Copilot Chat or Teams you do not see MCP at all.

An example: your IT department runs an MCP server for the ticketing system. A colleague adds it to the help desk agent in Copilot Studio. You ask the agent in Teams: “Which open tickets from the purchasing department are older than two weeks?” The agent fetches the list through the server and summarises it.

Connection brings responsibility. An MCP server gives the agent access to data, sometimes with write permissions. Microsoft's advice is to connect only servers you trust: look at the tools the server exposes, know who operates it and review it regularly, because the operator can change the tools. A server from an unknown source can lead to [data leakage](./Datenabfluss.md) or smuggle in hidden instructions. Which servers are allowed should be set by IT as [guardrails](./Guardrails.md), not by each maker.

_Common misconception:_ MCP is not a product and not an AI. Whether an agent works well with the connected system depends on the model, its instructions and the descriptions of the tools.

_In practice:_

> “In Copilot Studio there is a tool type called Model Context Protocol. Do I need that for our ticketing system?”
>
> “If IT runs an MCP server for it, yes. You connect the server once and the agent gets all its tools. Check first which of them can change data.”
