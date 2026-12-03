---
title: Connector
description: A link between the AI and systems such as a CRM, a ticket tool or a database through which it can read and sometimes change data
aliases: [Plugin, Integration, Connectors, Copilot connector, Power Platform connector]
---

A connector links the AI to a system where your data lives: the CRM, the ticket tool, the document management system, a database, the wiki. Without a connector, the AI only knows what you type or upload, plus whatever its own product reaches anyway. With a connector it can look things up there itself.

The connector sends a query to the other system and passes the answer back. If you ask Copilot “Which open tickets does customer Huber have?”, a connector to ServiceNow or Jira fetches the list and the AI turns it into an answer.

In the Microsoft world you meet two families with similar names (as of December 2026). Copilot connectors bring outside content into Microsoft Copilot. Some copy the content into the Microsoft 365 search index, others query the source live through an open standard called MCP. An admin enables them; you then find the content in Copilot Chat, in Researcher and as knowledge for agents. Power Platform connectors are the building blocks in Copilot Studio and Power Automate. They offer actions such as “send an email” or “create an item”, which an agent uses as tools. If you build agents, you mostly work with this second family.

What the AI can then see depends on which systems are connected and which permissions you have in them. As a rule, the connector works with your user account. So the AI sees the customer file you could open yourself, and not the payroll. In Copilot Studio there is one more thing to watch: a tool can run with the maker’s credentials instead of the user’s, and then everyone who uses the agent reaches what the maker reaches.

Connectors that write are the step from looking things up to acting, see [approval](./Freigabe.md). Another risk: content from connected systems can contain instructions that the AI follows, for instance in an email or a ticket, see [prompt injection](./Prompt Injection.md).

You can tell a connector is missing when the AI says it has no access, or answers in general terms even though the data is in the system. In Copilot Studio, a connector blocked by a policy of your organisation is shown as unavailable. The way forward is IT, not a workaround.

_Common misconception:_ “If the AI is hooked up to SharePoint, it can read everything.” No, only what your account is allowed to read. The question is whether that really is only what it should be.

_In practice:_

> “I want Copilot to summarise the customer history from the CRM, but it doesn’t know the CRM.”
>
> “That needs a connector, and IT has to enable it. Ask whether the Copilot connector for Dynamics or Salesforce is already set up here.”
