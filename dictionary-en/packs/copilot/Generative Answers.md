---
title: Generative Answers
description: A Copilot Studio agent's ability to answer questions straight from knowledge sources, without a topic built for them
aliases: [Generative answers node, Create generative answers, Conversational boosting, Boost conversations, Generative Antworten]
---

Generative answers are the ability of an [agent](./Agent.md) in [Copilot Studio](./Copilot Studio.md) to answer a question directly from its knowledge sources, even when nobody has built a [topic](./Topics.md) for it. The agent searches the sources connected under [knowledge](./Knowledge.md), condenses what it finds into an answer and attaches citations. As of December 2026, Microsoft uses the name for the capability, for a node in topics and for a line in billing.

How it comes into play depends on the orchestration. Under classic orchestration, generative answers are the fallback. Every agent has a system topic called “Conversational boosting”, after an earlier name of the feature. It contains a “Create generative answers” node that runs when no topic matches the question. Only when the search also finds nothing does the user land in the Fallback topic. Under [generative orchestration](./Generative Orchestration.md), the default for new agents, this system topic is not used. The agent searches the knowledge itself whenever it judges that a question needs it, and changes you make to “Conversational boosting” have no effect.

You can also place the node in your own topics, under “Advanced” and then “Generative answers”. With “Search only selected sources” you limit it to the sources you tick. A topic about one standard, for example, searches only the approved SharePoint library for it. If those sources return nothing, the node does not fall back to the agent's other sources. You can also store the answer in a variable instead of sending it, for example to show it in an adaptive card.

Quality depends on the same things as [grounding](./Grounding.md): well-kept sources, [instructions](./Instructions.md) that ask for citations, and the decision whether the agent may answer without a source. In Teams an answer shows at most 20 citations. If you present the answer through your own card, you have to render the citations yourself. Citations reduce [hallucinations](./Halluzination.md) but do not rule them out, so a person checks anything that is acted on.

For billing on the standard [harness](./Harness in Copilot Studio.md), a generative answer counts as two [Copilot Credits](./Copilot Credits.md), a classic, scripted answer as one. As a rule nothing is charged for users with a Microsoft 365 Copilot licence who use the agent in Teams or Copilot, or for tests in the test pane.

_Common misconception:_ Generative answers are not free-form chatting with the model. They are tied to the sources. If the agent still answers too generally, “Allow ungrounded responses” or web search is usually switched on.

_In practice:_

> “Do I have to create a separate topic for every question about our audit procedure?”
>
> “No. Add the procedure as a knowledge source and the agent answers those questions with generative answers, including the citation. You only need topics for fixed flows.”
