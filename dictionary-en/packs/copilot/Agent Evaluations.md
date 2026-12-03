---
title: Agent Evaluations
description: Automated tests in Copilot Studio that run a test set of questions against the agent and grade the answers
aliases: [Evaluations, Evaluation, Test sets, Agent evaluation, Capability use, Classification]
---

Agent evaluations are the built-in testing feature of Copilot Studio. You create a test set of questions, run it against the agent and get a grade for each one. It is the Copilot Studio version of what the main entry [Evals](./Evals.md) describes. The feature has been generally available since March 2026 and lives on the Evaluation page of your agent.

A single response test set holds up to 100 test cases, each a question with an optional expected answer. A conversation test set holds up to 20 dialogues of up to 12 messages. Under “New evaluation” you write test cases yourself, let AI generate them from [instructions](./Instructions.md) and [knowledge](./Knowledge.md), take the questions from your last chat in the [test panel](./Test Panel und Activity Map.md), or import a CSV file. The file has two columns, “Question” and “Expected response”, so the question list you keep anyway becomes an automated test.

For grading you pick one or more test methods. “General quality” is the default: a language model checks whether the answer fits the question, rests on the sources, is complete and actually attempts an answer. “Compare meaning” compares the meaning with your expected answer, “Text similarity” the wording, and “Exact match” demands the same text character for character. “Keyword match” checks for required words. “Capability use” checks whether the agent used the expected tool or topic. “Content safety” looks for harmful content. With “Classification” you write your own grading instructions and labels, for example “compliant” and “non-compliant”. These are the method names as of December 2026.

The result is a pass rate per method plus details per test case, including the activity map. You can compare two runs of the same test set, and results stay available for 89 days. An evaluation runs with the account of the person who starts it. For colleagues who only test, there is the “Agent viewer” role, which you grant through [sharing](./Sharing.md).

Microsoft recommends running a test set several times, because answers vary, and aiming for a pass rate of 80 to 90 percent, depending on the use case. One pitfall: “General quality” marks a justified refusal (“I have no information on that”) as a weakness. For such cases use “Classification” and define the refusal as correct.

_Common misconception:_ A high pass rate does not prove that the agent never produces a [hallucination](./Halluzination.md). It only checks the cases you wrote down. Keep adding real questions that went wrong to the test set.

_In practice:_

> “We updated the audit checklist. How do I know the agent now answers correctly everywhere?”
>
> “Run the test set with the 40 checklist questions again and compare it with last week's run. Whatever turns red, we look at.”
