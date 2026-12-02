---
title: Projects
description: Workspaces in AI assistants where the files, instructions and chats on one topic live together
aliases: [Projekte, Project, Gems, Workspace]
---

Projects are workspaces in an [AI assistant](./KI-Assistent.md) where everything on one topic lives together: the files the AI should know, standing instructions on how it should work, and all the chats about it. Instead of uploading the same documents and explaining the same rules in every new chat, you put them in the project once, and every chat inside knows them.

All major vendors offer this under different names. ChatGPT and Claude call them projects. Gemini has Gems, which mainly hold instructions and a few files. In Microsoft 365 Copilot the counterpart is Copilot Notebooks, where you gather files, pages and chats on a topic.

Three things are stored. First, files: price lists, templates, policies or the minutes of a working group. They become [contextual knowledge](./Kontextwissen.md) the AI can draw on in every chat in the project. Second, instructions: a text such as “We are the purchasing team of a machine builder in Upper Austria, keep answers short, prices always net.” That is a [system prompt](./Systemprompt.md) that applies only inside this project. Third, the chats themselves, so you can pick up work later.

Who has access depends on the vendor and the licence. A project belongs to you alone at first. On team licences you can share it, and colleagues then see the same files and instructions and run their own chats inside it. That suits a project team or a department, but it affects [confidentiality](./Vertraulichkeit.md): every file in a shared project is readable by every member, including through the AI. Personnel documents or draft contracts therefore belong only in projects with the right membership.

Two neighbours are easy to confuse. A Custom GPT, built in OpenAI's GPT Builder, is a published assistant with fixed behaviour: you build it once and pass it on, others chat with it but do not see its instructions and files. A project is your own working space, where you change files and instructions whenever you like. An [agent builder](./Agent Builder.md) such as Copilot Studio goes further: it creates an agent that accesses company systems and carries out tasks itself. Rule of thumb: a project for your own work on a topic, a Custom GPT for a finished helper for many, an agent builder when systems must be connected.

_Common misconception:_ A project is not a folder for chats, but a workspace in which the stored files and instructions take effect in every chat.

_In practice:_

> “Every time I have a question about supplier evaluation I upload our scoring matrix again. It's tedious.”
>
> “Make a project for it. Put in the matrix and the policy, add the instruction ‘Always score using our matrix’, and every new chat in there knows both.”
