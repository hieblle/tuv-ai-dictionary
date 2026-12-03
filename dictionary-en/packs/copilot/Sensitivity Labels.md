---
title: Sensitivity Labels
description: Classification labels from Microsoft Purview that Copilot shows, inherits and respects, and that limit what agents can read
aliases: [Vertraulichkeitsbezeichnungen, Microsoft Purview Information Protection, Azure Information Protection, AIP, MIP]
---

Sensitivity labels are tags such as “Public”, “Internal” or “Highly confidential” that you attach to files, emails, teams and SharePoint sites. They come from Microsoft Purview Information Protection. A label can simply classify, or it can also protect: with a watermark, a header, or encryption that defines who may open, edit or copy the content. What [confidentiality](./Vertraulichkeit.md) means when working with AI in general is covered in the main entry.

In [Microsoft Copilot](./Microsoft Copilot.md), labels act in three places. First, encryption: Copilot can only process protected content if you personally hold the “View” and “Extract” rights. Without the extract right, Copilot reproduces nothing from the file. Second, display: in Copilot Chat you see the label next to every cited file, and the answer itself carries the strictest label of all its sources. Third, inheritance: if you create something with Copilot in Word, PowerPoint or Outlook from a labelled file, the new document takes over the label including its protection.

For [agents](./Agent.md), labels decide what can serve as knowledge. In the [Agent Builder in Copilot](./Agent Builder in Copilot.md), uploaded files pass their strictest label on to the agent, and anyone without the extract right for it cannot use the agent. In [Copilot Studio](./Copilot Studio.md), files that are encrypted by a label or protected by a password cannot be used as uploaded [knowledge](./Knowledge.md), as of December 2026. The trap: such a file can still show the status “Ready” and never produces an answer. With SharePoint as a source, labels are respected for each user, but encrypted and password-protected files usually return nothing. Labels that only classify are not affected. If your agent ignores a document, check its label before you rewrite the instructions.

A label alone does not remove a file from Copilot. If your organisation wants “Highly confidential” content never to serve as a source, it needs a rule in [DLP](./DLP.md) that reacts to the label. Labels provide the classification, DLP the enforcement. Together they are the lasting answer to [oversharing](./Oversharing.md), because the protection travels with the file rather than depending on where it is stored.

As a user, apply labels deliberately. When a “Confidential” label shows up in a Copilot answer, pause before pasting it into a chat with a large group.

_Common misconception:_ Many people think a “Confidential” label hides a file from Copilot. Without encryption or a DLP rule it remains a source, just a marked one.

_In practice:_

> “Copilot built me a draft from the board paper, and now my document says ‘Highly confidential’. Can I remove that?”
>
> “The label was inherited because the source is marked that way. Leave it on. If your text no longer contains anything confidential you can downgrade it, but you may have to give a reason.”
