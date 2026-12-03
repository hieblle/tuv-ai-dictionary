---
title: EU Data Boundary
description: Microsoft's commitment to store and process data of EU and EFTA customers within the EU and EFTA, including for Copilot
aliases: [EUDB, Data Residency, Flex Routing, Advanced Data Residency]
---

The EU Data Boundary (EUDB) is Microsoft's commitment to store and process customer data of organisations in the EU and EFTA within that region. [Microsoft Copilot](./Microsoft Copilot.md) is one of the services this commitment covers. Your prompts, the responses and the data from [Microsoft Graph](./Microsoft Graph.md) that Copilot draws on therefore stay in European data centres. The [semantic index](./Semantischer Index.md) for EU customers is located in the EU as well.

It answers a common data protection question: where does my data go when I use Copilot? For [GDPR and AI](./DSGVO und KI.md), data residency is one building block among several. On its own it does not make the use lawful, but in normal operation it spares you the third-country transfer debate.

For the model call itself there is an exception that admins control: flex routing. If it is allowed, the model computation may happen outside the EU during peak load, in the US, Canada or Australia. The data stays encrypted, storage stays in the EU, only the computing moves for a short time. For tenants created after 25 March 2026, flex routing is allowed by default. Older tenants should check the setting in the Microsoft 365 admin center under Copilot, Settings. [Copilot Studio](./Copilot Studio.md) has its own setting in the Power Platform admin center. It follows the Microsoft 365 setting unless it is stricter.

Four exceptions are worth knowing, as of December 2026. Web search queries go to Bing and are not covered by the EUDB. Models from Anthropic are excluded from the EUDB and are therefore switched off by default for tenants in the EU; an admin has to enable them deliberately. This also affects [model selection](./Model Selection.md) for agents: an Anthropic model is not covered by the commitment. A small amount of pseudonymised data may cross the boundary for security and operations. And organisations with a Multi-Geo configuration do not count as EUDB customers for Microsoft 365.

For makers: the boundary covers Microsoft's services only. A connector or an HTTP request that sends data to another provider's system follows that provider's rules.

_Common misconception:_ “The data stays in the EU” does not mean nobody outside the EU could ever access it. The EUDB is a commitment about where data is stored and processed, not an answer to every question about access by authorities in third countries.

_In practice:_

> “Our data protection officer wants it in writing that Copilot sends nothing to the US.”
>
> “For storage and processing the EU Data Boundary applies, it's in the Product Terms. As a blanket statement it isn't true, though: web search goes to Bing, and if flex routing is allowed, the model computation can run outside during peak load. Check the setting, then you can document it properly.”
