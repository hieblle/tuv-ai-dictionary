---
title: Context
description: Everything the AI currently knows about your task because it is in the chat, attached or looked up for you
aliases: [Kontext, Conversation context, Input]
---

Context is everything the AI knows about your task at this moment. That includes your [prompt](./Prompt.md), the conversation so far, attached files, whatever the tool has looked up for you, and a fixed [system prompt](./Systemprompt.md) that runs in the background. Whatever is not in this bundle, the AI does not know. Putting this bundle together deliberately is called context engineering.

This is the most common reason for disappointing answers. You ask for “a draft of the customer email”, and the AI writes a general, polite email to nobody in particular. The customer, the occasion, the previous correspondence, your tone, none of that was in the context. The language model has plenty of [training knowledge](./Trainingswissen.md) about customer emails in general, but nothing about this one situation.

The symptom is easy to spot. The answer is correct but interchangeable. It could apply to any company. It contains placeholders like “customer name” or phrases nobody in your organisation would use. When you see that, context is missing. The fix is not a cleverer trick but more information: paste the email thread, attach the product description, add two sentences about the situation.

Microsoft Copilot can gather part of the context itself. Depending on your licence, Copilot Chat searches your emails, chats, meetings and files when the Work IQ button at the top of the chat is on, and it only uses content you are allowed to open. You can also point it to a specific file, person or meeting by typing a forward slash (/). Tying an answer to real sources in this way is called [grounding](./Grounding.md). That does not replace your explanation: Copilot then knows what is in the file, but not what you intend to do with it.

Context has a limit. The AI can only process a certain amount of text at once, the so-called [context window](./Kontextfenster.md). And a new chat does not see what was said in an old one. Copilot's [memory](./Memory.md) can carry preferences and a few details across chats if it is switched on in your organisation, but for a specific task it is safer to provide the information again.

_Common misconception:_ “Copilot can read my mailbox, so it knows what I mean.” Access is not understanding. Copilot only looks things up when your prompt gives it a reason, and it cannot see what you intend.

_In practice:_

> “I want Copilot to write the rejection letter to the applicant, but all I get is boilerplate.”
>
> “Did you tell it which position it was for and why you are turning them down? Without that context it can only write boilerplate. Reference the job ad with a slash and add two sentences on the reason, then it gets specific.”
