---
title: SharePoint Agent
description: Agent that answers from a SharePoint site or library; now built with the Agent Builder, old .agent files end in March 2027
aliases: [Agents in SharePoint, SharePoint agents, Agent in SharePoint, .agent file, Copilot in SharePoint]
---

A SharePoint agent is an [agent](./Agent.md) that answers questions about the content of a SharePoint site, a page or a document library. Microsoft calls them agents in SharePoint. The agent answers only from the sources you gave it, with references to the files. That is [grounding](./Grounding.md) on a clearly defined source.

How these agents are built is changing, as of December 2026. Until autumn 2026, creating one produced a `.agent` file in the library, and every site had a ready-made agent. Both are being replaced.

The ready-made site agent is now Copilot in SharePoint. With a Microsoft 365 Copilot licence you open it on a site and ask about the content there. For simple questions about one site you often need no agent of your own.

Your own agents are now created with the [Agent Builder in Copilot](./Agent Builder in Copilot.md). You still start in SharePoint: open a library and choose Copilot, then “Create an agent”, or select files first. The Agent Builder opens with that content as [knowledge](./Knowledge.md), and you add a name and [instructions](./Instructions.md). According to Microsoft, no `.agent` file has been saved since mid-November 2026. The result is a [declarative agent](./Deklarativer Agent.md) that you find, edit and share in the Copilot app.

Existing `.agent` files keep working until the end of March 2027. After that they stop responding. Microsoft does not upgrade them automatically. The owner decides for each one: use Copilot in SharePoint instead, upgrade the agent with the button “Upgrade to Microsoft 365 agent”, or convert it into a [skill](./Skill.md) if it performs a repeatable task rather than answering questions. Two things change with the upgrade. Sharing no longer follows the site permissions. You share the agent itself, and users still need access to the documents behind it. And an upgraded agent no longer sits in the chat pane of the site. Microsoft has announced a web part that places agents on a page.

The scope stays the same. Such an agent answers questions. If it should create tickets, send emails or start on its own, use [Copilot Studio](./Copilot Studio.md).

One mistake to avoid: an agent on a library where old and new versions of a document sit side by side. Restrict it to the folder with the valid documents.

_Common misconception:_ A SharePoint agent does not expose content that was protected before. It does make poorly maintained permissions easier to find, see [oversharing](./Oversharing.md).

_In practice:_

> “I built an agent on our project library last spring. Do I have to do anything?”
>
> “Yes, before the end of March 2027. Open the .agent file and upgrade it, or check whether Copilot in SharePoint already answers the team's questions. Then share the upgraded agent with the team again.”
