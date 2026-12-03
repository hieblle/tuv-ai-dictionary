---
title: Subagent
description: An agent that another agent starts for a subtask, with its own context and a report at the end
aliases: [Sub-agent, Child agent, Worker agent, Subagent]
---

A subagent is an [agent](./Agent.md) that another agent starts to handle a subtask. The main agent describes the job, the subagent carries it out in its own [context window](./Kontextfenster.md) and hands back a report at the end. The main agent does not see what happens in between.

The separate context is the heart of it. Imagine asking a colleague to pull the expiry dates out of 40 calibration certificates. She reads all 40 certificates, and you get a table with 40 rows. A subagent works the same way: the long documents, the many search results and the intermediate steps stay with it, and only the result reaches the main agent. That keeps the main agent's context clean, so the overall goal does not drown in detail.

The second benefit is order. Each subagent has only the instructions, the knowledge and the tools for its own area. The main agent then chooses between a few clearly described specialists instead of dozens of tools. This is the division of labour in a [multi-agent system](./Multi-Agent-System.md). Unlike a full [handoff](./Handoff.md), the main agent stays in control. The subagent does not take over, it delivers.

That is exactly where the risks come from. The main agent sees only the summary and cannot tell whether the subagent was thorough or stopped halfway. A mistake in the report travels on: the subagent misreads a date, the main agent adopts it, and it ends up in the finished document. So state the job precisely, ask for a clear return format (“table with certificate, expiry date, page”) and spot-check important figures in the [trace](./Trace.md).

Microsoft uses subagent as the general word. In Copilot Studio the built-in form is called a child agent: a lightweight agent inside your main agent. By default it receives its task from the main agent in natural language and returns a summary of what it did. If you need more control, you define fixed inputs and outputs. The standalone variant is the connected agent, which has its own settings and can be published separately ([Child Agents und Connected Agents](./Child Agents und Connected Agents.md)). One documented limit as of December 2026: source citations are not always kept when a result is passed back to the calling agent.

_Common misconception:_ A subagent is not a second model with more knowledge. It usually runs on the same model as the main agent and knows only what its brief and its own sources contain.

_In practice:_

> “The main agent gave the question to the child agent for standards. Why does the answer have no sources?”
>
> “Because only the summary comes back, and citations can get lost on the way. Open the activity map and look at what the child agent actually searched.”
