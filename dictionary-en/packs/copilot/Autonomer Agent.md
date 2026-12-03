---
title: Autonomous Agent
description: Agent in Copilot Studio that is started by an event, such as a new email or a schedule, instead of a chat message
aliases: [Autonomous agents, Event-driven agent, Autonomer Agent]
---

An autonomous agent is an [agent](./Agent.md) in [Copilot Studio](./Copilot Studio.md) that starts working without a chat message. Nobody types. An event starts the work, and a person checks the result. Typical events are a new email in a mailbox, a new file in a SharePoint library, a new item in a list or a schedule.

Technically, an [event trigger](./Event Trigger.md) makes the difference. The trigger sends the agent a message with the data of the event, for example sender, subject and text of the email. The agent reads it, follows its [instructions](./Instructions.md) and uses [generative orchestration](./Generative Orchestration.md) to pick the [tools](./Tools.md) it needs. The result is something nobody asked for in a chat: a drafted reply, a filled-in list item, a report prepared for review.

An example from a laboratory: a lab report arrives in a shared mailbox. The agent extracts the measured values, compares them with the limits of the standard and puts a draft test report into a Teams channel for approval.

This raises the [level of autonomy](./Autonomiegrad.md) considerably, because nobody reads along while the agent works. The pattern is therefore agent plus trigger plus [human in the loop](./Human-in-the-Loop.md). Let the agent prepare and let a person send. Steps with outside effect, such as an email to a client or a change to master data, need an [approval](./Freigabe.md).

Three points matter in practice, as of December 2026. First, on the standard harness an autonomous agent works with the connections of its [maker](./Maker.md), because there is no signed-in user. Whatever your account may do, the agent may do, so scope it narrowly. The newer Microsoft Copilot harness offers triggers in preview, and there a shared agent can run with each user's own credentials, see [harness in Copilot Studio](./Harness in Copilot Studio.md). Second, every run consumes [Copilot Credits](./Copilot Credits.md), even when all colleagues hold a Microsoft 365 Copilot licence, because the licence does not cover a run without a user. Third, check the runs after go-live. The Activity page lists each automated run step by step, and the Monitor page shows outcomes and trigger use over time.

Agents from the Agent Builder cannot run autonomously. They are declarative agents and always wait for a user.

_Common misconception:_ Autonomous does not mean uncontrolled. With instructions, narrow permissions and approval steps you define how far the agent may go alone.

_In practice:_

> “Can't our invoice agent simply start when an email comes in?”
>
> “Yes, with a trigger on the mailbox it becomes an autonomous agent. Let it only prepare the posting, the release stays with you. And remember that it works with your permissions and uses credits on every run.”
