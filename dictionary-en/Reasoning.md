---
title: Reasoning
description: A mode in which the model computes for longer before answering; better for tricky tasks, slower, not always needed
aliases: [Reasoning mode, Thinking, Thinking mode, Think deeper, Deep reasoning, Reasoning model, Denkmodus]
---

Reasoning (called thinking in some tools) means that a [model](./Modell.md) works through an intermediate step before the actual answer. It first produces an internal draft in which it breaks the task down, runs through options and corrects itself, and only then formulates the answer.

In Copilot Chat you find reasoning in the model selector under the name Think deeper. In the default setting, Auto, Copilot decides on its own whether a prompt needs it. The built-in agents Researcher and Analyst are designed for this deeper kind of work, which is why they take minutes. While the model is thinking, you usually see a note and sometimes a summary of the intermediate steps.

Technically, the intermediate step is nothing more than additional text that the [language model](./Sprachmodell.md) produces for itself. Because it works one word at a time, it helps to write down partial results before stating the final result. It is the same principle as the prompting technique [chain of thought](./Chain of Thought.md), except that the model does it on its own.

The benefit shows in tasks with several dependencies: a quote calculation with tiered discounts, checking whether a test report meets three requirements of a standard at the same time, or analysing contradictory information across several documents. Here reasoning catches careless mistakes that a fast model makes.

The price is time. An answer takes half a minute or more instead of seconds. A simple rule: if you would have to work the task out on a piece of paper yourself, reasoning is worth it. If you could answer it off the top of your head, it is not.

In Copilot Studio you meet reasoning in two places, as of December 2026. Models tagged “Deep” in the model list are reasoning models. And the setting “Deep reasoning”, still a preview, lets an agent call in a reasoning model for single difficult steps, on its own or where your instructions use the word “reason”. Both cost more, because reasoning models are billed by tokens in Copilot Credits on top of the normal rates.

Even with reasoning, the result remains a draft. The model can go wrong in the intermediate steps just as in the answer. Your check is still needed, see [human-in-the-loop](./Human-in-the-Loop.md).

_Common misconception:_ Reasoning does not make the model smarter in the sense of more knowledge. It has the same training knowledge and the same [knowledge cutoff](./Knowledge Cutoff.md), it just uses more computing time to combine what it knows more carefully.

_In practice:_

> “Should I pick Think deeper for the tiered prices in the quote?”
>
> “Yes, that's exactly the case for reasoning. Several conditions that have to fit together. You won't need it for the cover email afterwards.”
