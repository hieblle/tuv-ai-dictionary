---
title: Human-in-the-Loop
description: The principle that a person checks AI results and keeps responsibility for them before they take effect
aliases: [HITL, Human review, Human in the loop, Four-eyes principle]
---

Human-in-the-loop (HITL, or simply: a person checks) means that a person reviews the result of an AI and takes responsibility for it before it takes effect. The AI delivers a suggestion, the decision stays with you. This applies to every AI result, not only to agents: the summary from the chat, the draft email, the table from Excel. It is the most important safeguard against the mistakes a [language model](./Sprachmodell.md) makes.

Review is mandatory in four areas. In external communication, because every email, quote and report goes out in the organisation’s name. In HR, because it concerns people, and decisions about applications or performance reviews are given special legal protection. With numbers and measured values, because language models can calculate and quote, but neither reliably. And with anything that has legal or safety effect, from contract clauses to inspection results and certificates. Whatever you pass on unchecked here, you are still accountable for, see [liability](./Haftung.md).

Checking does not mean redoing everything. When you [delegate](./Delegieren.md) a task to the AI, you hand over the work, not the responsibility. The skill lies in checking selectively. For a summary, you read the passages of the original that matter, such as amounts, names and dates. For a table, you recalculate one row and compare two values with the source. For quotations, you open the source and look at whether it really says that, because a [hallucination](./Halluzination.md) looks just as convincing as a correct result.

The AI itself can help with the review. Ask Copilot to list all the numbers and names in a draft, and then check that list against the original.

The more a process is automated, the more deliberately the review step has to be built in. In a chat you are in the loop anyway. In an agent or a flow somebody has to put you there. In Copilot Studio that is a tool that asks before it runs, or a human-in-the-loop action in an agent flow that pauses until a named person has decided, see [approval](./Freigabe.md). A good default when you design an agent: no step with an external effect without a person before it. The risk is not the AI making mistakes, but the [automation bias](./Automation Bias.md) that sets in after a few weeks without errors and lets the review slide.

_Common misconception:_ Human-in-the-loop does not mean someone glances at it and nods it through. It means the person understands the result well enough to stand behind it.

_In practice:_

> “Copilot has done the summary of the supplier contract. Can I send it to management as it is?”
>
> “Check the figures and deadlines in the original first. Human-in-the-loop still applies when the summary sounds good.”
