---
title: Channels
description: Surfaces through which users reach a published Copilot Studio agent, such as Teams, Copilot or a website
aliases: [Publish, Publishing, Teams and Microsoft Copilot channel, Availability options, Demo website, Custom website]
---

Channels are the places where users talk to an agent built in [Copilot Studio](./Copilot Studio.md). As long as you only work in the test panel, nobody sees the agent. Only “Publish” at the top right makes the current state live. Before the first publish you cannot connect a channel, and after every change you must publish again, otherwise the old version keeps running.

The most important channel in a company is “Teams and Microsoft Copilot”. On the Channels page you select it, keep “Make agent available in Microsoft Copilot” checked and choose “Add channel”. The agent then works as an app in Teams and in [Microsoft Copilot](./Microsoft Copilot.md), where users address it with @. It requires [Authentication](./Authentication.md) with Microsoft and [sharing](./Sharing.md) with the people or groups who should use it.

Under “Availability options” you decide how others find the agent. “Copy link” gives you an installation link for a pilot group. “Show to my teammates and shared users” lists it under “Shared with you” in the Agent Store for everyone you shared it with. “Show to everyone in my org” submits it for admin approval. After that it appears under “Built for your org” in Teams and “Built by your org” in the Agent Store, and admins can preinstall and pin it.

Other channels: the demo website, a page hosted by Microsoft for feedback from colleagues, not meant for production. The custom website, where a code snippet embeds the agent into your own site or intranet. The SharePoint channel, which puts the agent on a site. Plus WhatsApp, mobile apps and further messaging channels. Which channels are allowed is controlled by admins. A blocked channel is greyed out, and the info icon next to it tells you why.

The channel also affects cost. In Teams and Microsoft Copilot, use by colleagues with a Microsoft 365 Copilot licence is as a rule covered by the licence. On a website, use is billed in [Copilot Credits](./Copilot Credits.md) whatever licence people hold.

Two pitfalls: connected channels do not travel along when you move the agent between [environments](./Environments und Solutions.md); you reconnect them in the target environment. And the same agent from development and production carries the same name in Teams. A display name suffix per environment, in preview as of December 2026, prevents mix-ups.

_Common misconception:_ Publishing does not mean everyone in the company can see the agent. Sharing decides who may use it; the channel only decides where.

_In practice:_

> “I published the agent, but nobody can find it in Teams.”
>
> “Did you add the ‘Teams and Microsoft Copilot’ channel and share the agent with the department? Then send them the link from ‘Availability options’. For the whole company it needs admin approval.”
