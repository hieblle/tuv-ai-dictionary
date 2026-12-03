---
title: Test Panel and Activity Map
description: The test chat in Copilot Studio and the map that makes every step of the agent visible
aliases: [Test your agent, Test pane, Test chat, Activity map, Activity, Show activity map when testing, Track between topics]
---

The test panel is the chat on the right side of Copilot Studio where you try out your agent while building it. You open it with “Test” at the top right. Microsoft labels it “Test your agent”, some guides say test pane. The activity map is the map next to it that shows what the agent did internally for each answer. Together they are the Copilot Studio version of a [trace](./Trace.md): you see not just the answer but the path to it.

In the test panel you write like a user would. To see the map for every answer, select the three dots at the top of the panel and turn on “Show activity map when testing”. If you work with [topics](./Topics.md), click an agent response and the designer jumps to the node that produced it; “Track between topics” follows the conversation from topic to topic. “Variables” shows live which values the agent has stored. “Save snapshot” saves the conversation plus diagnostics as a file that contains the complete content of the agent, so handle it with care.

The activity map is only available with [generative orchestration](./Generative Orchestration.md). It shows the orchestrator's plan as a chain of nodes: which topics, tools, knowledge sources and agents it selected, with which inputs and results, and how long each step took. Errors are highlighted. On a knowledge node you see the search query the agent built from your question, the sources it used and the sources it searched but did not use. “Show rationale” produces an AI-generated explanation of why a tool was chosen. That explanation can be wrong, so treat it as a hint, not as proof.

On the Activity page you find historical maps and transcripts for test conversations, for agents in Teams, Microsoft Copilot and SharePoint, and for runs started by an [event trigger](./Event Trigger.md), which appear as “Automated”. By default you only see your own conversations.

Two limits: timer-based triggers such as inactivity triggers do not fire reliably in the test panel, so test them in Teams after publishing. And a test is not proof of quality. For repeatable checks with many questions use [agent evaluations](./Agent Evaluations.md), which you can start from the test panel with the Evaluate icon.

_Common misconception:_ A good answer in the test panel does not mean it works for everyone. You test with your own permissions, so check answers from SharePoint [knowledge](./Knowledge.md) with a colleague's account as well.

_In practice:_

> “The agent answers the question about the test interval with the old rule. Where did it get that?”
>
> “Open the activity map and click the knowledge node. It shows which document it used. The old procedure is probably still sitting in the SharePoint folder.”
