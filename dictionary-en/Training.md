---
title: Training
description: The learning process before release, in which a model learns from huge amounts of text; it learns nothing new in the chat
aliases: [Pre-training, Model training]
---

Training is the process by which a [model](./Modell.md) learns to produce text. Before release, it reads huge amounts of text, such as websites, books, specialist articles and program code, and adjusts itself so that it can predict common continuations.

The process has two phases. In the first, the [language model](./Sprachmodell.md) only learns how language is built and what the texts contain. In the second, people teach it to answer helpfully, follow instructions and decline sensitive requests. Both happen at the model provider, take weeks to months and use a great deal of computing power. Then the model is finished. What it knows after that is its [training knowledge](./Trainingswissen.md), and the date up to which the texts reach is its [knowledge cutoff](./Knowledge Cutoff.md).

In the chat, the model learns nothing new. This is the point most often misunderstood in the office. If you explain to Copilot today how your report numbers are structured, the model will not know that tomorrow in a new chat. The model itself stays unchanged, only the visible history in the window keeps the information. If you want to give it something permanently, you have three options: a [prompt template](./Prompt-Vorlage.md), custom instructions in Copilot's personalisation settings, or an agent with fixed instructions and knowledge sources, built in [Agent Builder](./Agent Builder.md) or Copilot Studio. Copilot can also save facts about you across chats, see [memory](./Memory.md). All of these are notes handed to the model each time. None of them is training.

A separate question is whether a provider uses your input to train future models. With consumer chatbots on a private account, that can happen depending on the settings. For Microsoft Copilot with your work account, Microsoft states that prompts, answers and the work data Copilot accesses are not used to train the underlying models. The same holds for agents in Copilot Studio. More on this under [data use by the provider](./Datennutzung durch den Anbieter.md). This promise does not decide what may go into Copilot at all. That is set by your organisation's rules.

_Common misconception:_ “Yesterday I taught Copilot how our report numbers are built.” You did not. You mentioned it in a chat history. The training was completed long before.

_In practice:_

> “If I paste our audit checklist into Copilot, does the model learn it and pass it on to other companies?”
>
> “No. The model learns nothing in the chat, its training is finished. And with your work account, Microsoft does not use your prompts for training. Whether the checklist may go into Copilot at all is a question for our AI policy.”
