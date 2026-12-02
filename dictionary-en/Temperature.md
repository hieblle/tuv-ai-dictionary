---
title: Temperature
description: A dial for randomness in answers; low means sober and repeatable, high means varied and creative
aliases: [Temperatur, Sampling temperature]
---

Temperature is a setting that controls how much randomness a [language model](./Sprachmodell.md) allows while writing. A low value makes the answers sober, predictable and very similar for the same input. A high value makes them more varied, more surprising and sometimes sloppy.

The mechanism behind it is simple. For each next word, the model calculates several candidates with different probabilities. At low temperature, it almost always picks the most likely candidate. At high temperature, the less likely ones get picked more often. After the first different word, the rest of the answer heads in a different direction. The scale usually runs from 0 to 1, with some providers up to 2. Values around 0 suit tasks with one right answer, such as extracting data from a document, classifying or translating. Higher values suit tasks where you want variety, such as ten suggestions for a campaign title or a relaxed social media post.

In the chat products you usually do not see the dial. ChatGPT, Microsoft 365 Copilot, Claude and Gemini use a fixed value chosen by the provider. Temperature becomes visible where people build their own applications. In Copilot Studio you can set it for generative answers, and the same goes for the Prompt Tool there or the developer consoles from OpenAI, Anthropic and Google. Anyone building a [workflow automation](./Workflow-Automatisierung.md) that reads invoices or sorts tickets usually sets it low. Anyone building an assistant for writing leaves it higher.

If you cannot see the dial, the [prompt](./Prompt.md) gets you part of the way. “Answer briefly and factually, no embellishments” pulls the answer toward the sober end. “Give me five very different suggestions” pulls it toward the varied end. That does not replace the dial, but it helps.

One limit matters. Temperature 0 does not mean the answer is identical every time. Providers run the calculation on many machines in parallel, and tiny rounding differences are enough for a different word to be chosen. This [non-determinism](./Nicht-Determinismus.md) remains even at temperature 0, only to a lesser degree. If you need complete repeatability, a language model will not give it to you.

_Common misconception:_ A high temperature does not make the model smarter or more creative in the sense of better ideas. It makes the word choice more random, with all that follows, including more errors.

_In practice:_

> “Our agent in Copilot Studio is supposed to pull the same fields out of every order email, but it words them differently each time.”
>
> “Turn the temperature in the agent down, almost to zero. Then it gets more consistent. It still won't be completely identical, so better give it a fixed output format too.”
