---
title: Event Trigger
description: Trigger in Copilot Studio that starts an agent through an event, such as a new email, a new file or a schedule
aliases: [Event triggers, Recurrence trigger, Ereignistrigger]
---

An event trigger is a trigger in [Copilot Studio](./Copilot Studio.md) that lets an agent start on its own. The event comes from outside the chat: a new email, a file created in a SharePoint library, a new item in a list or a schedule, the Recurrence trigger. An agent with such a trigger is an [autonomous agent](./Autonomer Agent.md).

Do not confuse it with the [trigger](./Trigger.md) of a topic. A topic trigger decides inside a conversation which topic is up next. The event trigger sits one level higher. It starts the agent itself.

This is how you set one up on the standard harness. On the agent's Overview page you go to Triggers, select Add trigger, pick the event, for example “When a new email arrives (V3)”, and sign in to the connection. Then you scope it, for instance to one folder, so that it fires only for the right events. The triggers come from the [Power Platform connectors](./Power Platform Connectors.md), as in Power Automate. When the event occurs, the agent receives a message with the data of the event, the trigger payload. You can add instructions to the payload that apply only to this trigger. General rules belong in the agent's [instructions](./Instructions.md). The agent then picks its own [tools](./Tools.md) and topics, which requires [generative orchestration](./Generative Orchestration.md).

To test, cause the event once, select the test icon next to the trigger and choose the instance. The agent only reacts automatically once it is published.

A few pitfalls. On the standard harness, event triggers can only use the credentials of the [maker](./Maker.md), the person who built the agent. Copilot Studio warns you before publishing. Users of the agent may then reach data through your account, so keep sensitive actions out. Admins can block the sharing of agents with embedded maker credentials, and they can block event triggers through data policies. Each trigger payload is billed like a user message in [Copilot Credits](./Copilot Credits.md), with or without a Microsoft 365 Copilot licence. A Recurrence trigger every ten minutes produces 144 runs a day.

As of December 2026 the newer Microsoft Copilot harness also offers triggers, in preview. There you choose after publishing whether the agent runs only for you or is shared so that every user connects their own account.

_Common misconception:_ An event trigger is not a Power Automate flow. A flow executes fixed steps. The agent decides after the trigger what to do.

_In practice:_

> “I gave the agent a trigger on our applications mailbox. Now it can reach things I never intended.”
>
> “Triggers run with the permissions of whoever built the agent. Scope the trigger to one folder, let the agent only write drafts, and check what your account is allowed to do.”
