---
title: Mixture of Experts
description: A design in which a large model is made of many sub-models and only a few of them compute for each request
aliases: [MoE, Expert model]
---

Mixture of Experts (MoE) is a way of building large language models. Instead of one enormous block of computation, the [model](./Modell.md) consists of many sub-models, called experts. For each request, only a few of them become active. The whole model is very large, but each answer uses only a small part of it.

An office picture helps. Imagine a department with many specialists: contract law, accounting, engineering, foreign languages. When a request comes in, someone at reception passes it to the two people who fit best. The others keep working on other requests. That is how MoE works. A small dispatcher, called a router, decides for each [token](./Token.md) which experts should do the computing. The experts are not subject areas in the human sense. Which expert handles what emerged on its own during training, and often it cannot be labelled cleanly.

The benefit is speed and cost. A [language model](./Sprachmodell.md) tends to get better when it has more parameters, meaning more learned numbers. But in a classic design every answer has to pass through all the parameters, and that costs time and electricity. With MoE, a provider can build a model with a very large number of parameters, of which only a fraction works on any given answer. The model has learned a lot but responds almost as fast as a smaller one.

You will meet the term in the trade press and in descriptions of open-source models. When an article mentions “total parameters” and “active parameters”, it is describing an MoE model, and the second figure is the smaller one. Other providers say nothing about the design. Whether the models inside Microsoft Copilot are built this way is not published, so take such claims only from the provider's own documentation.

Do not confuse MoE with the Auto setting in Copilot Chat. There, Copilot picks between whole models for each prompt, a fast one or one with [reasoning](./Reasoning.md). MoE happens inside a single model. For your own work it changes nothing: you write the same prompt and get the same kind of answer. The term mainly helps you make sense of articles and announcements.

_Common misconception:_ An MoE model is not several models you can choose between. It is one model that distributes work internally, and from the outside you see none of it.

_In practice:_

> “The article says the new model has a few hundred billion parameters, but only a fraction of them are active. What does that mean?”
>
> “That's Mixture of Experts. The model is big, but only a small part computes for each request. That's why it's fast even though it has learned a lot.”
