---
title: Personal Data
description: Any information that can be linked to a specific person, even indirectly, and is therefore specially protected
aliases: [Personenbezogene Daten, PII, Personally identifiable information]
---

Personal data is any information that relates to an identified or identifiable person. It is the central concept of the General Data Protection Regulation, and it is broader than many assume.

Name, address, date of birth, phone number and employee ID obviously belong to it. The indirect cases are often underestimated. An email contains sender, recipient and usually names in the text. Meeting minutes record who said what. An audit report names the people who were interviewed. A customer number is personal data because your organisation can link it to a person. Even the statement “inspector at the Linz site, on sick leave since March” can be enough to identify someone.

For AI this means: almost every everyday document contains personal data. Anyone who copies an email into a [prompt](./Prompt.md) or adds a file to the chat is processing it. Microsoft Copilot goes one step further. With your work account it can search the emails, chats and files you have access to, so personal data is in play even if you paste nothing. Whether a use is permitted depends on the purpose and on the rules your organisation has set. More on this under [GDPR and AI](./DSGVO und KI.md).

A simple safeguard is to leave out what the task does not need. Replace names with “Customer A” or “Employee X”, remove contact details, employee IDs and dates of birth. To answer a complaint, Copilot does not need to know who complained, only what it is about. In minutes you can replace speakers with roles. If only one person holds the role described, everyone still knows who is meant. Then leave it out.

The same care applies when you build an [agent](./Agent.md). Check which files you give it as knowledge. A folder with attendance lists or inspection reports quickly contains more names than the agent needs.

A special category is sensitive data such as health, religion, trade union membership or sexual orientation. As a rule this stays out of AI tools, including the approved one, unless the use has been explicitly approved. For everything stored about people, the rule of [confidentiality](./Vertraulichkeit.md) also applies. When in doubt, ask data protection first.

_Common misconception:_ Many people think a text is anonymous once the names are gone. Identifiable is enough. If someone can recognise the person from the context, it is still personal data.

_In practice:_

> “I am uploading the notes from the performance review to Copilot so it can summarise the points.”
>
> “That is a conversation about a specific person, so it is personal data and sensitive on top. Take the name out first and leave out anything about health or private matters. Or ask whether we have even approved this for HR.”
