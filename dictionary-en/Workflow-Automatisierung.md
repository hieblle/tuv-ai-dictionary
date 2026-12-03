---
title: Workflow Automation
description: Building AI into a fixed sequence as one step, for example with Power Automate or an agent flow in Copilot Studio
aliases: [Automation, Power Automate, Agent flow, Flow, Workflow-Automatisierung]
---

Workflow automation means building AI into a fixed sequence that starts and runs without your involvement. In the Microsoft world the tools for this are Power Automate and the flows in Copilot Studio.

A workflow has three building blocks. The trigger is the event that starts it: a new email, a submitted form, a file landing in a folder, every Monday at eight, or an agent calling it. Then come actions, executed one after another. One of them can be an AI step, such as “assign the request to a category”. At the end is the output: an entry in a list, a message in Teams, an email.

An example: every certification request arriving through a form triggers the workflow. The AI step reads out company, standard and number of sites. A rule checks whether all mandatory fields are filled, another calculates the audit days from a table. Then the lead auditor gets an approval request. Only the reading is AI; the rest is rules.

Where you build it (as of December 2026): Power Automate is the general automation tool with a large catalogue of connectors. In Copilot Studio the same kind of automation is called an agent flow, and an agent can call it as a tool. The newer Copilot Studio experience adds workflows on a redesigned canvas. The idea is the same in all three; licensing and billing differ, so ask your admin before you choose.

The difference from an [agent](./Agent.md) lies in the planning. A workflow has a fixed sequence that a human built in advance, and the AI decides only within its one step. An agent plans the sequence itself. Workflows are therefore more predictable and easier to check. A rule of thumb: if someone can write the rule down, it belongs in a flow, not in a prompt. The two combine well: the agent understands the request, the flow is the engine behind it. More under [Agent Builder](./Agent Builder.md).

The AI step needs careful [prompt engineering](./Prompt Engineering.md): its fixed prompt has to work for all inputs. Test it with ten real examples before the workflow goes live, and build in a review step if the output has consequences.

_Common misconception:_ A workflow with an AI step is not an agent, even if products call it that. The sequence is fixed, the AI only fills one gap in it.

_In practice:_

> “Every day I upload twenty lab reports to Copilot and have it pull out the measured values. Can’t that be automatic?”
>
> “Build a flow for that. The trigger is the new file in the folder, the AI step reads out the values, the output goes to a list. Then all you have to do is check.”
