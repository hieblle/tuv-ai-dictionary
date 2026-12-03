---
title: Open-Source Model
description: A freely published AI model that anyone may download and run in their own data centre or on their own computer
aliases: [Open model, Open-weight model, Local AI, On-premises, Open source, Llama, Mistral, Phi]
---

An open-source model is a [language model](./Sprachmodell.md) that its maker publishes freely: anyone may download it and run it on their own machines. The AI can then run on a computer the organisation controls itself: in its own data centre or on a laptop. This is called local AI or on-premises, and the inputs do not leave that environment.

Well-known open models come from Meta with Llama, from Mistral in France and from Alibaba with Qwen. Microsoft publishes open models of its own under the name Phi. Small models run on an ordinary computer, large ones need expensive graphics cards.

The opposite is a closed model: you can use it through a product or an interface, but you never get the model itself. The models behind Microsoft Copilot are of this kind.

For you at work this is background knowledge, not a tool. In your organisation you use the approved Microsoft tools, and none of them asks you to download or install a model. Open models become relevant one level down, when developers build something of their own. Microsoft Foundry, the developer platform in Azure, has a catalogue with thousands of models, open ones from Meta, Mistral and others next to the closed ones. Foundry Local runs a selection of them directly on a device, without a cloud connection (as of December 2026). So an open model does not mean leaving the Microsoft environment.

An organisation chooses one when data may not leave a certain environment, when it wants a model that does not change overnight, or when a small, cheap model is enough for a narrow task such as sorting documents.

The drawbacks are noticeable. Open models are generally less capable than the large closed ones on difficult tasks, long documents and reasoning. A ready-made [AI assistant](./KI-Assistent.md) that sits in Word and Outlook is missing. Someone has to run, update and secure the system. And the errors all language models make, such as [hallucination](./Halluzination.md), occur just the same.

_Common misconception:_ “Open source in-house is automatically secure.” The data stays inside, but who inside can access it and whether the model has weaknesses remain open questions. An open model shifts the responsibility to your own IT; it does not remove it.

_In practice:_

> “I read that you can run an open-source model on your own laptop. Can I install one for the lab reports? Then nothing goes to the cloud.”
>
> “Not on your own, that would be shadow AI. If there’s a real need, IT can deploy an open model from the Foundry catalogue. For everyday work, Copilot with your work account is the approved way.”
