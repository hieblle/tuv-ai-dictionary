---
title: Agent Identity
description: Whose permissions an agent acts with, your account, the maker's account or an identity of its own with its own rights
aliases: [Agent identity, Agent ID, Agent account, Service account, Microsoft Entra Agent ID, Microsoft Agent 365]
---

Agent identity answers the question of whose permissions an [agent](./Agent.md) acts with: your user account, the account of the person who built it, or an identity of its own. This determines which files the agent may read, which emails it may send and which systems it may change.

In the simplest form the agent works with your account and sees exactly what you see. Agents from the [Agent Builder](./Agent Builder.md) work this way, and so do tools in Copilot Studio that are set to end user credentials. The agent cannot do more than you can, and whatever it does runs under your name.

It gets harder when an agent runs with its maker's account, in Copilot Studio called maker-provided credentials. Every user then gets what the maker may open, even if they would have no access themselves. A policy agent built by a colleague in HR may then reveal individual salaries to anyone who asks. This is a common cause of [data leakage](./Datenabfluss.md) inside an organisation. Runs started by an [event trigger](./Event Trigger.md) always use the maker's credentials, as of December 2026 (see [Authentication](./Authentication.md)).

That is why agents increasingly get an identity of their own, at Microsoft the Microsoft Entra Agent ID. Copilot Studio creates one automatically for every new agent: an entry in the directory with the maker as sponsor, so that IT can see each agent, apply access rules to it and block it. An Agent ID alone does not change whose credentials the tools use. That takes the next step, which Microsoft is testing in a preview programme as of December 2026: an agent account with its own mailbox and its own access rights. Microsoft Agent 365 is the matching admin view: a registry of all agents with owner, usage and risks.

An identity of its own comes with duties. Someone has to be responsible for the agent, its permissions belong in the regular access reviews, and when the agent is switched off or the owner leaves, the rights must be revoked or transferred.

For every agent you use or build, ask whose permissions it runs with. The answer decides what it can see and who is responsible when something goes wrong.

_Common misconception:_ An agent with its own identity does not automatically have more rights. Ideally it has fewer, but exactly the right ones, and everyone knows which.

_In practice:_

> “Our policy agent showed a colleague the draft of the new bonus scheme. That sits in a folder only HR can access.”
>
> “Then a tool runs with the maker's credentials, or the file was uploaded as a copy. Use SharePoint as the knowledge source and end user credentials, so everyone only gets what they may open themselves.”
