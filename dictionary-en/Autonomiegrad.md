---
title: Level of Autonomy
description: How much an AI system decides and does on its own, from suggesting through acting after approval to acting independently
aliases: [Autonomiegrad, Autonomy level, Degree of autonomy]
---

The level of autonomy describes how much an AI decides and carries out on its own without you stepping in. The range runs from “suggests” to “does it independently”.

Four levels help you place what a tool is currently doing. The boundaries are fluid.

| Level                                 | What the AI does                                       | Example from the office                                                      |
| ------------------------------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------- |
| 1 Suggest                             | Writes a draft, you decide everything                  | Copilot suggests a reply email, you send it                                  |
| 2 Act after [approval](./Freigabe.md) | Plans and prepares, asks before every important action | Copilot Cowork prepares the email, you select Send                           |
| 3 Act within limits                   | Carries out defined actions alone, reports exceptions  | An agent files incoming lab reports, incomplete ones it brings to you        |
| 4 Independent                         | Completes the task entirely, you see the result        | An agent started by a trigger answers standard requests without checking back |

An [AI assistant](./KI-Assistent.md) such as Microsoft Copilot makes suggestions that you accept or discard. Copilot Cowork works at level 2: it pauses before important actions, and you can allow similar actions for the future, which moves it towards level 3. An [agent](./Agent.md) built in Copilot Studio is at level 2 when its tools are set to ask the user first, and at level 3 or 4 when a trigger starts it and nobody is in the chat (as of December 2026).

The more autonomy, the more important control becomes. At level 1 you catch every mistake. At level 4 you notice it only once it has had consequences. That is why higher levels need clear [guardrails](./Guardrails.md): what the agent may do alone, when it has to ask, who checks samples. A pattern that works well for agents that start by themselves: the agent only writes a draft into a folder or a Teams channel, and a person sends it.

The right level depends on the task, not on the tool. For filing documents or finding a meeting slot, level 3 is enough. For a certificate, an inspection result, a quote or an email to a customer, level 2 is appropriate: nothing with an external effect leaves without a person looking. Begin new tasks at level 1 or 2 and raise the autonomy only once you have trusted the results for several weeks.

_Common misconception:_ More autonomy is not automatically better. An agent that acts without checking back saves time, but it shifts the responsibility for mistakes further down the line, where they cost more.

_In practice:_

> “The new intake agent should send the quotes to customers straight away, that saves us all the approval hassle.”
>
> “Let it run at level 2 first, so it prepares and asks us. If it suggests nothing wrong for four weeks, we can talk about more autonomy.”
