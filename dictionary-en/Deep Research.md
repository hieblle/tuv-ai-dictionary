---
title: Deep Research
description: A mode in which the AI researches for several minutes, reads many sources and delivers a report with citations
aliases: [Tiefenrecherche, Research mode, Deep research report, Researcher]
---

Deep research is a way of working in which the AI does not answer right away but researches first. It searches the web or your organisation’s data, reads many sources, compares, searches again and finally writes a longer report with source references. In Microsoft Copilot this job is done by an agent called Researcher.

The difference from an ordinary [web search](./Websuche.md) is depth. A normal answer with web search relies on a handful of hits and arrives in seconds. Researcher plans the research, formulates sub-questions, often asks you a clarifying question first, notices what is missing and keeps looking. According to Microsoft, simple questions take under five minutes and complex ones ten to 45 minutes. The result reads like a dossier: an outline, figures, charts, citations with links.

You find Researcher in the Copilot app: select the plus sign in the chat box, then “Research a topic”, or open it from the list of agents (as of December 2026). You can decide whether it should use the web, your work data or both. Work data means the emails, files, meetings and chats you have access to. Researcher needs the paid Copilot add-on licence, and Microsoft limits it to 25 requests per person per month. A quick factual question belongs in the normal chat.

The mode makes sense for questions you would otherwise spend half a day on: what changed between two editions of a standard, how accreditation requirements differ in three countries, what your organisation already knows about a customer before an audit.

You still have to check. Researcher provides citations, but it can misquote a source or treat a weak source like a strong one. So open the three most important figures or claims and read whether the source really says that. Watch the dates too: a report can sound current and still rest on old pages. More on handling evidence under [grounding](./Grounding.md).

If the report is long but tells you nothing new, or many sources lead back to the same website, narrow the question and state in the [prompt](./Prompt.md) which kinds of sources you want, such as standards bodies, public authorities or the trade press.

_Common misconception:_ “With sources it is reliable now.” Sources make the report checkable, not automatically correct. You have only checked once you have read the source.

_In practice:_

> “I need an overview by Friday of what the new edition of the standard changes for our inspections.”
>
> “Give that to Researcher in Copilot, it gives you a report with links. I’d then read the clauses it cites in the standard itself, summaries of standards are often imprecise.”
