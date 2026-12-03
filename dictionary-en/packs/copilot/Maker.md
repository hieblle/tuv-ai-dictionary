---
title: Maker
description: The person who builds an agent or flow in Copilot Studio or the Power Platform, as opposed to the end user and the admin
aliases: [Agent maker, Agent author, Environment Maker, Maker credentials, Maker-provided credentials, Co-author]
---

A maker is the person who builds something in [Copilot Studio](./Copilot Studio.md) or elsewhere in the Power Platform: an [agent](./Agent.md), a flow in [Power Automate](./Power Automate.md), an app. Microsoft uses the word to separate three roles. The maker builds. The end user chats with the finished agent. The admin manages environments, data policies, licences and credits. A maker does not have to be a developer. In an ambassador programme, you are the maker of every agent you create.

To build in an environment you need a security role there, as a rule Environment Maker. It lets you create agents, flows and connections, but gives you no access to the data in that environment.

The word matters most where credentials are concerned. Every [tool](./Tools.md) has an [authentication](./Authentication.md) setting with two options. “End user” is the default: the tool runs with the account of the person chatting, so everyone only reaches what they are allowed to see, and each user connects once when the agent asks. “Maker-provided” means the tool runs with your account for everybody. A workable rule of thumb: end user for anything that writes or sends, maker-provided only for read-only lookups of information everyone may see.

With an [event trigger](./Event Trigger.md) you have no choice. As of December 2026, triggers can only use the maker's credentials, and an agent that should run on its own needs them for its actions too. Whoever can use the published agent may then reach data or start actions through your account. So scope a trigger narrowly, keep sensitive actions out, and let a person send or approve the result ([human-in-the-loop](./Human-in-the-Loop.md)).

Makers can work together. Under [sharing](./Sharing.md) you invite individual colleagues for co-authoring. They can then view, edit, configure, share and publish the agent, but not delete it, and they need the Environment Maker role as well. Chat access for users is a separate matter and goes through security groups.

A maker is responsible for more than the build. Clear names and descriptions, a test after every change, the question which data the agent may see, an agreed credit limit before publishing, and a look at the analytics afterwards. And every agent needs an owner who is still around next year.

_Common misconception:_ An agent does not automatically act with the rights of the person chatting. With maker-provided credentials and with triggers it acts as you, for everyone.

_In practice:_

> “My agent should file the audit report in the customer's SharePoint folder. I'll just connect it with my account, that's quickest.”
>
> “Then every user writes there in your name. For anything that writes, leave the tool on end user credentials. Your own account is only for harmless lookups.”
