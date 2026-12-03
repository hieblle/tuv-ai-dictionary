---
title: Microsoft Graph
description: The data layer of Microsoft 365 holding mail, files, chats, calendars and people, from which Copilot draws its answers
aliases: [Graph, Microsoft Graph API, Work IQ]
---

Microsoft Graph is the data layer of Microsoft 365. It holds your organisation's content and the connections between items: emails, files in OneDrive and SharePoint, Teams chats, calendars, meetings, contacts, and the knowledge of who works with whom on what. [Microsoft Copilot](./Microsoft Copilot.md) pulls content and context from the Graph to anchor its answers in your work data.

The Graph stores relationships, not just documents. It knows who met whom and which file was sent afterwards. These links make Copilot useful. When you ask “What did I miss on the Huber audit?”, Copilot searches the Graph for emails, chats and files about that audit and builds an answer from them. That is [grounding](./Grounding.md): the language model works with your real data instead of guessing.

What the Graph does not do matters just as much. It never lifts permissions. Every request runs as the person who asked and returns only content that person could open anyway. This is called [security trimming](./Security Trimming.md). Copilot sees no more than you do, but it finds what you could theoretically see much faster. Why that can turn into a problem is explained under [oversharing](./Oversharing.md).

Three terms often get mixed up. The Graph is the data itself. The [semantic index](./Semantischer Index.md) is the search layer on top, which looks for meaning rather than exact words. Work IQ is Microsoft's name for the intelligence layer above both. It combines the Graph with business data from Dynamics 365 and Power Platform and with connected systems, and Copilot and agents use it to reason over your work. As of December 2026, Microsoft's documentation speaks of “Microsoft Graph and Work IQ” together, and the chat has a Work IQ button, see [work grounding and web grounding](./Work-Grounding und Web-Grounding.md).

Grounding in the Graph depends on the licence. As of December 2026, only the Microsoft 365 Copilot (Premium) licence gives Copilot automatic access to your work data. Without it you upload files yourself, work with the content you have open, or use an agent that your organisation pays for by consumption, see [Copilot licences](./Copilot-Lizenzen.md). Data from other systems, such as a ticketing tool or a wiki, enters the Graph through [Copilot connectors](./Copilot Connectors.md) and is indexed there with its access rights intact.

_Common misconception:_ Many people assume Copilot searches “the company's internet” and finds everything in it. In fact it only sees the Graph, and within it only what has been shared with you.

_In practice:_

> “Copilot just gave me a summary of the supplier negotiation. How does it know all that?”
>
> “From the Graph. Your emails, the Teams chat with purchasing and the minutes on SharePoint are all tied to that topic. Copilot only reads what you could open yourself.”
