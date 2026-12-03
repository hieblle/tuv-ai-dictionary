---
title: Copilot Credits
description: The unit in which Microsoft counts and bills agents and other usage-based Copilot features, formerly called messages
aliases: [Copilot Credit, Messages, Copilot Studio messages, Message packs, Pay-as-you-go, Usage-based billing, Consumption billing]
---

Copilot Credits are the unit in which Microsoft counts and bills the use of agents and other usage-based Copilot features. In [Copilot Studio](./Copilot Studio.md) they were called “messages” until September 2025. Today the credit is the common currency, also for Cowork and other features that are billed by usage ([Copilot licences](./Copilot-Lizenzen.md)).

On the standard harness, Microsoft counts per activity. As of November 2026 the documented rates are:

| What the agent does | Credits |
|---|---|
| Classic answer from a scripted [topic](./Topics.md) | 1 |
| [Generative answer](./Generative Answers.md) | 2 |
| Agent action, such as a tool call or [trigger](./Trigger.md) | 5 |
| Grounding in work data (tenant graph grounding) | 10 |
| [Agent flow](./Agent Flows.md) actions, per 100 | 13 |

One request can use several rates at once. A generative answer from SharePoint knowledge costs 12 credits: 2 for the answer and 10 for the grounding. Prompt tools, document processing, reasoning models and voice have rates of their own. So when you design an agent, you also decide what it consumes. Microsoft offers an estimator for a rough calculation.

The most important rule is the licence inclusion. If a user with the paid Copilot licence talks to an agent in Copilot Chat, Teams or SharePoint, and the agent runs under that user's sign-in, these activities are not charged. Fair use limits apply. Three exceptions matter. First, users without the licence and agents on a website consume credits. Second, a run started by a trigger has no signed-in user, so it always consumes credits, whatever licences people hold. Third, the inclusion does not cover the Microsoft Copilot harness and computer use. On that harness credits are counted by tokens and tools, starting while you build ([harness in Copilot Studio](./Harness in Copilot Studio.md)).

An organisation gets credits as a monthly prepaid pack, through pay-as-you-go via an Azure subscription, or as a one-year pre-purchase. Unused credits from a monthly pack expire. If consumption reaches 125 percent of the prepaid capacity and no pay-as-you-go is set up, the agents in the affected [environment](./Environments und Solutions.md) are blocked. Admins can set a monthly limit per agent, a [rate limit](./Rate Limit.md) of your own organisation.

_Common misconception:_ “We have Copilot licences, so our agents cost nothing.” That holds for licensed users who chat with the agent in Copilot Chat, Teams or SharePoint. It does not hold for triggers, websites or colleagues without the licence.

_In practice:_

> “Our certificate agent is free for the team. Why does the version that reacts to incoming emails cost credits?”
>
> “Because nobody is signed in when a trigger starts it. Every run counts: 2 per generative step and 5 per action. Estimate the runs per month and agree a limit with the admins.”
