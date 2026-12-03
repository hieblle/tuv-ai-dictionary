---
title: Microsoft Foundry
description: Microsoft's developer platform on Azure for building agents and AI applications with code, a free choice of models and Azure services
aliases: [Azure AI Foundry, Azure AI Studio, Foundry, Foundry Agent Service, Foundry Models, Model catalogue]
---

Microsoft Foundry is Microsoft's platform on Azure for developers who build agents and AI applications. Where [Copilot Studio](./Copilot Studio.md) is the workshop for makers who put an agent together without programming, Foundry is the workshop for software teams who write code. It was called Azure AI Studio and later Azure AI Foundry. As of December 2026 the name is Microsoft Foundry.

The model catalogue (Foundry Models) offers thousands of models from Microsoft, OpenAI, Anthropic, Meta and others, including [open-source models](./Open-Source-Modell.md). The Foundry Agent Service runs agents: simple ones made of instructions, a model and tools, and hosted agents, where developers bring their own code and Foundry takes care of operation. Around that sit Azure services for search, document processing and speech, plus tools for [evals](./Evals.md) and monitoring.

When does a use case leave Copilot Studio for Foundry? When the platform gets in the way. Typical signs: the solution has to crawl many websites regularly, for example regulatory pages across countries. Users sign in without a Microsoft work account, as in a customer portal with its own login. A particular model or a fine-tuned one is required. Thousands of documents have to be processed in bulk. Or the result is software that developers version, test and deploy with their own toolchain. Such projects are handed over to developers, and your description of the use case becomes the brief.

Two things change with the move. Billing is Azure consumption: model usage, search, storage and hosting are paid by use, whatever Copilot licences people hold. And responsibility shifts: security, [guardrails](./Guardrails.md), tests and operation sit with the team that builds the solution.

Foundry and Copilot Studio are not an either-or. A Foundry agent can be attached to a Copilot Studio agent as a [connected agent](./Child Agents und Connected Agents.md), in preview as of December 2026. Developers can also publish a Foundry agent to Microsoft Copilot and Teams, where it counts as a [custom engine agent](./Custom Engine Agent.md) and needs admin approval for the whole organisation. And a Foundry agent can offer an endpoint for the [A2A protocol](./A2A-Protokoll.md). A common pattern: the heavy processing runs as code in Foundry, and a Copilot Studio agent in Teams is where the experts review and approve the results.

_Common misconception:_ Foundry is not the better Copilot Studio. It is a different tool for a different team, and most use cases in a department never need it.

_In practice:_

> “We want to monitor the regulators' websites in twelve countries and get a summary of the changes every week. Can I build that in Copilot Studio?”
>
> “The crawling and document processing belong in a developer project on Microsoft Foundry. What we can build ourselves is the agent in Teams where your experts review the changes.”
