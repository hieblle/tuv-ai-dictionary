---
title: Approval
description: An agent checking back before a critical action such as sending an email, deleting a file or placing an order
aliases: [Approval, Permission, Confirmation, Freigabe]
---

An approval is the moment when an [agent](./Agent.md) stops before a critical action and asks you: “Shall I send this email now?” Only after your yes does it carry on.

Critical actions are those that cannot easily be undone or that have an effect outside the organisation. An email to a customer, deleting a file, an order, cancelling an appointment, a change in the HR system. A search in SharePoint or reading a file needs no approval, because nothing happens if the result turns out to be useless.

In Microsoft’s products you meet approval in three forms (as of December 2026). Copilot Cowork pauses before sensitive actions and shows a button named after the action, such as “Send” or “Post”, with a risk indicator for riskier ones. A menu next to it lets you skip the question for similar actions in future. In Copilot Studio, the maker decides per tool: the setting “Ask the end user before running” makes the agent wait for confirmation. It is off by default, so switch it on for everything that changes data or sends something. And in agent flows there are approval steps: the flow pauses, a named person gets the request and decides, and only then does the flow continue. That is the form for decisions that belong to someone other than the user, such as a lead auditor releasing a report. Which actions need approval and which are blocked altogether is part of an agent’s [guardrails](./Guardrails.md), and it is the practical lever for the [level of autonomy](./Autonomiegrad.md).

The check-back is not a shortcoming, it is a safety net. An agent works through several steps in a row and can be wrong in one of them: wrong recipient, wrong file, wrong quantity. Without approval, the mistake goes out. With approval, you see it first. It is the same logic as the [human-in-the-loop](./Human-in-the-Loop.md) principle: the AI prepares, the person takes responsibility.

The approval loses its value if you grant it blindly. Anyone who clicks “Yes” immediately on every check-back effectively has an agent without control. Read what the agent intends to do, especially recipients, amounts and file names. If the check-backs become too frequent, that is a sign to cut the task smaller or to release the non-critical actions, not all of them.

_Common misconception:_ An agent asking does not mean it is unsure or poor. It means that somebody has marked this action as consequential.

_In practice:_

> “The agent asks me with every email whether it may send it. Can’t that be switched off?”
>
> “You can, but I would leave it on. Last week it would have sent a price list to the wrong customer, and the approval caught it.”
