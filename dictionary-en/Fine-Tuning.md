---
title: Fine-Tuning
description: Retraining a finished model with your own examples so it masters a particular style or format
aliases: [Fine-tuning, Finetuning, Copilot Tuning, Feinabstimmung, Nachtraining]
---

Fine-tuning means retraining a finished language model with your own examples. The [model](./Modell.md) is actually changed in the process, not just supplied with context. It is a second, smaller round of [training](./Training.md) on top of an existing model.

For everyday work, fine-tuning is rarely the right choice. It takes many cleanly prepared examples, specialists, computing time, and a model that someone has to run and maintain. If something changes, it has to be retrained. In most cases where someone wants to “train the AI on our organisation”, what they actually mean is [RAG](./RAG.md): store the documents and retrieve the matching passages for each question. That is cheaper, current right away, and can be checked.

The two approaches solve different problems. RAG brings knowledge into play: what does our procedure say, which edition of the standard applies. Fine-tuning teaches behaviour: how we phrase things, in which format, with which tone. A model that has learned through fine-tuning to always write inspection findings in the same schema does that reliably, but it still knows nothing about yesterday's inspection.

| Goal                                       | Suitable approach                                                           |
| ------------------------------------------ | --------------------------------------------------------------------------- |
| Use current knowledge of your organisation | RAG or an attached file                                                     |
| Enforce a fixed style or format            | Fine-tuning, though a [prompt template](./Prompt-Vorlage.md) is often enough |
| Master the technical language of a niche   | Fine-tuning                                                                 |
| Solve a single task quickly                | Prompt with examples ([few-shot prompting](./Few-Shot Prompting.md))        |

In Microsoft Copilot you do not fine-tune anything yourself. As of December 2026, Microsoft documents a capability called Copilot Tuning as an early access preview for a limited set of customers. With it, an organisation tunes task-specific agents on its own documents, for example for writing documents in the house style, starting from templates in [Agent Builder](./Agent Builder.md). Whether your organisation takes part is a decision for IT, and features may still change. Developers can also fine-tune models in Microsoft Foundry, which is a software project, not an office task.

Before anyone considers either, look at simpler means. A prompt template with two or three examples, or an [agent](./Agent.md) with clear instructions and the right knowledge, usually covers the wish for a certain style.

_Common misconception:_ “We have to train the model on our data so it knows us.” Usually not. What the model should know, you give it as context, as an attached file or through RAG. Fine-tuning changes how the model writes, not what it knows about you.

_In practice:_

> “The service provider is offering to fine-tune a model on our test reports.”
>
> “Ask what exactly they mean. For reports that are added every week, RAG makes more sense, for example an agent with the reports as knowledge. Fine-tuning is only worth discussing if we need a fixed style at high volume.”
