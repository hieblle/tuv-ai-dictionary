---
title: Delegating
description: Deciding which tasks to hand to the AI and which to keep, based on how checkable, how risky and how confidential they are
aliases: [Delegieren, Delegation, Handing tasks to AI]
---

Delegating means deliberately giving a task to the AI instead of doing it yourself. Not every task suits it, and the responsibility for the result stays with you.

A framework for AI skills developed by Anthropic with university researchers names four abilities, all starting with D in English: Delegation (deciding what the AI takes on), Description (describing the task well), Discernment (judging the result critically) and Diligence (taking responsibility for it). Delegation comes first because it happens before the first prompt. Copilot shows the range. In Chat the AI helps you step by step, and you see every answer. An [agent](./Agent.md) takes on a whole task with several steps, and you only check the result. The more you hand over, the more it matters whether the task is suited to it.

Three questions help you decide. First: how well can I check the result? A summary of minutes can be held against the original. A statement about a notice period or a requirement in a standard cannot be checked without expert knowledge, and the AI may produce a [hallucination](./Halluzination.md) that sounds convincing. Second: how much damage does a mistake do? A clumsy sentence in an internal note costs nothing. A wrong figure in a quote or a wrong value in a test report costs a lot. Third: is confidential data involved? Personnel files, costings and customer data belong only in tools your organisation has approved, which means Copilot with your work account, and only within the rules on [confidentiality](./Vertraulichkeit.md).

Good candidates are drafts, summaries, translations, rewording, tables built from running text and first-pass research: anything you can check quickly and that stays internal. You do not delegate, or only with close supervision, decisions about people, legally binding commitments, figures you cannot recalculate, and anything that goes out under your name. There the rule is [human-in-the-loop](./Human-in-the-Loop.md): the AI proposes, you decide.

With agents, delegating gets bigger. An agent built in Copilot Studio can start on its own, for example when an email arrives, and work through several steps before anyone looks. The three questions stay the same, but they weigh more, because fewer steps pass through your hands. Decide beforehand at which point a person gives [approval](./Freigabe.md).

_Common misconception:_ Delegating is not handing off; if you give a task to the AI, you are as responsible for the result as you would be for a task given to a colleague.

_In practice:_

> “From now on I'll let Copilot write the replies to complaints and send them straight out.”
>
> “The draft, sure. But complaint replies go to customers and can contain commitments. Read each one before it goes out. Delegate the summary and the proposed reply, not the sending.”
