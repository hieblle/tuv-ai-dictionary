---
title: Semantic Index
description: Automatically built index over Microsoft 365 data that lets Copilot search by meaning rather than exact words
aliases: [Semantic indexing, Semantic Index for Copilot, Tenant graph grounding with semantic search]
---

The semantic index is a search layer that Microsoft builds automatically on top of the data in [Microsoft Graph](./Microsoft Graph.md). It lets [Microsoft Copilot](./Microsoft Copilot.md) find content by meaning rather than by exact wording. Ask about the “notice period” and it also finds a document that only says “contract ends after three months”. Microsoft's documentation now mostly says “semantic indexing”.

Under the hood the index uses [embeddings](./Embeddings.md): text is turned into strings of numbers, and similar content ends up close together in that number space. Classic keyword search runs alongside. Together they supply the material Copilot inserts into the prompt before it reaches the language model. The pattern is called [RAG](./RAG.md): search first, then answer.

There are two levels. The user index covers your personal working set: your mailbox, your files, documents that mention you. The tenant index covers SharePoint files across the organisation that several people can access, plus data from [Copilot connectors](./Copilot Connectors.md). Indexed formats include Word, PowerPoint, PDF, OneNote and SharePoint pages. New emails show up almost immediately, new SharePoint documents usually within a day.

The index does not change permissions. For every item it records who may see it and only returns hits you could open anyway, see [security trimming](./Security Trimming.md). A link set to “People in your organisation” does not automatically put a file into the tenant index either. Only when you open the link does it enter your user index. Where content is still visible too widely, the cause is the sharing settings, not the index, see [oversharing](./Oversharing.md).

For admins: the semantic index cannot be switched off. According to Microsoft it is part of Microsoft 365 search. A site that is excluded from search results also leaves the index. With Restricted Content Discovery a site stays indexed but no longer appears in organisation-wide search and Copilot answers. The index is stored in the region of the mailbox or site, so inside the EU for customers of the [EU Data Boundary](./EU Data Boundary.md).

Agents can use the index too. In [Copilot Studio](./Copilot Studio.md) the setting is called “Tenant graph grounding with semantic search”. It improves answers from SharePoint [knowledge](./Knowledge.md) and requires a Microsoft 365 Copilot licence in the tenant. For users without that licence it is billed in [Copilot Credits](./Copilot Credits.md).

_Common misconception:_ Many people think Copilot reads every file in the company for each question. It actually queries the index and receives only a handful of matching passages.

_In practice:_

> “I asked for the ‘onboarding checklist’ and Copilot showed me a document called ‘First week for new colleagues’. How did that happen?”
>
> “That is the semantic index. It searches by meaning, not by file name. Still check whether it is the current version.”
