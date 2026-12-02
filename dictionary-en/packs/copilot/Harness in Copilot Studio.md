---
title: Harness in Copilot Studio
description: The runtime you pick when creating an agent in Copilot Studio, which sets orchestration, available features and billing
aliases: [Standard harness, GitHub Copilot harness, Customer Conversation harness, Choose a harness, Copilot Studio harness]
---

The harness in [Copilot Studio](./Copilot Studio.md) is the runtime your agent runs on, and you pick it when you create the agent. A [harness](./Harness.md) in general is the software around the model that decides when it is called, what it sees and which tools it may use. Since 2026, Copilot Studio makes this a decision you take before the first click.

As of November 2026, Microsoft names three harnesses. The standard harness is the classic runtime with topics, trigger phrases and agent flows. It suits clear-cut cases such as an internal help-desk agent. The GitHub Copilot harness is the newer runtime for long, multi-step tasks. The agent takes a goal, breaks it into steps, calls tools and tries another route when a step fails. It can create and edit Word, Excel, PowerPoint and PDF files, supports skills and memory, and works inside a sandbox. Microsoft stresses that despite the name, no data goes to the GitHub Copilot service. The Customer Conversation harness is built for customer conversations over chat and phone, with several sub-agents and a defined path to a human.

In the standard harness you steer with [generative orchestration](./Generative Orchestration.md) or classically through topics, and the [Prompt Tool](./Prompt Tool.md) is available. In the GitHub Copilot harness you describe the agent mainly in natural language through the [instructions](./Instructions.md), topics are replaced by skills and hooks, the Prompt Tool is gone, and channels such as SharePoint or WhatsApp are still missing. [Model Selection](./Model Selection.md) also offers its own list per harness. And billing differs: the GitHub Copilot harness and the Customer Conversation harness bill by consumption in Copilot Credits, already while you build and test. The standard harness keeps the existing licensing logic.

How do you choose? If the agent should answer questions from a handbook and route simple requests, the standard harness is enough. If it should work through a business process from start to finish, such as reading invoices and matching them to purchase orders, that is what the GitHub Copilot harness is for. For customers on the phone or the website, the Customer Conversation harness. The choice is hard to reverse: an agent cannot be moved between harnesses. A preview feature copies a standard agent onto the GitHub Copilot harness, but leaves knowledge sources and child agents behind.

_Common misconception:_ The newer harness is not automatically the better one. For a lookup agent with clear rules, the standard harness is more predictable and cheaper.

_In practice:_

> “When I create the agent I'm asked to choose a harness. Do I just take the new one?”
>
> “Depends. For questions from the HR handbook, take the standard harness. For checking invoices and producing files, the GitHub Copilot harness, but expect to use credits.”
