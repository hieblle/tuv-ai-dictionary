---
title: Environments and Solutions
description: Environments separate development, test and production; solutions move agents with all their parts between them
aliases: [Environments, Solutions, Environment switcher, ALM, Application lifecycle management, Power Platform pipelines, Component collections]
---

Environments and solutions are the building blocks that let you develop, test and run agents in [Copilot Studio](./Copilot Studio.md) in an orderly way. An environment is a self-contained area of the Power Platform with its own data, its own permissions and its own connections. Every agent lives in exactly one environment. A solution is a container that packages an agent with its parts so you can carry it from one environment to the next.

You see the current environment in the environment switcher at the top right of Copilot Studio. Check it before you create an agent: an agent cannot simply be moved to another environment later. If you do not find your agent, you are often just in the wrong environment.

For anything that goes live, the usual practice is separate environments, at least one for development and one for production, often with a test environment in between. Production should not be the default environment, where every maker in the tenant can build. Who may enter which environment is governed by security roles and groups. Admins also allocate [Copilot Credits](./Copilot Credits.md) and set data policies per environment, so the environment decides which connectors and channels you may use.

The transport works like this. In the development environment you put the agent into a solution of your own. You export that solution as “managed”, meaning read-only, and import it into test and production. Nobody edits the agent there directly; changes always arrive with the next import. Anything that differs per environment, such as the SharePoint address, goes into environment variables and connection references rather than being hard-coded in the agent. See [Entities and Variables](./Entities und Variables.md) for more. Power Platform pipelines automate the process. This whole discipline is called ALM, application lifecycle management, and usually IT runs it with you.

Not everything travels along. Connected [channels](./Channels.md), the [sharing](./Sharing.md), a manual [authentication](./Authentication.md) setup and the agent's icon are set up again in the target environment. For reusable building blocks such as topics, knowledge, tools, child agents or MCP connections there are component collections, which you can export and import between agents.

_Common misconception:_ A solution is not a backup. It transports one state, but version history and rollback are up to you and your IT, for example through pipelines.

_In practice:_

> “The agent runs well in my environment. Can I just share it with the whole department?”
>
> “For a pilot, yes. For regular operation put it in a solution, export it as managed and have IT import it into the production environment. The SharePoint address goes into an environment variable.”
