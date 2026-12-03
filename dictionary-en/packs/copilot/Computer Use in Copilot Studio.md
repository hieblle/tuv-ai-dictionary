---
title: Computer Use in Copilot Studio
description: Tool that lets a Copilot Studio agent operate websites and Windows apps with a virtual mouse and keyboard
aliases: [Computer use, Computer-Using Agent, CUA]
---

Computer use in Copilot Studio is a tool type that lets an agent operate a website or a Windows application the way a person would: it looks at the screen, clicks buttons, picks menus and types into fields. The main entry [Computer Use](./Computer Use.md) explains the principle. In Copilot Studio the feature has been generally available since May 2026.

You need it when a system has no interface, meaning neither a connector nor an MCP server. Typical cases are legacy business apps, portals and web forms. You create the tool under [Tools](./Tools.md) (Add tool, New tool, Computer use) and give it a name, a description, a model and instructions in plain language: “Open the customer portal, search for the certificate number, copy the expiry date and the status into the form and submit it.” A vision model then reads screenshots and decides step by step what to click next. The tool's own Test button shows each step next to a live view of the machine.

The tool does not run in your browser but on a Windows machine. As of December 2026 there are three options: a hosted browser from Microsoft for first experiments (preview, not meant for production), a Cloud PC pool (preview) or a machine of your own that IT registers in Power Automate. Microsoft recommends dedicated machines with minimal permissions. Access control limits the tool to a list of websites and applications. Enforce HTTPS blocks unencrypted sites. Stored credentials keep portal logins out of the instructions. Human supervision names a person who is asked by email when the tool meets suspicious instructions on a page, for example an attempt at [prompt injection](./Prompt Injection.md). If nobody answers in time, the run stops.

The key question is whose permissions the tool uses. The default is maker-provided credentials, which suits an [autonomous agent](./Autonomer Agent.md). If you share such an agent, everyone who uses it acts with your access on that machine. With end user credentials each person needs access to the machine. See [Authentication](./Authentication.md).

Billing is per step in [Copilot Credits](./Copilot Credits.md): five credits per step, fifteen with a premium model. Computer use is not covered by the Microsoft 365 Copilot licence, so agree a credit limit with your admin first.

_Common misconception:_ Computer use is not a substitute for a connector. It is the fallback when none exists. A connector is faster, cheaper and more reliable because it does not have to interpret screens.

_In practice:_

> “The customer's supplier portal has no API. Can we still have the inspection dates entered automatically?”
>
> “Yes, with computer use on a dedicated machine. Restrict the tool to the portal address, put the login into stored credentials and count the steps, because each one costs credits.”
