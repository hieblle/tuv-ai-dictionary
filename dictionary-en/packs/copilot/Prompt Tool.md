---
title: Prompt Tool
description: Tool in Copilot Studio that runs a single model call with fixed instructions, inputs and a model of your choice
aliases: [Prompt, Prompt builder, Prompt assistant, Custom prompt, AI Builder prompts, Run a prompt]
---

The prompt tool is a [tool](./Tools.md) in [Copilot Studio](./Copilot Studio.md) that runs exactly one call to a language model: fixed instructions, plus inputs from the conversation, and out comes a text or a structured answer. In the interface the tool type is simply called “Prompt”. You create it in the agent under Tools › Add a tool › Prompt. That opens the prompt builder, an editor in which you write the instruction, add inputs with “+ Add content”, enter sample values and select Test.

Typical uses are clearly bounded subtasks. Pulling the standard, the clause and the severity out of an audit finding. Sorting an incoming enquiry into one of five categories. Reading the measured values from a lab report. Inputs are text. Images and PDFs work when you test a prompt on its own, but according to Microsoft not yet when the prompt runs as a tool inside an agent (as of December 2026). Optionally you attach Dataverse tables as knowledge so the prompt answers with [grounding](./Grounding.md) in your organisation's data. The same prompt can also sit inside a topic or run as the action “Run a prompt” in an [agent flow](./Agent Flows.md). The same building block exists in [Power Automate](./Power Automate.md) and Power Apps.

One special feature is the model choice per prompt. At the top of the prompt builder you pick a model. The default is a small, fast one. Next to it are larger general models and reasoning models, and, if your admin allows external models, models from Anthropic. You can also connect a model you deployed yourself in [Microsoft Foundry](./Microsoft Foundry.md), formerly Azure AI Foundry. That applies only to prompts, not to the agent's primary model, which is set through [model selection](./Model Selection.md). In Copilot Studio, prompts are billed in [Copilot Credits](./Copilot Credits.md), and the rate depends on the tier of the chosen model.

The difference from the agent's [instructions](./Instructions.md): the instructions steer the whole conversation, while a prompt tool does one bounded step with the same instruction every time. That makes it easy to test before the agent uses it. Two things are good to know as of December 2026. The prompt tool exists only in the standard [harness](./Harness in Copilot Studio.md). The Microsoft Copilot harness has no separate prompts and uses skills instead. And if you share an agent for co-authoring, the prompt is not shared automatically: share it with the other [maker](./Maker.md) separately.

_Common misconception:_ A prompt tool is not a chat. It has no memory between two calls and sees only what you pass it as input.

_In practice:_

> “Our agent should pull the certificate number and the expiry date out of incoming emails. Does that go into the instructions field?”
>
> “Better as a separate prompt tool. You write the instruction once, test it with real emails and give it a clear name and description. The agent then calls it.”
