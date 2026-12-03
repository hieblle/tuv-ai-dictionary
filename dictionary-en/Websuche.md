---
title: Web Search
description: The AI fetches current information from the internet and uses it as context; in Copilot this runs through Bing
aliases: [Web grounding, Live data, Internet search, Browsing, Websuche]
---

Web search means the AI looks things up on the internet before answering and uses the pages it finds as context. Microsoft Copilot does this through the Bing search service. Microsoft's documentation also calls it web grounding.

A model's [parametric knowledge](./Trainingswissen.md) ends at its [knowledge cutoff](./Knowledge Cutoff.md). If you ask about the current edition of a standard or a new regulation, the model has to guess or search. With web search it fetches the information fresh and adds it to the conversation as [contextual knowledge](./Kontextwissen.md). You can tell by the links in the answer. In Copilot Chat, the Sources button below the answer shows the pages used and the exact search query that was sent to Bing.

In Copilot, web search is available unless your organisation's admin has switched it off. Your own switch is in Copilot Chat under Chat settings, Personalization, Advanced: the “Web search” toggle. As of December 2026, the former Work and Web tabs are gone. The Work IQ button decides whether Copilot uses your work data, and web search is set separately. Agents built in Copilot Studio have their own web search setting, chosen by whoever built the agent.

Web search does not solve every problem. The AI finds what is on the web, and that can be outdated, one-sided or wrong. A blog post from three years ago is processed just like the current page of the authority. The model also summarises what it finds and can twist details along the way. So the rule is: open the links and check whether the source really says that, see [grounding](./Grounding.md).

In everyday work, web search is useful for market research, published standards and regulations, or background on a customer before a meeting. For internal matters you need an attached file or [RAG](./RAG.md) over your work data.

For confidential topics, know what leaves your organisation. Copilot does not send your whole prompt or your files to Bing, only a short query of a few words, without your user or tenant identity. According to Microsoft, these queries are not used for advertising or for training models. They do fall outside the data protection terms that cover your prompts, and outside the EU Data Boundary. A customer name from your question can end up in the query.

_Common misconception:_ “Copilot is online, so it knows everything current.” Only if web search is on and was actually triggered for this question. Otherwise it answers from parametric knowledge.

_In practice:_

> “Copilot told me the funding programme is still running, but it ended in the summer.”
>
> “Check in the chat settings whether web search is on. Then ask again and open the page it lists under Sources.”
