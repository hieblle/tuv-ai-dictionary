---
title: Agent Flows
description: Fixed automations in Copilot Studio made of a trigger and actions, called by an agent as a tool or run on their own
aliases: [Agent flows, Flows in Copilot Studio, When an agent calls the flow, Workflows in Copilot Studio, Agent-Flows]
---

Agent flows are fixed sequences in [Copilot Studio](./Copilot Studio.md): a trigger, then a chain of actions that runs the same way every time. An example: the agent takes a certification request, and the flow writes it to a SharePoint list, asks the team lead for approval and reports the result back. That is [workflow automation](./Workflow-Automatisierung.md), right inside the agent.

Agent flows are built like the cloud flows of [Power Automate](./Power Automate.md), but you create and manage them in Copilot Studio. The actions come from the same [Power Platform connectors](./Power Platform Connectors.md). On top come AI actions, such as running a prompt, and steps that wait for a person: approvals and “Request information”. That is how you build [human-in-the-loop](./Human-in-the-Loop.md) directly into the process.

The difference from the agent itself is predictability. With [generative orchestration](./Generative Orchestration.md), the agent decides case by case what to do. A flow always follows the same path. So everything where the order matters belongs in a flow: creating records, collecting approvals, calculations, routing. The agent handles understanding and asking back, and calls the flow as a [tool](./Tools.md).

To be called as a tool, the flow starts with the trigger “When an agent calls the flow” and ends its answer with the action “Respond to the agent”. It is published. And it responds within 100 seconds. If you create the flow from the agent (Tools › Add tool › Agent flow), trigger and response are already in place. Then give it a name and a description that say when to use it, because the agent chooses by them.

Agent flows are billed in [Copilot Credits](./Copilot Credits.md) per action run, not through Power Automate licences. Test runs in the designer and in the agent's test chat are free. As of December 2026, a flow called through “When an agent calls the flow” costs nothing while a signed-in user with a Microsoft 365 Copilot (Premium) licence is chatting with the agent. If the agent runs on its own, for example after an [event trigger](./Event Trigger.md), the flow consumes credits whatever licences people hold. An existing cloud flow can be converted into an agent flow; there is no way back.

Agent flows belong to the standard [harness](./Harness in Copilot Studio.md); the newer Microsoft Copilot harness has its own format called workflows.

_Common misconception:_ An agent flow is not “AI” just because it lives in Copilot Studio. The AI sits in individual actions or in the calling agent; the flow itself is a fixed sequence.

_In practice:_

> “Should the agent create the inspection order in the system directly, or should that be a flow?”
>
> “A flow. The agent collects the details and asks back, the flow creates the record and gets the team lead's approval first. That way it happens the same every time.”
