---
title: Agent Builder in Copilot
description: The simple agent editor inside Copilot Chat, describe the agent, add knowledge, test and share, without opening Copilot Studio
aliases: [Agent Builder in Microsoft 365 Copilot, Microsoft Copilot Agent Builder, Copilot Studio Agent Builder, Copilot Studio lite, Microsoft 365 Copilot Builder]
---

The Agent Builder in Copilot is the simple way to build your own [agent](./Agent.md). You open it in Copilot Chat with “New agent”, describe in plain language what the agent should do, add knowledge and try it out in the same window. The general concept is explained under [Agent Builder](./Agent Builder.md). Older texts call Microsoft's tool Copilot Studio lite. As of December 2026 the name is Agent Builder.

The builder has three tabs. On “Describe” you have a conversation: “I need an agent that answers questions about our audit checklist and refers people to the lead auditor when things are unclear.” Copilot turns that into a name, a description and instructions. On “Configure” you see the same fields as a form and adjust them by hand: the [instructions](./Instructions.md) with up to 8,000 characters, the knowledge sources and the starter prompts. On “Try it” you test the agent.

Knowledge can come from public websites, SharePoint files and folders, uploaded files and [Copilot Connectors](./Copilot Connectors.md), with the paid licence also from your emails and Teams chats. The agent can create documents, charts and images. As of December 2026 you can also add skills, packaged instructions for a recurring task.

What you get is a [declarative agent](./Deklarativer Agent.md): it uses Copilot's model and orchestration and brings its own instructions and knowledge. It is private at first. You share it with individual people or groups, or submit it to your organisation's catalogue, which needs an admin's approval.

A builder agent cannot act in other systems: no creating tickets, no starting workflows, no connection to a business application. It does not work in Teams group chats. For that you move to [Copilot Studio](./Copilot Studio.md). You can copy a builder agent there and keep building.

Licensing: you can build without the paid licence if the agent works only from instructions and the web. As soon as it uses SharePoint, uploaded files or connectors, users need the paid licence or your organisation needs usage-based billing ([Copilot Credits](./Copilot Credits.md)). Ask first which licence your users hold.

Keep the knowledge small and current, add an instruction for the case “this is not in my documents”, and test with real questions before you share.

_Common misconception:_ The Agent Builder is not a small Copilot Studio with fewer buttons. It is a tool for a different purpose: quick question-and-answer agents for you and your team, without actions in other systems.

_In practice:_

> “I want an agent that answers questions about our test procedures and, when needed, creates an order in the lab system.”
>
> “The first part you can build in the Agent Builder in an hour. Creating the order needs Copilot Studio, because the builder cannot act in other systems. Start with the question part.”
