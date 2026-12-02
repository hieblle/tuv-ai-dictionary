---
title: Machine Learning
description: Programs learn patterns from examples instead of programmed rules; the basis of everything from spam filters to language models
aliases: [Maschinelles Lernen, ML]
---

Machine learning (ML) is a branch of [artificial intelligence](./Künstliche Intelligenz.md). Instead of being given fixed rules, a program learns from examples which patterns are hidden in the data. The result of that learning is a [model](./Modell.md).

The difference from classic software is the heart of it. An Excel macro or a formula does exactly what someone wrote into it. If the invoice is over 10,000 euros, send it to management for approval. Every rule comes from a person. In machine learning, those rules do not exist. Instead, the program is shown many examples during [training](./Training.md), say ten thousand emails labelled “spam” or “not spam”. The program searches on its own for features that separate the two groups and adjusts its internal parameters so that its predictions are right as often as possible. Nobody typed in the rule “suspicious senders with lots of exclamation marks”. The model pulled it out of the data.

You already know examples from daily life without calling them that. The spam filter in your inbox. The recommendations in an online shop, which learn from the buying habits of many customers what goes together. The forecast of which items in the warehouse will run short next week. The fraud detection at the bank that flags unusual payments. And the [language model](./Sprachmodell.md) behind ChatGPT, Microsoft 365 Copilot, Claude or Gemini, which learned from huge amounts of text which word is likely to come next.

Two things follow for the office. First, a learned model can be wrong, and in ways no programmer foresaw. There is no rule you could look up and correct. Second, the quality depends on the examples. If a model learns from twenty years of job applications, it also inherits the imbalances of those years. The data shapes the behaviour.

Machine learning covers many methods. The most important one today for text, images and speech is [deep learning](./Deep Learning.md) with neural networks. When the trade press talks about “AI”, it usually means a method from this family.

_Common misconception:_ Machine learning does not mean a program keeps learning while in use. The learning happens in a separate phase before release. After that, the model is fixed.

_In practice:_

> “Why can't IT just teach Copilot never to assign our cost centres wrongly?”
>
> “Because there is no rule in there to change. The model learned from examples. Give it the cost centre list, then it has the right examples in front of it.”
