---
title: Scheduled Tasks
description: Prompts in Microsoft Copilot that run on their own at set times, such as a Monday summary of new emails; formerly scheduled prompts
aliases: [Scheduled prompts, Scheduled prompt, Schedule this prompt, Recurring prompts, Task Hub]
---

Scheduled tasks are [prompts](./Prompt.md) in [Microsoft Copilot](./Microsoft Copilot.md) that you write once and then let run on their own at set times. They used to be called scheduled prompts: Microsoft is renaming them, and as of December 2026 the help pages say scheduled tasks. Every Monday at eight, a summary of the weekend's emails. Every Friday, the open points from the week's meetings. Copilot runs the prompt at the chosen time, and the answer is waiting in your chat list.

You create a scheduled task from the chat. Write the prompt as usual and check that the answer is what you want. Then hover over the prompt and choose “Schedule this”. You set when and how often it runs. Finished answers appear in the chat list in bold with their own icon. The overview is in the Task Hub: select the task icon at the top of the left bar and open the tab “Scheduled”. There you run, edit, pause or delete a task.

The limits, as of November 2026: you need the paid licence ([Copilot licences](./Copilot-Lizenzen.md)). Microsoft allows up to 10 active and 50 schedules in total per person. The new version works in Copilot Chat in the browser and in the desktop app. Teams, Outlook and the phone app are not included at first. The task runs with your permissions and sees exactly what you see.

One date matters if you already use the feature. According to Microsoft, the older scheduled prompts will be retired on 31 December 2026 and will not run after that. If you want to keep a schedule, create it again as a new scheduled task. Earlier answers stay in your chat history.

The value lies in tasks that are always the same and where a [prompt template](./Prompt-Vorlage.md) already works well. Specify the output format, such as “table with sender, topic, action needed”. Also write down what Copilot must not do. Microsoft's own examples tell Copilot to ask for approval before sending and not to change the calendar.

This is different from an [autonomous agent](./Autonomer Agent.md) in Copilot Studio. A scheduled task repeats one prompt at a fixed time under your account. An autonomous agent reacts to events, uses tools in other systems and serves a whole team. For real [workflow automation](./Workflow-Automatisierung.md) the agent is the right tool.

_Common misconception:_ A scheduled answer is not a checked answer. Nobody looked at it before it arrived. Read it before you forward anything.

_In practice:_

> “My Monday summary of weekend emails is still an old scheduled prompt.”
>
> “Then set it up again as a scheduled task before the end of the year. Open the prompt, choose ‘Schedule this’ and pick Monday at eight. The old ones stop running.”
