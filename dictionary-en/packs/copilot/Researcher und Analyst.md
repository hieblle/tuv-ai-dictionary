---
title: Researcher and Analyst
description: Two agents built into Microsoft Copilot, Researcher for in-depth research with sources, Analyst for analysing data files
aliases: [Researcher, Analyst, Researcher agent, Analyst agent, reasoning agents]
---

Researcher and Analyst are two agents that Microsoft ships with [Microsoft Copilot](./Microsoft Copilot.md). Both work through a task in several steps before they answer ([reasoning](./Reasoning.md)), and both take noticeably longer than the normal chat. Researcher is built for research, Analyst for data.

Researcher is what other products call [deep research](./Deep Research.md), with access to your work environment. It breaks a question into sub-questions, often asks clarifying questions first, then searches the emails, meetings, files and chats you have access to, connected systems and the web. The result is a structured report with citations. You can limit the search to work content, to the web, or use both. According to Microsoft, simple requests take under five minutes and complex ones 10 to 45 minutes. A typical request: “Summarise what we know internally about the new machinery regulation and add the current state of the standards.”

Analyst is the data counterpart. You attach Excel sheets, CSV files or other data and ask a question in plain language. Analyst calculates statistics, looks for trends and outliers and returns a report with charts and tables. Example from a lab: “Here are the measurement series of the last three years by test bench. Where do the values drift, and what stands out?” Microsoft recommends Analyst for spreadsheet tasks.

You find Analyst under Agents in the Copilot app. Researcher is there too, and also in the chat box under the plus button as “Research a topic”. Both need the paid licence ([Copilot licences](./Copilot-Lizenzen.md)). [Microsoft Copilot Chat](./Microsoft Copilot Chat.md) alone does not include them. There is also a quota: as of December 2026, Microsoft states a maximum of 25 Researcher queries per person per month.

In Researcher you can choose the model, including models from Anthropic if your admins have enabled them. Admins can also block both agents for the organisation.

What comes out is groundwork, not a finished result. Researcher cites its sources, and you should open the important ones before a figure goes into a report for a customer ([hallucination](./Halluzination.md)). Analyst can misread your data even when the calculation itself is correct. Both only see what you are allowed to see and follow your organisation's rules for data protection, such as [DLP](./DLP.md) policies.

_Common misconception:_ Researcher is not just “chat with web search”. It plans, asks back, searches in several rounds and takes minutes to do so. For an answer in seconds, use the normal chat.

_In practice:_

> “I asked Researcher when the next team meeting is, and it took five minutes.”
>
> “That's not what it's for, and it used up one of your monthly queries. Ask the chat. Keep Researcher for the standards comparison that would cost you a day.”
