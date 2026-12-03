---
title: Contextual Knowledge
description: Everything the AI is given for your request, such as text, attached files, work content or search results
aliases: [Context knowledge, In-context knowledge, Kontextwissen, Kontextuelles Wissen]
---

Contextual knowledge is everything a language model is given at the moment of your request: a pasted text, an attached file, a search result, or an email that Copilot pulls from your mailbox. The model reads this content while answering and bases its answer on it.

The difference from [parametric knowledge](./Trainingswissen.md) matters. Parametric knowledge is baked into the model and is neither current nor specific to your organisation. Contextual knowledge is brought in fresh, and it is exactly as current as the material. That is why it is usually more reliable: the model does not have to guess what your quote says, it has the text right in front of it.

The context goes into the [context window](./Kontextfenster.md), the working memory of the conversation. In a new chat, the window is empty again.

In Microsoft Copilot Chat you bring in context yourself in three ways. You paste text into the prompt. You attach a file with the plus button in the prompt box or drag it in. Or you type a forward slash (/) and pick a file you have access to, without uploading it again. In apps such as Outlook, Teams or Word, Copilot can also work with the content you have open. The simplest rule: provide the material first, then ask. Instead of “Summarise our inspection procedure”, you attach the procedure and then write your question.

With a Microsoft 365 Copilot (Premium) licence, Copilot takes part of this work off your hands. When the Work IQ button in the chat is on, it searches the emails, files, chats and meetings you have access to, and with the slash you can also point it at a person or a meeting. This automatic route is a form of [RAG](./RAG.md). A further source is [web search](./Websuche.md) for public, current information. If you need the same set of files again and again, a Copilot notebook keeps them together as references.

You can tell that context is missing when the answer stays vague, invents details, or contradicts what you know. Then check whether the material is actually in the chat.

_Common misconception:_ “Copilot has access to everything in the organisation anyway.” No. It only sees what you attached or referenced, and what your permissions and your licence allow it to fetch for this one request.

_In practice:_

> “Can I just ask Copilot what our new framework agreement says?”
>
> “Attach it, or type a slash and pick the file. Without contextual knowledge the model does not know the contract and starts guessing.”
>
> “My colleague never attaches anything.”
>
> “She has the Premium licence with Work IQ on, so Copilot finds the file on SharePoint itself. Either way, check that it used the right version.”
