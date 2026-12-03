---
title: Guardrails
description: Boundaries that define what an agent must never do, technically through blocks and filters, organisationally through policies
aliases: [Leitplanken, Safeguards]
---

Guardrails are fixed boundaries that an [agent](./Agent.md) cannot or may not cross, no matter what the prompt says. They define what should never happen: no email to external addresses, no deleting in SharePoint, no certificate issued without a person, no passing on of salary data.

Technical guardrails are built into the system. The strongest one is the missing tool: an agent that has no tool for deleting cannot delete, neither by accident nor through [prompt injection](./Prompt Injection.md). Then come mandatory confirmation for certain tools, filters for harmful content, limits such as a maximum number of steps or a budget, and trying things out with test data first.

In the Microsoft world, technical guardrails sit at three levels (as of December 2026). The admin sets data policies in the Power Platform admin centre: which connectors, knowledge sources, channels and triggers may be used at all. What a policy blocks is shown as unavailable in Copilot Studio. The maker decides which tools and knowledge the agent gets, whether a tool asks the user before it runs, and whether the agent may answer without a source: with “Allow ungrounded responses” switched off, it only answers when it has used a knowledge source or tool. And the platform itself filters harmful content.

Organisational guardrails are rules for use. They cover which tasks an agent may take on, who spot-checks the results and what happens when something goes wrong. They are written in the [AI policy](./KI-Richtlinie.md) or in the agent’s description and are kept by people, not enforced by technology.

The difference from an [approval](./Freigabe.md): an approval is a decision in the individual case. A guardrail is a decision made in advance that applies to all cases. Good guardrails replace many approvals: if the agent cannot send email externally at all, you do not need to be asked about every email either.

Guardrails should fit the task and grow with the [level of autonomy](./Autonomiegrad.md). An agent that only reads and summarises needs few. An agent that writes to systems or starts by itself needs tight ones. Start tight and loosen only once you have trusted the agent for weeks.

_Common misconception:_ A sentence in the instructions like “Never delete files” is not a guardrail. The model can ignore it, or it can be bypassed by manipulated content. It steers behaviour but enforces nothing. A real guardrail takes the tool away from the agent.

_In practice:_

> “I wrote into the agent’s instructions that it never emails customers. Is that enough?”
>
> “As an instruction yes, as a guardrail no. Replace the send-email tool with one that only posts a draft into our Teams channel. Then it cannot send anything, even if it ignores the instruction one day.”
