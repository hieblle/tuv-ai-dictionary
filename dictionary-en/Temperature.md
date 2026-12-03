---
title: Temperature
description: A dial for randomness in answers; low means sober and repeatable, high means varied and creative
aliases: [Temperatur, Sampling temperature]
---

Temperature is a setting that controls how much randomness a [language model](./Sprachmodell.md) allows while writing. A low value makes the answers sober, predictable and very similar for the same input. A high value makes them more varied, more surprising and sometimes sloppy.

The mechanism behind it is simple. For each next word, the model calculates several candidates with different probabilities. At low temperature, it almost always picks the most likely candidate. At high temperature, the less likely ones get picked more often. After the first different word, the rest of the answer heads in a different direction. Values around 0 suit tasks with one right answer, such as extracting data from a document, classifying or translating. Higher values suit tasks where you want variety, such as ten suggestions for the title of a training course.

In Microsoft Copilot you do not see the dial. The chat uses a value chosen by Microsoft. Temperature becomes visible in Copilot Studio, in the prompt tool. In the prompt builder you open the three dots at the top, then Settings, and find a slider from 0 to 1. The default is 0, the predictable end. With a reasoning model the slider can be greyed out. The agent itself, meaning its primary model, has no temperature setting as of December 2026. If you build a [workflow automation](./Workflow-Automatisierung.md) that reads delivery notes or sorts enquiries, leave the prompt at 0. For a prompt that should suggest varied wording, a higher value can make sense.

Where you cannot see the dial, the [prompt](./Prompt.md) gets you part of the way. “Answer briefly and factually, no embellishments” pulls the answer toward the sober end. “Give me five very different suggestions” pulls it toward the varied end.

One limit matters. Temperature 0 does not mean the answer is identical every time. Tiny differences in the calculation are enough for a different word to be chosen, and Microsoft's documentation says so too: answers can vary at the same setting. This [non-determinism](./Nicht-Determinismus.md) remains even at 0, only to a lesser degree. If you need complete repeatability, a language model will not give it to you.

_Common misconception:_ A high temperature does not make the model smarter or more creative in the sense of better ideas. It makes the word choice more random, with all that follows, including more errors.

_In practice:_

> “Our agent in Copilot Studio is supposed to pull the same fields out of every test report, but the prompt words them differently each time.”
>
> “Open the settings of the prompt and check the temperature, it should be at 0. It still won't be completely identical, so give it a fixed output format too.”
