---
title: Data Quality
description: How good training data and your own documents are; poor data leads to outdated, incomplete or skewed answers
aliases: [Garbage in garbage out, Data hygiene]
---

Data quality describes how current, complete, unambiguous and correct the data is that an AI works with. It matters on two levels: the data the model was trained on, and the documents it is given for your request. The same principle applies to both, often summed up as “garbage in, garbage out”: poor data produces poor answers, no matter how good the model is.

You can do little about [parametric knowledge](./Trainingswissen.md). It contains whatever appears frequently on the internet, including mistakes, outdated figures and imbalances. That is one source of the [bias](./Bias.md) models show, and one source of the gaps they fill with a [hallucination](./Halluzination.md).

With [contextual knowledge](./Kontextwissen.md), the responsibility lies with your organisation. A typical case: the 2023 price list and the current one sit side by side in SharePoint, both named “pricelist_final”. Microsoft Copilot finds both and answers with the wrong one, because nothing says which is valid. Or a test procedure exists in three versions, one of them still full of review comments. Or documents carry no date, owner or validity period, so neither a person nor an AI can tell what is current. The AI then works correctly, but on the wrong material, and its answer still sounds confident.

You notice poor data quality in answers that contradict each other, in figures that do not match what you heard in the last meeting, and in citations that point to old or duplicate files. That is why the citations from [grounding](./Grounding.md) are worth a look: which file did the model use, and is it the right one?

What you can do is mostly tidying up. Archive or delete old versions, mark one file per topic as the valid one, keep drafts apart from approved documents, and maintain file names and metadata. Microsoft says the same in its own guidance: cleaning up inactive SharePoint sites declutters Copilot's sources and improves its answers. The rule applies even more to an agent you build yourself. Give it one maintained library with a clear description instead of “all our documents”, and make sure the sources do not contradict each other.

_Common misconception:_ “The AI will find the right version anyway.” It finds every version and has to guess which one applies if you have not made that clear.

_In practice:_

> “Copilot put the old hourly rates into my quote. Is the model just bad?”
>
> “No, the old price list is still in the project folder. Check the citations to see which file it used, and move the old one to the archive. Then it will be right next time.”
