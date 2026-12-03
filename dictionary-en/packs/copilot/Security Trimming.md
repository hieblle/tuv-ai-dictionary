---
title: Security Trimming
description: Search results and agent answers are cut down to what the person asking may open, based on that person's own permissions
aliases: [Security-trimmed, Security trimmed, Permission trimming]
---

Security trimming means that a search only returns what the person asking is allowed to open. Everything else is cut out of the result before it reaches the language model, silently, as if it did not exist. Search in Microsoft 365 works this way, and [Microsoft Copilot](./Microsoft Copilot.md) and agents in [Copilot Studio](./Copilot Studio.md) build on it.

The mechanism: when you ask a question, the search in [Microsoft Graph](./Microsoft Graph.md) runs with your identity. Hits you have no read permission for are removed, and only the rest is passed to the model as [grounding](./Grounding.md). That is why two colleagues can ask the same agent the same question and get different answers. If nothing is left, the agent does not say “access denied”. It says it found nothing, or it falls back to “I'm not sure how to help with that”.

For an agent with SharePoint as [knowledge](./Knowledge.md), this only works when the agent knows who is asking. The [authentication](./Authentication.md) setting has to be “Authenticate with Microsoft”, which is the default. With “No authentication” the agent gets nothing from SharePoint at all. Trimming does not apply to files you upload into the agent from your computer. Those are copied, and everyone who may use the agent gets answers from them.

Security trimming has three limits. It follows the permissions as they are, not as they should be: a file shared with the whole organisation passes the filter for everyone, see [oversharing](./Oversharing.md). It covers knowledge, not actions: a tool or trigger that runs with the maker's credentials acts with the maker's rights for every user. And it does not protect the answer once it has been given. Whoever pastes it into a large group chat causes a [data leak](./Datenabfluss.md) by hand.

For you as a [maker](./Maker.md): you can open every source, so your own test always looks fine. Test with a colleague's account too, ideally someone with ordinary permissions. If the agent finds nothing for them, check first whether they can open the file in SharePoint. If the agent tells them too much, fix the sharing of the site, not the agent.

_Common misconception:_ “The agent only searches our team's library, so only our team gets these answers.” Who gets an answer is decided by the permissions on each file and by who the agent is shared with, not by who built it.

_In practice:_

> “The audit assistant answers every question for me, but my colleague in the lab only gets ‘I'm not sure how to help with that’.”
>
> “That is security trimming. She has no read access to the checklist library, so for her the files do not exist. Ask the site owner to add her group, then test again with her account.”
