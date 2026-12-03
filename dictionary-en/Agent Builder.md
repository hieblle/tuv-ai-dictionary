---
title: Agent Builder
description: Tools that let business teams assemble their own agents without programming, in Microsoft Copilot or in Copilot Studio
aliases: [No-code agent, Low-code agent, Agent editor]
---

An agent builder is a tool for putting together your own [agent](./Agent.md) without writing code. You describe in plain language what it should do, attach knowledge, and choose what it may access.

Microsoft offers two of them, and choosing between them is the first decision (as of December 2026). The Agent Builder sits right inside Microsoft Copilot: select “New agent”, describe what you need in a conversation or fill in the Configure tab, try it out and share it. It is made for assistants over a few documents or sites, for you or your team. It cannot act in other systems: no tickets, no flows, no triggers. Copilot Studio is the larger workshop. There an agent gets tools, can start on an event and is published to Teams or Microsoft Copilot. A sensible path: try the task as a prompt in Copilot Chat first. If you repeat it every week with the same documents, use the Agent Builder. Move to Copilot Studio when the agent has to act, start by itself or serve a whole department.

Whatever the tool, the same things get configured. First, the instructions, meaning the [system prompt](./Systemprompt.md): who the agent is for, what its task is, how it answers, what it does when unsure. Second, the knowledge: files, a SharePoint folder, a website, from which the agent draws its answers. Third, in Copilot Studio, the tools ([tool use](./Tool Use.md)): what the agent may do, from looking up a record to starting a [workflow](./Workflow-Automatisierung.md). Fourth, [approvals](./Freigabe.md) and sharing: where it asks first, and who may use it.

Typical first agents are lookup agents: one for questions about the audit checklist, one for the travel expense policy, one for onboarding. They need only instructions and knowledge and can be finished in an afternoon.

The typical mistakes repeat themselves too. Too much knowledge at once, so the agent mixes outdated and current documents. No instruction on what to do when unsure, so it would rather [hallucinate](./Halluzination.md) than say “that is not in my documents”. And nobody responsible for maintaining the agent when the checklist changes. Before sharing it, test with real questions, including one outside its scope.

_Common misconception:_ An agent from the builder is not automatically safe just because IT has approved the product. Whoever builds it decides on knowledge and sharing and is responsible for them.

_In practice:_

> “I would like to build an agent for the most common questions about our audit checklist. Do I need Copilot Studio?”
>
> “Not to start with. Use the Agent Builder in Copilot, add the checklist from SharePoint and write in that it should refer people to the lead auditor when it is unsure. Test it with the questions from last week.”
