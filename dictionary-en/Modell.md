---
title: Model
description: A specific, fully trained version of a language model with its own quality and speed; Copilot works with several of them
aliases: [AI model, Modell]
---

A model is a specific, fully trained version of a [language model](./Sprachmodell.md). The GPT models from OpenAI and the Claude models from Anthropic are examples. Each has its own [training](./Training.md), its own [knowledge cutoff](./Knowledge Cutoff.md) and its own behaviour.

The product and the model are not the same thing. Microsoft Copilot is the product: the chat, the connection to Outlook, Teams and SharePoint, the data protection around it. The models inside come from OpenAI and, where your organisation allows it, from Anthropic. When Microsoft brings in a new model, the interface usually stays the same, but the answers change.

Models differ in quality, speed and cost. Large models write more accurately, follow instructions more closely and make fewer mistakes on complex tasks. Small models answer faster and cost less to run. Some models also offer [reasoning](./Reasoning.md), a mode in which the model computes for longer before answering.

In Copilot Chat you choose with the model selector. As of December 2026 it offers Auto, Quick response and Think deeper. In Auto, the default, Copilot decides for each prompt whether a fast model is enough or a reasoning model is needed. The selector can also list models by name, among them Claude. Whether you see Claude depends on a setting your administrators control. For organisations in the EU, Microsoft is changing the default of that setting in December 2026, so ask IT what applies to you. A simple rule: stay on Auto for emails, summaries and translations, and pick Think deeper for an analysis across several documents or a calculation with many conditions.

If you build an [agent](./Agent.md) in Copilot Studio, you choose the model yourself. Every agent has a primary model that plans the steps and writes the answers. The list contains OpenAI models and, if your administrators allow external models, models from Anthropic and other providers. Models tagged as preview or experimental are for trying out, not for agents that colleagues rely on. Microsoft upgrades the default model from time to time, so test your agent with the same questions after every model change.

_Common misconception:_ “Copilot” is not a model but a product. The same product can use a different model today than it did three months ago, without you having changed anything.

_In practice:_

> “Why have Copilot's summaries been structured differently since last week?”
>
> “Microsoft has probably switched the model behind it. The interface stays, the model doesn't. Check whether your prompt template still fits.”
