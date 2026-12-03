---
title: Topics
description: Scripted conversation paths in Copilot Studio, built from nodes on a canvas, for the parts that must run the same way every time
aliases: [Topic, System topics, Custom topics, Conversation Start, Fallback topic, Themen]
---

A topic is a scripted path through one part of a conversation in [Copilot Studio](./Copilot Studio.md). With a topic you define, step by step, what the [agent](./Agent.md) says, asks and does in a specific situation.

You build a topic on the authoring canvas out of nodes. There are nodes for a message, a question, an adaptive card, a condition, setting a variable, calling a [tool](./Tools.md), redirecting to another topic and, under “Advanced”, [generative answers](./Generative Answers.md). Linked together they form a flowchart. A “Report a nonconformity” topic, for example, asks for site, clause and severity and then creates the entry through a tool.

Every topic starts with a [trigger](./Trigger.md) node that decides when it runs. Under [generative orchestration](./Generative Orchestration.md) the agent chooses the topic by its name and description. Under classic orchestration it starts when a message resembles the trigger phrases you entered. Topics can take inputs and return outputs; under generative orchestration the agent fills missing inputs from the conversation or asks.

There are two kinds. Custom topics are the ones you create, from blank or with “Add a topic” and “Add from description with Copilot”, where you describe the flow and Copilot builds the nodes. System topics come with every agent: “Conversation Start” for the greeting, “Fallback” when nothing matches, “Escalate” for handing over to a person, and others. You can edit system topics and turn them off, but not delete them. Two edits pay off early: say in Conversation Start who the agent is for, and replace the standard Fallback sentence with who to contact.

Use a topic when an answer must be the same word for word, when a subject must be blocked, or when inputs must be collected in a fixed order. For plain questions about documents, [knowledge](./Knowledge.md) and good [instructions](./Instructions.md) are enough.

A few pitfalls: avoid full stops in topic names, because a solution that contains such a topic cannot be exported. Under classic orchestration, two topics with similar trigger phrases make the agent ask which one you mean. Under generative orchestration it picks one, and overlapping descriptions make that pick unpredictable. Topics belong to the standard [harness](./Harness in Copilot Studio.md). As of December 2026, the newer Microsoft Copilot harness works without them.

_Common misconception:_ A Copilot Studio agent is not made of topics. Under generative orchestration, topics are one building block next to instructions, knowledge and tools, and many agents need only the system topics.

_In practice:_

> “Our agent should always ask for site, device and urgency first when someone reports a fault. Is an instruction enough for that?”
>
> “I would build a topic for that. Three question nodes in a fixed order, then a tool that creates the ticket. That way it asks for everything, every time.”
