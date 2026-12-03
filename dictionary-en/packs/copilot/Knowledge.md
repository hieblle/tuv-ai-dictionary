---
title: Knowledge
description: The knowledge sources of a Copilot Studio agent, such as files, SharePoint, websites or Dataverse, that its answers rest on
aliases: [Knowledge sources, Add knowledge, Allow ungrounded responses, Web Search, Wissensquellen]
---

Knowledge is the area in [Copilot Studio](./Copilot Studio.md) where you define what your [agent](./Agent.md) draws its answers from. Technically this is [grounding](./Grounding.md): the agent searches the sources, picks the best passages and writes an answer with citations. The method behind it is [RAG](./RAG.md). It works well for “what does the procedure say about this” and less well for comparing two long documents.

With “Add knowledge” you can connect, on the standard [harness](./Harness in Copilot Studio.md): uploaded files, SharePoint sites, files and folders, OneDrive, public websites, Dataverse tables, Azure AI Search, enterprise data through [Copilot connectors](./Copilot Connectors.md) and, in preview, business systems through [Power Platform connectors](./Power Platform Connectors.md). Each source gets a name and a description. Under [generative orchestration](./Generative Orchestration.md) the description decides when the agent searches there, so “Audit checklist: the questions we ask per clause” beats “Checklist”.

Limits, as of December 2026: an uploaded file may have up to 512 MB, and an agent can hold up to 500 files. Files with a [sensitivity label](./Sensitivity Labels.md) or password protection are not supported. Added from SharePoint or OneDrive, they can show the status “Ready” and still give no answers. A public website must be indexed by Bing, and its URL may be at most two levels deep. On a SharePoint site, only files under 7 MB are used unless there is a Microsoft 365 Copilot licence in the tenant.

Permissions differ by source. For SharePoint, OneDrive, Dataverse and connectors the user signs in, and the agent answers only from content this person may open. Uploaded files are copied to the agent and answer for everyone who may use it. That is the most common cause of unintended sharing. Check with IT before uploading anything confidential.

Two settings under Settings, Generative AI decide a lot. With “Allow ungrounded responses” off, the agent blocks every answer for which it used no knowledge source and no tool, and the Fallback topic responds instead. That can also catch a harmless follow-up question. “Use information from the web”, shown as “Web Search” on the Overview page, searches all public websites through Bing. Turn it off unless the agent should research the open web. Both settings require generative orchestration. Under classic orchestration, knowledge is only a fallback through [generative answers](./Generative Answers.md) when no [topic](./Topics.md) matches.

_Common misconception:_ Knowledge is not “trained into” the model. The agent looks it up at runtime. Update a SharePoint document and the answers change; an uploaded file you upload again.

_In practice:_

> “The agent is making up deadlines that are not in our travel policy.”
>
> “Check whether ‘Allow ungrounded responses’ and ‘Web Search’ are on. Turn both off. Then it answers only when it has found something in your sources.”
