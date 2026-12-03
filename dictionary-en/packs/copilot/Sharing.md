---
title: Sharing
description: Granting people or groups access to a Copilot Studio agent for chatting, co-authoring or reviewing
aliases: [Share agent, Agent sharing, Chat access, Co-authoring, Collaborative authoring, Analytics viewer, Agent viewer]
---

Sharing in Copilot Studio defines who may use, edit or review your agent. You open it with the three dots at the top right of the agent and “Share”. Do not confuse it with an [approval](./Freigabe.md), where a person confirms a critical action of the agent. Sharing is about access rights to the agent itself.

There are two kinds. Chat access goes to individuals, to security groups or to everyone in the organisation. Co-authoring goes to individual makers only. Co-authors may edit, configure, share and publish the agent, but not delete it. They need the Environment Maker role in the environment. On top come roles for looking on: “Analytics viewer”, for individuals only, may see the usage analytics. “Agent viewer” may run [agent evaluations](./Agent Evaluations.md) without touching the agent. Anyone who should read transcripts of real conversations additionally needs the Dataverse role “Bot Transcript Viewer”.

The link to [Authentication](./Authentication.md) matters. Chat access only works as a limit when the agent knows its users, meaning with “Authenticate with Microsoft” or a manual Entra sign-in with mandatory sign-in. With an agent without authentication, anyone with the link can chat, whatever the sharing says. For Teams and Microsoft Copilot, sharing is the precondition: someone can install the agent from a link and still not be able to chat if it was not shared with them. And sharing with everyone does not yet show the agent to everyone. Listing it for the whole organisation needs admin approval in the [channel](./Channels.md).

Three things do not travel along automatically. [Agent flows](./Agent Flows.md) and prompts are shared separately. Connections to other systems are tied to people: either every user signs in themselves, or IT sets up a shared connection. And the sharing itself is set up again when the agent moves to another environment. In managed environments, admins can limit who may share with whom, for example no security groups.

One pitfall concerns agents whose tools run with the maker's credentials. Every person you share with then acts with your permissions. Before a broad share, check which tools are set up that way.

_Common misconception:_ An agent that someone can find or install in Teams is not automatically usable for them. Only people included in the sharing can chat with it.

_In practice:_

> “Can I just share the audit assistant with everyone in the company?”
>
> “Check first: is authentication set to Microsoft and do all tools run with end user credentials? If so, share it with the department's security group first and run a pilot. Co-authoring stays with the two of us.”
