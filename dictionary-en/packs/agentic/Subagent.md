---
title: Subagent
description: An agent that another agent starts for a subtask, with its own context window and a report at the end
aliases: [Sub-agent, Child agent, Worker agent, Subagent]
---

A subagent is an [agent](./Agent.md) that another agent starts to handle a subtask. The main agent describes the job, the subagent carries it out in its own [context window](./Kontextfenster.md) and hands back a report at the end. The main agent does not see what happens in between.

The separate context window is the heart of it. Imagine asking a colleague to pull the notice periods out of 40 supplier contracts. She reads all 40 contracts, and you get a table with 40 rows. A subagent works the same way: the long documents, the many search results and the intermediate steps all go into its own context, and only the result reaches the main agent. That keeps the main agent's context clean, so the overall goal does not drown in detail.

The second benefit is speed. Several subagents can work at the same time: one searches the CRM, one the mailbox, one the file share. A single agent would do this one after the other. The main agent waits, collects the reports and turns them into the final result. This is the division of labour in a [multi-agent system](./Multi-Agent-System.md), and the subagent is the working part of it. Unlike a [handoff](./Handoff.md), the main agent stays in control. The subagent does not take over, it delivers.

That is exactly where the risks come from. The main agent sees only the summary and cannot tell whether the subagent was thorough or stopped halfway. A mistake in the report travels on: the subagent misreads a deadline, the main agent adopts it unchecked, and it ends up in the finished document. So if you send a subagent off, state the job precisely, ask for a clear return format (“table with contract, deadline, location in the text”) and, for important figures, spot-check the subagent's [trace](./Trace.md) if the tool shows it.

In products you meet this under different names. Claude Code starts subagents for research or code review, each with its own context and its own set of tools. In Copilot Studio they are called child agents and bundle one area of a larger agent. In the OpenAI Agents SDK, an agent can call other agents like tools. The principle is the same everywhere: one subtask, one context, one report back.

_Common misconception:_ A subagent is not a second model with more knowledge. It usually runs on the same model as the main agent and knows only what its brief contains.

_In practice:_

> “The agent handed the research to a subagent. So why can't I see which pages it read?”
>
> “Because the subagent has its own context and only returns the report. If a figure looks odd, open its steps or ask directly for the source.”
