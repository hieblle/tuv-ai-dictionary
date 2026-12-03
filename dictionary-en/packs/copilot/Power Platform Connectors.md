---
title: Power Platform Connectors
description: Prebuilt or custom connections to other systems that Copilot Studio shares with Power Automate and Power Apps
aliases: [Standard connectors, Premium connectors, Custom connectors, Real-time connectors, Knowledge connectors, Konnektoren]
---

Power Platform connectors are prebuilt connections to services such as Outlook, Teams, SharePoint, Dataverse, SAP or ServiceNow. They belong to the Microsoft Power Platform and are the same connectors that [Power Automate](./Power Automate.md) and Power Apps use. In [Copilot Studio](./Copilot Studio.md) you add their actions as [tools](./Tools.md), so that your [agent](./Agent.md) can read data or do something. They also supply the events for an [event trigger](./Event Trigger.md). See also [connector](./Connector.md).

Well over a thousand connectors exist, in three classes. Standard connectors cover the Microsoft 365 world and are included in every Copilot Studio plan. Premium connectors reach business systems beyond it, for example SQL databases, SAP or Salesforce, and need a suitable licence. Custom connectors are built by your IT team for an internal system that no ready-made connector covers, such as a laboratory or certification database. Before makers can use one, it has to be shared across the organisation.

Every connector needs a connection, meaning credentials. By default a tool runs with the credentials of the person chatting with the agent, so everyone sees only what they could see anyway. You can switch a tool to maker-provided credentials. Then all users act through your account and see what you see. Use that only for read-only lookups of data everyone may know. More under [authentication](./Authentication.md).

Some connectors can also serve as a knowledge source, in preview as of December 2026, among them Salesforce, ServiceNow, Azure SQL, Snowflake, Confluence, SAP OData and Google Sheets. Only metadata such as table and column names is indexed. The data stays in the system, and the agent queries it at runtime with the user's sign-in. See [knowledge](./Knowledge.md).

The most important distinction: Power Platform connectors are not [Copilot connectors](./Copilot Connectors.md), formerly Microsoft Graph connectors. Copilot connectors copy external content into the index of [Microsoft Graph](./Microsoft Graph.md), so that Microsoft Copilot and agents can search it. Power Platform connectors call a system live, to read, write or act. Both are called “connector”, but they are set up in different places.

With data policies in the Power Platform admin center, admins sort connectors into business, non-business and blocked. A blocked connector appears unavailable in Copilot Studio, and an information icon names the policy. See [DLP](./DLP.md).

_Common misconception:_ “We have the ServiceNow connector” does not mean the agent knows what is in ServiceNow. As a tool it looks something up or writes on request; as a knowledge source you have to add it separately.

_In practice:_

> “Can I just hook the agent up to our ticketing system?”
>
> “If there is a ready-made connector, yes. For ServiceNow that is a premium connector, so check the licence first. If there is none, IT has to build a custom connector and share it.”
