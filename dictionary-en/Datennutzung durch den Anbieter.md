---
title: Provider Data Use
description: What the provider does with your prompts and files; in Copilot with a work account, no model training, by contract
aliases: [Training on user data, Enterprise Data Protection, Opt-out]
---

Provider data use describes what the provider of an AI tool does with what you type and attach. The first question most people ask is: “Is my input used for training?” For Microsoft Copilot in your work account the answer is no, and the reason is a contract, not a setting.

Microsoft calls its commitments Enterprise Data Protection. They apply to Microsoft Copilot and Microsoft Copilot Chat as soon as you are signed in with your work account, on every licence tier: Copilot Chat (Basic), Microsoft 365 Copilot (Basic) and Microsoft 365 Copilot (Premium). Prompts, responses and the work data Copilot reads are not used for [training](./Training.md) the underlying models. They fall under the same terms as your emails and files in Microsoft 365, with Microsoft acting as a processor for your organisation. In Copilot Chat you recognise the protection by the green shield. The licence tier changes what Copilot can reach, not how your data is protected. That is the core of a [business licence](./Business-Lizenz.md).

No training does not mean no trace. Prompts and responses are stored in your organisation's Microsoft 365 environment, and admins can search, audit and retain them. Your chats are protected from the provider, not from your own organisation's compliance rules.

Three details, as of December 2026. Web search queries that Copilot sends to Bing follow separate terms and are outside the EU Data Boundary, though Microsoft commits not to use them for advertising or training. The models behind Copilot come from OpenAI and Anthropic, which act as Microsoft's subprocessors under the same commitments. The Anthropic models are outside the EU Data Boundary and off for EU organisations until an admin enables them. Agents can add terms of their own, so check what an agent connects to.

Consumer assistants work differently, which is why only approved tools are allowed at work. In a personal account, also in Copilot with a private Microsoft account, consumer terms apply. As a rule, providers may then use conversations to improve their models unless you opt out, and your organisation has no contract and no control. Work data in a personal account is [shadow AI](./Schatten-KI.md) and a risk of [data leakage](./Datenabfluss.md). What you may enter in Copilot is decided by your organisation's [AI policy](./KI-Richtlinie.md), not by Microsoft.

_Common misconception:_ “Copilot Chat is the free version, so Microsoft trains on it.” No. In the work account, Enterprise Data Protection covers Copilot Chat (Basic) too.

_In practice:_

> “Is my input used for training when I use Copilot at work?”
>
> “No, as long as you are signed in with your work account and see the green shield. Whether the document may go in there is a question for our AI policy.”
