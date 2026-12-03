---
title: Power Automate
description: Microsoft's tool for automating workflows with flows: a trigger starts a fixed chain of actions across apps and services
aliases: [Microsoft Power Automate, Microsoft Flow, Cloud flows, Desktop flows, Flow]
---

Power Automate is Microsoft's tool for [workflow automation](./Workflow-Automatisierung.md). You build flows with it: a trigger starts the flow, then a fixed chain of actions runs across your apps and services. When a form is submitted, save the answers to a list, ask the team lead for approval and send a confirmation. Power Automate is part of the Power Platform, like [Copilot Studio](./Copilot Studio.md), and the two share the same [Power Platform connectors](./Power Platform Connectors.md).

The most common kind is the cloud flow. It starts automatically on an event such as an incoming email, instantly at the press of a button, or on a schedule. Desktop flows are the second kind: they operate websites and desktop programs through the user interface.

In Copilot Studio you meet the same principle under the name [agent flows](./Agent Flows.md). They are created and managed in Copilot Studio and billed in Copilot Credits. A cloud flow uses Power Automate licensing instead. You can convert a cloud flow into an agent flow, though not back. And when you add an [event trigger](./Event Trigger.md) to an agent, its details are edited in Power Automate.

When does a flow beat an agent? When every run follows the same steps and the order matters: approvals, calculations, routing, data entry. A certification request that is checked for completeness, turned into a quote and put on a planning list is a workflow. A flow does this the same way every time and you can trace each run. An agent decides case by case.

Most real cases are mixed, and then the two work together. The fixed parts live in the flow. The model understands, classifies and phrases, for example through a prompt action inside the flow or through an agent that calls the flow as a tool. A person approves before anything has an effect outside ([human-in-the-loop](./Human-in-the-Loop.md)). The agent is the front door, the flow is the engine.

On licensing, as of December 2026: as a rule, a Microsoft 365 licence covers cloud flows with standard connectors such as Outlook, SharePoint, Teams and Forms, while premium connectors need a Power Automate Premium licence, so ask your admin before you plan with one.

_Common misconception:_ Not every automation needs an agent. If the steps are always the same, a flow is simpler to build, easier to check and more predictable.

_In practice:_

> “I want an agent that checks every incoming certification request for completeness and puts it on the planning list.”
>
> “That runs the same way every time, so build it as a flow. If free text has to be read, add one AI step for that, and let a person approve before anything goes to the customer.”
