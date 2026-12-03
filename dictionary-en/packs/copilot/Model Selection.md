---
title: Model Selection
description: Setting in Copilot Studio where you choose an agent's primary language model, including models from external providers
aliases: [Primary AI model, Orchestration model, External models, Deep reasoning, Modellauswahl]
---

Model selection is the setting in [Copilot Studio](./Copilot Studio.md) where you decide which [language model](./Sprachmodell.md) your agent uses. You find it on the agent's Overview page in the section “Model”. The chosen model is called the primary AI model: with [generative orchestration](./Generative Orchestration.md) it plans which topics and tools to use and writes the answers.

A new agent starts with the default model. As of December 2026, in the standard [harness](./Harness in Copilot Studio.md) this is an entry called “GPT Chat Latest”. It keeps the agent on the current GPT chat model from OpenAI without you changing anything. Other models in the list carry tags. General stands for fast everyday models, Deep for models built for multi-step [reasoning](./Reasoning.md), Auto for models that switch between the two on their own. Preview and Experimental mark models that are not meant for production. Cross-geo means that data may be processed outside your region.

Models from Anthropic, xAI and Mistral count as external models. Administrators have to allow them twice: in the Power Platform admin center (“Turn on external models”) and per provider in the Microsoft 365 admin center. Microsoft describes Anthropic as its subprocessor, working under Microsoft's oversight. Models from xAI and Mistral run outside Microsoft under the provider's own terms. If you work in the EU, look at the tags closely: as of December 2026 the default model is listed for Europe without the cross-geo tag, the Anthropic models with it. Whether that is acceptable is a question for IT and data protection.

Three further model settings are often confused with the primary model. Deep reasoning is a preview feature you turn on in the agent's settings. The agent then brings in a reasoning model for single difficult steps, either on its own or because the word “reason” appears in the [instructions](./Instructions.md). According to Microsoft it is available only in the United States and the EU, comes without a commitment on where data is processed, and costs additional [Copilot Credits](./Copilot Credits.md). The [prompt tool](./Prompt Tool.md) has its own model choice. And agents on the Microsoft Copilot harness have their own model list.

A model switch changes how the agent behaves. After every switch, test with the same questions as before, for example with [agent evaluations](./Agent Evaluations.md), before everyone sees the agent.

_Common misconception:_ A bigger or newer model is not automatically the better choice. For a lookup agent with clear knowledge sources the default model is often enough, and it answers faster.

_In practice:_

> “I don't see any Anthropic models in our list. Don't we have them?”
>
> “External models have to be allowed by IT first, in the Power Platform admin center and in the Microsoft 365 admin center. Ask there whether that is wanted for your environment.”
