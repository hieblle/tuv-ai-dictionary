---
title: Computer Use
description: An agent that operates websites and programs like a person would, meaning it clicks, types and reads the screen
aliases: [Computer agent, Computer-using agent, CUA, Browser agent, Browser use]
---

Computer use means that an [agent](./Agent.md) operates websites and programs the way a person would: it sees the screen, clicks buttons, types into fields and reads what appears afterwards.

The mechanism runs in a loop of seeing and acting. The agent takes a screenshot, works out what the next sensible step is, and carries it out, for example “click on Sign in” or “type the certificate number into the search field”. Then it looks again and checks whether what it expected has happened. Technically, this is a special form of [tool use](./Tool Use.md) in which mouse, keyboard and screen are the tools.

The big advantage is with systems that have no technical interface. Many organisations have old programs, a supplier portal or a government website that can only be operated through the user interface. Examples: downloading delivery notes from a portal, transferring readings from a legacy laboratory system into Excel, filling in a web form with data from an inspection report.

In Copilot Studio, computer use is a tool you add to an agent. As of December 2026 it is available on the standard harness and planned for the Microsoft Copilot harness. You describe the task in plain language, and the tool carries it out with a virtual mouse and keyboard on a Windows machine that has been set up for it, not in your own browser. It works with websites and desktop apps, and its steps are billed in [Copilot Credits](./Copilot Credits.md). The setup is described under [Computer Use in Copilot Studio](./Computer Use in Copilot Studio.md).

The risks are greater than with a chat. The agent operates real systems. If it clicks wrong, it has ordered, deleted or sent something. It also reads everything on the screen, including hidden instructions on a third-party website, which makes it vulnerable to [prompt injection](./Prompt Injection.md). So the rule is: give it a dedicated machine and an account with minimal rights, limit it to the websites and apps it needs, keep passwords in the tool's credential store and never in the instructions, and protect critical actions with an [approval](./Freigabe.md) step. Watch the first runs before you leave the agent unsupervised. Computer use is also slow and can break off when a website behaves differently than expected.

_Common misconception:_ Computer use is not a macro. A desktop flow in [Power Automate](./Power Automate.md) repeats the same recorded clicks. Computer use decides anew at each step based on what it sees.

_In practice:_

> “Our supplier portal has no technical interface. Could an agent fetch the delivery notes for us?”
>
> “Yes, with the computer use tool in Copilot Studio. But give it its own machine and a separate account with read-only rights, restrict it to the portal's address and watch the first run.”
