---
title: Scheduled Prompts
description: Recurring prompts in Microsoft Copilot that run on their own at set times, such as a Monday summary of unread emails
aliases: [Scheduled prompt, Schedule this prompt, Recurring prompts, Geplante Prompts]
---

Scheduled prompts are [prompts](./Prompt.md) in [Microsoft Copilot](./Microsoft Copilot.md) that you write once and then let run on their own at set times. Every Monday at eight, a summary of the emails that came in over the weekend. Every Friday, the open points from the week's meetings. Copilot runs the prompt at the chosen time, and the answer is waiting in your chat history when you need it.

You create a scheduled prompt straight from the chat. Write the prompt as usual and check that the answer is what you want. Then hover over the prompt and choose “Schedule this prompt”. You set when it runs, how often, and whether you want an email notification once the answer is ready. Finished answers appear in the chat list with their own icon. Under “Settings and more” you find the overview of all your scheduled prompts and can run any of them right away, change the schedule, turn it off or delete it. This works in Copilot Chat, in Copilot in Teams and in Outlook, and only in the work tab with access to your work data (Work IQ).

The limits are modest but real. You need a Copilot license. As of November 2026, Microsoft allows up to ten scheduled prompts per person. The feature depends on “connected experiences” in Microsoft 365, which an admin or you yourself can switch off. And the prompt runs with your permissions: it sees exactly the emails, files and appointments you see. Forwarding an answer without checking it remains your decision, not Copilot's.

The value lies in tasks that are always the same and where a [prompt template](./Prompt-Vorlage.md) already works well. Scheduling the template is the next step: you save the writing and the remembering. The more precisely the prompt specifies the output format, such as “table with sender, topic, action needed”, the more useful the results will be week after week.

A scheduled prompt is clearly different from an [autonomous agent](./Autonomer Agent.md). The prompt asks a question at a fixed time and gives you an answer. It does not act, creates nothing and sends no email. An autonomous agent in Copilot Studio reacts to events, uses tools and carries out several steps. For real [workflow automation](./Workflow-Automatisierung.md) with actions in other systems, the agent is the right tool; for a regular overview, the scheduled prompt is enough.

_Common misconception:_ A scheduled prompt is not an agent. It asks, it does not act. What you do with the answer is up to you.

_In practice:_

> “I keep forgetting to have Monday's weekend emails summarised.”
>
> “Then schedule the prompt. Write it once, set it to Monday at eight, and the summary is sitting in the chat when you open your laptop.”
