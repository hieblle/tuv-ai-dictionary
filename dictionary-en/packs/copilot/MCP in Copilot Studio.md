---
title: MCP in Copilot Studio
description: Tool type in Copilot Studio that connects an agent to every tool an MCP server offers in one step
aliases: [Model Context Protocol in Copilot Studio, MCP server, MCP connector, MCP tool, MCP onboarding wizard]
---

MCP in Copilot Studio is a tool type that connects your agent to an MCP server. The [Model Context Protocol](./MCP.md) is an open standard that lets agents discover and call the tools and data sources of another system. In Copilot Studio you add the server once as a [tool](./Tools.md), and every tool it offers becomes available to the agent.

The difference from a single tool built on [Power Platform connectors](./Power Platform Connectors.md) is scale and upkeep. A connector tool is one action, such as “create ticket”. An MCP server usually brings a whole bundle: search tickets, create, comment, close. Copilot Studio reads that list from the server and updates it when the operator changes something. MCP tools and MCP resources are supported, meaning functions and data content. MCP prompts, the server's ready-made prompt templates, are not.

You connect a server on the Tools page: Add a tool, New tool, Model Context Protocol. A wizard asks for a name, a description, the server address and the sign-in method (none, API key or OAuth 2.0). All tools of the server are switched on at first. Turn off “Allow all” to keep only the ones the agent needs. MCP requires [generative orchestration](./Generative Orchestration.md), because the agent decides from the descriptions which tool to call and when.

The connection runs on the connector infrastructure, so the same data policies ([DLP](./DLP.md)) apply: admins can allow or block an MCP server like any other connector. Every call uses the credentials of the maker or of the individual user (see [Authentication](./Authentication.md)).

Where do servers come from? Microsoft ships some of its own, for example for Dataverse. Software vendors and your own IT can provide more. Vendors can submit a server to Microsoft for certification, a programme that started in July 2026 and is still in preview as of December 2026. Either way, connect only servers you trust: check who operates them and which tools they expose, because changes on the server reach your agent automatically.

One pitfall: a server adds many tools at once. Use the [activity map](./Test Panel und Activity Map.md) to check which tools the agent really calls, and for tools that change data switch on “Ask the end user before running”, which is an [approval](./Freigabe.md) by the user.

_Common misconception:_ MCP is not a Microsoft product and not a replacement for connectors. It is a standard that sits alongside Power Platform connectors, and both live side by side in Copilot Studio.

_In practice:_

> “Our lab information system now has an MCP server. Do I still have to build a separate tool for every action?”
>
> “No. Add the server once and the agent knows every action in it. Switch off the ones it should not use, then check the activity map.”
