---
title: Agentic AI
description: AI that does not just answer a task but completes it in several steps using tools on its own
aliases: [Agentic systems, Agentische KI]
---

Agentic AI refers to AI systems that do not just answer but act. They break a task into steps, use tools, check the result and keep going until the task is done.

The difference from a chat lies in the loop. In a classic [chatbot](./Chatbot.md) you ask a question and get an answer, then it is your turn again. An agentic system is given a goal and works through several rounds on its own: it plans, carries out a step, looks at the result and decides what happens next. You see the final result, or you are asked for [approval](./Freigabe.md) along the way.

An example: you give Copilot Cowork the task “Find the three quotes for the new measuring devices in my inbox, compare price, delivery time and calibration interval, and save a table in SharePoint.” A chat would explain how to do that. An [agent](./Agent.md) searches the emails, reads the attachments, builds the table, saves it and reports back with the link. For this it needs access to your mailbox and SharePoint, which is [tool use](./Tool Use.md).

In the Microsoft world you meet agentic AI in several places (as of December 2026). Researcher and Analyst are agents that Microsoft ships with Copilot. Copilot Cowork, where your organisation has enabled it, carries out multi-step tasks across Outlook, Teams and your files and asks before important actions. Agents built in Copilot Studio can start on an event, such as an incoming email, and work without anyone typing. Coding agents such as GitHub Copilot write and test software (see [vibe coding](./Vibe Coding.md)).

Tasks that suit it have a clear goal, a verifiable end state and several intermediate steps. For a quick question you do not need an agent. And for a process that must run the same way every time, such as calculating audit days, a fixed [workflow](./Workflow-Automatisierung.md) is the better choice.

More room to act means more responsibility on your side. An agent can carry a mistake into the next steps. So check the result before it goes further, and allow critical actions such as sending an email or deleting data only after being asked, or block them entirely with [guardrails](./Guardrails.md). How much you leave to an agent is described by its [level of autonomy](./Autonomiegrad.md).

_Common misconception:_ Agentic AI is not “a smarter model”. Often the same [language model](./Sprachmodell.md) sits behind it as in the chat, just with tools, instructions and a loop around it.

_In practice:_

> “I asked Cowork to compare the quotes, and now the table is already in SharePoint. I did not do anything myself.”
>
> “That is agentic AI. It searched your emails, read the attachments and created the table. Still look it over before you send it to management.”
