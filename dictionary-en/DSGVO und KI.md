---
title: GDPR and AI
description: What the General Data Protection Regulation requires when personal data ends up in AI tools
aliases: [GDPR, DSGVO, Data protection]
---

The GDPR applies to AI tools as it does to any software that works with data about people. As soon as you write [personal data](./Personenbezogene Daten.md) into a [prompt](./Prompt.md) or add a file containing names, processing takes place, and that needs a legal basis.

Three things usually decide whether a use is acceptable. First, the legal basis: is your organisation allowed to use this data for this purpose, for example under a contract or a legitimate interest? Second, the contract with the provider: an external service that processes data for you needs a data processing agreement (DPA) that regulates what it may do with the data. Third, data minimisation: enter only what the task requires.

Here the private account and the approved tool differ. With private accounts of AI assistants there is usually no DPA, and inputs may be used for [training](./Training.md). That is hard to reconcile with the GDPR. When you use Microsoft Copilot signed in with your work account, Microsoft acts as a processor for your organisation under its data protection addendum. Prompts and answers are not used to train the underlying models, and for EU customers processing stays, as a rule, within the EU Data Boundary. There are exceptions, for example web search queries and some of the models Copilot can use (as of December 2026).

In practice: with Copilot in your work account, you may generally process data that you also use elsewhere in your work, for example having a customer email summarised. Copilot can reach the emails, chats and files you have access to. That does not make every purpose lawful: compiling a profile of a colleague from their messages is not covered. Special categories such as health data or trade union membership always need a separate assessment. Decisions with legal effect made by AI alone, such as rejecting an applicant, are generally not permitted. If you build an agent that handles data about people, involve data protection before you share it. Data about other people in a private account would be a typical case of [data leakage](./Datenabfluss.md).

In Austria, the Data Protection Authority is responsible. When in doubt, ask your data protection officer before you enter anything.

_Common misconception:_ “The green shield in Copilot Chat means everything is allowed.” The shield shows that the contract with Microsoft protects the chat, not that you may use this data for this purpose.

_In practice:_

> “I pasted Ms Huber's complaint into my private ChatGPT so I could get a nice reply.”
>
> “That is not allowed: we have no contract there, and only the Microsoft tools are approved here. Tell data protection what you entered. Next time use Copilot with your work account, and leave out the name.”
