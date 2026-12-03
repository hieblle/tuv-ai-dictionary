---
title: Oversharing
description: Content is shared more widely than necessary, and Copilot or an agent surfaces it on request without changing any permission
aliases: [Overshared content, Excessive sharing]
---

Oversharing means content is accessible to more people than it needs to be. Typical causes: a link set to “People in your organisation”, a Teams group with hundreds of members, an old project site with no owner, or a library where someone broke permission inheritance years ago. As long as nobody looks, it goes unnoticed. [Microsoft Copilot](./Microsoft Copilot.md) changes that.

The reason lies in the permission model. Copilot only shows you content you have at least read access to. Every request runs in your security context, and the [semantic index](./Semantischer Index.md) returns only hits you could open anyway. That is [security trimming](./Security Trimming.md). So Copilot does not lift permissions or invent access. But it finds in seconds what previously only someone searching the right site on purpose would have found. If an employee asks “How much does my team lead earn?” and a salary list sits on a site with an organisation-wide link, Copilot provides the answer. Microsoft puts it this way: generative AI amplifies the risk of oversharing because it surfaces content quickly and proactively.

This is why oversharing is a central risk when rolling out Copilot. Not because Copilot is insecure, but because it exposes years of sharing habits.

Admins have tiered tools for the clean-up. Short term, Restricted Content Discovery keeps sensitive sites out of Copilot answers while permissions are reviewed. Medium term, the reports in SharePoint Advanced Management show problem areas, and site owners review their sharing. Long term, [sensitivity labels](./Sensitivity Labels.md) and [DLP](./DLP.md) protect sensitive files regardless of where they sit. The Copilot security dashboard in the Microsoft 365 admin center summarises the current state.

As a [maker](./Maker.md) you can create oversharing yourself. Files you upload as [knowledge](./Knowledge.md) into an agent are copied, and everyone the agent is shared with gets answers from them, whatever the permissions on the original were. So upload only what the whole target group may read, and keep [sharing](./Sharing.md) of the agent as narrow as its content requires.

You contribute as a user too. Share files with specific people instead of “everyone”. Check whether old sites are still needed. And if Copilot shows you something you should not be seeing, report it instead of using it. The entry on [data leakage](./Datenabfluss.md) describes what happens when such content leaves the company.

_Common misconception:_ Many people blame Copilot when confidential data appears. The sharing was wrong before; Copilot only found it faster.

_In practice:_

> “Copilot just summarised the management bonus list for me. I was not even looking for it.”
>
> “Then the file sits somewhere with an organisation-wide link. Send me the link, I will tell the site owner and IT. And please do not forward it.”
