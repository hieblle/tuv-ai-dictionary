---
title: Grounding
description: Basing answers on specific documents or links, visible through citations, so you can verify the statement
aliases: [Source references, Citations, References, Quellenangabe]
---

Grounding means an AI answer is based on specific sources: a document, an email or a web page that the model actually had in front of it while answering. You can see it in the citations, that is, numbered references, links or file names in the answer.

Grounding happens when the model works with material that was brought into the conversation. With [web search](./Websuche.md) that is the pages it found, with [RAG](./RAG.md) the retrieved passages, with an attachment the file itself. Microsoft Copilot knows three such sources: content you attach or reference, the web (web grounding), and your work data (work grounding), meaning your emails, files, chats and meetings. Work data requires a Microsoft 365 Copilot (Premium) licence. As of December 2026, you switch it with the Work IQ button at the top of the chat, which has replaced the former Work and Web tabs. Web search has its own toggle in the chat settings.

Without a source you can only guess whether a figure comes from the current contract or from the model's [parametric knowledge](./Trainingswissen.md). With a source you open the document, find the passage, and see within a minute whether the statement is correct. That is [human-in-the-loop](./Human-in-the-Loop.md) in practice: check where things come from before anything goes out.

Still, be careful: sources can be invented too. A model that answers without web search, work data or an attached file has no grounding and can produce convincing titles, authors and links that do not exist. That is a form of [hallucination](./Halluzination.md). Hence the rule: open the link, read the passage. A source you have not looked at is not a check. A quieter error: the source exists, but it is the wrong one, such as an old edition or a draft. A glance at the date and file path helps.

It pays to actively demand grounding. Additions to your [prompt](./Prompt.md) such as “Use this file only” or “For every statement, say which document and section it comes from” make the answer checkable. If you build an agent in Copilot Studio, you can go one step further and switch off the setting “Allow ungrounded responses”. The agent then only answers when it has used one of its knowledge sources or tools.

_Common misconception:_ “If there are links, the answer is backed up.” Only once you have opened the link and found the passage is it backed up.

_In practice:_

> “Copilot says the delivery period was shortened to 14 days, with a source.”
>
> “Which file is it citing? Open it and see whether that is the signed contract or the draft from purchasing. If it is the draft, reference the signed version with a slash and ask again.”
