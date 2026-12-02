<!-- This file is generated. Edit internal/templates/ or dictionary-en/ instead. -->

# AI Dictionary · TÜV AUSTRIA: Microsoft Copilot Extension

**Terms around Microsoft Copilot, Copilot Studio and agents in the Microsoft ecosystem.** An extension of the [AI Dictionary · TÜV AUSTRIA](README.md) provided by [dbrains academy](https://dbrains.academy). [Deutsche Fassung](README-copilot.de.md).

This extension is for people who actively work with Microsoft Copilot, build their own agents in Copilot Studio, or roll out and manage Copilot in a company. It builds on the general terms in the main dictionary and links to them.

Microsoft renames products and features frequently. This extension reflects the state as of **November 2026**. If you spot an outdated name, please open an issue or pull request.

In the [graph view](https://hieblle.github.io/tuv-ai-dictionary/?ext=copilot) the chapters of the extension can be shown via the chapter list in the bottom right. The Copilot terms then attach to the general network.

## Contents

<details>
<summary><strong>Chapter 1: The Copilot Family</strong> (9 terms)</summary>

- [Microsoft Copilot](#microsoft-copilot)
- [Microsoft Copilot Chat](#microsoft-copilot-chat)
- [Copilot Pages](#copilot-pages)
- [Copilot Notebooks](#copilot-notebooks)
- [Researcher and Analyst](#researcher-und-analyst)
- [Copilot Memory](#copilot-memory)
- [Scheduled Prompts](#scheduled-prompts)
- [Agent Builder in Copilot](#agent-builder-in-copilot)
- [Copilot Studio](#copilot-studio)

</details>

<details>
<summary><strong>Chapter 2: Agents in Copilot</strong> (5 terms)</summary>

- [Autonomous Agent](#autonomer-agent)
- [Event Trigger](#event-trigger)
- [Copilot Connectors](#copilot-connectors)
- [API Plugin](#api-plugin)
- [SharePoint Agent](#sharepoint-agent)

</details>

<details>
<summary><strong>Chapter 3: Copilot Studio: Basics</strong> (13 terms)</summary>

- [Harness in Copilot Studio](#harness-in-copilot-studio)
- [Topics](#topics)
- [Trigger](#trigger)
- [Tools](#tools)
- [Power Platform Connectors](#power-platform-connectors)
- [Knowledge](#knowledge)
- [Generative Answers](#generative-answers)
- [Generative Orchestration](#generative-orchestration)
- [Instructions](#instructions)
- [Entities and Variables](#entities-und-variables)
- [Agent Flows](#agent-flows)
- [Prompt Tool](#prompt-tool)
- [Model Selection](#model-selection)

</details>

<details>
<summary><strong>Chapter 4: Copilot Studio: Advanced</strong> (10 terms)</summary>

- [MCP in Copilot Studio](#mcp-in-copilot-studio)
- [Computer Use in Copilot Studio](#computer-use-in-copilot-studio)
- [Child Agents and Connected Agents](#child-agents-und-connected-agents)
- [A2A Protocol](#a2a-protokoll)
- [Test Panel and Activity Map](#test-panel-und-activity-map)
- [Agent Evaluations](#agent-evaluations)
- [Channels](#channels)
- [Environments and Solutions](#environments-und-solutions)
- [Authentication](#authentication)
- [Sharing](#sharing)

</details>

<details>
<summary><strong>Chapter 5: Data and Security</strong> (5 terms)</summary>

- [Microsoft Graph](#microsoft-graph)
- [Semantic Index](#semantischer-index)
- [Work Grounding and Web Grounding](#work-grounding-und-web-grounding)
- [Enterprise Data Protection](#enterprise-data-protection)
- [EU Data Boundary](#eu-data-boundary)

</details>


## Chapter 1: The Copilot Family

### Microsoft Copilot

Microsoft Copilot is Microsoft's AI assistant for work. It sits inside Word, Excel, PowerPoint, Outlook, Teams and a dedicated Copilot app, and it knows your work data: mail, calendar, chats, files. Until October 2026 the product was called Microsoft 365 Copilot. The license that unlocks the full scope is still called “Microsoft 365 Copilot”, see Copilot Premium and Basic.

The name is the most common stumbling block, because Microsoft calls several products “Copilot”. [Microsoft Copilot Chat](#microsoft-copilot-chat) is the free chat for everyone with a Microsoft 365 account. It works with the web and with whatever you hand it, but without a license it does not reach into your work data on its own. GitHub Copilot is a coding assistant for developers and is licensed separately. The Copilot app on Windows for personal Microsoft accounts and Security Copilot for security teams are separate products as well.

What the license includes: Copilot in the Office apps (drafts in Word, analysis in Excel, slides in PowerPoint, summaries in Outlook and Teams), the chat with [work grounding](#work-grounding-und-web-grounding), meaning automatic access to your work data through the [Microsoft Graph](#microsoft-graph), the reasoning agents [Researcher and Analyst](#researcher-und-analyst), [Copilot Pages](#copilot-pages), [Copilot Notebooks](#copilot-notebooks), the [Agent Builder in Copilot](#agent-builder-in-copilot) and priority access when the service is busy.

Grounding is the real difference from a general-purpose chatbot. Copilot does not answer from training knowledge alone. It first fetches relevant mail, documents and meetings and builds the answer on them ([grounding](README.md#grounding)). It only sees what you are allowed to see. That is why two colleagues get different answers to the same question when their access rights differ. It is also why old sharing mistakes surface: a file that was accidentally readable by everyone suddenly shows up in answers (oversharing).

Day to day, Copilot is an [AI assistant](README.md#ki-assistent) that takes over the groundwork but still needs checking. It summarises a long email thread, drafts the reply, prepares you for a meeting with the latest files, or searches across Teams and SharePoint for what was last discussed on the Huber project. Prompts and answers stay inside the company and are not used to train the models ([Enterprise Data Protection](#enterprise-data-protection)).

_Common misconception:_ “We have Copilot” often just means Copilot Chat is available. You can tell whether you have the license by whether Copilot finds your mail and files on its own or whether you have to hand them over every time.

_In practice:_

> “I have Copilot in Teams, but it can't find my emails. Is it broken?”
>
> “You probably only have Copilot Chat without a license. It doesn't see your mail by itself. Ask IT whether you can get a Copilot license, or attach the email directly.”

### Microsoft Copilot Chat

Microsoft Copilot Chat is the AI chat that anyone with a Microsoft 365 work account can use without the company buying a Copilot license. You reach it in the Copilot app, in Teams, in Outlook and in the browser. It answers questions with help from the web, writes and rewrites text, analyses uploaded files and generates images.

The name has changed several times. In 2023 the product was called Bing Chat Enterprise, then for a while simply Copilot, then Microsoft 365 Copilot Chat. Older texts also use “Business Chat” or “BizChat”. Since October 2026 it is Microsoft Copilot Chat. It always means the same thing: the chat you use with your company account.

The main difference from [Microsoft Copilot](#microsoft-copilot) with a license is grounding. Without a license, Copilot Chat answers from the web and from what you give it: an uploaded file, a pasted text, the email currently open in Outlook. It does not search your mailbox, your calendar or SharePoint on its own. With a license, the same chat switches to [work grounding](#work-grounding-und-web-grounding) and pulls in work data automatically. The interface looks the same, the answers are different.

The second difference is priority. Users without a license have standard access. When the service is busy, features such as file upload, image generation or reasoning models can be temporarily limited. Licensed users have priority access and also get the voice features.

Even so, Copilot Chat is not a toy. It runs under [Enterprise Data Protection](#enterprise-data-protection): prompts and answers are treated like your email, are not used to train the models and are covered by the company's compliance tools. That is why many companies allow Copilot Chat and ban private chatbots. What you type here stays in the company. A personal ChatGPT account offers no such guarantee ([shadow AI](README.md#schatten-ki)).

Agents are available without a license too. Microsoft's coaching agents such as Writing Coach or Prompt Coach, and home-built agents that only work from instructions and the web, are free to use. Agents that access company data can be enabled by the company through usage-based billing (Copilot Credits). [Copilot Pages](#copilot-pages) and Notebooks are available as well. Admins can pin the chat, switch off web search or remove it entirely.

_Common misconception:_ Many people treat Copilot Chat as a cut-down trial version. It is a full chat with web access and data protection commitments. The only thing it lacks is automatic access to work data.

_In practice:_

> “Can I paste the contract draft into Copilot Chat? I'm not supposed to do that in ChatGPT.”
>
> “With your company account, yes. The green shield shows you Enterprise Data Protection is on, so the text stays with us. Still leave out names you don't need.”

### Copilot Pages

Copilot Pages is a page next to the chat where you take an answer from Copilot and keep working on it. Instead of copying a good answer out of the chat history, you click “Edit in Pages” below the answer. The answer becomes a document that persists, that you can share, and that several people can edit at the same time.

The chat itself is fleeting. Pages closes that gap. The page sits next to the chat, so you can keep asking on the left and build the result on the right. Select text on the page and you can ask Copilot to shorten it, reword it or turn it into a table.

Technically, a page is a Loop page. It is stored in your personal space in SharePoint and can be embedded in Teams or Outlook like other Loop content. When you share the page, colleagues see your changes live and you see theirs. The chat the page came from stays private. Only the page is shared, not your conversation with Copilot. Several pages, files and chats on one topic can be collected in [Copilot Notebooks](#copilot-notebooks).

In daily work, this turns a question into a working draft. Example from purchasing: you ask Copilot to compare the three quotes for the new printers, move the table into a page, add a column with your team's assessment and share the page with the head of department. She types her questions straight into it, you ask Copilot in the chat next to it and add the answers. Example from HR: the outline for the onboarding guide comes out of the chat, and the text then grows on the page together.

Pages is available for work accounts with SharePoint or OneDrive storage, including with [Microsoft Copilot Chat](#microsoft-copilot-chat) without a license. According to Microsoft, using Copilot directly on the page, for example on selected text, requires a license. Admins can switch Pages off through a policy.

One limit you should know: what Copilot wrote into the page is no more verified than in the chat. Figures, sources and quotes deserve the same scrutiny as always ([hallucination](README.md#halluzination)). And whoever shares the page also shares the content Copilot pulled from work data. Check before sharing that everything in it is meant for the recipients ([confidentiality](README.md#vertraulichkeit)).

_Common misconception:_ A page is not an export. It stays connected to Copilot, lives in Loop and is edited together, unlike a copy in Word.

_In practice:_

> “I copied the Copilot summary into the team chat, and now three people have three versions.”
>
> “Next time use ‘Edit in Pages’. Then there is one page, everyone works in it, and you keep asking Copilot right next to it.”

### Copilot Notebooks

Copilot Notebooks is a workspace in Copilot where you collect everything on one topic: files, Copilot Pages, OneNote pages, emails, Teams meetings, links. When you ask a question in the notebook, Copilot answers only from those sources. It does not search your whole OneDrive, your mailbox or the web.

That is what sets Notebooks apart from a normal chat. In the chat with [work grounding](#work-grounding-und-web-grounding), Copilot decides for itself which mail and documents to use. That is convenient, but for a clearly defined topic it is often too broad: it mixes the current version of a quote with an old one, or pulls in an email that has nothing to do with the project. In a notebook you set the [context](README.md#kontext) yourself. What is in it counts, the rest does not.

A notebook has an overview page that Copilot generates from the sources, plus the chat and the list of sources. According to Microsoft, a notebook can hold up to 300 files, including Word, Excel, PowerPoint, PDF, Loop and OneNote. From the sources, Copilot can also produce an audio overview, a study guide or an infographic. There are two interfaces: a lightweight one in the Copilot app and the full workspace in OneNote. Both show the same notebook.

Typical uses: a project notebook with the quote, the contract, the minutes and the customer's emails. A notebook for annual planning with budget spreadsheets and the strategy paper. An onboarding notebook for new colleagues with the handbook, process descriptions and frequent questions. When the question comes three weeks later, “What did we promise the customer on delivery time?”, you ask the notebook instead of opening four folders.

Notebooks are available to users with a Copilot license and to [Microsoft Copilot Chat](#microsoft-copilot-chat) users. SharePoint or OneDrive storage is required. Access rights are preserved: what you cannot open, you cannot use as a source either.

Important for upkeep: a notebook is only as current as its sources. If a linked file changes, the answers change too. If you leave outdated documents in it, you get answers from outdated documents. And as everywhere, Copilot summarises what the sources say and can mix up details along the way. For important figures, click the reference to see the original passage ([hallucination](README.md#halluzination)).

_Common misconception:_ A notebook is not a place to store files. It points to files that still live in SharePoint, OneDrive or OneNote, and only gives Copilot the frame it answers from.

_In practice:_

> “Whenever I ask about the Huber project, Copilot keeps pulling in the old quote from 2024.”
>
> “Create a notebook for Huber and only put in the current quote, the contract and the latest minutes. Then it stays within that frame.”

### Researcher and Analyst <a id="researcher-und-analyst"></a>

German: *Researcher und Analyst*

Researcher and Analyst are two agents that Microsoft ships with Copilot. Both use [reasoning](README.md#reasoning) models that work through several thinking steps before answering, and both take noticeably longer than the normal chat. Researcher is built for research, Analyst for numbers.

Researcher works like [deep research](README.md#deep-research) in other products, but with access to your work environment. It breaks a question into sub-questions, often asks clarifying questions first, then searches mail, meetings, files, Teams chats, connected systems and the web, and delivers a structured report with citations. That takes a few minutes, and for big questions considerably longer. Typical requests: “Summarise what we know internally about entering the Polish market and add current market data” or “Prepare a competitor overview for the strategy meeting, using our latest quotes as a comparison”.

Analyst reasons step by step over data, writes Python code to do so, runs it and shows you the code. You give it an Excel sheet or several files and ask for patterns, forecasts or charts. Example from sales: “Here are the revenues for the last three years by region. Where are we dropping off, and what would a forecast for next year look like?” According to Microsoft, Analyst is the better choice for Excel-type tasks, Researcher for anything that needs text and sources.

Both agents are only available with a [Microsoft Copilot](#microsoft-copilot) license. For Copilot Chat users without a license they are not available, not even through usage-based billing. There is also a monthly quota: as of October 2026, Microsoft states 25 requests per person per month for both agents combined. A quick factual question belongs in the chat, not with Researcher.

What comes out is groundwork, not a finished result. Researcher cites its sources, and you should open the important ones before a figure goes into the board paper ([hallucination](README.md#halluzination)). Analyst can misinterpret the data even when the code runs correctly. Both only see what you are allowed to see and follow the company's data protection rules, such as DLP policies.

Admins can block both agents for the company. As of October 2026 you can choose between several models in Researcher if your admins have enabled that.

_Common misconception:_ Researcher is not just “chat with web search”. It plans, asks back, searches in several rounds and takes minutes to do so. If you want an answer in seconds, the normal chat is the better place.

_In practice:_

> “I asked Researcher when the next team meeting is, and it took five minutes.”
>
> “That's not what it's for, and you've used up one of your 25 requests. Ask the chat questions like that. Use Researcher for the market analysis that would otherwise take you a day.”

### Copilot Memory

Copilot Memory is the personalisation feature in Microsoft Copilot. Copilot remembers things about you that apply beyond a single chat: your role, preferred language, ongoing projects, how you like your summaries. In the next conversation it uses them without you repeating yourself. The general principle is described under [memory](README.md#memory). This entry is about how Copilot implements it.

Personalisation has three parts, which you find in the settings under Personalization. Saved memories are individual facts that Copilot derives from your chats or that you give it explicitly: “Remember that I work in purchasing and always need quotes net of tax.” Custom instructions are rules that apply to every answer, such as “Answer briefly, in German, without bullet points”. Then there is the chat history, which Copilot draws on for connections when needed. In addition, Copilot with a license knows your work environment through the [Microsoft Graph](#microsoft-graph), but that is grounding, not memory.

You can view what is stored, delete individual items or switch the whole thing off. Deleting a chat does not delete the memories that came from it. According to Microsoft, the data lives in a hidden folder of your Exchange mailbox, so inside the company. Admins control the feature through the Enhanced Personalization setting. If it is off, users cannot turn memory on.

As of October 2026, Microsoft still lists parts of the feature as preview, and the date for general availability has been postponed several times. According to Microsoft, the feature is also available in [Microsoft Copilot Chat](#microsoft-copilot-chat) without a license.

Day to day, memory saves repetition. If you use Copilot for email every day, you set once that drafts should be formal and free of filler phrases. If you look after a project, you have it remember who the contacts are and which template applies. But memory also collects what you mention in passing: customer names, a sick note, a conflict in the team. So it pays to look at the list regularly. Whatever does not belong there, you delete ([personal data](README.md#personenbezogene-daten)).

There is one compliance detail: according to Microsoft, memories are not covered by the usual retention policies, but they can be found through eDiscovery. Whoever is responsible for that should know it (eDiscovery and audit).

_Common misconception:_ Memory does not mean Copilot knows all your old chats. It stores selected facts. What was not saved as a memory is simply not there in the next chat.

_In practice:_

> “Copilot suddenly writes my email drafts in English, and I never asked for that.”
>
> “Check the settings under Personalization. It probably remembered something from an English project. Delete the entry, or write in your custom instructions that emails should be in German.”

### Scheduled Prompts

Scheduled prompts are [prompts](README.md#prompt) in [Microsoft Copilot](#microsoft-copilot) that you write once and then let run on their own at set times. Every Monday at eight, a summary of the emails that came in over the weekend. Every Friday, the open points from the week's meetings. Copilot runs the prompt at the chosen time, and the answer is waiting in your chat history when you need it.

You create a scheduled prompt straight from the chat. Write the prompt as usual and check that the answer is what you want. Then hover over the prompt and choose “Schedule this prompt”. You set when it runs, how often, and whether you want an email notification once the answer is ready. Finished answers appear in the chat list with their own icon. Under “Settings and more” you find the overview of all your scheduled prompts and can run any of them right away, change the schedule, turn it off or delete it. This works in Copilot Chat, in Copilot in Teams and in Outlook, and only in the work tab with access to your work data (Work IQ).

The limits are modest but real. You need a Copilot license. As of November 2026, Microsoft allows up to ten scheduled prompts per person. The feature depends on “connected experiences” in Microsoft 365, which an admin or you yourself can switch off. And the prompt runs with your permissions: it sees exactly the emails, files and appointments you see. Forwarding an answer without checking it remains your decision, not Copilot's.

The value lies in tasks that are always the same and where a [prompt template](README.md#prompt-vorlage) already works well. Scheduling the template is the next step: you save the writing and the remembering. The more precisely the prompt specifies the output format, such as “table with sender, topic, action needed”, the more useful the results will be week after week.

A scheduled prompt is clearly different from an [autonomous agent](#autonomer-agent). The prompt asks a question at a fixed time and gives you an answer. It does not act, creates nothing and sends no email. An autonomous agent in Copilot Studio reacts to events, uses tools and carries out several steps. For real [workflow automation](README.md#workflow-automatisierung) with actions in other systems, the agent is the right tool; for a regular overview, the scheduled prompt is enough.

_Common misconception:_ A scheduled prompt is not an agent. It asks, it does not act. What you do with the answer is up to you.

_In practice:_

> “I keep forgetting to have Monday's weekend emails summarised.”
>
> “Then schedule the prompt. Write it once, set it to Monday at eight, and the summary is sitting in the chat when you open your laptop.”

### Agent Builder in Copilot

The Agent Builder in Copilot is the simple way to build your own [agent](README.md#agent). You open it directly in Copilot Chat, describe in plain language what the agent should do, attach knowledge and try it out in the same window. The general concept of such tools is explained under [Agent Builder](README.md#agent-builder). This entry is about Microsoft's implementation.

The builder has two views. On the “Describe” tab you have a conversation: “I need an agent that answers questions about our travel expense policy and refers people to HR when things are unclear.” Copilot turns that into a name, a description and instructions. On the “Configure” tab you see the same fields as a form and adjust them by hand: the [instructions](#instructions), which are the agent's system prompt, the knowledge sources and the conversation starters. Knowledge can come from SharePoint folders and files, from [Copilot Connectors](#copilot-connectors) and from the web.

What you get is a declarative agent: it uses Copilot's model and orchestration and only brings its own instructions and knowledge. You can keep it to yourself, share it with individual people or send a link to the team.

The limits are deliberately tight. An agent from the builder can answer, but it cannot act: no creating tickets, no sending mail, no starting workflows, no connection to external systems. It does not work in Teams group chats. And it has no lifecycle with test and production environments. If you need any of that, you move to [Copilot Studio](#copilot-studio). There you can copy a builder agent and keep building.

Licensing: with a [Microsoft Copilot](#microsoft-copilot) license the builder is included. Without a license you can build agents that only work from instructions and the web. As soon as an agent uses company data as knowledge, the company needs usage-based billing. Admins see all builder agents in the Microsoft 365 admin center and can restrict sharing.

As with any agent: keep the knowledge small and current, add an instruction for the case “this is not in my documents”, and test with real questions from daily work before the link goes to the team.

_Common misconception:_ The Agent Builder is not a small version of Copilot Studio with fewer buttons. It is a different tool for a different purpose: quick question-and-answer agents for you and your team, with no actions and no operations.

_In practice:_

> “I want an agent that answers our supplier questions and, when needed, creates a purchase order in the procurement system.”
>
> “The first part you can do in the Agent Builder in an hour. For creating the order you need Copilot Studio, because the builder doesn't perform actions. Start with the question part.”

### Copilot Studio

Copilot Studio is Microsoft's tool for building [agents](README.md#agent) that do more than answer questions. You work in a graphical interface, mostly without code, and define what the agent knows, what it is allowed to do, how it behaves and where users reach it. Until 2023 the product was called Power Virtual Agents, and technically it is part of the Power Platform.

Four building blocks make up an agent in Copilot Studio. [Knowledge](#knowledge) is the set of sources it answers from: SharePoint, files, websites, databases, connected business systems. [Tools](#tools) are the capabilities it acts with: create a ticket, look up a record, send an email, start a workflow. They used to be called actions, and before that plugins. [Topics](#topics) are scripted conversation flows for cases that should always run the same way, such as a leave request with fixed follow-up questions. And [channels](#channels) are the places where the finished agent runs: Teams, Microsoft Copilot, a website, SharePoint, a messenger or the phone. On top of that come the [instructions](#instructions), which describe the behaviour in plain language.

The day-to-day flow: you create the agent, write the instructions, attach knowledge, add tools, test in the test panel, publish and connect a channel. Afterwards you check the analytics for questions the agent could not answer and improve it.

The distinction from the [Agent Builder in Copilot](#agent-builder-in-copilot) is a question of reach. The Agent Builder is enough for question-and-answer agents for you and your team. You use Copilot Studio when the agent should act, connect to business systems, serve a department or customers, start on its own on a schedule or on events, or needs a controlled path from test to production.

Since 2026, Microsoft distinguishes several runtimes in Copilot Studio, called harnesses. The classic runtime works with topics and agent flows. A newer one is designed for long, multi-step tasks with files and is billed by consumption, starting while you build.

Licensing: for users with a [Microsoft Copilot](#microsoft-copilot) license, agents from Copilot Studio are largely included in Copilot, Teams and SharePoint. For everything else, Microsoft bills in Copilot Credits, prepaid or pay-as-you-go.

_Common misconception:_ “No code” does not mean “no effort”. An agent with tools and business systems needs clear requirements, tests with real cases, permissions and someone responsible for running it, just like any other software.

_In practice:_

> “IT says our HR agent should be built in Copilot Studio, not in the Agent Builder. Why the extra effort?”
>
> “Because it's supposed to write leave requests into the HR system. That needs a tool, and tools only exist in Copilot Studio. Plain lookups in the handbook would have worked in the Agent Builder.”

## Chapter 2: Agents in Copilot

### Autonomous Agent <a id="autonomer-agent"></a>

German: *Autonomer Agent*

An autonomous agent is an [agent](README.md#agent) in [Copilot Studio](#copilot-studio) that gets going without a chat message. It is not started by a person but by an event: a new email in a mailbox, a submitted form, a new file in SharePoint or a schedule that fires every ten minutes.

Technically, an [event trigger](#event-trigger) makes the difference. As soon as an agent has at least one such trigger, it counts as autonomous. The event delivers a message to the agent, the trigger payload, for example the text and sender of the email. The agent reads it, consults its [instructions](#instructions) and uses [generative orchestration](#generative-orchestration) to decide for itself which [tools](#tools) or topics to use. The result is something nobody asked for in a chat: a created ticket, an answered email, a filled-in record.

An example from purchasing: a supplier invoice arrives by email. The agent reads it, checks the order number in the ERP system, creates the case and sends a query to the clerk if something does not match. An example from sales: a form comes in from the website, the agent qualifies the request, creates a lead and suggests a reply.

This raises the [level of autonomy](README.md#autonomiegrad) considerably. Nobody sits next to it reading every answer before it goes out. That is why the rules for agents apply with extra force here. For steps with outside effect, such as sending an email or changing master data, there should be an [approval](README.md#freigabe) step by a person. The instructions also need to cover the case where the data is incomplete or contradictory.

Three points matter in practice. First, an autonomous agent runs with the permissions of the person who built it, because there is no signed-in user. Whatever you may do, the agent may do. Second, every run costs Copilot credits, even when the event was trivial. A schedule that fires every ten minutes generates consumption around the clock. Third, runs can be traced in the Monitor view of Copilot Studio. You should do that regularly after launch.

Declarative agents in Microsoft Copilot cannot run autonomously. Autonomy lives in Copilot Studio or in custom engine agents.

_Common misconception:_ Autonomous does not mean uncontrolled. With instructions, tool permissions and approval steps you define how far the agent may go on its own.

_In practice:_

> “Can't our invoice agent just start by itself when an email comes in?”
>
> “Yes, then it becomes an autonomous agent with an event trigger on the mailbox. But let it only prepare postings, the approval stays with you. And remember, it works with your permissions.”

### Event Trigger

An event trigger is a trigger in [Copilot Studio](#copilot-studio) that starts a whole agent through an event. The event comes from outside: a new email, a new row in a table or database, an uploaded file, a submitted form or a schedule. As soon as an agent has such a trigger, it is an [autonomous agent](#autonomer-agent).

Do not confuse the event trigger with the [trigger](#trigger) of a topic. A topic trigger decides, within a conversation, which topic is up next, for example because the user writes “request leave”. The event trigger sits one level higher. It starts the agent itself, without anyone typing in a chat.

This is how it works. Event triggers come from the same library as the triggers in Power Automate, that is from the [Power Platform connectors](#power-platform-connectors). In the agent you pick a trigger such as “When a new email arrives” and connect it to the mailbox. When the event occurs, Copilot Studio turns it into a message to the agent, the trigger payload. It contains the data of the event, for example subject, sender and body of the email. You can add instructions to the payload that apply only to this trigger. General rules belong in the agent's [instructions](#instructions). The agent reads the payload and then picks its own [tools](#tools) and topics, which requires [generative orchestration](#generative-orchestration).

A few pitfalls. Event triggers run with the credentials of the person who built the agent, not those of a user. Copilot Studio shows a warning about this before publishing. The tools the agent uses in such runs must therefore also work with maker credentials. Every triggered message counts as an action and consumes Copilot credits. A recurrence trigger every ten minutes produces 144 runs a day, even when there is nothing to do. Admins can block certain triggers through data policies, in which case they appear greyed out. And the test panel can only partly simulate events, so test with a real test mailbox or a test table.

Microsoft recommends keeping a run started by an event to fewer than 15 actions or topics in a row. Longer chains become unreliable and expensive.

_Common misconception:_ An event trigger is not a Power Automate flow. The flow executes fixed steps, the agent decides for itself what to do after being triggered. The two can be combined.

_In practice:_

> “I gave the agent a trigger on our job applications mailbox. Now it has permissions I never intended.”
>
> “Event triggers always run with the permissions of the person who built the agent. Check what your account can do and keep the agent's permissions as small as possible.”

### Copilot Connectors

Copilot connectors are connections that make content from systems outside Microsoft 365 findable for Copilot. Without them, Copilot only knows what lives in Microsoft 365: emails, files, chats, calendars. With a Copilot connector, data from ServiceNow, Salesforce, Confluence, a file server or a database of your own comes in as well. Until 2025 they were called Microsoft Graph connectors, a name you still see in many places.

There are two models. A synced connector copies the content into [Microsoft Graph](#microsoft-graph), where it is added to the [semantic index](#semantischer-index). Copilot can then search it like a SharePoint library, with the access rights of the source system. A federated connector copies nothing. It queries the source system at runtime through [MCP](README.md#mcp). That suits data that changes constantly or that must not be copied for compliance reasons.

Setting up is an admin task. The gallery lists more than a hundred ready-made connectors, and some, such as Salesforce, ServiceNow Knowledge and Zendesk, are preconfigured. The admin connects the source system, defines which content is indexed and how permissions are carried over. Only then can you as an agent maker pick the connector as [knowledge](#knowledge) in the [Agent Builder in Copilot](#agent-builder-in-copilot) or in [Copilot Studio](#copilot-studio). Developers can build connectors of their own.

The distinction from [Power Platform connectors](#power-platform-connectors) matters. They sound similar but do something else. They are the building blocks an agent or a flow uses to perform actions, such as creating a row in a database or sending an email. Copilot connectors provide knowledge to look things up, Power Platform connectors provide hands to act. Both are a [connector](README.md#connector) in the sense of the main dictionary, but they belong to different product worlds.

Two things about licensing and data protection. Knowledge from Copilot connectors in Copilot Studio uses “tenant graph grounding”, which consumes Copilot credits for users without a Microsoft 365 Copilot licence. And because the data sits in the index, the same questions apply as with SharePoint: who may see what, and are the permissions in the source system properly maintained? A connector on a poorly permissioned wiki makes its content findable for everyone with access to the wiki.

_Common misconception:_ A Copilot connector writes nothing to the source system. It reads and indexes. If you want to change data, you need a tool with a Power Platform connector or an [API plugin](#api-plugin).

_In practice:_

> “Copilot can't find our ServiceNow tickets. Do I have to export them?”
>
> “No, there is a Copilot connector for that. IT sets it up once, and then Copilot searches the tickets like SharePoint, with the same permissions as in ServiceNow.”

### API Plugin <a id="api-plugin"></a>

German: *API-Plugin*

An API plugin connects a declarative agent to an external system so the agent can act there, not just look things up. The basis is an API (programming interface) of that system and a description of it in the OpenAPI format. It tells the agent which functions exist, what input they need and what comes back.

Your company's ticket system has an API with a function “create ticket” that expects title, description and priority. The API plugin brings that function into the agent. When a colleague writes “Create a ticket, the printer on the third floor isn't printing”, the model sees that the function fits, fills in the fields and calls it. That is [tool use](README.md#tool-use). The better the function is described, the more reliably the agent picks it.

The names have changed several times. From 2023 to 2025 almost every extension of Copilot was called a “plugin”, above all API plugins and plugins based on Teams message extensions. Then Microsoft spoke of “actions”. In [Copilot Studio](#copilot-studio) the same building block is now called [tools](#tools), as a tool of type “REST API”. And since 2026 “plugin” is the umbrella term for a package that bundles agents, skills, connectors and MCP servers. When someone says “plugin”, ask what they mean.

For new connections Microsoft has, since 2026, recommended an MCP server over an OpenAPI description, see [MCP](README.md#mcp). An MCP server describes its own tools and works with other AI products too. API plugins remain useful when a system already has a good OpenAPI description.

Two points are delicate. First, authentication: the plugin has to identify itself to the target system, ideally on behalf of the user, so the agent cannot do more than the person in the chat. This is configured separately and differs from setting up [Copilot connectors](#copilot-connectors). Second, security: whatever the API returns lands in the model's context. If a record contains injected text, that can lead to a [prompt injection](README.md#prompt-injection). Actions with outside effect should therefore require the user's confirmation.

API plugins are usually built by developers, for example with the Microsoft 365 Agents Toolkit. As a business user you say which functions the agent needs and test whether it picks them.

_Common misconception:_ An API plugin is not a Copilot connector. The connector brings content into the index to look up, the plugin calls functions and changes something.

_In practice:_

> “Our agent knows the tickets but can't create one. Why is that?”
>
> “Reading goes through the connector, creating needs an API plugin or an MCP server for your ticket system. Development has to connect that, then you can test it in the chat.”

### SharePoint Agent <a id="sharepoint-agent"></a>

German: *SharePoint-Agent*

A SharePoint agent is an [agent](README.md#agent) that sits directly on a SharePoint site, page or document library and answers questions about that content. You need neither Copilot Studio nor IT. Every site you can access already has a ready-made agent that knows the whole site. You create your own in a few clicks.

You open a library, choose “Create an agent”, give it a name, define which folders or files it should know and write a few sentences of instruction, such as “Answer questions about the travel expense policy and refer people to the travel office when in doubt.” The result is a `.agent` file in the library. Colleagues open it and ask questions, and the answers cite the source documents. You can also share the agent into a Teams chat.

The big advantage is the closeness to the data. It answers only from the content you assigned to it, and only to people who may see that content anyway. That is [grounding](README.md#grounding) on a clearly defined source. A project site gets a project agent, the HR library a policy agent, the sales folder an agent for product sheets.

The feature set is deliberately small. A SharePoint agent answers questions. It creates no tickets, sends no emails and knows no systems outside SharePoint. If you want more, use the [Agent Builder in Copilot](#agent-builder-in-copilot) or [Copilot Studio](#copilot-studio). Copilot Studio in turn has a “SharePoint” channel for publishing a full agent on a site.

To use one you need a Microsoft 365 Copilot licence, or your company has set up pay-as-you-go for SharePoint agents. Anyone with a licence and write access to the site can create one. Site owners can approve agents for the whole site or remove them.

As of October 2026 Microsoft is moving `.agent` files onto the general agent model of Copilot. The aim is for SharePoint agents to appear in the Copilot app and be managed centrally. Existing agents keep working for now, but watch for notices in the admin center.

One mistake to avoid: an agent on a library where old and new versions of a document sit side by side. It then mixes versions. Clean up the source or restrict the agent to the folder with the valid documents.

_Common misconception:_ A SharePoint agent does not expose content that was protected before. It does make poorly maintained permissions easier to find, see oversharing.

_In practice:_

> “The project team keeps asking me the same things about the documents on our site. Is an agent worth it?”
>
> “Create a SharePoint agent on the library with the approved documents. It takes five minutes, and the team asks the agent instead of you.”

## Chapter 3: Copilot Studio: Basics

### Harness in Copilot Studio

The harness in [Copilot Studio](#copilot-studio) is the runtime your agent runs on, and you pick it when you create the agent. A [harness](README.md#harness) in general is the software around the model that decides when it is called, what it sees and which tools it may use. Since 2026, Copilot Studio makes this a decision you take before the first click.

As of November 2026, Microsoft names three harnesses. The standard harness is the classic runtime with topics, trigger phrases and agent flows. It suits clear-cut cases such as an internal help-desk agent. The GitHub Copilot harness is the newer runtime for long, multi-step tasks. The agent takes a goal, breaks it into steps, calls tools and tries another route when a step fails. It can create and edit Word, Excel, PowerPoint and PDF files, supports skills and memory, and works inside a sandbox. Microsoft stresses that despite the name, no data goes to the GitHub Copilot service. The Customer Conversation harness is built for customer conversations over chat and phone, with several sub-agents and a defined path to a human.

In the standard harness you steer with [generative orchestration](#generative-orchestration) or classically through topics, and the [Prompt Tool](#prompt-tool) is available. In the GitHub Copilot harness you describe the agent mainly in natural language through the [instructions](#instructions), topics are replaced by skills and hooks, the Prompt Tool is gone, and channels such as SharePoint or WhatsApp are still missing. [Model Selection](#model-selection) also offers its own list per harness. And billing differs: the GitHub Copilot harness and the Customer Conversation harness bill by consumption in Copilot Credits, already while you build and test. The standard harness keeps the existing licensing logic.

How do you choose? If the agent should answer questions from a handbook and route simple requests, the standard harness is enough. If it should work through a business process from start to finish, such as reading invoices and matching them to purchase orders, that is what the GitHub Copilot harness is for. For customers on the phone or the website, the Customer Conversation harness. The choice is hard to reverse: an agent cannot be moved between harnesses. A preview feature copies a standard agent onto the GitHub Copilot harness, but leaves knowledge sources and child agents behind.

_Common misconception:_ The newer harness is not automatically the better one. For a lookup agent with clear rules, the standard harness is more predictable and cheaper.

_In practice:_

> “When I create the agent I'm asked to choose a harness. Do I just take the new one?”
>
> “Depends. For questions from the HR handbook, take the standard harness. For checking invoices and producing files, the GitHub Copilot harness, but expect to use credits.”

### Topics

A topic is a scripted section of a conversation in [Copilot Studio](#copilot-studio). The German interface calls it “Thema”. With a topic you define what the [agent](README.md#agent) says, asks and does in a specific situation, step by step.

You build a topic on the authoring canvas out of nodes. There are nodes for a message, a question with answer options, a condition, setting a variable, calling a [tool](#tools) and redirecting to another topic. Linked together they form a flow, much like a flowchart. A “Leave request” topic, for example, asks for the dates and a stand-in, checks that the dates make sense, and then creates the request in the HR system through a tool.

Every topic starts with a [trigger](#trigger). It decides when the topic runs: when the user types certain phrases, when the agent chooses it under [generative orchestration](#generative-orchestration), or when something happens in the conversation. Topics can accept inputs and return results. Under generative orchestration the agent fills missing inputs from the conversation history or asks for them.

Copilot Studio distinguishes two kinds. Custom topics are the ones you create. System topics come with every agent, such as “Conversation Start” for the greeting, “Fallback” when nothing matches, “Escalate” for handing over to a person, or “End of Conversation”. You can edit and disable system topics, but not delete them.

In practice you need topics where the flow has to be binding: mandatory questions in a fixed order, a check before a booking, a handover to support. For plain knowledge questions, [knowledge](#knowledge) and [generative answers](#generative-answers) usually do the job without you ever touching a topic. If you pour everything into topics, you rebuild the rigid chatbot of years past.

A few pitfalls: topic names must not contain periods, or exporting to solutions breaks. Two topics with very similar triggers make the agent ask which one is meant. The code editor shows each topic as YAML, which is handy for copying between agents. Since June 2026 topics belong to the standard [harness](README.md#harness) of Copilot Studio; the newer GitHub Copilot harness works without them.

_Common misconception:_ Many people assume a Copilot Studio agent is made of topics. Under generative orchestration, topics are just one building block next to [instructions](#instructions), knowledge and tools, and often not needed at all.

_In practice:_

> “Our agent should always ask for location, device and urgency first when someone reports a fault. Is an instruction enough for that?”
>
> “I would build a topic for that. Three question nodes in a fixed order, then a tool that creates the ticket. That way it is guaranteed to ask for everything.”

### Trigger

A trigger defines when a [topic](#topics) starts in [Copilot Studio](#copilot-studio). Every topic begins with exactly one trigger node. Without a fitting trigger the topic never runs, however well the flow behind it is built.

The two most important kinds of trigger depend on the orchestration mode. Under classic orchestration the trigger is called “User says a phrase”. You enter trigger phrases, five to ten example sentences such as “I want to request leave” or “book vacation”. When someone types something similar, the language understanding recognises the topic. Under [generative orchestration](#generative-orchestration) the trigger is called “The agent chooses”. Instead of example sentences you write a description of what the topic can do, and the [language model](README.md#sprachmodell) decides from that description and the conversation context whether to call it. When you switch modes, Copilot Studio generates a first description from your trigger phrases automatically.

There are also triggers for events inside the conversation: a message arrives, the user has been inactive for a while, another topic redirects here, a plan of the generative orchestration completes, or an AI response is about to be sent. The last two let you intercept and check the agent's answers before they go out. [Child agents](#child-agents-und-connected-agents) use the same trigger types, plus a condition and a priority.

The key distinction is from the [event trigger](#event-trigger). A topic trigger works inside a running conversation. An event trigger starts the whole agent from the outside, with nobody chatting, for example when an email arrives or on a schedule. That is the basis of autonomous agents and has its own entry.

Typical pitfalls: trigger phrases that overlap between two topics lead to the “Multiple Topics Matched” question. Descriptions for “The agent chooses” should say what the topic does and what it is not meant for, or the agent will pick it for unrelated requests. And the inactivity trigger does not fire reliably in the [test panel](#test-panel-und-activity-map); test such cases in the real channel instead.

_Common misconception:_ Trigger phrases are not keywords that have to appear word for word. They are examples from which the system learns the intent. Ten varied phrasings help more than twenty nearly identical ones.

_In practice:_

> “The agent won't start my expenses topic, even though I entered ten trigger phrases.”
>
> “Is the agent running on generative orchestration? Then the description counts, not the phrases. Write in that the topic submits expense reports, and test again.”

### Tools

Tools are the building blocks in [Copilot Studio](#copilot-studio) that let an [agent](README.md#agent) do more than answer: look up data, create a record, send an email, start a process. The general principle is described in the entry on [tool use](README.md#tool-use). This entry is about what it looks like in Copilot Studio specifically.

The name has changed several times. These building blocks were first called plugins, then actions, and since 2025 tools. Menus now say “Add a tool”, but the node inside a [topic](#topics) is sometimes still called an action node. Older guides and training videos use the old names; they mean the same thing.

A tool can be several things: a [Power Platform connector](#power-platform-connectors) to Outlook, SharePoint, Dataverse, SAP or ServiceNow, an [agent flow](#agent-flows) for multi-step automation, a [prompt tool](#prompt-tool) that wraps its own model call, a REST API, an MCP server (see [MCP in Copilot Studio](#mcp-in-copilot-studio)) or [computer use](#computer-use-in-copilot-studio). Every tool has a name, a description, inputs and a behaviour after it runs.

The description matters more than it looks. Under [generative orchestration](#generative-orchestration) the agent decides from the description and the conversation context whether and when to use a tool. A vague description like “Helps with orders” leads to wrong calls. Better: “Creates a purchase requisition in the procurement system. Not for status queries.” Under classic orchestration, only a topic calls a tool explicitly.

In a tool's settings you decide whether the agent may pick it on its own, whether it should ask the user for [approval](README.md#freigabe) first, whether inputs are filled by the model or fixed, and whether the tool runs with the user's permissions or the maker's. You also set what happens after the call: no response, an answer written by generative AI, or a fixed message or adaptive card.

Limits: an agent can have up to 128 tools, but Microsoft recommends far fewer, around 25 to 30, because selection gets less accurate otherwise. Tools blocked by a DLP policy appear greyed out. In the GitHub Copilot [harness](README.md#harness) you find tools on the Build tab, with Work IQ preinstalled as a default tool.

_Common misconception:_ A tool is not access to everything in a system. It is one specific capability, such as “send email”, with exactly the permissions of the connection behind it.

_In practice:_

> “I added the SharePoint connector as a tool, but the agent doesn't save any files.”
>
> “Look at the description and the connection. Does it say the tool stores files? And does it run with your permissions or the user's?”

### Power Platform Connectors

Power Platform connectors are prebuilt connections to services such as Outlook, SharePoint, Dataverse, Salesforce, SAP or ServiceNow. They belong to the Microsoft Power Platform and are the same connectors that Power Automate and Power Apps use. In [Copilot Studio](#copilot-studio) you add them as [tools](#tools) so that your [agent](README.md#agent) can read data or trigger actions. What a connector is in general is explained in the entry [connector](README.md#connector).

There are three classes. Standard connectors cover the Microsoft 365 world, such as Outlook, Teams, SharePoint and OneDrive. Premium connectors reach business systems beyond it, for example SQL databases, Salesforce, SAP or Dynamics 365. They require a suitable licence; the standalone Copilot Studio licence includes premium connectors. Custom connectors are built by your IT team for an internal API that no ready-made connector covers. Before agent makers can use them, they have to be shared within the organisation.

Every connector needs a connection, meaning credentials. For each tool you decide whether it runs with the permissions of the person chatting with the agent or with your own as the maker. The difference is significant: with user permissions, everyone sees only what they could see anyway. With maker permissions, all users see what you see. The entry [authentication](#authentication) has more on this.

For some time connectors have also been available as a knowledge source, in preview as of October 2026: Salesforce, ServiceNow, Azure SQL, Snowflake, Confluence, SAP OData, Google Sheets and others. Nothing is indexed; the agent queries the system at runtime with the user's token. See [knowledge](#knowledge).

The most important distinction: Power Platform connectors are not the same as [Copilot connectors](#copilot-connectors), formerly known as Graph connectors. Copilot connectors bring external content into [Microsoft Graph](#microsoft-graph) so that Microsoft Copilot can search it as knowledge. Power Platform connectors let an agent act. Both are called “connector”, but they are set up in different places and managed differently.

For admins, connectors are a central lever. Through data policies (DLP) in the Power Platform admin center they classify connectors as business, non-business or blocked. A blocked connector appears greyed out in Copilot Studio. An agent's permissions through connectors also show up in its Microsoft Entra Agent ID as API permissions.

_Common misconception:_ “We have the Salesforce connector” does not mean the agent has Salesforce knowledge. As a tool it can search and write there on request; as a knowledge source you have to connect it separately.

_In practice:_

> “Can I just hook the agent up to our ticketing system?”
>
> “If there is a ready-made connector, yes. For ServiceNow, for example, that is a premium connector. If there is none, IT has to build a custom connector and share it.”

### Knowledge

Knowledge is the area in [Copilot Studio](#copilot-studio) where you define what your [agent](README.md#agent) draws its answers from. The German interface calls it “Wissen”. The individual sources are called knowledge sources. Technically this is [grounding](README.md#grounding): the agent searches the sources and composes an answer with citations from what it finds, instead of answering from the model's training knowledge. The method behind it is [RAG](README.md#rag).

You can connect these knowledge sources: public websites (searched via Bing, limited to your domains), uploaded files, SharePoint sites and OneDrive folders, Dataverse tables, enterprise data via [Copilot connectors](#copilot-connectors) in [Microsoft Graph](#microsoft-graph), Azure AI Search, and, in preview, business systems through [Power Platform connectors](#power-platform-connectors). Which sources are available depends on the [harness](README.md#harness).

Permissions are preserved. For SharePoint, Dataverse and connectors the user has to sign in, and the agent answers only from content she could open herself. Uploaded files, on the other hand, live with the agent and are visible to everyone allowed to use it. That is the most common cause of unintended sharing: someone uploads an internal document and shares the agent with the whole company.

A few settings decide the quality. “Allow ungrounded responses” lets the agent answer from general model knowledge when the sources return nothing. For an HR agent that should answer only from the handbook, you switch that off. “Web search” adds a Bing search. “Tenant graph grounding with semantic search” uses the [semantic index](#semantischer-index) of Microsoft Copilot, requires signing in with Microsoft, and costs Copilot Credits for users without a Copilot licence. On top there is content moderation in several levels; at a strict setting it returns “no answer found” more often.

Limits under generative orchestration, as of October 2026: 25 websites and 25 SharePoint addresses each, Dataverse and connectors unlimited. Beyond 25 sources a model pre-filters which ones to search. More sources do not make answers better; outdated documents next to current ones lead to contradictions. Prefer a few well-maintained sources and name a person who keeps them current.

Under classic orchestration, knowledge sources are used only when no [topic](#topics) matches, through [generative answers](#generative-answers). Under generative orchestration the agent searches the knowledge directly as a built-in tool.

_Common misconception:_ Knowledge is not “trained into” the model. The agent looks it up in the sources at runtime. Change the document and the answer changes, without rebuilding the agent.

_In practice:_

> “The agent is making up deadlines that are not in our travel policy.”
>
> “Check whether ‘Allow ungrounded responses’ is on. Turn it off, and when it finds nothing it will say so instead of guessing from model knowledge.”

### Generative Answers

Generative answers are a [Copilot Studio](#copilot-studio) [agent's](README.md#agent) ability to answer a question directly from its knowledge sources, even when nobody has built a [topic](#topics) for it. The agent searches the sources connected under [knowledge](#knowledge), condenses what it finds into an answer, and attaches citations.

The feature used to be called boost conversations, later conversational boosting; German documentation also uses “Konversationsoptimierung”. The name lives on in the system topic “Conversational boosting” that every agent comes with. It holds a “Create generative answers” node that kicks in automatically under classic orchestration when no topic matches. Only when the knowledge search also finds nothing does the user end up in the fallback topic.

You can also place the generative answers node deliberately inside your own topics. Then you control which sources it searches (“Search only selected sources”) and can store the answer in a variable, for example to check it or to present it in an adaptive card. One example: a “Product question” topic first asks for the product number, narrows the search to the matching SharePoint library, and lets generative answers do the rest. Besides the regular knowledge sources, the node also accepts Bing Custom Search, Azure OpenAI on your data, or a variable holding your own text as a source.

Under [generative orchestration](#generative-orchestration) the “Conversational boosting” system topic plays no part. The orchestrator searches the knowledge directly as a built-in tool before it answers. For users the result looks the same: an answer with citations. The difference is who decides when to search.

Quality depends on the same things as [grounding](README.md#grounding) in general: well-maintained sources, clear [instructions](#instructions) on citing, and the decision whether the agent may answer from model knowledge when nothing matches. In Teams the agent shows at most 20 citations per answer. If you present the answer through an adaptive card, you have to render the citations yourself.

For billing, every generative answer in the standard [harness](README.md#harness) counts as two Copilot Credits. For users with a Microsoft 365 Copilot licence no credits are charged.

_Common misconception:_ Generative answers are not free-form chatting with the model. They are bound to the sources. If the agent still answers too generally, “Allow ungrounded responses” is usually switched on.

_In practice:_

> “Do I have to create a separate topic for every question from the employee handbook?”
>
> “No. Attach the handbook as a knowledge source and the agent answers those questions through generative answers. You only need topics for fixed flows like the leave request.”

### Generative Orchestration

Generative orchestration is the mode in [Copilot Studio](#copilot-studio) in which the agent works out for itself how to answer a request. A language model reads the message, looks at the descriptions of all [topics](#topics), [tools](#tools), knowledge sources and connected agents, and builds a plan from them. If something is missing, the agent asks. At the end it writes the answer from the results. Both kinds of orchestration belong to the standard [harness](README.md#harness) of Copilot Studio.

The counterpart is classic orchestration. There, Copilot Studio compares your message with the trigger phrases of the topics and starts exactly the one topic that matches best. Tools only run when a topic calls them explicitly. Knowledge is used only as a fallback when no topic matches. This mode is predictable but rigid: whatever no topic covers, the agent cannot do.

Generative orchestration changes how you build. Instead of collecting trigger phrases, you write good descriptions: what this topic is for, what this tool can do, what this knowledge source contains. The planner follows those. On top come the [instructions](#instructions), which set tone, limits and procedure. A vague description means the agent uses a tool at the wrong moment or not at all. When you switch an agent from classic to generative, Copilot Studio generates first descriptions from the existing trigger phrases, which you then sharpen.

For new agents, generative orchestration is the default. Many newer features require it, for example [event triggers](#event-trigger), [MCP in Copilot Studio](#mcp-in-copilot-studio), computer use, web search, deep reasoning and connected agents. Administrators can turn the mode off per environment. If you run an older agent with many topics, test before switching, because the behaviour changes noticeably.

There are some limits as of October 2026: custom entities do not work as inputs for tools and topics, ambiguous requests are not disambiguated automatically, and the agent only considers a limited part of the conversation history. For billing, a tool call made by the planner counts as an agent action and costs more Copilot Credits than a classic answer.

_Common misconception:_ Generative orchestration does not make topics redundant. For fixed procedures such as a damage report with mandatory fields, a topic is still the right tool; the planner only decides when it starts.

_In practice:_

> “Someone asked our agent about a leave request and it suddenly started the travel expenses topic. Why?”
>
> “Look at the descriptions of the two topics. With generative orchestration the agent chooses by description, not by trigger phrases any more. If both just mention ‘requests’, it mixes them up.”

### Instructions

Instructions are the text in which you tell an agent in [Copilot Studio](#copilot-studio) who it is, what it should do and what it should not do. Technically this is the agent's [system prompt](README.md#systemprompt): it is placed in front of every request, invisibly to the user. You find the field on the agent's overview page.

With [generative orchestration](#generative-orchestration), the instructions are the central control. The agent decides which steps to take based on the instructions and on the descriptions of [topics](#topics), [tools](#tools) and knowledge sources. If the instructions say “Check the handbook first before you create a ticket”, the agent usually does that. If they say nothing, it decides on its own.

Microsoft publishes guidance for good instructions. Write simply and actively, in short sentences or numbered steps. Name tools and topics with exactly the names they carry in Copilot Studio. Describe not only what a tool can do but also what it is not meant for. Say what the agent should do when it is unsure, for example “If the answer is not in the knowledge sources, say so and refer to HR”. Set tone and language. And say how sources should be given, for example “Always include an in-text citation”.

A few mechanics are worth knowing. Typing a slash “/” in the text field lets you reference a tool, a variable, a Power Fx formula or a connected agent directly instead of typing its name freely. The word “reason” in a step tells the agent to use a reasoning model for that step, provided deep reasoning is active in your environment. Besides the agent instructions there are other instruction fields: payload instructions for [event triggers](#event-trigger), prompt instructions in the [prompt tool](#prompt-tool), and separate instructions for each child agent.

Instructions are no substitute for security measures. A sentence like “Do not give out salary data” is a request to the model, not an access control, and it offers only limited protection against [prompt injection](README.md#prompt-injection). Whatever the agent should not see must not be in its knowledge sources. Test changes to the instructions in the [test panel](#test-panel-und-activity-map) with the same questions as before, because a new sentence can shift other behaviour too.

_Common misconception:_ Longer instructions are not automatically better. Contradictory or too many rules make the agent less predictable, not more precise.

_In practice:_

> “The agent makes up answers when there is nothing in SharePoint. Can I stop that?”
>
> “Put it in the instructions: ‘Answer only from the knowledge sources. If nothing is there, say so and name the contact person.’ Then test with ten old questions.”

### Entities and Variables <a id="entities-und-variables"></a>

German: *Entities und Variables*

Entities and variables are the two building blocks an agent in [Copilot Studio](#copilot-studio) uses to recognise and keep details from a conversation. An entity describes a kind of information, such as a date, an email address, an amount of money or a choice from a list. A variable is the container where the recognised value lands and is reused later.

Entities work in the question nodes of a [topic](#topics). If you ask “From when should the leave start?”, the prebuilt date entity also understands answers like “next Monday” and converts them into a real date. Copilot Studio ships many prebuilt entities: age, date, duration, email, money, location, phone number and more. You create your own custom entities as a closed list, for example your company's sites with their spelling variants, or as a regular expression for the format of your ticket numbers. If someone gives several details in one sentence, the agent fills the matching variables at once. This is called slot filling.

Variables come in four scopes. Topic variables apply only within one topic. Global variables apply to the whole conversation, for example the selected cost centre that several topics need. System variables are filled by Copilot Studio itself: the text of the last message, the conversation ID, name and email of the signed-in person, or whether the conversation is running in the test panel. Environment variables come from the Power Platform, such as the address of a test system versus the production system. They are read-only in Copilot Studio and are maintained through [environments and solutions](#environments-und-solutions). Every variable has a type such as text, number, yes/no, date or table.

You calculate and compare with variables using Power Fx, the formula language of the Power Platform. A condition like “If amount is greater than 500, go to the approval topic” is one. Variables also flow as inputs into [tools](#tools) and [agent flows](#agent-flows) and receive their results. During testing, a variables panel shows the current values, which helps with troubleshooting.

One restriction as of October 2026: with [generative orchestration](#generative-orchestration) you cannot use custom entities as inputs for tools and topics. There you describe the input in words, and the agent fills it using AI.

_Common misconception:_ A variable is not [memory](README.md#memory). It remembers nothing beyond the conversation. If you want to store values permanently, you need an agent flow or a data source, not a global variable.

_In practice:_

> “The agent asks for the cost centre three times, once in every topic. People find it annoying.”
>
> “Turn the topic variable into a global variable. Then the cost centre applies to the whole conversation and the other topics simply read it.”

### Agent Flows

Agent flows are fixed sequences in [Copilot Studio](#copilot-studio): a trigger, then a chain of actions that runs the same way every time. An example: when the agent takes a leave request, the flow writes it to a SharePoint list, sends the manager a Teams message asking for approval and reports the result back. That is [workflow automation](README.md#workflow-automatisierung), right inside the agent.

Agent flows are the successors of Power Automate flows in Copilot Studio. Microsoft introduced them in March 2025. You build them in Copilot Studio, either in the graphical designer or by describing the process in plain language and letting a draft be generated. The actions come from the same [Power Platform connectors](#power-platform-connectors) that Power Automate uses: Outlook, SharePoint, Dataverse, SAP, ServiceNow and many more. On top come AI actions: a prompt node, a node that calls another Copilot Studio agent, a node that extracts data from documents, and a “Request information” step that asks a person for input or approval. That is how you build [human-in-the-loop](README.md#human-in-the-loop) directly into the process.

The difference from the agent itself is predictability. With [generative orchestration](#generative-orchestration), the agent decides case by case what to do. A flow always does the same thing. So everything that has to be reliable and traceable belongs in a flow: creating records, collecting approvals, keeping systems in sync. The agent handles understanding and asking back, and calls the flow as a [tool](#tools). A flow can also run without an agent, for example on a schedule or when an email arrives.

Agent flows are billed through Copilot Studio capacity in Copilot Credits, by the number of actions run, not through Power Automate licences. Test runs are free. An existing Power Automate cloud flow can be converted into an agent flow; there is no way back. Flows live in solutions so you can move them between [environments](#environments-und-solutions).

Since 2026 there are also “workflows” on the GitHub Copilot [harness](README.md#harness) of Copilot Studio, a new format with its own AI nodes. As of October 2026 both exist side by side, and agent flows cannot be converted into workflows automatically.

_Common misconception:_ An agent flow is not “AI” just because it lives in Copilot Studio. The AI sits in individual nodes or in the calling agent; the flow itself is a fixed sequence.

_In practice:_

> “Should the agent create the purchase order in the ERP directly, or should that be a flow?”
>
> “A flow. The agent collects the details and asks back, the flow creates the record and gets procurement's approval first. That way it happens the same every time.”

### Prompt Tool

The prompt tool is a [tool](#tools) in [Copilot Studio](#copilot-studio) that runs exactly one call to a language model: fixed instructions, plus inputs from the conversation, and out comes a text or a structured answer. You build it in the prompt builder, an editor with a preview where you write the instruction, place placeholders for inputs and test straight away.

Typical uses are clearly bounded subtasks. Pulling product, fault and urgency out of an incoming complaint. Sorting a customer enquiry into one of five categories. Summarising minutes in three sentences. Rewriting an answer in your company's tone. The agent hands the text to the prompt tool, gets the result back and carries on with it, for example in an [agent flow](#agent-flows). Inputs can be text, images or documents. Optionally you attach a knowledge source so the prompt answers with [grounding](README.md#grounding) in company data rather than from model knowledge alone.

The prompt builder grew out of the AI Builder prompts of the Power Platform, which went by names such as “Create text with GPT” or “Dynamic prompt”. That is why you meet the same building block in Power Automate and Power Apps. In Copilot Studio it is integrated as the tool type “Prompt”.

One special feature is the model choice per prompt. You pick from the managed models, including GPT and Claude variants, or connect your own deployment from the Azure AI Foundry model catalog, such as an open model like Llama or Phi. This “bring your own model” applies only to prompts, not to the agent's primary model, which is set through [model selection](#model-selection). Your own Foundry models are billed through Azure; the managed models are billed by [tokens](README.md#token) through Copilot Credits. Content moderation can be set individually for each prompt.

The difference from the agent's [instructions](#instructions): the instructions steer the whole conversation, while a prompt tool does one bounded step with the same instruction every time. That makes it easy to test. You add ten example inputs in the prompt builder and see immediately whether the output is right, before the agent uses it.

_Common misconception:_ A prompt tool is not a chat. It has no memory between two calls and sees only what you pass it as input.

_In practice:_

> “Our agent should pull the invoice number and the amount out of supplier emails. Does that go into the instructions field?”
>
> “Better as a separate prompt tool. You write the instruction once, define the output fields and test it with real emails. The agent then calls it.”

### Model Selection

Model selection is the setting in [Copilot Studio](#copilot-studio) where you decide which [language model](README.md#sprachmodell) your agent uses at its core. You find it on the agent's overview page under “Model”. The chosen model is called the primary model, formerly the orchestration model: with [generative orchestration](#generative-orchestration) it plans which topics and tools to use and writes the answers.

The list contains models from OpenAI, Anthropic, xAI and Mistral. Each model carries tags: Default for the preset, General for everyday tasks, Deep for reasoning models, Auto for models that switch between fast and thorough on their own, plus GA, Preview or Experimental for maturity, and Cross-geo when data may leave your region. Microsoft changes the default model regularly. The old one stays available as Retired for about a month, so you can check whether your agent still behaves the same.

Models from Anthropic, xAI and Mistral count as external models. They do not run in Azure but with the respective provider. Administrators therefore have to enable them first: once in the Power Platform admin center (“Turn on external models”) and additionally per provider in the Microsoft 365 admin center. Preview and experimental models have their own switch per environment. Until then, these entries appear greyed out or not at all. If you work in the EU, also check the Cross-geo tag, because such models may process data outside your region.

Besides the primary model there are further model settings, often confused with it. Deep reasoning is, as of October 2026, a preview feature: the agent brings in a [reasoning](README.md#reasoning) model for individual difficult steps, either on its own or because the word “reason” appears in the [instructions](#instructions). According to Microsoft it is not available in all regions and costs additional Copilot Credits. The [prompt tool](#prompt-tool) has its own model choice, there also with your own models from Azure AI Foundry. And agents on the GitHub Copilot [harness](README.md#harness) have their own model list.

A model switch is not a casual click. Answers get longer or shorter, tools are called more or less often, phrasing changes. After every switch, test with the same questions as before, for example with [agent evaluations](#agent-evaluations), before everyone sees the agent.

_Common misconception:_ A bigger or newer model is not automatically the better choice. For a lookup agent with clear knowledge sources, the default model is often enough, and it answers faster.

_In practice:_

> “I don't see a Claude model in our list. Don't we have it?”
>
> “External models have to be enabled by IT first, in the Power Platform admin center and in the Microsoft 365 admin center. Ask there whether that is wanted for your environment.”

## Chapter 4: Copilot Studio: Advanced

### MCP in Copilot Studio

MCP in Copilot Studio is a tool type that connects your agent to an MCP server. The [Model Context Protocol](README.md#mcp) is an open standard that lets agents discover and call the tools and data sources of another system. In Copilot Studio you add the server once as a [tool](#tools), and every tool it offers becomes available to the agent.

The difference from a single tool built on [Power Platform connectors](#power-platform-connectors) is scale and upkeep. A connector tool is one action, such as “create ticket”. An MCP server usually brings a whole bundle: search tickets, create, comment, close. Copilot Studio reads that list from the server and refreshes it whenever the operator changes something. You do not maintain it by hand. MCP tools and MCP resources are supported, meaning tools and data content. MCP prompts, the server's ready-made prompt templates, are not used by Copilot Studio.

Under the hood an MCP server runs on the custom connector infrastructure. That has two consequences that matter for your organisation. First, the same data policies (DLP) apply: admins can allow, restrict or block an MCP server like any other connector. Second, every call goes through a connection with credentials that belong either to the maker or to the individual user (see [Authentication](#authentication)). MCP requires [generative orchestration](#generative-orchestration), because the agent decides on its own, based on the descriptions, which tool to call and when.

Where do servers come from? Microsoft ships its own, for example for Dataverse, for Work IQ, and the Windows 365 for Agents MCP server, which lets an agent operate a cloud PC. Third parties and your own IT can build more. Since July 2026 providers can submit their servers to Microsoft for certification, still in preview as of October 2026. Certified means Microsoft has checked reliability, security and compliance. You may still use uncertified servers, but the responsibility then sits with your organisation.

One pitfall: an MCP server adds many tools at once, and each of them can trigger something. Use the [activity map](#test-panel-und-activity-map) to check which tools the agent really calls, and for actions that change data switch on “Ask the end user before running”, which is an [approval](README.md#freigabe) by the user.

_Common misconception:_ MCP is not a Microsoft product and not a replacement for connectors. It is a standard that sits alongside Power Platform connectors, and both live side by side in Copilot Studio.

_In practice:_

> “Our ticketing system now has an MCP server. Do I still have to build a separate tool for every action?”
>
> “No. Add the server once as a tool and the agent knows every action in it. Then check the activity map to see which ones it actually uses.”

### Computer Use in Copilot Studio

Computer use in Copilot Studio is a tool type that lets an agent operate a website or a Windows application the way a person would: it looks at the screen, clicks buttons, picks menus and types into fields. The main entry [Computer Use](README.md#computer-use) explains the principle. This entry covers how it works in Copilot Studio, where the feature has been generally available since May 2026.

You need it when a system has no interface, meaning neither a connector nor an MCP server. Typical cases are legacy business apps, supplier portals and web forms. You create the tool under [Tools](#tools), give it a name, a description and instructions in plain language: “Open the invoice portal, filter to the last 24 hours, copy invoice number and amount into the form and submit it.” A vision model then reads screenshots and decides step by step what to click next, and it usually copes with small changes to the interface.

The tool does not run in your browser but on a machine you set up for it: a machine from Power Automate machine management, a cloud PC pool or a Windows 365 cloud PC. Microsoft recommends dedicated machines with minimal permissions. Several settings add protection. Access control defines a list of allowed websites and applications. Enforce HTTPS blocks unencrypted sites. Stored credentials keep logins for portals in a secure store instead of in the instructions. Human supervision names a person who is asked by email when the tool detects suspicious instructions on a page, for example an attempt at [prompt injection](README.md#prompt-injection). An audit log with session replay completes the picture.

The key question is whose permissions the tool uses. The default is the maker's credentials, which makes sense for an [autonomous agent](#autonomer-agent). If you share such an agent, every user acts with your access on that machine. The alternative is end user credentials, in which case each person needs access to the machine. The details are under [Authentication](#authentication).

Billing is per step in Copilot Credits, at a higher rate for premium models. Computer use is not included in the Microsoft 365 Copilot licence. As of October 2026 there are also standalone computer use tools for agent flows in preview.

_Common misconception:_ Computer use is not a substitute for a connector. It is the fallback when none exists. A connector is faster, cheaper and more reliable because it does not have to interpret screens.

_In practice:_

> “The supplier portal has no API. Can we still have order confirmations entered automatically?”
>
> “Yes, with computer use on a dedicated cloud PC. Restrict the tool to the portal address, put the login into stored credentials and watch the first runs in the test panel.”

### Child Agents and Connected Agents <a id="child-agents-und-connected-agents"></a>

German: *Child Agents und Connected Agents*

Child agents and connected agents are the two ways to build a [multi-agent system](README.md#multi-agent-system) in Copilot Studio. A child agent lives inside your agent and bundles one area of responsibility. A connected agent is a standalone agent to which your agent hands off tasks. You find both on the “Agents” page of your agent.

A child agent is lightweight. It has its own [instructions](#instructions), its own [tools](#tools), its own knowledge and its own triggers, but no separate publishing and no separate licence. You use it to create order. An HR agent, for example, gets one child agent for leave, one for travel expenses and one for onboarding. Each has only the tools it needs and its own tool limit. Microsoft suggests splitting once you reach roughly 30 to 40 options across tools, [topics](#topics) and agents, because the orchestrator starts picking wrong more often beyond that. For each child agent you define when it is used, with a condition and a priority, which inputs it receives and what happens after it runs.

A connected agent can be many things: another Copilot Studio agent from the same environment, an agent from Microsoft Foundry, a Fabric data agent for data analysis, an agent built with the Microsoft 365 Agents SDK, or an external agent reached through the [A2A protocol](#a2a-protokoll). As of October 2026 the Foundry, Fabric and SDK connections are in preview, while A2A is generally available. The main agent describes the task, the connected agent works on it and returns the result. That is a [handoff](README.md#handoff) between agents.

Selection works the same way in both cases: with [generative orchestration](#generative-orchestration) the main agent decides from the request which child or partner agent to use, based on its description. Alternatively you redirect explicitly from a topic. In the instructions you can name agents directly with “/”. Two limits are worth knowing. An agent that has connected agents of its own cannot serve as a connected agent for another. And every hop costs time, so more levels mean slower answers.

_Common misconception:_ More agents do not automatically make a system smarter. Split only when a single agent noticeably picks the wrong tools, and then check in the activity map that the handoff works as planned.

_In practice:_

> “Our service agent has 60 tools by now and keeps picking the wrong one. Rebuild it?”
>
> “No, split it. Make a child agent each for returns, invoices and delivery status, each with only its own tools. The main agent then just routes.”

### A2A Protocol <a id="a2a-protokoll"></a>

German: *A2A-Protokoll*

The A2A protocol (Agent2Agent) is an open standard for how one agent talks to another. It defines how an agent sends a task, how the other accepts it, asks follow-up questions and delivers the result. Google started the standard; today it is maintained by the Linux Foundation. In Copilot Studio you use it to attach an agent on another platform as a [connected agent](#child-agents-und-connected-agents).

The difference from [MCP](README.md#mcp) is easy to remember. MCP connects an agent to tools: query a database, create a ticket, read a file. A2A connects an agent to another agent that thinks, plans and uses tools of its own. With MCP your agent receives a list of functions. With A2A it gets a counterpart it can hand a whole task to. Microsoft sums up the choice like this: for an API use a custom connector, for tools use an MCP server, for an external agent use A2A.

Here is how it works. Every A2A agent publishes an agent card, a small description file at a fixed address. It states what the agent can do and how to reach it. In Copilot Studio you go to Agents, choose “Add agent” and then “A2A agent”, enter the address and set the sign-in: none, an API key or OAuth 2.0. Technically the connection runs on the custom connector infrastructure. That means data policies apply and agents on your own network are reachable too. With every request Copilot Studio sends a context ID so the external agent can hold a conversation over several turns. The result comes back to your main agent as a [handoff](README.md#handoff).

The connection has been generally available since April 2026. As of October 2026 Copilot Studio acts as the client, meaning the agent that asks. Whether a Copilot Studio agent can itself be addressed from outside as an A2A server is not described in Microsoft's documentation. Agents from the Microsoft Foundry Agent Service, by contrast, do offer an A2A endpoint.

For your organisation this means: before connecting, check who owns the external agent, what data you send it and which [agent identity](README.md#agent-identität) it acts under. The external agent works outside your control and brings its own mistakes with it.

_Common misconception:_ A2A does not replace MCP and MCP does not replace A2A. The two standards solve different problems and are often used together.

_In practice:_

> “Our logistics partner offers its tracking agent over A2A. Is that the same as an MCP server?”
>
> “No. Over MCP you would get its functions; over A2A you hand it the whole question and it answers like a colleague. For tracking questions A2A fits well.”

### Test Panel and Activity Map <a id="test-panel-und-activity-map"></a>

German: *Test Panel und Activity Map*

The test panel is the chat on the right side of Copilot Studio where you try out your agent while building it. The activity map is the map next to it that shows what the agent did internally for each answer. Together they are the Copilot Studio version of a [trace](README.md#trace): you see not just the answer but the path to it.

In the test panel you write like a user would. Click an agent response and the designer jumps to the node in the [topic](#topics) that produced it. With “Track between topics” the designer follows the conversation from topic to topic automatically. The “Variables” tab shows live which values the agent has stored so far. “Save snapshot” saves the conversation plus diagnostics as a zip file, for example for support. Be careful: the file contains the complete content of the agent.

The activity map is only available with [generative orchestration](#generative-orchestration). It shows the orchestrator's plan as a chain of nodes: which topics, tools, knowledge sources and agents it selected, with which inputs, with which result and how long each step took. Errors such as a missing input value are highlighted. On a knowledge node you see the search query the agent built from your question, the sources it used and the sources it searched but did not use. “Show rationale” produces an AI-generated explanation of why a tool was chosen. That explanation can be wrong, so treat it as a hint, not as proof.

The maps do not disappear after the test. On the “Activity” page you find historical maps and transcripts for test conversations, for agents in Teams, Microsoft Copilot and SharePoint, and for runs started by an [event trigger](#event-trigger). By default you only see your own conversations. Whether you may see other users' conversations is controlled by the admin through [sharing](#sharing).

Two limits: timer-based triggers such as inactivity triggers do not fire reliably in the test panel, so test them in Teams after publishing. And a test is not proof of quality. For repeatable checks with many questions use [agent evaluations](#agent-evaluations), which you can start directly from the test panel.

_Common misconception:_ The demo website is not a test panel. It exists to let colleagues try an agent and shows no activity map.

_In practice:_

> “The agent answers the travel expense question with the old rule. Where did it get that?”
>
> “Open the activity map and click the knowledge node. It shows which document it used. The old policy is probably still sitting in the SharePoint folder.”

### Agent Evaluations

Agent evaluations are the built-in testing feature of Copilot Studio. You create a test set of questions, run it against the agent and get a grade for each one. It is the Copilot Studio implementation of what the main entry [Evals](README.md#evals) describes in general. The feature has been generally available since March 2026.

A single response test set holds up to 100 test cases, each a question with an optional expected answer. A conversation test set holds up to 20 multi-turn dialogues of up to 12 messages, so follow-up questions and context get checked too. You write test cases yourself, import them with a CSV template, let AI generate them from [instructions](#instructions) and [knowledge](#knowledge), or take real user questions from analytics. Quickest start: add questions from the [test panel](#test-panel-und-activity-map) straight to a test set.

For grading you pick one or more test methods. “General quality” has a language model check whether the answer fits the question, rests on the sources, is complete and actually attempts an answer. It is the default. “Content safety” checks for hate, violence, self-harm and sexual content with an adjustable threshold. “Compare meaning” compares the meaning with your expected answer, “Text similarity” the wording, and “Exact match” demands the same text character for character. “Keyword match” checks for required words, “Tool use” checks whether the agent used the expected tool or topic. With “Custom” you write your own grading instructions and labels, for example “compliant” and “non-compliant” for an HR agent.

The result is a pass rate per method plus details per test case, including the activity map. You can rate the grader's verdict with thumbs up or down and compare several versions of the agent side by side. Runs can be automated through a Power Automate connector or a REST API. For people who only test, there is the “Agent viewer” role, which you grant through [sharing](#sharing).

Microsoft recommends running a test set several times, because answers vary, and aiming for a pass rate of 80 to 90 percent, depending on the use case. One pitfall: “General quality” marks a justified refusal (“I have no information on that”) as a weakness. For such cases you need a custom method that defines the refusal as correct.

_Common misconception:_ A high pass rate does not prove that the agent never produces a [hallucination](README.md#halluzination). It only checks the cases you wrote down. Keep adding real questions that went wrong to the test set.

_In practice:_

> “We changed the travel policy. How do I know the agent now answers correctly everywhere?”
>
> “Run the test set with the 40 travel expense questions again and compare the version with last week's. Whatever turns red, we look at.”

### Channels

Channels are the places where users talk to an agent built in [Copilot Studio](#copilot-studio). As long as you only work in the test panel, nobody sees the agent. Only “Publish” writes the current state to all connected channels. Before the first publish you cannot connect a channel. After a change you must publish again, otherwise the old version keeps running outside. Ongoing conversations only get the new version in their next session.

The most important channel in a company is “Teams and Microsoft Copilot” (formerly “Microsoft Teams + Microsoft 365”). It makes the agent available as a Teams app and, with one checkbox, also in [Microsoft Copilot](#microsoft-copilot), where users address it with an @mention. It requires sign-in via [Authentication](#authentication) with Microsoft and [sharing](#sharing) with the people or groups who should use it. In the Teams app store it first appears under “Built with Power Platform” for the users it was shared with. If the maker submits it for admin approval, it moves to “Built for your org” and can be preinstalled and pinned by policy. The route into the Agent Store works in a similar way.

Other channels: the demo website, a link hosted by Microsoft for collecting feedback from colleagues, explicitly not meant for production. The custom website, where you embed a code snippet into your own site or intranet. The SharePoint channel, which embeds the agent on a site. Plus WhatsApp, a mobile app connection through Direct Line, Facebook, the Azure Bot Service channels such as Slack or Telegram, and telephony for voice agents. Which channels are allowed in your tenant is controlled by admins in the Power Platform admin center through “Agent access channels” and through data policies that block individual channels.

Two pitfalls: connected channels do not travel along when you move the agent between [environments](#environments-und-solutions); you reconnect them in the target environment. And the same agent from development and production can carry the same name in Teams. A display name suffix per environment, in preview as of October 2026, prevents mix-ups.

_Common misconception:_ Publishing does not mean everyone in the company can see the agent. Sharing decides who may use it; the channel only decides where.

_In practice:_

> “I published the agent, but nobody can find it in Teams.”
>
> “Did you connect it in the ‘Teams and Microsoft Copilot’ channel and share it with the department? Publishing alone is not enough; colleagues have to add it under ‘Built with Power Platform’.”

### Environments and Solutions <a id="environments-und-solutions"></a>

German: *Environments und Solutions*

Environments and solutions are the building blocks that let you develop, test and run agents in [Copilot Studio](#copilot-studio) in an orderly way. An environment is a self-contained area of the Power Platform with its own database, its own permissions and its own connections. Every agent lives in exactly one environment. A solution is a container that packages an agent with all its parts so you can carry it from one environment to the next.

Microsoft recommends at least three environments: one for development, one for testing and one for production. The production environment gets the type “Production”, the others “Sandbox”. Who may enter which environment is governed by security groups in Microsoft Entra. Environment routing automatically sends new makers into a developer environment of their own, so that not everyone builds in the default environment. That is the most common pitfall: agents created in the default environment are hard to move cleanly and are visible to every maker in the tenant.

The transport works like this. In the development environment you work inside a solution with your own publisher and prefix. You export that solution as “managed”, meaning read-only, and import it into test and production. Nobody edits the agent there directly; changes always arrive with the next import. Anything that differs per environment, such as the SharePoint address or the name of a service account, goes into environment variables and connection references rather than being hard-coded in the agent. See [Entities and Variables](#entities-und-variables) for more. Power Platform pipelines, Azure DevOps or GitHub Actions automate the process. Developers also get a Copilot Studio extension for Visual Studio Code. This whole discipline is called ALM, application lifecycle management.

Not everything travels along. Connected [channels](#channels), the [sharing](#sharing), a manual [authentication](#authentication) setup and analytics connections are set up again in the target environment. For reusable building blocks such as topics, knowledge, tools, child agents or MCP connections there are component collections, which you can export and import between agents. Agents from the [Agent Builder in Copilot](#agent-builder-in-copilot) run outside this model and use no storage in the environment.

_Common misconception:_ A solution is not a backup. It transports one state, but version history and rollback are up to you, for example through pipelines with Git integration.

_In practice:_

> “The agent runs great in my environment. Can I just share it with production?”
>
> “No, that keeps it in your environment. Put it in a solution, export it as managed and import it into the production environment. The SharePoint address goes into an environment variable.”

### Authentication

Authentication in Copilot Studio determines whether users have to sign in to the agent and how. It decides which channels work, which knowledge sources and tools the agent may use, and whether you can control who talks to it. You find the setting under Settings, Security, Authentication. Changes only take effect after the next publish.

There are three options. “No authentication”: anyone with the link can chat, and the agent does not know who is in front of it. That is enough for a public website agent with general knowledge. Knowledge from SharePoint and tools with user permissions are not possible this way, and admins can forbid the option through a data policy. “Authenticate with Microsoft” is the default for new agents: sign-in through Microsoft Entra ID, usable without setup in Teams, Microsoft Copilot, SharePoint and Power Apps. Only with it can the agent search [knowledge](#knowledge) in SharePoint with the permissions of the person asking, and only with it does [sharing](#sharing) work as access control. “Authenticate manually” is for special cases: your own website with a login, certificates instead of secrets, or another identity provider via OAuth 2.0. In addition you can set “Require users to sign in”, so no conversation starts without a sign-in.

The second layer sits at the [tools](#tools). Every tool has a connection, and you choose whose credentials it uses. “End user credentials”: each person connects their own account the first time, and the agent sees and does only what that person is allowed to. That is the safe default for business applications. “Maker-provided credentials”: all users act with the access of the person who built the agent. That is necessary when nobody is at the screen, meaning with an [event trigger](#event-trigger) or usually with [computer use](#computer-use-in-copilot-studio). The danger: anyone allowed to use the agent can do things through it that they have no permission for themselves. Share such agents narrowly and give the maker account as few rights as possible. The mirror image, too much visible data, is described under Oversharing.

For the agent itself, Copilot Studio has created its own identity in Entra since 2026, the Microsoft Entra Agent ID. It complements user sign-in but does not replace it.

_Common misconception:_ “Authenticate with Microsoft” does not mean only employees can reach the agent. That is controlled by sharing. Sign-in only tells the agent who is there.

_In practice:_

> “Can I just create the tool connection with my own account? Then nobody has to sign in.”
>
> “Then everyone works with your permissions, including in the HR system. Set the tool to end user credentials, so each person only sees what they are allowed to see.”

### Sharing

Sharing in Copilot Studio is the feature that defines who may edit, use or review your agent. The German word “Freigabe” is used for two things: the main entry [Freigabe](README.md#freigabe) means a person approving a critical action. This entry is about sharing the agent itself, meaning access rights.

There are two kinds. Sharing for use goes to individuals, to security groups or to everyone in the organisation. These people may chat with the agent, in Teams, in Microsoft Copilot or on a website with sign-in. Sharing for editing goes to individuals only. They become co-authors, need the Environment Maker role in the environment, and see in the topic list who is currently working on what. Copilot Studio detects conflicts on save. On top come roles for looking on: “Analytics viewer” may see usage analytics, “Agent viewer” may run [agent evaluations](#agent-evaluations), and anyone who should read transcripts of real conversations additionally needs the Dataverse role “Bot Transcript Viewer”.

The link to [Authentication](#authentication) matters. Sharing for use only works when the agent knows its users, meaning with “Authenticate with Microsoft” or a manual Entra sign-in plus mandatory sign-in. With an agent without authentication, anyone with the link can chat, whatever the sharing says. For the Teams channel, sharing is mandatory, otherwise nobody finds the app. Depending on the licensing model, users may also need a licence, or usage is billed in Copilot Credits; clarify that with your admin.

Three things do not travel along automatically. [Agent flows](#agent-flows) are shared separately in Power Automate. Connections to external systems are tied to people: either every user signs in themselves, or you use a service account or an environment-level connection. And the sharing itself is not carried over when you move between environments; you set it up again in the target environment. In managed environments, admins can limit how many people a maker may share with, and sharing with everyone in the organisation can require admin approval.

One pitfall concerns agents whose tools run with the maker's credentials. Every person you share with then acts with your permissions. Before a broad share, check which tools are set up that way.

_Common misconception:_ An agent that appears in the Teams app store is not automatically shared with everyone. Only people listed in the sharing can add and use it.

_In practice:_

> “Can I just share the HR agent with everyone in the company?”
>
> “Check first: is authentication set to Microsoft and do all tools run with end user credentials? If so, share it with the ‘All employees’ group. For transcripts only two people from HR need the Bot Transcript Viewer role.”

## Chapter 5: Data and Security

### Microsoft Graph

Microsoft Graph is the data layer of Microsoft 365. It holds your organisation's content and the connections between items: emails, files in OneDrive and SharePoint, Teams chats, calendars, meetings, contacts, and the knowledge of who works with whom on what. [Microsoft Copilot](#microsoft-copilot) pulls content and context from the Graph to anchor its answers in your work data.

The Graph stores relationships, not just documents. It knows you met two colleagues yesterday, that someone sent you a file afterwards, and that you have not opened it yet. These links are what make Copilot useful. When you ask “What did I miss on the Nordlicht project?”, Copilot searches the Graph for emails, chats and files about that project and builds an answer from them. That is [grounding](README.md#grounding): the language model works with your real data instead of guessing.

What the Graph does not do matters just as much. It never lifts permissions. Every request runs as the person who asked and returns only content that person could open anyway. Copilot sees no more than you do, but it finds what you could theoretically see much faster. Why that can turn into a problem is explained under oversharing.

Three terms often get mixed up. The Graph is the data itself. The [semantic index](#semantischer-index) is the search layer on top, which looks for meaning rather than exact words. Work IQ is the newer layer through which agents access data and tools in the Graph. For everyday use, one point is enough: without the Graph, Copilot knows nothing about your work.

Grounding in the Graph depends on the licence. As of October 2026, only the Premium licence gets automatic access to Graph data. In Copilot Chat without Premium you upload files yourself or work with open content. See Copilot Premium and Basic for details. Data from systems outside Microsoft 365, such as a ticketing tool or a wiki, enters the Graph through [Copilot connectors](#copilot-connectors) and is indexed there with its access rights intact.

_Common misconception:_ Many people assume Copilot searches “the company's internet” and finds everything in it. In fact it only sees the Graph, and within it only what has been shared with you.

_In practice:_

> “Copilot just gave me a summary of the supplier negotiation. How does it know all that?”
>
> “From the Graph. Your emails, the Teams chat with purchasing and the minutes on SharePoint are all tied to that topic. Copilot only reads what you could open yourself.”

### Semantic Index <a id="semantischer-index"></a>

German: *Semantischer Index*

The semantic index is a search layer that Microsoft builds automatically on top of the data in [Microsoft Graph](#microsoft-graph). It lets [Microsoft Copilot](#microsoft-copilot) find content by meaning rather than by exact wording. Ask about the “notice period” and it also finds a document that only says “contract ends after three months”.

Under the hood the index uses [embeddings](README.md#embeddings): text is turned into strings of numbers, and similar content ends up close together in that number space. Classic keyword search runs alongside. Together they supply the material Copilot inserts into the prompt before it reaches the language model. The pattern is called [RAG](README.md#rag): search first, then answer.

There are two levels. The user index covers your personal working set: your mailbox, your files, documents that mention you. The tenant index covers SharePoint files across the organisation that several people can access, plus data from [Copilot connectors](#copilot-connectors). Indexed formats include Word, PowerPoint, PDF, OneNote and SharePoint pages. New emails show up almost immediately, new SharePoint documents usually within a day.

The index does not change permissions. For every item it records who may see it and only returns hits you could open anyway. A link set to “People in your organisation” does not automatically put a file into the tenant index either. Only when you open the link does it enter your user index. Where content is still visible too widely, the cause is the sharing settings, not the index; see oversharing.

For admins: the semantic index cannot be switched off. According to Microsoft it is part of Microsoft 365 search. You remove individual sites by excluding them from search results or by using Restricted Content Discovery. The index is stored in the same region as the mailbox or site, so inside the EU for customers of the [EU Data Boundary](#eu-data-boundary).

Since 2026 Microsoft also speaks of Work IQ, a layer through which agents access data, context and tools in the Graph. As of October 2026 the semantic index remains the term for the search itself, while Work IQ is more of an umbrella term for agent access.

_Common misconception:_ Many people think Copilot reads every file in the company for each question. It actually queries the index and receives only a handful of matching passages.

_In practice:_

> “I asked for the ‘onboarding checklist’ and Copilot showed me a document called ‘First week for new colleagues’. How did that happen?”
>
> “That is the semantic index. It searches by meaning, not by file name. Still check whether it is the current version.”

### Work Grounding and Web Grounding <a id="work-grounding-und-web-grounding"></a>

German: *Work-Grounding und Web-Grounding*

Work grounding and web grounding are the two sources that feed an answer from [Microsoft Copilot](#microsoft-copilot). With work grounding, Copilot pulls content from [Microsoft Graph](#microsoft-graph): your emails, files, chats and meetings. With web grounding, it sends a search query to Bing and uses current web pages. What [grounding](README.md#grounding) means in general is covered in the main entry.

In [Microsoft Copilot Chat](#microsoft-copilot-chat) you see both as the modes “Work” and “Web”. In work mode, Copilot answers from company data and can add web results when the web content toggle is on. In web mode it uses public sources only and has no access to your data. Answers separate the two origins into sections such as “From your company's data” and “From the web”, each with citations.

The two paths are technically separate. Web grounding does not change any Microsoft 365 permissions. Nor does it send your whole prompt to the web: Copilot generates a short search query of a few words from your question. Files, emails, uploaded documents and your user identity do not go to Bing. In Copilot Chat you can read the exact search queries that were sent.

Even so, web searches play by different rules than company data. According to Microsoft they fall outside the data protection terms for Microsoft 365 and outside the [EU Data Boundary](#eu-data-boundary). Microsoft commits not to use the queries for advertising or for training models. For organisations with strict requirements, this is still a reason to look closely.

Admins control web grounding with a policy that has three settings: web on, web off, or web only in web mode and Copilot Chat but not in work mode. Without a policy, web grounding is on. Individual domains can also be excluded from web search. As a user you find the “Web content” toggle in the settings; it applies across all your devices.

In practice: questions about projects, people and documents belong in work mode. Questions about current laws, market prices or news need the web. Combining both helps with tasks like “Compare our offer with the competitor's public prices”. Check web sources as you would with any [web search](README.md#websuche) before passing them on.

_Common misconception:_ Many people assume everything stays in-house in work mode. As long as the web toggle is on, Copilot can send a search query to Bing for the same question.

_In practice:_

> “I asked Copilot for the new travel allowance rate. Why does it show me our old policy first?”
>
> “Because you are in work mode and the policy sits on SharePoint. Turn on web content or ask in web mode, and you get the current rate from a public source.”

### Enterprise Data Protection

Enterprise Data Protection (EDP) is the umbrella term for the protection commitments Microsoft makes for prompts and responses in [Microsoft Copilot](#microsoft-copilot) and [Microsoft Copilot Chat](#microsoft-copilot-chat). In short: what you type into Copilot is treated the same way as your emails in Exchange and your files in SharePoint. Same contracts, same encryption, same policies. It used to be called Commercial Data Protection, in the days of Bing Chat Enterprise.

EDP applies automatically as soon as you sign in with your work account (Microsoft Entra). No admin has to switch anything on. In the interface you recognise it by the green shield icon and the “Work” label. If the shield is missing, you are probably signed in with a personal account, and then the consumer terms apply, not EDP.

Microsoft sums EDP up in five commitments. First: your data is secured, encrypted in transit and at rest, and logically separated from other customers. Second: your data is private, covered by the Data Protection Addendum, the GDPR and the [EU Data Boundary](#eu-data-boundary). Third: your access controls and policies apply to Copilot, meaning permissions, sensitivity labels, retention and audit. Fourth: you are protected against AI risks through filters for harmful content, protection against prompt injection and the Customer Copyright Commitment. Fifth, and this is what most people ask first: your prompts, responses and company data are not used to train the language models. This also holds for OpenAI and Anthropic, whose models Microsoft uses as subprocessors under the same contractual terms.

The flip side of traceability: with EDP, prompts and responses are stored in the tenant and are available for audit, eDiscovery and retention policies. Your chats are protected from Microsoft and from third parties, but not from your own company's compliance tools. Uploaded files sit in a dedicated folder in your OneDrive.

Two footnotes matter. Web search queries that Copilot sends to Bing are not covered by the EU Data Boundary. And EDP protects your data from the provider, it does not stop you from copying something out of an answer and emailing it to the wrong person. DLP and common sense help against that kind of [data leakage](README.md#datenabfluss).

_Common misconception:_ Many people think EDP is an add-on product or tied to the Premium licence. It applies to every user with an Entra account, including Copilot Chat without a Premium licence.

_In practice:_

> “Can I paste the contract drafts into Copilot Chat? I'm worried Microsoft will train on them.”
>
> “As long as the green shield is there, you're in with your work account and EDP applies: no training, and the data stays in the tenant. What you still shouldn't paste is governed by our [AI policy](README.md#ki-richtlinie), not by Microsoft.”

### EU Data Boundary

The EU Data Boundary (EUDB) is Microsoft's commitment to store and process customer data of companies in the EU and EFTA within that region. [Microsoft Copilot](#microsoft-copilot) is one of the services this commitment covers. Your prompts, the responses and the data from the [Microsoft Graph](#microsoft-graph) that Copilot draws on to answer therefore stay in European data centres. The [semantic index](#semantischer-index) for EU customers is located in the EU as well.

It matters because it answers one of the most common data protection questions: where does my data go when I use Copilot? For [GDPR and AI](README.md#dsgvo-und-ki), data residency is one building block among several. On its own it does not make the use lawful, but in normal operation it spares you the third-country transfer debate.

The mechanism of the model call: Copilot routes every request to the nearest data centre with free capacity. For EU users there is an additional rule that the traffic stays inside the EU Data Boundary. Since 2026 there has been an exception that admins control: flex routing. If it is allowed, the actual model computation may happen outside the EU during peak load, for example in the US, Canada or Australia. The data stays encrypted, storage stays in the EU, only the computing moves for a short time. For tenants created after 25 March 2026, flex routing is allowed by default. Older tenants should check the setting in the Microsoft 365 admin center under the Copilot settings. [Copilot Studio](#copilot-studio) has its own setting in the Power Platform admin center, which follows the Microsoft 365 setting unless it is stricter.

Four exceptions are worth knowing, as of October 2026. Web search queries go to Bing and are not covered by the EUDB. Anthropic models are currently excluded from the EUDB and are therefore switched off by default for EU tenants. A small amount of pseudonymised data may cross the boundary for security and operations. And companies with a Multi-Geo configuration do not count as EUDB customers for Microsoft 365.

_Common misconception:_ “The data stays in the EU” does not mean nobody outside the EU could ever access it. The EUDB is a commitment about where data is stored and processed, not an answer to every question about access by authorities in third countries.

_In practice:_

> “Our data protection officer wants it in writing that Copilot sends nothing to the US.”
>
> “For storage and processing the EU Data Boundary applies, it's in the Product Terms. As a blanket statement it isn't true, though: web search goes to Bing, and if flex routing is allowed, the model computation can run outside during peak load. Check the setting, then you can document it properly.”


---

License: content [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), code MIT. Microsoft, Microsoft 365, Copilot and Copilot Studio are trademarks of Microsoft Corporation. This extension is independent learning material and is not affiliated with Microsoft.
