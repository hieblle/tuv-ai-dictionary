---
title: Handoff
description: Passing a task together with its context from one agent to another agent or to a person
aliases: [Handoff, Hand-off, Escalation, Transfer to a human, Transfer conversation]
---

A handoff is the moment when an [agent](./Agent.md) passes on a task or a conversation: to a specialised agent, or to a person when the agent is stuck or is not allowed to decide. The existing [context](./Kontext.md) goes with it: what the person wanted, what has already been settled and what is still open.

A handoff to a person is often called escalation. A service agent answers questions about invoices, recognises a complaint and passes the conversation to a colleague. Done well, the colleague sees the history and a short summary and does not have to start from scratch. Done badly, the customer explains their issue for the third time.

In Copilot Studio, agents on the standard harness have a system topic called Escalate (see [Topics](./Topics.md)). The agent goes there when someone asks for a person or when it cannot work out what the user wants. Out of the box it only sends a short message, which you can edit to name a contact or link to a ticket form. For a real transfer you add a Transfer conversation node, which passes the whole conversation, its variables and an optional private message to an engagement hub such as Dynamics 365 Customer Service, where a person carries on. The Customer Conversation harness gives each of its sub-agents an escalation path of its own (as of December 2026). Most internal agents in Teams have no such hub behind them. There a handoff means that the agent says who to turn to, or uses a tool to send its summary to the responsible team.

When one agent hands over to another, control moves in the pure form: the new agent continues the conversation and the old one is out. In a [multi-agent system](./Multi-Agent-System.md) with an orchestrator, the main agent keeps control and collects the results. Copilot Studio works the second way: your agent passes a task to a child agent or connected agent and carries on once it is done ([Child Agents und Connected Agents](./Child Agents und Connected Agents.md)).

A handoff is different from an [approval](./Freigabe.md). With an approval, the agent asks you briefly and then carries on by itself. With a handoff, it gives the task away. Both are forms of [human-in-the-loop](./Human-in-the-Loop.md). And decide who takes over when nobody happens to be there.

_Common misconception:_ A handoff is not a failure of the agent. An agent that hands over at the right moment is better than one that answers every question itself.

_In practice:_

> “The service agent pushed the conversation to me, but all I can see is the customer's last message.”
>
> “Then the handoff is missing its context. The Transfer conversation node can pass on the whole conversation and a private note for you.”
