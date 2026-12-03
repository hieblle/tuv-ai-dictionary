---
title: Trigger
description: What starts something in Copilot Studio, either a topic inside a conversation or the whole agent after an outside event
aliases: [Topic trigger, Trigger phrases, Trigger node, The agent chooses, User says a phrase, Auslöser]
---

A trigger is what starts something in [Copilot Studio](./Copilot Studio.md). The word is used for two different things, and mixing them up causes most of the confusion. A topic trigger starts a [topic](./Topics.md) inside a running conversation. An [event trigger](./Event Trigger.md) starts the whole agent from outside, with nobody chatting, for example when an email arrives, a file is created or a schedule fires. The “Triggers” section on an agent's Overview page, with its “Add trigger” button, means event triggers. They need generative orchestration, run with the maker's credentials, and their runs count towards [Copilot Credits](./Copilot Credits.md). They have their own entry. This entry is about topic triggers.

Every topic begins with exactly one Trigger node. Which kind you see depends on the orchestration. Under [generative orchestration](./Generative Orchestration.md), the default for new agents, the trigger is called “The agent chooses”. You describe what the topic is for, and the [language model](./Sprachmodell.md) decides from the topic's name, this description and the conversation whether to run it. Under classic orchestration the trigger is called “User says a phrase”. You enter trigger phrases, five to ten short examples such as “report a defect” or “log a complaint”. When someone writes something similar, language understanding picks the topic. If you switch an agent from classic to generative, Copilot Studio drafts a description from your phrases.

There are further trigger types for what happens in a conversation: a message is received, the user is inactive for a while, another topic redirects here, a plan completes, or an AI-generated response is about to be sent. The last two exist only under generative orchestration and let you check or replace an answer before it goes out. In the trigger's properties you can add a condition, for example “only in Teams”, and a priority for the case that several triggers fire at once.

Typical pitfalls: under classic orchestration, phrases that overlap between two topics lead to the “Multiple Topics Matched” question. Under generative orchestration, a description should say what the topic does and what it is not for, or the agent picks it for unrelated requests. And the agent can only choose what it can tell apart: a topic called “Topic 3” without a description has little chance.

_Common misconception:_ Trigger phrases are not keywords that must appear word for word. They are examples from which the system recognises the intent. Under generative orchestration they play no part at all; there the description counts.

_In practice:_

> “The agent won't start my expenses topic, even though I entered ten trigger phrases.”
>
> “Is the agent on generative orchestration? Then the description counts, not the phrases. Write that the topic submits expense reports, and test again.”
