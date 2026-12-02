---
title: Deep Learning
description: Machine learning with neural networks made of many layers; the technology behind today's language and image models
aliases: [Neural network, Deep neural network]
---

Deep learning is a form of [machine learning](./Maschinelles Lernen.md) that uses artificial neural networks. Such a network consists of many layers of simple computing nodes, connected one after another. “Deep” refers to that depth, the large number of layers. Practically every [language model](./Sprachmodell.md) and every image model you work with today is built this way.

The principle is inspired by nerve cells, but much simpler. Each node takes in numbers, weights them and passes the result on to the next layer. The first layers pick up coarse features, such as edges in an image or common word fragments in a text. Later layers combine those into more complex patterns: a face, a sentence structure, a tone of voice. During [training](./Training.md), the weights are adjusted step by step so that the network gets the examples right more and more often. In large language models there are billions of these weights. Nobody sets them by hand, and nobody can say afterwards exactly which weight stands for what.

The idea is old, but the breakthrough only came around 2012. That year a deep network won a well-known image recognition contest by a wide margin. Two things had to come together that were missing before. First, enough data: the internet suddenly provided millions of labelled images and vast amounts of text. Second, enough computing power: graphics cards, originally built for games, could run the many similar calculations in parallel. Since then a simple observation has held: more data, more computing power and bigger networks usually give better results. That is why the models behind ChatGPT, Microsoft 365 Copilot, Claude or Gemini have grown so large.

For everyday work, deep learning explains two experiences. First, why these tools can do so much that cannot be written down as rules, such as matching a tone of voice or describing a photo. Second, why they sometimes go wrong in ways nobody can explain. The network learned patterns, not rules. When an error shows up, the provider cannot simply fix a line of code.

_Common misconception:_ A neural network is not a replica of a brain. It is a very large calculation with numbers that were tuned from examples.

_In practice:_

> “How can Copilot read a photo of the flip chart and turn it into tasks? Nobody programmed that.”
>
> “Not programmed, learned. That's deep learning. The network learned from millions of images and texts what handwriting is and what a task looks like. That's why it usually works, and why it sometimes misreads something.”
