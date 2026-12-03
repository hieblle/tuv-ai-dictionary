---
title: Multi-Agent System
description: Several AI agents with distributed roles, where one coordinates and others research, write or review
aliases: [Orchestrator, Multi-Agent-System, Multi-agent orchestration]
---

A multi-agent system consists of several [agents](./Agent.md) that share a task. One coordinates, the others take on subtasks such as researching, writing or checking.

The orchestrator is the agent that receives the task, breaks it into parts, hands those parts out and assembles the results at the end. A [subagent](./Subagent.md) is an agent that completes one such part and reports its result back to the orchestrator. Each subagent has its own instructions, often its own tools and its own [context](./Kontext.md). The orchestrator does not see every intermediate step, only the report.

An example: “Prepare the briefing for the surveillance audit at Huber Maschinenbau.” The orchestrator sends one subagent into SharePoint for the last audit reports and open findings, a second into the CRM for contacts and complaints, a third to check what has changed in the standard since the last audit. A fourth writes the briefing from the three reports, and a fifth checks it for gaps and contradictions. Research features such as [Deep Research](./Deep Research.md) often work this way internally.

Splitting the work helps for two reasons. First, each agent stays focused on its own job instead of managing one huge task in a single [context window](./Kontextfenster.md), where important details get lost. Second, a main agent with fewer options chooses more reliably. Microsoft's rule of thumb for Copilot Studio: once an agent has more than about 30 to 40 tools, topics and other agents to choose from, it starts picking the wrong one more often.

In Copilot Studio you build such a system on the Agents page of your agent. A child agent lives inside your agent and bundles one area with its own instructions, knowledge and tools. A connected agent is a standalone agent that your agent passes tasks to ([Child Agents und Connected Agents](./Child Agents und Connected Agents.md)).

It gets messy when nobody can trace who decided what. A subagent can make a mistake that the orchestrator adopts unchecked and the writer spells out in full. Then the wrong date sits in the finished briefing. Check in the [activity map](./Test Panel und Activity Map.md) which agent was called for what, and spot-check the final output. More agents also mean slower answers and more to test and govern, often without a better result if the task cannot really be split.

_Common misconception:_ Several agents are not automatically smarter than one. They make sense when a task can be cleanly broken into parts that can be worked on independently.

_In practice:_

> “Our certification agent now has over forty tools and keeps picking the wrong one.”
>
> “Then turn it into a multi-agent system. One child agent for scheduling, one for questions about standards, one for report drafts. The main agent only decides who gets the request.”
