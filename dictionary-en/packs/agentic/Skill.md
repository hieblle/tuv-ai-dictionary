---
title: Skill
description: Packaged instructions with examples and rules that an agent loads when needed to do a task the way your organisation does it
aliases: [Agent skill, Fähigkeit, Skills]
---

A skill is a packaged set of instructions that an [agent](./Agent.md) loads when needed: a sequence of steps, examples, rules, often templates or small helper programs too. A skill called “write audit finding”, for example, contains the structure of a finding, the severity scale, two good sample findings and the rule that a major nonconformity needs the lead auditor's [approval](./Freigabe.md).

The difference from a [prompt template](./Prompt-Vorlage.md) is timing. A prompt template is a static text that you copy and paste yourself. A skill sits in a library, and the agent decides on its own when it needs it: if it recognises that you want a finding written up, it loads the skill and works from it. The difference from a tool ([tool use](./Tool Use.md)) is the kind of thing it is: a tool gives access to a system, such as SharePoint or the CRM. A skill tells the agent how to do a specific task correctly. Tools are the hands, skills are the knowledge of how to use them.

The format was introduced by Anthropic and is now an open specification that Microsoft uses too. In Copilot Studio, skills exist for agents on the Microsoft Copilot harness and the Customer Conversation harness (as of December 2026, see [Harness in Copilot Studio](./Harness in Copilot Studio.md)). A skill has a name, a description and instructions in Markdown. You write it from blank, let AI generate it or upload a file. The agent activates it when a request matches the description. For rules that must apply every time, this harness also has hooks: a hook runs a workflow at a fixed point, for example before every tool call.

Agents on the standard harness have no skills of this kind. There you write the know-how into the [instructions](./Instructions.md), build fixed sequences as [topics](./Topics.md) and save recurring transformations in the [Prompt Tool](./Prompt Tool.md). In the [Agent Builder](./Agent Builder.md), instructions and knowledge sources play this role.

Skills are written by whoever knows the task best, not by IT. The auditor who has written findings for years describes the process, attaches two successful examples and tests with a real case. A skill needs an owner who maintains it. If the template changes, the skill has to follow, otherwise the agent produces the old format for months.

_Common misconception:_ A skill does not make the agent smarter. It only gives it the knowledge that until now existed only in colleagues' heads.

_In practice:_

> “I explain to the agent every single time how our audit findings are structured.”
>
> “On the Microsoft Copilot harness, put that in a skill: structure, two examples, the severity rule. On the standard harness, write it into the instructions.”
