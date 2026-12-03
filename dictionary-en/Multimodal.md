---
title: Multimodal
description: Models that can understand or create images, audio or files in addition to text
aliases: [Multimodal model, Multimodality, Vision]
---

A [model](./Modell.md) is called multimodal when it can handle more than one kind of content. It reads not only text but also images, audio, video or files, and some models can create these kinds of content too.

A pure [language model](./Sprachmodell.md) knows only text. A multimodal model is given a photo and describes what is in it, or listens to speech and answers. Technically, image and sound are translated into the same kind of units the model uses to process text. All you see is that the chat window lets you add an image or offers a microphone.

In Copilot Chat you add images and files to your prompt through “Add content” and then “Upload images and files”. In everyday work this is often more practical than typing. You photograph the whiteboard after the meeting and have the points turned into a list. You take a screenshot of an error message and ask what it means. You photograph the rating plate of a machine and have the data typed out as a table. With the microphone you dictate a prompt, and where your licence and region include voice, you can hold a spoken conversation with Copilot. Meetings are a separate case: Copilot in Teams works from the meeting transcript, see [transcription](./Transkription.md). In Copilot Studio, a prompt can take an image or a PDF as input, within the limits Microsoft documents.

The limits lie in accuracy and detail. The model sometimes misreads handwriting on the whiteboard, especially numbers and names. From a photo of a table it does not always get the values into the right column. So an image does not replace the original file. If you have the Excel file, give it the Excel file, not a screenshot of it.

Then there is the data question. A photo of a whiteboard or of a test setup can contain names, customer numbers or prices that you would never type into a chat. The same rules apply to images as to text, that is, your organisation's [AI policy](./KI-Richtlinie.md) and the usual care with [personal data](./Personenbezogene Daten.md).

_Common misconception:_ “The model can do images” does not automatically mean it can create images. Understanding and creating are separate capabilities. Copilot Chat offers both, but your organisation can switch image creation off.

_In practice:_

> “After the workshop all I have is a photo of the flipchart, and half of it is handwriting.”
>
> “Upload it to Copilot, it's multimodal and will turn it into a list for you. But check the numbers on the flipchart, it tends to misread those.”
