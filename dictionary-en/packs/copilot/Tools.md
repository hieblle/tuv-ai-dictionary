---
title: Tools
description: Building blocks in Copilot Studio that let an agent act in other systems, such as connectors, agent flows, prompts and MCP servers
aliases: [Actions, Plugin actions, Add a tool, Tool nodes, Werkzeuge]
---

Tools are the building blocks in [Copilot Studio](./Copilot Studio.md) that let an [agent](./Agent.md) do more than answer: look up data, create a record, send an email, start a process. The general principle is described under [tool use](./Tool Use.md).

On an agent's Tools page you select “Add a tool”. As of December 2026, Microsoft lists seven types: a prebuilt [Power Platform connector](./Power Platform Connectors.md) with actions such as “Send an email (V2)”, a custom connector, an [agent flow](./Agent Flows.md) for several steps in a fixed order, a [prompt](./Prompt Tool.md) for a repeatable text task, a REST API, an MCP server (see [MCP in Copilot Studio](./MCP in Copilot Studio.md)) and [computer use](./Computer Use in Copilot Studio.md). In the same dialog you pick an existing tool or create a new one.

Each tool has a configuration page. Under Details you give it a name and a description. The description matters: under [generative orchestration](./Generative Orchestration.md) the agent decides from name, description and conversation whether to call the tool. “Helps with orders” leads to wrong calls. Better: “Creates a purchase requisition. Not for status queries.” “Allow agent to decide dynamically when to use the tool” lets the agent pick the tool on its own; without it, only a [topic](./Topics.md) calls the tool. “Ask the end user before running” asks for confirmation first and is off by default. Turn it on for anything that sends or changes something; it is your [approval](./Freigabe.md) step. And under authentication you choose whether the tool runs with the end user's credentials, which is the default, or with yours as the maker.

Inputs are filled by the model from the conversation by default, and the agent asks for what is missing. Under Completion you set what happens afterwards: the agent uses the result in its own answer, writes a response with generative AI, or sends fixed wording or an adaptive card.

Limits: an agent can have up to 128 tools, but Microsoft recommends 25 to 30, because the choice gets less accurate with more. Tools blocked by a data policy appear unavailable, and an information icon names the policy.

Older material calls tools “actions” or “plugins”. As of December 2026, “plugin” means something else at Microsoft: a package of skills, tools and agents that admins make available in Microsoft Copilot.

_Common misconception:_ A tool is not access to everything in a system. It is one specific capability, such as “send email”, with exactly the permissions of the connection behind it.

_In practice:_

> “I added ‘Send an email’ as a tool, but the agent never uses it.”
>
> “Rename it to what it does, for example ‘Send draft to lead auditor’, and describe when to use it. The agent chooses by name and description. And switch on the confirmation before it sends.”
