---
title: Sandbox
description: A sealed-off environment with test data and restricted permissions where an agent works without reaching production systems
aliases: [Test environment, Testumgebung, Sandbox environment]
---

A sandbox is a sealed-off area in which an [agent](./Agent.md) can work without reaching real systems. It gets test data instead of customer data, restricted permissions instead of your permissions, and no access to production systems such as the real SharePoint, the CRM or the mail server.

The name comes from the children's sandpit: what happens in there stays in there. If the agent makes a mistake, deletes the wrong folder or sends an email to everyone, it hits copies, test addresses or an empty account. That is exactly where you try out new things.

An example: the certification office wants an agent that sorts incoming applications from the inbox and files them in the right customer folder. Instead of running it on the real data right away, IT provides a separate environment in Copilot Studio, a test SharePoint site with twenty made-up applications and a test mailbox. The agent runs there for two weeks. If it files documents in the wrong place or mixes up names, you see it without any real customer being affected. Only after that does it get access to the real system, initially with read permissions only.

In the Microsoft world, sandboxes exist on several levels. Power Platform has an environment type that is actually called Sandbox: a non-production environment for development and testing that can be copied and reset. Agents from Copilot Studio are ideally built there and only then moved to production (see [Environments und Solutions](./Environments und Solutions.md)). The Microsoft Copilot harness runs each task in a sandbox of its own, a sealed container in which the agent edits files and runs code (as of December 2026). And [computer use](./Computer Use.md) runs on a dedicated machine, not on your PC. The principle is always the same: separate data, separate permissions, separate effects.

The sandbox is the natural first step before the [level of autonomy](./Autonomiegrad.md) increases. Whatever works reliably in the sandbox may gradually move on to real data, preferably read-only at first and with [approval](./Freigabe.md) for anything that writes. That makes a sandbox one of the basic [guardrails](./Guardrails.md).

_Common misconception:_ The test panel in Copilot Studio is not a sandbox. A tool that the agent calls during a test really runs, so a test email is really sent and a test entry is really written. Only a separate environment with test data and test connections seals the agent off.

_In practice:_

> “Can't we just test the invoice agent on the real SharePoint library? Then we see straight away whether it works.”
>
> “Better in the test environment, on a test site with copies of ten old invoices. If it files something wrong there, it costs nothing. In the real library we would search for weeks.”
