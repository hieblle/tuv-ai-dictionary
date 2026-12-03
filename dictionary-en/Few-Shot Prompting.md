---
title: Few-Shot Prompting
description: Showing the AI one or two sample pieces in the prompt so that it hits the right style and form
aliases: [Giving examples, Few-shot, Zero-shot, One-shot]
---

Few-shot prompting means showing the AI one or two finished samples in the [prompt](./Prompt.md) instead of describing at length what you want. The name comes from the fact that the model understands where things are heading after only a few examples (“few shots”). If you give no example at all, that is called zero-shot, and with exactly one example, one-shot. One example you really like says more than three paragraphs of explanation.

The reason lies in how a [language model](./Sprachmodell.md) works. It continues patterns. If you show it two findings from earlier audit reports in your house style and then give it the notes for a third, it writes the third finding in the same style. Length, sentence structure, form of address, technical terms, all of it is taken from the examples. Descriptions like “casual but professional”, on the other hand, are stretchy. Everyone understands something different by them, and so does the model.

This is what it looks like in practice. You want Copilot to write meeting minutes in your format. Instead of explaining the format, you paste in a good set of old minutes or reference the file and write: “Here are minutes the way we do them. Create minutes with the same structure from the following transcript.” Or in sales: paste in two successful follow-up emails, then the customer data for the third. The same works in the instructions of an agent, where one sample answer shows the format more clearly than a description.

A few rules help. Use examples that are good, because mistakes get copied too. Mark clearly what is example and what is task, for instance with “Example 1:” and “Now your task:”. One to three examples are usually enough. More fills the [context window](./Kontextfenster.md) without improving much. And pay attention to what is in the examples: real customer names or [personal data](./Personenbezogene Daten.md) can end up in the new text. Replace them with placeholders unless the task needs them and the rules of your organisation allow it.

Examples and [output format](./Ausgabeformat.md) complement each other. The format says what should come out, the example shows it. Combining both gets you results that need little reworking.

_Common misconception:_ Many people try to describe their style in words and are disappointed that the AI does not hit it. A pasted sample text usually solves that on the first attempt.

_In practice:_

> “I have explained to Copilot five times how our course descriptions should sound. It just does not get it.”
>
> “Stop explaining and give it examples. Paste in two of our best descriptions and say: this is how it should sound, now do that for the new seminar. That works almost every time.”
