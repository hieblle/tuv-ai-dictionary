---
title: Enterprise Data Protection
description: Microsoft's protection commitments for Copilot and Copilot Chat, such as no training on company data and storage in your own tenant
aliases: [EDP, Commercial Data Protection, Bing Chat Enterprise]
---

Enterprise Data Protection (EDP) is the umbrella term for the protection commitments Microsoft makes for prompts and responses in [Microsoft Copilot](./Microsoft Copilot.md) and [Microsoft Copilot Chat](./Microsoft Copilot Chat.md). In short: what you type into Copilot is treated the same way as your emails in Exchange and your files in SharePoint. It used to be called Commercial Data Protection.

EDP applies automatically as soon as you sign in with your work account (Microsoft Entra). In Copilot Chat you recognise it by the green shield at the top. If the shield is missing, you are probably signed in with a personal account, and then the consumer terms apply, not EDP.

Microsoft sums EDP up in five commitments. First: your data is secured, encrypted in transit and at rest, and isolated from other customers. Second: your data is private, covered by the Data Protection Addendum, the GDPR and the [EU Data Boundary](./EU Data Boundary.md). Third: your access controls and policies apply to Copilot, meaning permissions, [sensitivity labels](./Sensitivity Labels.md), retention and audit. Fourth: you are protected against AI risks through filters for harmful content, protection against prompt injection and the Customer Copyright Commitment. Fifth: your prompts, responses and work data are not used to train the language models. This also holds for the models from OpenAI and Anthropic, which Microsoft runs under the same contractual terms.

The flip side: with EDP, prompts and responses are stored in the tenant and are available for audit, eDiscovery and retention policies. Your chats are protected from Microsoft and from third parties, but not from your own organisation's compliance tools. Uploaded files are stored in your OneDrive.

Three footnotes matter. Web search queries that Copilot sends to Bing are not covered by the Data Protection Addendum or the EU Data Boundary, although Microsoft makes separate commitments for them. Agents can bring their own terms, for example when a connector sends data to a system outside Microsoft. And EDP protects your data from the provider. It does not stop you from copying something out of an answer and emailing it to the wrong person. [DLP](./DLP.md) and common sense help against that kind of [data leakage](./Datenabfluss.md).

_Common misconception:_ Many people think EDP is an add-on product or tied to the Premium licence. As of December 2026 it applies to every [licence tier](./Copilot-Lizenzen.md), including Copilot Chat without the add-on. Only the available admin controls differ by subscription.

_In practice:_

> “Can I paste the contract drafts into Copilot Chat? I'm worried Microsoft will train on them.”
>
> “As long as the green shield is there, you're in with your work account and EDP applies: no training, and the data stays in the tenant. What you still shouldn't paste is governed by our [AI policy](./KI-Richtlinie.md), not by Microsoft.”
