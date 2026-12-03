---
title: Tool Use
description: An AI’s ability to search, calculate, read files or call programs on its own instead of only writing text
aliases: [Function calling, Tools, Werkzeugnutzung, Tool calling]
---

Tool use (also called function calling) means that an AI does not just write text but can do things itself: search the web, calculate, read a file, send an email or run a program.

The [language model](./Sprachmodell.md) itself cannot execute anything. It can only produce text. So it writes a call in an agreed format, for example: “Search SharePoint for calibration certificates 2026.” The software around it recognises this call, runs the search and returns the result to the model as text. The model reads it and decides how to proceed. Usually all you see is a note that Copilot is searching or analysing.

Without a tool, the model guesses what is in your report. With a tool, it reads the file. Without a tool, it does arithmetic in its head and sometimes gets it wrong. With a tool, it writes a small program and lets that calculate. That is why the risk of a [hallucination](./Halluzination.md) drops when tools reach real data.

In Microsoft Copilot you see tool use when Copilot searches the web, draws on your emails and files, runs code to analyse an Excel file or generates an image. In Copilot Studio, Tools is the name of a whole page (as of December 2026). There you give your [agent](./Agent.md) connector actions such as “send an email” or “create an item”, agent flows with several fixed steps, saved prompts, or an MCP server, a standard way for a system to publish its tools. More under [connector](./Connector.md). Which tools are available depends on the licence and on what your admin allows.

One detail decides whether a tool is used at all: the agent chooses tools by their names and descriptions. A tool called “Create IT ticket”, described as “use when the user reports a technical problem”, gets chosen. One called “Flow1” is not.

Tools also widen the room for error. A model can pick the wrong tool, pass the wrong details or misread the result. If a tool writes, say an email or a record, the error is no longer just a sentence on the screen. That is why a tool in Copilot Studio can be set to ask the user before it runs, see [approval](./Freigabe.md).

_Common misconception:_ When Copilot “searched the web”, that was not the model itself. The model phrased a search request, a program ran the search, and the model read the hits.

_In practice:_

> “Copilot just calculated the total from three Excel files for me. Can it really do that, or did it guess?”
>
> “If it shows that it read the files and ran code for the calculation, that was tool use. Then it is usually right. Without that, I would recalculate one row.”
