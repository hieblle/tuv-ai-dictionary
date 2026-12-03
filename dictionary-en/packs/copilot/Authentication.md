---
title: Authentication
description: Copilot Studio setting that decides whether and how users sign in to the agent and whose permissions tools run with
aliases: [Authenticate with Microsoft, No authentication, Authenticate manually, End user credentials, Maker-provided credentials]
---

Authentication in Copilot Studio determines whether users have to sign in to the agent and how. It decides which channels work, which knowledge sources and tools the agent may use, and whether you can control who talks to it. You find the setting under Settings, Security, Authentication. Changes only take effect after the next publish.

There are three options. “Authenticate with Microsoft” is the default for new agents: sign-in through Microsoft Entra ID, without any setup, in Teams, Microsoft Copilot, SharePoint and Power Apps. Only with this option can the agent search [knowledge](./Knowledge.md) in SharePoint with the permissions of the person asking, and only with it does [sharing](./Sharing.md) work as access control without extra setup. For an internal agent, keep it. “No authentication” means anyone with the link can chat and the agent does not know who is in front of it. That suits a public website agent with general knowledge. SharePoint knowledge and tools with user permissions are not possible this way, and admins can forbid the option through a data policy. “Authenticate manually” is for special cases, such as your own website with a login or another identity provider via OAuth 2.0. Only there does the switch “Require users to sign in” exist. This setup is a job for IT.

The second layer sits at the [tools](./Tools.md). In each tool's settings you choose whose access it works with. “End user credentials” is the default: each person connects their own account the first time, and the agent sees and does only what that person is allowed to. “Maker-provided credentials” means all users act with the access of the person who built the agent. That fits read-only lookups in a shared source, and it is necessary when nobody is at the screen, meaning with an [event trigger](./Event Trigger.md) or usually with [computer use](./Computer Use in Copilot Studio.md). The danger: anyone allowed to use the agent can do things through it that they have no permission for themselves, a form of [oversharing](./Oversharing.md). Share such agents narrowly, and note that admins can switch off maker-provided credentials for an environment.

The agent itself has an identity too: since May 2026 every new agent gets a Microsoft Entra Agent ID. It complements user sign-in but does not replace it.

_Common misconception:_ “Authenticate with Microsoft” does not mean every employee can use the agent. That is controlled by sharing. Sign-in only tells the agent who is there.

_In practice:_

> “Can I just create the tool connection with my own account? Then nobody has to sign in.”
>
> “Then everyone works with your permissions, including in the audit database. Set the tool to end user credentials, so each person only sees what they are allowed to see.”
