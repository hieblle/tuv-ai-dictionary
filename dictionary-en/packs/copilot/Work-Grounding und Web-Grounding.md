---
title: Work Grounding and Web Grounding
description: Copilot anchors answers in work data or in web results; a Work IQ button and a web search switch control the two
aliases: [Work IQ button, Work IQ toggle, Work and Web tabs, Work mode and Web mode, Web content toggle, Web search in Copilot]
---

Work grounding and web grounding are the two kinds of [grounding](./Grounding.md) that feed an answer from [Microsoft Copilot](./Microsoft Copilot.md). With work grounding, Copilot pulls content from your work data: emails, files, chats and meetings in [Microsoft Graph](./Microsoft Graph.md), prepared by the layer Microsoft calls Work IQ. With web grounding, it sends a search query to Bing and uses current web pages.

The switches have changed. [Microsoft Copilot Chat](./Microsoft Copilot Chat.md) used to have two tabs, “Work” and “Web”. As of December 2026, Microsoft has replaced them with one Work IQ button at the top of the chat. With Work IQ on, Copilot may use your work data alongside the web and your attachments. With Work IQ off, it answers from the web and from what you attach, and it still knows your profile and saved preferences. The button is on by default if you have the Microsoft 365 Copilot (Premium) licence. Without that licence there is no work grounding to switch on, see [Copilot licences](./Copilot-Lizenzen.md). The change is still rolling out.

Web grounding does not change any Microsoft 365 permissions. Nor does it send your whole prompt to the web: Copilot generates a short search query from your question. Whole files, emails and your user identity do not go to Bing. In Copilot Chat the sources of an answer list the exact search queries for 24 hours.

Even so, web searches play by different rules than company data. According to Microsoft they fall outside the data protection addendum and outside the [EU Data Boundary](./EU Data Boundary.md). Microsoft commits not to use the queries for advertising or for training models.

Admins control web grounding with the policy “Allow web search in Copilot”. It has three settings: on, off, or off only where Copilot works with your work data. The policy still uses the old names Work mode and Web mode. Without a policy, web search is on. Your own switch is in the Copilot app under Settings, Personalization, Advanced. If the admin has turned web search off, it is greyed out.

A [maker](./Maker.md) in Copilot Studio decides the same two things per agent: [knowledge](./Knowledge.md) sources for work data, and the “Web Search” setting for the public web.

_Common misconception:_ Many people assume everything stays in-house once Work IQ is on. As long as web search is allowed, Copilot can still send a search query to Bing.

_In practice:_

> “I asked Copilot what the current edition of the standard requires, and it quoted our internal checklist from two years ago.”
>
> “Work IQ is on, so it found the checklist on SharePoint first. Ask for the public source explicitly, or switch Work IQ off for this question. And check the web source before you quote it.”
