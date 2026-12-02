---
title: Data Classification
description: Sorting information into levels such as public, internal, confidential and strictly confidential to decide what may go into which AI tool
aliases: [Confidentiality levels, Sensitivity labels]
---

Data classification is the sorting of information into protection levels. Four levels are common: public, internal, confidential and strictly confidential. The level says who may see a piece of information and how carefully it must be handled. For working with AI, it answers the most frequent everyday question: is this allowed in that tool?

The levels read like this. Public is everything that is on the website anyway: product descriptions, press releases, job ads. Internal covers information that should stay inside the company but does little harm if it gets out, such as team meeting minutes or templates. Confidential covers things that can cause harm: calculations, contracts, customer lists, [personal data](./Personenbezogene Daten.md) of employees and customers. Strictly confidential covers trade secrets, acquisition plans, health data, credentials and anything whose disclosure would seriously hurt the company.

A mapping to tools could look like this, with the exact rule set out in your [AI usage policy](./KI-Richtlinie.md): public content may go into any tool, including a free account. Internal content belongs only in tools with a [business plan](./Business-Lizenz.md), such as Microsoft 365 Copilot in the company account. Confidential content too, but only as much as needed and without unnecessary personal data. Strictly confidential content generally stays out altogether, unless there is an explicit approval for a specific system. Without such a mapping, [confidentiality](./Vertraulichkeit.md) is left to gut feeling, and that easily ends in [data leakage](./Datenabfluss.md).

In Microsoft 365, this can be put into practice with sensitivity labels. A file or email then visibly carries its level, for example “Confidential”, and the label can trigger encryption and access restrictions. Copilot respects these labels: it only shows content you already have access to, and answers drawn from a file marked confidential generally inherit that label. This does not replace thinking, but it takes part of the checking off your hands.

Three rules of thumb are enough for everyday work. First: if you would not email a piece of information to an external contractor without a contract, it does not belong in a free account. Second: when in doubt, go one level stricter. Third: only share what the task needs. Copilot does not need to know the contract value to help you with wording.

_Common misconception:_ “A document without a label is not confidential.” The label makes the level visible, but the content determines it. An unlabelled salary list is still confidential.

_In practice:_

> “Can I upload the customer list to Copilot so it sorts the contacts for me?”
>
> “The customer list is confidential, so only in the company account, and ideally only the columns you really need. Never in a personal account.”
