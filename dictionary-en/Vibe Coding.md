---
title: Vibe Coding
description: Having software built through chat without writing code yourself, by a coding agent such as GitHub Copilot or Copilot Code
aliases: [Coding agent, AI coding, AI programming]
---

Vibe coding means having software built through chat without writing code yourself. You describe what the program should do, a coding agent writes and runs the code, and you say what needs to change.

Behind it are [agents](./Agent.md) that specialise in programming. They write code, run it, read the error messages and fix things, in the same loop as any other agent. The name comes from going with the feeling, the vibe, instead of understanding the code.

In the Microsoft world there are three places for this (as of December 2026). GitHub Copilot is the coding assistant for developers and is licensed separately. Copilot Code is a tab in Microsoft Copilot that turns a description into a dashboard, a small internal tool or a script and shows a live preview. It is a preview in Microsoft’s Frontier programme, billed by usage, so most people will not see it yet. And Copilot Cowork can build lightweight interactive apps from a description. If none of these is enabled for you, that is the answer for now: other coding tools are not an option at work.

For non-developers this is a way to build small tools that were previously too small for IT: a script for a monthly Excel analysis, a prototype of a calculator for audit days.

The limit is where other people depend on the program. Maintenance: if the script stops working because the Excel format changed, someone has to find the error, and you never read the code. Security: an agent writes code that works, not necessarily code that protects passwords. And rules: a tool that accesses customer data or is shared within the organisation falls under the rules of IT and the [AI policy](./KI-Richtlinie.md), no matter who built it. Otherwise a new form of [shadow AI](./Schatten-KI.md) emerges: programs nobody is responsible for.

A rule of thumb: vibe coding for things you use alone, with non-critical data, that you could throw away. Anything meant to last goes to IT, and there the prototype is a good brief. Before you build, ask whether a flow in Power Automate or an agent in Copilot Studio would do the job.

_Common misconception:_ The code running does not mean it is correct. A script can add up wrongly and still run without errors. Check the result against a case you have calculated by hand.

_In practice:_

> “I had Copilot build a small app that compiles the monthly report from five Excel files. Should I give it to the whole team?”
>
> “For yourself, fine. If the team is going to work with it, show it to IT. They need to know it exists, and someone has to maintain it when the format changes.”
