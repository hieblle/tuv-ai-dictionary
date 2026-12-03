---
title: API Plugin
description: Action for a declarative agent that calls the REST API of an external system, described in OpenAPI, so the agent can act there
aliases: [API plugins, Plugin, Actions, Custom actions, Plugin actions, Message extension plugin]
---

An API plugin connects a [declarative agent](./Deklarativer Agent.md) to an external system so the agent can act there, not just look things up. The basis is an API (programming interface) of that system and a description of it in the OpenAPI format, which tells the agent which functions exist and what input they need.

An example: your organisation's ticket system has a function “create ticket” that expects title, description and priority. The API plugin brings that function into the agent. When a colleague writes “Create a ticket, the printer on the third floor isn't printing”, the model sees that the function fits, fills in the fields and calls it. That is [tool use](./Tool Use.md).

As of December 2026 Microsoft documents API plugins together with MCP plugins, as the two kinds of custom actions for declarative agents. An MCP plugin does the same job through an [MCP](./MCP.md) server, which publishes its tools itself, so the agent sees the current list.

The word “plugin” needs care. From 2023 to 2025 almost every Copilot extension was called a plugin. Then Microsoft spoke of “actions”. Since 2026 “plugin” mainly means an installable package that can bundle skills, connectors, MCP servers and agents, and that you find in the plugin store of the Copilot app. An API plugin is not such a package. It is one action inside one agent. When someone says “plugin”, ask what they mean.

For you as a maker this is mostly background. The [Agent Builder in Copilot](./Agent Builder in Copilot.md) cannot add actions to external systems. API and MCP plugins are built by developers. In [Copilot Studio](./Copilot Studio.md) you reach the same goal with [tools](./Tools.md): a connector action, an MCP server or a REST API tool, the last one in preview.

Two points are delicate. First, sign-in: the plugin has to identify itself to the target system, ideally on behalf of the user, so the agent cannot do more than the person in the chat. Second, safety: Copilot asks before it sends data to a plugin for the first time, and by default it asks again before a call that changes data. Developers can change these defaults. Whatever the API returns also lands in the model's context, and injected text in a record can lead to a [prompt injection](./Prompt Injection.md).

_Common misconception:_ An API plugin is not a [Copilot connector](./Copilot Connectors.md). A synced connector brings content into the index to look up. The plugin calls functions in the system directly.

_In practice:_

> “Our agent knows the tickets but can't create one. Why is that?”
>
> “Reading goes through the connector. Creating needs an action: an API or MCP plugin from the developers, or we rebuild the agent in Copilot Studio and add the ticket system as a tool.”
