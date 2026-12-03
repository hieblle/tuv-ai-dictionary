---
title: Data Classification
description: Sorting information into levels such as public, internal, confidential and strictly confidential to decide how AI tools may use it
aliases: [Confidentiality levels, Sensitivity labels]
---

Data classification is the sorting of information into protection levels. Four levels are common: public, internal, confidential and strictly confidential. The level says who may see a piece of information and how carefully it must be handled. For AI, it answers an everyday question: may I use this here?

The levels read like this. Public is what is on the website anyway: service descriptions, press releases, job ads. Internal covers information that should stay inside but does little harm if it gets out, such as team minutes or templates. Confidential covers things that can cause harm: calculations, contracts, customer lists, test and audit reports, [personal data](./Personenbezogene Daten.md). Strictly confidential covers trade secrets, health data, credentials and anything whose disclosure would seriously hurt the organisation or a customer.

The level does not decide which assistant you pick. At work that is Microsoft Copilot with your work account. It decides how much care is needed, and the binding rule is in your [AI usage policy](./KI-Richtlinie.md). A possible mapping: public and internal content is fine in Copilot. Confidential content too, but only as much as the task needs. Customer data under a non-disclosure agreement needs a yes from IT before it goes into an agent. Strictly confidential content generally stays out, unless explicitly approved. Without such a mapping, [confidentiality](./Vertraulichkeit.md) is left to gut feeling, and that easily ends in [data leakage](./Datenabfluss.md).

In Microsoft 365, the levels become visible through sensitivity labels. A file or email carries its level, for example “Confidential”, and the label can trigger encryption. Copilot works with these labels (as of December 2026). Copilot Chat shows the label of the files it cites, and the answer displays the highest-ranking label among its sources. If you have Copilot in Word, PowerPoint or Outlook draft something from a labelled file, the new content inherits that label. Where a label encrypts a file, Copilot can only use the content if you hold the right to copy from it. Agents show the labels of their SharePoint sources too. Uploading is different: Copilot Studio does not support files that are encrypted by a label or protected by a password.

Two rules of thumb: when in doubt, go one level stricter, and only share what the task needs.

_Common misconception:_ “A document without a label is not confidential.” The label makes the level visible, but the content determines it. An unlabelled salary list is still confidential.

_In practice:_

> “Can I give the customer list to Copilot so it sorts the contacts for me?”
>
> “The customer list is confidential, so only in Copilot with your work account, and only the columns you need. If you want to put it into an agent that others use, ask IT first.”
