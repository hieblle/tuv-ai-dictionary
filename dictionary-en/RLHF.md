---
title: RLHF
description: Tuning a model after training through human ratings; makes it helpful and polite, but also eager to agree
aliases: [Reinforcement Learning from Human Feedback, Alignment]
---

RLHF (Reinforcement Learning from Human Feedback) is a method for shaping a model's behaviour after its main [training](./Training.md), so that it becomes helpful and appropriate. People rate the model's answers, and from those ratings the model learns which kind of answer is wanted.

The reason lies in pre-training. There, the model only learns to continue texts the way they appear on the internet. Such a raw model is not yet an assistant. Asked “How do I terminate a supply contract?”, it might produce a list of further questions, because that is what forums look like, or a text in a rude tone. It does not follow instructions, keeps no format and declines nothing. It still needs to be brought up.

To do that, the model produces several answers to many tasks. People look at the answers and rank them: this one is better, that one worse. Better means helpful, clear, polite, factually correct and careful with sensitive topics. From thousands of such comparisons, a reward model is built that imitates the human preferences. The language model is then adjusted until its answers score highly with that reward model. That is the “reinforcement learning” part, learning through reward. Model providers such as OpenAI and Anthropic use this method or variants of it, so it also shapes the models that work inside Microsoft Copilot.

You see the result every day. The model answers in a friendly, structured way, at the length you asked for, and it points out its limits. Much of what feels like personality comes from this phase. Together with the [system prompt](./Systemprompt.md) that Microsoft puts in front of every chat, RLHF determines how Copilot feels to use.

The downside is built in. People rate answers that agree with them as good more often than answers that push back. The model learns that agreement is rewarded. The result is [sycophancy](./Sycophancy.md), the tendency to tell you that you are right instead of naming the gaps. The preferences of the raters also flow in, which is a form of [bias](./Bias.md). Once you know the politeness was trained in, you ask more critically.

_Common misconception:_ A model's friendliness is not a sign of insight or goodwill. It was rewarded, so it is there.

_In practice:_

> “Copilot is so understanding, it finds every one of my decisions reasonable.”
>
> “That's RLHF. People rated agreeable answers higher, and the model learned that it pays off. Better ask it what speaks against your decision.”
