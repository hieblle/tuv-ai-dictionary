---
title: Agent
description: An AI system that completes a task in several steps on its own, built from a language model, tools, instructions and a loop
aliases: [AI agent, KI-Agent, Copilot agent]
---

An agent is an AI system that completes a task in several steps on its own. It consists of four parts: a language model, tools, instructions, and a loop that holds everything together.

The [language model](./Sprachmodell.md) is the part that thinks and writes. It reads the task and decides which tool comes next. The tools are how the agent reaches outside itself: search, files, calendar, email or a company system, see [tool use](./Tool Use.md). The instructions define what the agent is for, how it should behave and when it is finished. They come from whoever built the agent, supplemented by your own [prompt](./Prompt.md) and, where the product offers it, by what the agent has stored in its [memory](./Memory.md). Most agents also get knowledge: documents or sites they search before they answer.

The loop is what turns a [chatbot](./Chatbot.md) into an agent. The sequence repeats: the model thinks, calls a tool, gets the result back, thinks again. This continues until the task is done or a limit is reached. You do not have to prompt it after every step.

In Microsoft Copilot you meet agents in three forms (as of December 2026). Agents built by Microsoft, such as Researcher for research and Analyst for data analysis. Agents that you or a colleague put together in the Agent Builder inside Copilot: instructions plus knowledge, for questions and answers. And agents built in Copilot Studio, which can also act: look something up in a system, create a draft, file a document, or start by themselves when an email arrives. An example: “When a lab report arrives in the shared mailbox, extract the measured values, compare them with the limits in the list and prepare a draft report for approval.” The agent reads, compares, drafts and hands over to a person.

Think of a new colleague on their first day. You tell them what their job is (instructions), give them the documents they need (knowledge), grant access to the systems they work in (tools) and agree when they start working (triggers). An agent is only as good as these four. Without access to SharePoint it cannot file anything there, and with an unclear task it spends several steps on the wrong thing.

_Common misconception:_ “Agent” is not a protected term. Some products use it for a chatbot with a fixed script, others for a saved prompt with a few documents. Ask what it can actually do: only answer, or also act.

_In practice:_

> “What is actually the difference between Copilot Chat and a Copilot agent?”
>
> “The chat answers whatever you ask. An agent has a defined job, its own instructions and knowledge and, if it was built for that, tools to act with.”
