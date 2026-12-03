---
title: Harness in Copilot Studio
description: The runtime you pick when creating an agent in Copilot Studio, which sets how you build, what the agent can do and how it is billed
aliases: [Standard harness, Microsoft Copilot harness, GitHub Copilot harness, Customer Conversation harness, Classic experience, New experience, Choose a harness]
---

The harness in [Copilot Studio](./Copilot Studio.md) is the runtime your agent runs on, chosen when you create the agent. A [harness](./Harness.md) is the software around the model that decides when the model is called, what it sees and which tools it may use.

As of December 2026, Microsoft names three harnesses. The standard harness is the established runtime, which the interface calls the classic experience. You assemble the agent from parts: [instructions](./Instructions.md), [knowledge](./Knowledge.md), [tools](./Tools.md), [topics](./Topics.md) and triggers, and you choose between [generative orchestration](./Generative Orchestration.md) and classic orchestration. The Microsoft Copilot harness is the newer runtime for long tasks with many steps. Until autumn 2026 it was called the GitHub Copilot harness, and older guides and some screens still show that name. You describe a goal, and the agent plans the steps, creates and edits Word, Excel, PowerPoint and PDF files, and uses skills and memory. The Customer Conversation harness is built for customer service over chat and phone.

The Microsoft Copilot harness has no topics; skills, workflows and hooks take their place. It has no [prompt tool](./Prompt Tool.md) and fewer [channels](./Channels.md): Teams, Microsoft Copilot and websites work, SharePoint and WhatsApp do not. Triggers that start the agent after an event are in preview there.

Billing differs most. On the standard harness, building and testing are free. [Copilot Credits](./Copilot Credits.md) are counted only once the agent is published, and as a rule not for users with a Microsoft 365 Copilot licence who chat with it in Teams or Copilot. On the other two harnesses, credits are used from the moment you build, test or evaluate, and this usage is not included in the Copilot licence.

You cannot move an agent from one harness to the other. A preview feature copies a standard agent onto the Microsoft Copilot harness, but it leaves knowledge sources and child agents behind and uses credits.

The home page opens in the new experience. To reach the standard harness, select “Other ways to build” and choose the agent marked Standard, or select the three dots at the bottom of the left bar and then “Open classic experience”. That holds for the current session only. Some tenants also show a “New experience” toggle that you turn off. Older guides call this step “New classic agent”.

_Common misconception:_ The newer harness is not automatically the better one. For an agent that answers from documents and follows clear rules, the standard harness is more predictable and cheaper.

_In practice:_

> “Copilot Studio offers me a new way to build agents. Should I use it for my audit checklist agent?”
>
> “No, take the standard harness. Open ‘Other ways to build’ and pick the standard agent. You get topics and triggers, and testing uses no credits.”
