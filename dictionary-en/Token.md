---
title: Token
description: The unit in which a language model reads and writes, roughly a part of a word; it sets cost, speed and limits
aliases: [Tokens, Subword]
---

A token is the smallest unit in which a [language model](./Sprachmodell.md) reads and writes text. A token is usually part of a word, sometimes a whole short word, sometimes just a punctuation mark.

An example makes this concrete. The German sentence “Die Rechnung ist überfällig.” (“The invoice is overdue.”) has four words. For the model it is about six tokens: “Die”, “Rechnung”, “ist”, “über”, “fällig” and the full stop. Common words like “und” or “the” are one token. Rare or long words like “Lieferantenbewertung” are split into several parts. As a rule of thumb, an English word is a little more than one token, and a German word is about one and a half to two. German needs more because its words are longer and the models were trained on more English text.

Tokens determine three things in everyday work. First, the limit of what the model can process at once. The [context window](./Kontextfenster.md) is measured in tokens, and a long inspection report with all its annexes can hit that limit. Second, speed, because the model produces one token at a time, and a long answer takes correspondingly longer. Third, cost. In the Copilot chat you see no token count. In Copilot Studio tokens become visible: as of December 2026, prompt tools and agents that run on a reasoning model are billed in Copilot Credits per 1,000 tokens. A prompt that reads a fifty-page report on every run costs noticeably more than one that gets only the relevant section.

You usually only notice tokens when something no longer fits. Copilot covers only the beginning of a very long document in its summary, gives the middle less attention, or forgets the start of a long chat. Then it helps to split the document, to provide only the relevant pages, or to start a new chat with a short summary of the old one.

For writing prompts this means: every word costs tokens, but brevity is not a goal in itself. One extra clear sentence that prevents a misunderstanding saves more than it costs.

_Common misconception:_ A token is not the same as a word, and not the same as a character either. If you count words, you will end up far too low for German text.

_In practice:_

> “The prompt tool in our agent used far more Copilot Credits than planned. It only summarises inspection reports.”
>
> “Prompt tools are billed by tokens, and a report with all its annexes quickly comes to tens of thousands. Pass it only the findings section, then every run gets cheaper and faster.”
