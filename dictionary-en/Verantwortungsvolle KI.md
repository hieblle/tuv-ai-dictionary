---
title: Responsible AI
description: Principles such as fairness, transparency, privacy, safety and accountability for using AI, with people at the centre
aliases: [AI ethics, Trustworthy AI]
---

Responsible AI is an umbrella term for the principles organisations should follow when using AI, so that it benefits people and harms no one. The lists differ in detail, but the core points are nearly the same everywhere: fairness, transparency, privacy, safety, accountability and people at the centre.

Fairness means the AI does not disadvantage people because of gender, origin, age or other characteristics. That is harder than it sounds, because models carry the [bias](./Bias.md) of their training data forward. Transparency means people know when they are dealing with AI and how a result came about. Privacy and safety mean that data stays protected and the system cannot be misused. Accountability means a person, not a model, stands behind decisions. People at the centre means AI supports people and does not replace them where they themselves are concerned.

Several organisations have set out such principles. Microsoft names six Responsible AI principles: fairness, reliability and safety, privacy and security, inclusiveness, transparency and accountability. It says it builds Copilot according to them and publishes guidance on applying them to agents. An expert group of the EU formulated guidelines for trustworthy AI in 2019. The [EU AI Act](./EU AI Act.md) turns some of these principles into obligations, such as the [transparency obligation](./Kennzeichnungspflicht.md) and stricter rules for systems that make decisions about people.

For your everyday work, this comes down to three things. First, be open: if a text, an image or a chat comes from AI and that matters to the recipient, say so. Second, check: every result that goes outside or justifies a decision is read by a person, following the [human-in-the-loop](./Human-in-the-Loop.md) principle. Third, never leave decisions about people to the AI alone. The AI may prepare a shortlist, an assessment or a reply to a complaint, but it does not decide.

If you build an [agent](./Agent.md), the principles become concrete. The agent has a named owner. It says that it is an AI. It shows its sources. And it asks for an [approval](./Freigabe.md) before it sends or changes something on behalf of others.

What this looks like in your organisation belongs in the [AI usage policy](./KI-Richtlinie.md). Principles that only live on a slide are of little use. They take effect once they become procedures.

_Common misconception:_ “Responsible AI is the providers' job.” The providers secure their model, but how you use it is your decision. A fair model can be used unfairly.

_In practice:_

> “My agent drafts the audit findings and emails them straight to the customer. That saves a whole step.”
>
> “Drafting is fine, sending is not. Findings are a judgement about the customer, so the lead auditor reads and approves them first. Build that approval into the agent.”
