---
title: Copilot Connectors
description: Connections that make data from systems outside Microsoft 365 available to Copilot, either indexed or fetched live
aliases: [Microsoft 365 Copilot connectors, Graph connectors, Microsoft Graph connectors, Synced connectors, Federated connectors]
---

Copilot connectors are connections that make content from systems outside Microsoft 365 available to Copilot. Without them Copilot only knows what lives in Microsoft 365. With a connector, data from ServiceNow, Salesforce, Confluence or a file share comes in as well. The full name is Microsoft 365 Copilot connectors. Until 2025 they were called Microsoft Graph connectors.

There are two models. A synced connector copies the content into [Microsoft Graph](./Microsoft Graph.md), where it is added to the [semantic index](./Semantischer Index.md). Copilot then searches it like a SharePoint library, with the access rights of the source system. A federated connector copies nothing. It queries the source system at the moment you ask, through [MCP](./MCP.md) and with your own sign-in. That suits data that changes constantly or must not be copied.

Who sets them up? Synced connectors are an admin task in the Microsoft 365 admin center. The admin connects the source and decides what is indexed. The gallery lists more than a hundred ready-made connectors. Federated connectors are enabled by the admin. After that each user connects the source in Copilot Chat under Settings and Sources with their own account, which requires a Microsoft 365 Copilot licence. Once a connector is available you can pick it as [knowledge](./Knowledge.md) in the [Agent Builder in Copilot](./Agent Builder in Copilot.md) or in [Copilot Studio](./Copilot Studio.md).

One thing changed in late 2026. A synced connector only reads and indexes. A federated connector can, as of December 2026, also create, update or delete data in the source system where it offers such tools, on your behalf and with your approval.

Do not confuse them with [Power Platform connectors](./Power Platform Connectors.md). Those are the building blocks an agent or a flow in Copilot Studio uses to perform actions, such as sending an email. Both are a [connector](./Connector.md) in the general sense, but they belong to different product worlds.

Two points on cost and data protection. In Copilot Studio, knowledge from the Graph index uses “tenant graph grounding”, which consumes [Copilot Credits](./Copilot Credits.md) for users without a Microsoft 365 Copilot licence. And the usual question applies: are the permissions in the source system clean? A connector on a poorly permissioned wiki makes its content easy to find for everyone who has access there, see [oversharing](./Oversharing.md).

_Common misconception:_ A connector does not give Copilot more rights than you have. Copilot only shows, and with a federated connector only changes, what your account in the source system allows.

_In practice:_

> “Copilot can't find our ServiceNow tickets. Do I have to export them?”
>
> “No, there is a Copilot connector for that. Ask IT to enable it. Depending on the type they index the tickets once, or you sign in to ServiceNow yourself under Sources in Copilot Chat.”
