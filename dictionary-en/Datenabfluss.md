---
title: Data Leakage
description: Confidential data reaches a provider, a model's training data or the wrong people through AI tools
aliases: [Datenabfluss, Datenleck, Data leak, Data exfiltration, Oversharing]
---

Data leakage means that confidential information reaches places it does not belong through an AI tool. That could be a provider, a model's training dataset or the answer that another person receives.

The most common route is the wrong tool. You paste a customer contract, a test report or a cost calculation into a private AI app to get a summary. Many people know such assistants from private use. With personal accounts, the provider may as a rule use inputs to improve its models, and your organisation has no contract with it. The data then sits on someone else's servers, outside your control. A [business licence](./Business-Lizenz.md) commits the provider by contract not to use inputs for [training](./Training.md). For Microsoft Copilot in your work account, Microsoft makes this commitment under the name Enterprise Data Protection. That is why only approved tools are allowed, even when a private one looks the same.

The second route is permissions that are too broad. Copilot shows you everything your account has access to. If a salary list has been sitting on an open SharePoint site for years, nobody found it before. Now Copilot finds it in response to the question “What does the head of department earn?” The data has not newly leaked, but the gap becomes visible. Microsoft calls this oversharing.

The third route is agents and [connectors](./Connector.md). A file you upload to an agent in Copilot Studio as knowledge is stored there as a copy. An agent with an event trigger works with the credentials of the person who built it, so its users may reach content they could not open themselves. Share agents narrowly, and ask IT before client documents under a confidentiality agreement go into one.

Usually you do not notice a leak at all, and that is the problem. Warning signs are answers that contain internal details you never entered, or colleagues who see documents through Copilot that were not meant for them. What you do then: report it to IT or the data protection officer, have the access corrected, and if [personal data](./Personenbezogene Daten.md) is involved, have the GDPR notification deadlines checked. When in doubt, read the [AI policy](./KI-Richtlinie.md).

_Common misconception:_ “I left out the name, so it's anonymous.” A contract with scope of delivery, price and term can often still be traced back.

_In practice:_

> “I'll just drop the supplier's quote into the free chatbot on my phone so I can understand the payment terms.”
>
> “Do that in Copilot with your work account. In a private app that can be data leakage, and the quote is confidential.”
