---
title: DLP
description: Rules against data loss, as Purview policies for what Copilot may process and as data policies for what an agent may use
aliases: [Data Loss Prevention, Purview DLP, Data policies, Data policy, Power Platform DLP]
---

DLP (Data Loss Prevention) stands for rules that stop confidential content from ending up where it does not belong. Around Copilot you meet it in two places that are easy to confuse. Microsoft Purview DLP decides which content [Microsoft Copilot](./Microsoft Copilot.md) may process. Data policies in the Power Platform admin center decide what an agent in [Copilot Studio](./Copilot Studio.md) may be built from.

Purview first. There is a dedicated policy location, called “Microsoft Copilot, Copilot Chat, and Copilot Cowork” as of December 2026. A policy is a condition plus an action. The most important condition is “content carries a specific sensitivity label”, the action “prevent Copilot from processing content”. A file labelled “Highly Confidential” may still appear in the citations, but its content does not flow into the answer, and in Word, Excel or PowerPoint the Copilot features are switched off for it. Agents with SharePoint knowledge follow the same rule. How labels work is covered under [sensitivity labels](./Sensitivity Labels.md). Other rules look at your prompt: if it contains a sensitive information type such as a credit card number, the policy can block the web search or, in preview, the whole answer. Also in preview is a rule that keeps emails from external senders out of [grounding](./Grounding.md), as protection against [prompt injection](./Prompt Injection.md). One gap: files you upload in the chat are not scanned, only the typed prompt is.

Now the data policies. An admin sorts connectors into the groups business, non-business and blocked, per [environment](./Environments und Solutions.md). In Copilot Studio almost everything counts as a connector: every [Power Platform connector](./Power Platform Connectors.md) used as a tool, knowledge sources such as uploaded documents or SharePoint, the [channels](./Channels.md), event triggers, HTTP requests and chat without sign-in. As a [maker](./Maker.md) you see the result directly. A blocked connector, source or channel is greyed out, and hovering over it shows the reason. If an existing agent violates a policy, publishing fails with an error banner whose details name the rule. That is not a bug. Send the details to your admin and ask whether there is an approved alternative or another environment for your use case.

Neither kind replaces tidy permissions. What a person could open without Copilot, they can usually still open, see [oversharing](./Oversharing.md).

_Common misconception:_ “DLP checks everything I give Copilot.” Uploaded files are not scanned, so what you may upload is still decided by you and your organisation's rules.

_In practice:_

> “I want to publish my agent to Teams, but the channel is greyed out.”
>
> “Hover over it. If it names a data policy, the admin has blocked that channel for this environment. Send them the name of the policy and your use case, and ask which environment is meant for it.”
