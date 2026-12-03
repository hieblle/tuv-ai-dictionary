---
title: Evals
description: Systematic tests with a fixed set of example tasks that show whether an agent or prompt reliably delivers good results
aliases: [Evals, Evaluation, Agent evaluation, Test set, Quality check]
---

Evals (short for evaluations) are systematic tests for an [agent](./Agent.md) or a prompt. You put together a fixed set of example tasks, define what a good answer looks like and let the agent work through all of them. The result is a number: how many of the 50 test cases did it get right? You repeat this run before and after every change.

Without evals, quality checking comes down to a feeling: “I tried it three times and it worked.” Because of [non-determinism](./Nicht-Determinismus.md), that is not enough. The same task can turn out differently on the fourth attempt, and three tries say little about 500 real requests a month. A test set of 30 to 100 typical cases, including difficult ones and edge cases, shows this more clearly.

An example: an agent answers questions about the audit checklist. The test set contains 40 questions from auditors, each with the correct answer from the checklist. Plus five questions the checklist does not answer, where the agent should say it does not know instead of guessing ([hallucination](./Halluzination.md)). After every change to the instructions or knowledge sources, the test set runs again. If the pass rate drops, the change did harm, even if it felt good when you tried it out.

The grading is done either by a person who reviews the answers or by a second model that checks against criteria. The second option is faster but needs human spot checks.

In Copilot Studio this is the Evaluation page of your agent (see [Agent Evaluations](./Agent Evaluations.md)). A test set holds up to 100 test cases. You write them yourself, import them from a spreadsheet or have them generated from the agent's knowledge. Then you choose test methods: “General quality” lets a model grade relevance, grounding and completeness and “Compare meaning” checks against your expected answer. One documented pitfall: General quality can mark a justified “I do not know” as a weakness. For such cases Microsoft recommends the Classification method with your own criteria. On the Microsoft Copilot harness, evaluation is in preview as of December 2026.

When [iterating](./Iterieren.md) on an agent, they show whether a change is really an improvement. The test set is ideally built by the people who know the task: collect real cases, record the correct answers and maintain the set when the checklist changes.

_Common misconception:_ Evals are not a one-off acceptance test. They run again with every change, otherwise nobody notices when the agent slowly gets worse.

_In practice:_

> “We rewrote the instructions for the checklist agent. It feels better.”
>
> “Run the test set on the Evaluation page before you publish. Last time a change felt good too, and the pass rate dropped from 90 to 70 percent.”
