<!-- This file is generated. Edit internal/templates/ or dictionary-en/ instead. -->

# AI Dictionary · TÜV AUSTRIA: Microsoft Copilot Extension

**Terms around Microsoft Copilot, Copilot Studio and agents in the Microsoft ecosystem.** An extension of the [AI Dictionary · TÜV AUSTRIA](README.md) provided by [dbrains academy](https://dbrains.academy). [Deutsche Fassung](README-copilot.de.md).

This extension is for people who actively work with Microsoft Copilot, build their own agents in Copilot Studio, or roll out and manage Copilot in a company. It builds on the general terms in the main dictionary and links to them.

Microsoft renames products and features frequently. This extension reflects the state as of **December 2026**. If you spot an outdated name, please open an issue or pull request.

In the [graph view](https://hieblle.github.io/tuv-ai-dictionary/?ext=copilot) this add-on is shown by default; its chapters can be hidden and shown via the chapter list in the bottom right. The Copilot terms then attach to the general network.

## Contents

<details>
<summary><strong>Chapter 1: The Copilot Family</strong> (9 terms)</summary>

- [Microsoft Copilot](#microsoft-copilot)
- [Microsoft Copilot Chat](#microsoft-copilot-chat)
- [Copilot Pages](#copilot-pages)
- [Copilot Workspaces](#copilot-workspaces)
- [Researcher and Analyst](#researcher-und-analyst)
- [Copilot Memory](#copilot-memory)
- [Scheduled Tasks](#scheduled-tasks)
- [Agent Builder in Copilot](#agent-builder-in-copilot)
- [Copilot Studio](#copilot-studio)

</details>

<details>
<summary><strong>Chapter 2: Agents in Copilot</strong> (7 terms)</summary>

- [Declarative Agent](#deklarativer-agent)
- [Custom Engine Agent](#custom-engine-agent)
- [Autonomous Agent](#autonomer-agent)
- [Event Trigger](#event-trigger)
- [Copilot Connectors](#copilot-connectors)
- [API Plugin](#api-plugin)
- [SharePoint Agent](#sharepoint-agent)

</details>

<details>
<summary><strong>Chapter 3: Copilot Studio: Basics</strong> (15 terms)</summary>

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
- [Maker](#maker)
- [Power Automate](#power-automate)

</details>

<details>
<summary><strong>Chapter 4: Copilot Studio: Advanced</strong> (11 terms)</summary>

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
- [Microsoft Foundry](#microsoft-foundry)

</details>

<details>
<summary><strong>Chapter 5: Data and Security</strong> (9 terms)</summary>

- [Microsoft Graph](#microsoft-graph)
- [Semantic Index](#semantischer-index)
- [Work Grounding and Web Grounding](#work-grounding-und-web-grounding)
- [Security Trimming](#security-trimming)
- [Oversharing](#oversharing)
- [Sensitivity Labels](#sensitivity-labels)
- [DLP](#dlp)
- [Enterprise Data Protection](#enterprise-data-protection)
- [EU Data Boundary](#eu-data-boundary)

</details>

<details>
<summary><strong>Chapter 6: Licences and Cost</strong> (2 terms)</summary>

- [Copilot Licences](#copilot-lizenzen)
- [Copilot Credits](#copilot-credits)

</details>


## Chapter 1: The Copilot Family

### Microsoft Copilot

Microsoft Copilot is Microsoft's AI assistant for work. You use it in the Copilot app, in the browser at copilot.cloud.microsoft, and inside Word, Excel, PowerPoint, Outlook and Teams. Until autumn 2026 the product was called Microsoft 365 Copilot. As of December 2026 Microsoft's documentation uses the new name, while the paid licence is still called “Microsoft 365 Copilot”.

The name is the most common stumbling block, because several things are called Copilot. [Microsoft Copilot Chat](#microsoft-copilot-chat) is the chat that everyone with a Microsoft 365 work account gets. What Copilot can do beyond that depends on your licence, see [Copilot licences](#copilot-lizenzen). GitHub Copilot for developers, Security Copilot for security teams and [Copilot Studio](#copilot-studio) for building agents are separate products with their own licensing. The same app also serves personal Microsoft accounts. Signed in with your work account, you see the label “Work” under your profile and the green shield of [Enterprise Data Protection](#enterprise-data-protection).

With the paid licence, Copilot answers from your work data: emails, files, meetings, calendar and chats. It reaches them through [Microsoft Graph](#microsoft-graph) and Work IQ, the layer that lets Copilot and agents reason over your organisation's content. This is [work grounding](#work-grounding-und-web-grounding): Copilot first fetches relevant content and builds the answer on it. A Work IQ button in the chat switches work data on and off. Copilot only sees what you are allowed to see. That is why two colleagues get different answers to the same question, and why old sharing mistakes surface ([oversharing](#oversharing)).

Around the chat sit further building blocks: [Copilot Pages](#copilot-pages) for results you keep working on, [Copilot Workspaces](#copilot-workspaces) for shared project context, the agents [Researcher and Analyst](#researcher-und-analyst), and the [Agent Builder](#agent-builder-in-copilot) for your own agents. As of December 2026 Microsoft is rolling out a new start page called Home, where Chat and Cowork come together. Cowork carries out tasks for you and is billed by usage.

The language models behind Copilot come from several providers, among them OpenAI and Anthropic. By default Copilot picks a model for each request. Your admins decide which ones are available.

Day to day, Copilot is an [AI assistant](README.md#ki-assistent) that takes over the groundwork and still needs checking. It summarises a long email thread, drafts the reply or prepares you for an audit with the latest reports.

_Common misconception:_ “We have Copilot” often only means that Copilot Chat is available. You can tell the paid licence by whether Copilot finds your emails and files on its own.

_In practice:_

> “I have Copilot in Teams, but it can't find my emails. Is it broken?”
>
> “You probably have Copilot Chat without the paid licence. Check the label under your name in the Copilot app. Until then, open the email or attach it.”

### Microsoft Copilot Chat

Microsoft Copilot Chat is the AI chat that everyone with an eligible Microsoft 365 work account can use without the paid Copilot licence. You reach it at copilot.cloud.microsoft, in the Copilot app on desktop and phone, in the Edge browser, in Outlook and in Teams. It answers questions with help from the web, writes and rewrites text, analyses uploaded files and creates images.

The name has changed several times: Bing Chat Enterprise, then simply Copilot, then Microsoft 365 Copilot Chat. Older texts also say “Business Chat” or “BizChat”. As of December 2026 the name is Microsoft Copilot Chat, and the label under your profile reads “Copilot Chat (Basic)”.

The main difference from [Microsoft Copilot](#microsoft-copilot) with the paid licence is grounding. Copilot Chat works with web data. It uses your organisation's content only when you provide it: you paste a text, upload a file, or use the chat in Outlook or Teams, where it can see the item you have open. It does not search your mailbox, calendar or SharePoint on its own. With the paid licence, the same chat adds [work grounding](#work-grounding-und-web-grounding) and pulls in work data by itself. The details are under [Copilot licences](#copilot-lizenzen).

The second difference is capacity. Without the paid licence, features such as image creation are subject to fair use limits. Microsoft does not publish the numbers. When you reach a limit, Copilot tells you in the product. That is not a malfunction. Licensed users get priority access.

Copilot Chat is still a full work tool. It runs under [Enterprise Data Protection](#enterprise-data-protection): prompts and answers are protected by the same commitments as your email and files and are not used to train the models. The green shield in the chat shows that the protection is active. This is why many organisations allow Copilot Chat and no private chatbots: a personal account with another assistant offers no such commitments ([shadow AI](README.md#schatten-ki)).

Several extras work without the paid licence: [Copilot Pages](#copilot-pages), [Copilot Workspaces](#copilot-workspaces) with a smaller number of sources, and agents that work only from instructions and public websites. Agents that use your organisation's data are available only if your admins have set up usage-based billing ([Copilot Credits](#copilot-credits)). [Researcher and Analyst](#researcher-und-analyst) need the paid licence. Admins can pin the chat, switch off web search or remove access completely.

_Common misconception:_ Copilot Chat is not a cut-down trial version. It has web access and the same data protection commitments. What it lacks is automatic access to your work data.

_In practice:_

> “Can I paste the draft inspection report into Copilot Chat?”
>
> “With your work account, yes, if our AI policy allows it for that kind of data. Look for the green shield, and leave out names nobody needs.”

### Copilot Pages

Copilot Pages is a page next to the chat where you turn an answer from Copilot into content that lasts. Instead of copying a good answer out of the chat, you open the three dots below it and choose “Edit in Pages”. The answer lands on a page that stays, that you can share, and that several people can edit at the same time.

The page opens beside the chat, so you keep asking on one side and build the result on the other. You can type on the page yourself or tell Copilot to shorten a section, add a table or answer a question about what is already there. You can also start with a page: choose the plus button in the prompt box and then “Draft page or code”, or simply ask Copilot to create a page.

As of December 2026 you find your pages in the Copilot Library in the left navigation of the Copilot app, together with the images you created. Technically, new pages are .page files. Older ones were Loop files, and both kinds still work. They are stored in your organisation's Microsoft 365 storage. A shared link opens the page for colleagues, and they see your changes live. The chat the page came from stays private. Several pages, files and chats on one topic can be collected in [Copilot Workspaces](#copilot-workspaces).

In daily work, this turns a question into a working draft. You ask Copilot to compare three quotes for new measuring equipment, move the table onto a page, add a column with your team's assessment and share it with your head of department. She adds her questions on the page, you ask Copilot beside it and fill in the answers.

According to Microsoft, Pages is available for work accounts with SharePoint or OneDrive storage, also with [Microsoft Copilot Chat](#microsoft-copilot-chat) without the paid licence. Admins can switch off the creation of pages through a policy.

What Copilot wrote onto the page is no more verified than in the chat. Figures, sources and quotes deserve the same scrutiny as always ([hallucination](README.md#halluzination)). And whoever shares a page also shares what Copilot pulled from work data. Check before sharing that everything on it is meant for the recipients ([confidentiality](README.md#vertraulichkeit)).

_Common misconception:_ A page is not an export. It stays connected to Copilot and is edited together, unlike a copy in Word.

_In practice:_

> “I copied the Copilot summary into the team chat, and now three people have three versions.”
>
> “Next time use ‘Edit in Pages’. Then there is one page, everyone works on it, and you keep asking Copilot right beside it.”

### Copilot Workspaces

Copilot Workspaces is the new name of Copilot Notebooks. A workspace is a place in [Microsoft Copilot](#microsoft-copilot) where you and your team collect everything on one topic and work on it with Copilot. Microsoft has been rolling out the new name in phases since late October 2026, so as of December 2026 you may still see “Notebooks” in the app and in help pages. Existing notebooks become workspaces automatically. According to Microsoft, nothing is lost and no feature goes away.

The core idea is unchanged. You add references: Word, Excel, PowerPoint and PDF files, [Copilot Pages](#copilot-pages), OneNote pages, links. With the paid licence you can also add emails, Teams meetings and whole SharePoint folders. When you ask a question in the workspace, Copilot answers only from these references. It does not search your whole OneDrive, your mailbox or the web.

In the normal chat with [work grounding](#work-grounding-und-web-grounding), Copilot decides which emails and documents to use. For a clearly defined topic that is often too broad. In a workspace you set the [context](README.md#kontext) yourself. From the references Copilot can also create summaries, Word documents, presentations or an audio overview.

What is new is the focus on teams. You invite colleagues, work on the same files and pages at the same time and see who is working on what. For your own work Microsoft offers Projects on the Home page of the Copilot app. Workspaces are meant for group work.

You find Workspaces in the left navigation of the Copilot app. A fuller view of the same content is available in OneNote. According to Microsoft, Copilot uses up to 300 references per workspace for its answers. Users of [Microsoft Copilot Chat](#microsoft-copilot-chat) without the paid licence can add up to 50 references and only simpler source types such as files and public links. You need SharePoint or OneDrive storage.

A typical use: a workspace for a certification project with the quote, the contract, the audit reports and the customer's emails.

A workspace is only as current as its references. If you leave outdated documents in it, you get answers from outdated documents. And Copilot can mix up details when it summarises. For important figures, open the cited passage ([hallucination](README.md#halluzination)).

_Common misconception:_ Inviting someone is not just showing them your chat. Everyone you invite can edit, and sharing can also give them access to the files inside. Check the references first ([oversharing](#oversharing)).

_In practice:_

> “Whenever I ask about the Huber project, Copilot pulls in the old quote from 2024.”
>
> “Create a workspace for Huber, it used to be called a notebook. Add only the current quote, the contract and the latest reports. Then Copilot stays within that frame.”

### Researcher and Analyst <a id="researcher-und-analyst"></a>

German: *Researcher und Analyst*

Researcher and Analyst are two agents that Microsoft ships with [Microsoft Copilot](#microsoft-copilot). Both work through a task in several steps before they answer ([reasoning](README.md#reasoning)), and both take noticeably longer than the normal chat. Researcher is built for research, Analyst for data.

Researcher is what other products call [deep research](README.md#deep-research), with access to your work environment. It breaks a question into sub-questions, often asks clarifying questions first, then searches the emails, meetings, files and chats you have access to, connected systems and the web. The result is a structured report with citations. You can limit the search to work content, to the web, or use both. According to Microsoft, simple requests take under five minutes and complex ones 10 to 45 minutes. A typical request: “Summarise what we know internally about the new machinery regulation and add the current state of the standards.”

Analyst is the data counterpart. You attach Excel sheets, CSV files or other data and ask a question in plain language. Analyst calculates statistics, looks for trends and outliers and returns a report with charts and tables. Example from a lab: “Here are the measurement series of the last three years by test bench. Where do the values drift, and what stands out?” Microsoft recommends Analyst for spreadsheet tasks.

You find Analyst under Agents in the Copilot app. Researcher is there too, and also in the chat box under the plus button as “Research a topic”. Both need the paid licence ([Copilot licences](#copilot-lizenzen)). [Microsoft Copilot Chat](#microsoft-copilot-chat) alone does not include them. There is also a quota: as of December 2026, Microsoft states a maximum of 25 Researcher queries per person per month.

In Researcher you can choose the model, including models from Anthropic if your admins have enabled them. Admins can also block both agents for the organisation.

What comes out is groundwork, not a finished result. Researcher cites its sources, and you should open the important ones before a figure goes into a report for a customer ([hallucination](README.md#halluzination)). Analyst can misread your data even when the calculation itself is correct. Both only see what you are allowed to see and follow your organisation's rules for data protection, such as [DLP](#dlp) policies.

_Common misconception:_ Researcher is not just “chat with web search”. It plans, asks back, searches in several rounds and takes minutes to do so. For an answer in seconds, use the normal chat.

_In practice:_

> “I asked Researcher when the next team meeting is, and it took five minutes.”
>
> “That's not what it's for, and it used up one of your monthly queries. Ask the chat. Keep Researcher for the standards comparison that would cost you a day.”

### Copilot Memory

Copilot Memory is the personalisation feature in [Microsoft Copilot](#microsoft-copilot). Copilot remembers things about you that apply beyond a single chat: your role, your preferred language, how you like your summaries. In the next conversation it uses them without you repeating yourself. The general principle is described under [memory](README.md#memory). Microsoft's help pages also call the feature “memory in Work IQ”.

Personalisation has several parts. Saved memories are individual facts. Copilot suggests saving something that seems important, or you say it outright: “Remember that I audit management systems and need findings with the clause number.” A notice “Memory updated” confirms it. Custom instructions are rules for every answer, such as “Answer briefly and in German”. From your chat history Copilot infers what matters to you. Work insights come from your work content, for example your writing style in emails. Ask “What do you know about me?” to see a summary.

You manage all of this in the Copilot app under Settings and more, then Chat settings, then Personalization. There you view and delete saved memories or switch the parts off. Deleting a chat does not delete the memories that came from it. A temporary chat neither uses nor updates memory, but your organisation's retention rules can still apply to it.

According to Microsoft, memories are stored in a hidden folder of your Exchange mailbox, so inside your organisation's Microsoft 365. Admins control the feature through the setting Enhanced personalization. It is on by default. If it is off, you cannot turn memory on. As of December 2026 Microsoft's admin documentation still lists personalisation and memory as a preview. It is available in [Microsoft Copilot Chat](#microsoft-copilot-chat) with and without the paid licence.

Day to day, memory saves repetition. But it also collects what you mention in passing: customer names, a sick note, a conflict in the team. Look at the list regularly and delete what does not belong there ([personal data](README.md#personenbezogene-daten)).

One compliance detail: according to Microsoft, the usual retention policies do not apply to memories, and memory actions create no audit log entries. Admins can still find and delete saved memories through eDiscovery. Whoever is responsible for data protection should know this.

_Common misconception:_ Memory is not grounding. What Copilot finds in your mailbox and files comes fresh from [Microsoft Graph](#microsoft-graph) each time. Memory holds only selected facts about you and your preferences.

_In practice:_

> “Copilot suddenly writes my email drafts in English, and I never asked for that.”
>
> “Check Personalization in the chat settings. It probably saved something from an English project. Delete that memory, or write in your custom instructions that emails should be in German.”

### Scheduled Tasks

Scheduled tasks are [prompts](README.md#prompt) in [Microsoft Copilot](#microsoft-copilot) that you write once and then let run on their own at set times. They used to be called scheduled prompts: Microsoft is renaming them, and as of December 2026 the help pages say scheduled tasks. Every Monday at eight, a summary of the weekend's emails. Every Friday, the open points from the week's meetings. Copilot runs the prompt at the chosen time, and the answer is waiting in your chat list.

You create a scheduled task from the chat. Write the prompt as usual and check that the answer is what you want. Then hover over the prompt and choose “Schedule this”. You set when and how often it runs. Finished answers appear in the chat list in bold with their own icon. The overview is in the Task Hub: select the task icon at the top of the left bar and open the tab “Scheduled”. There you run, edit, pause or delete a task.

The limits, as of November 2026: you need the paid licence ([Copilot licences](#copilot-lizenzen)). Microsoft allows up to 10 active and 50 schedules in total per person. The new version works in Copilot Chat in the browser and in the desktop app. Teams, Outlook and the phone app are not included at first. The task runs with your permissions and sees exactly what you see.

One date matters if you already use the feature. According to Microsoft, the older scheduled prompts will be retired on 31 December 2026 and will not run after that. If you want to keep a schedule, create it again as a new scheduled task. Earlier answers stay in your chat history.

The value lies in tasks that are always the same and where a [prompt template](README.md#prompt-vorlage) already works well. Specify the output format, such as “table with sender, topic, action needed”. Also write down what Copilot must not do. Microsoft's own examples tell Copilot to ask for approval before sending and not to change the calendar.

This is different from an [autonomous agent](#autonomer-agent) in Copilot Studio. A scheduled task repeats one prompt at a fixed time under your account. An autonomous agent reacts to events, uses tools in other systems and serves a whole team. For real [workflow automation](README.md#workflow-automatisierung) the agent is the right tool.

_Common misconception:_ A scheduled answer is not a checked answer. Nobody looked at it before it arrived. Read it before you forward anything.

_In practice:_

> “My Monday summary of weekend emails is still an old scheduled prompt.”
>
> “Then set it up again as a scheduled task before the end of the year. Open the prompt, choose ‘Schedule this’ and pick Monday at eight. The old ones stop running.”

### Agent Builder in Copilot

The Agent Builder in Copilot is the simple way to build your own [agent](README.md#agent). You open it in Copilot Chat with “New agent”, describe in plain language what the agent should do, add knowledge and try it out in the same window. The general concept is explained under [Agent Builder](README.md#agent-builder). Older texts call Microsoft's tool Copilot Studio lite. As of December 2026 the name is Agent Builder.

The builder has three tabs. On “Describe” you have a conversation: “I need an agent that answers questions about our audit checklist and refers people to the lead auditor when things are unclear.” Copilot turns that into a name, a description and instructions. On “Configure” you see the same fields as a form and adjust them by hand: the [instructions](#instructions) with up to 8,000 characters, the knowledge sources and the starter prompts. On “Try it” you test the agent.

Knowledge can come from public websites, SharePoint files and folders, uploaded files and [Copilot Connectors](#copilot-connectors), with the paid licence also from your emails and Teams chats. The agent can create documents, charts and images. As of December 2026 you can also add skills, packaged instructions for a recurring task.

What you get is a [declarative agent](#deklarativer-agent): it uses Copilot's model and orchestration and brings its own instructions and knowledge. It is private at first. You share it with individual people or groups, or submit it to your organisation's catalogue, which needs an admin's approval.

A builder agent cannot act in other systems: no creating tickets, no starting workflows, no connection to a business application. It does not work in Teams group chats. For that you move to [Copilot Studio](#copilot-studio). You can copy a builder agent there and keep building.

Licensing: you can build without the paid licence if the agent works only from instructions and the web. As soon as it uses SharePoint, uploaded files or connectors, users need the paid licence or your organisation needs usage-based billing ([Copilot Credits](#copilot-credits)). Ask first which licence your users hold.

Keep the knowledge small and current, add an instruction for the case “this is not in my documents”, and test with real questions before you share.

_Common misconception:_ The Agent Builder is not a small Copilot Studio with fewer buttons. It is a tool for a different purpose: quick question-and-answer agents for you and your team, without actions in other systems.

_In practice:_

> “I want an agent that answers questions about our test procedures and, when needed, creates an order in the lab system.”
>
> “The first part you can build in the Agent Builder in an hour. Creating the order needs Copilot Studio, because the builder cannot act in other systems. Start with the question part.”

### Copilot Studio

Copilot Studio is Microsoft's tool for building [agents](README.md#agent) that do more than answer questions. You work in a graphical interface at copilotstudio.microsoft.com, mostly without code, and define what the agent knows, what it may do, how it behaves and where people reach it. Until 2023 the product was called Power Virtual Agents.

An agent is made of a few building blocks. [Instructions](#instructions) describe its job in plain language. [Knowledge](#knowledge) is the set of sources it answers from: SharePoint, files, websites, connected business systems. [Tools](#tools) are what it acts with: look up a record, create a ticket, send an email, start an [agent flow](#agent-flows). A [trigger](#trigger) lets it start on its own, for example when an email arrives. [Topics](#topics) are scripted conversation paths for the few cases that must always run the same way. And [channels](#channels) are the places where the finished agent runs: Teams and Microsoft Copilot, SharePoint, a website.

The day-to-day flow: create the agent, write the instructions, add knowledge and tools, test in the test panel, publish and connect a channel.

As of December 2026, everything you build runs on one of three runtimes, called harnesses ([harness in Copilot Studio](#harness-in-copilot-studio)). The standard harness is the established way with topics, triggers and agent flows. The Microsoft Copilot harness is the newer one for long, multi-step tasks with files. Older material also calls it the GitHub Copilot harness. The Customer Conversation harness is meant for customer service by chat and phone. The choice matters for cost: on the Microsoft Copilot harness, building and testing already consume [Copilot Credits](#copilot-credits). To work on the standard harness, switch off “New experience” in the interface.

The [Agent Builder in Copilot](#agent-builder-in-copilot) is enough for question-and-answer agents for you and your team. You use Copilot Studio when the agent should act in other systems, serve a department or customers, start on its own, or needs a controlled path from test to production.

Licensing: with the paid Copilot licence you can build in Copilot Studio. For licensed users, agents on the standard harness are included in Copilot Chat, Teams and SharePoint. Everything else is billed in Copilot Credits. With a trial licence you can build and test, not publish.

_Common misconception:_ “No code” does not mean “no effort”. An agent with tools needs clear requirements, tests with real cases, permissions and someone responsible for running it, like any other software.

_In practice:_

> “Why should our certificate agent be built in Copilot Studio and not in the Agent Builder?”
>
> “Because it should look up the certificate status in our system and create a task when one expires. That needs tools and a trigger, and those only exist in Copilot Studio.”

## Chapter 2: Agents in Copilot

### Declarative Agent <a id="deklarativer-agent"></a>

German: *Deklarativer Agent*

A declarative agent is an [agent](README.md#agent) that runs on the model and the orchestration of [Microsoft Copilot](#microsoft-copilot). You build no AI system of your own. You describe what the agent should know, do and avoid, and Copilot handles the rest. That is what “declarative” means: you declare the goal instead of programming the way.

Microsoft sorts agents for Copilot into two kinds: declarative agents and [custom engine agents](#custom-engine-agent), which bring their own orchestration. Every agent you build in the [Agent Builder in Copilot](#agent-builder-in-copilot) is a declarative agent.

A few building blocks make up such an agent. [Instructions](#instructions) define who the agent is, how it answers and what it must not do. [Knowledge](#knowledge) names the sources it answers from: SharePoint sites and libraries, OneDrive files, Teams chats, websites or data brought in through [Copilot connectors](#copilot-connectors). Conversation starters show users what they can ask. Actions let the agent do something in another system, through an [API plugin](#api-plugin) or an [MCP](README.md#mcp) server. The Agent Builder cannot add such actions. For those you copy the agent to [Copilot Studio](#copilot-studio) or hand it to developers.

The agent runs where Copilot runs: in [Microsoft Copilot Chat](#microsoft-copilot-chat), in Teams, Word, Excel and Outlook. Because it inherits model, security and compliance from Microsoft 365, you host nothing. It only sees data the signed-in user may see anyway.

A note on names, as of December 2026. Microsoft's documentation still says “declarative agent”. Copilot Studio has labelled the same kind of agent “Copilot Chat agent” since late October 2026, and Microsoft announced topics, connected agents and evaluations for them there. Earlier names were “Copilot agent” and “Copilot extension”.

Two limits are worth knowing. A declarative agent is always started by a person in a chat. It cannot react to an incoming email by itself. That takes an [autonomous agent](#autonomer-agent). And it uses the model and the orchestration Microsoft provides. If you need your own control logic or your own model, you need a custom engine agent.

For most needs in a department the declarative route is enough: an agent that explains the travel expense policy, or one that answers questions about a testing standard from the approved library.

_Common misconception:_ A declarative agent is not a stripped-down agent. It uses the same model and the same orchestration as Copilot itself, only with your instructions and your knowledge.

_In practice:_

> “IT says our audit FAQ agent is a declarative agent. Does that mean it is less capable?”
>
> “No. It runs on regular Copilot, just with our instructions and the audit handbook as knowledge. That is why it was ready so quickly. It only gets tight once it has to create something in another system.”

### Custom Engine Agent

A custom engine agent is an [agent](README.md#agent) that brings its own engine: its own orchestration, the part that decides which source and which tool comes next, and often its own model. In Copilot and Teams it can look like any other agent, but Copilot does not steer it.

The counterpart is the [declarative agent](#deklarativer-agent), which uses the model and the orchestrator of [Microsoft Copilot](#microsoft-copilot). Microsoft works with exactly this pair: declarative agents come from the Agent Builder, custom engine agents from Copilot Studio or from developers.

There are two ways to build one. The low-code way is [Copilot Studio](#copilot-studio). An agent you build there runs on Copilot Studio's orchestration, and from Copilot's point of view it is a custom engine agent. Microsoft hosts the platform, and you configure knowledge, [tools](#tools) and topics. The exception are “Copilot Chat agents”, which Copilot Studio builds as declarative agents. The pro-code way is for developers. They use the Microsoft 365 Agents SDK, the Teams SDK or [Microsoft Foundry](#microsoft-foundry), choose any model, write the orchestration in code and host the agent themselves, usually in Azure.

Custom engine agents can do things a declarative agent cannot. They can start work without a user message, for example through an [event trigger](#event-trigger), and send messages proactively. They can serve a whole team in a Teams channel or meeting. They can run outside Microsoft 365, for instance on a website. And you decide how much the agent may decide alone, its [level of autonomy](README.md#autonomiegrad).

The price is responsibility. A declarative agent inherits security, compliance and the rules for responsible AI from Microsoft 365. With a custom engine agent, whoever builds and runs it has to ensure them. In Copilot Studio the platform covers a good part, and your admins set limits with environments and data policies. With a coded agent, hosting, [guardrails](README.md#guardrails) and updates are entirely yours. Billing differs too: Copilot Studio agents consume [Copilot Credits](#copilot-credits) unless a Microsoft 365 Copilot licence covers the user, and coded agents add hosting costs.

So pick the simplest thing that works: Agent Builder first, Copilot Studio when the agent must act or start on its own, a developer project only when the platform is in the way.

_Common misconception:_ “Custom” does not mean “better”. For lookup agents over a few documents a declarative agent is built faster and secured out of the box.

_In practice:_

> “Our vendor wants to build the inspection report agent as a custom engine agent in Foundry. Why not just use Copilot Studio?”
>
> “Ask what forces that. If it needs its own fine-tuned model or a customer login, fine. If not, a Copilot Studio agent is a custom engine agent too, and we can maintain it ourselves.”

### Autonomous Agent <a id="autonomer-agent"></a>

German: *Autonomer Agent*

An autonomous agent is an [agent](README.md#agent) in [Copilot Studio](#copilot-studio) that starts working without a chat message. Nobody types. An event starts the work, and a person checks the result. Typical events are a new email in a mailbox, a new file in a SharePoint library, a new item in a list or a schedule.

Technically, an [event trigger](#event-trigger) makes the difference. The trigger sends the agent a message with the data of the event, for example sender, subject and text of the email. The agent reads it, follows its [instructions](#instructions) and uses [generative orchestration](#generative-orchestration) to pick the [tools](#tools) it needs. The result is something nobody asked for in a chat: a drafted reply, a filled-in list item, a report prepared for review.

An example from a laboratory: a lab report arrives in a shared mailbox. The agent extracts the measured values, compares them with the limits of the standard and puts a draft test report into a Teams channel for approval.

This raises the [level of autonomy](README.md#autonomiegrad) considerably, because nobody reads along while the agent works. The pattern is therefore agent plus trigger plus [human in the loop](README.md#human-in-the-loop). Let the agent prepare and let a person send. Steps with outside effect, such as an email to a client or a change to master data, need an [approval](README.md#freigabe).

Three points matter in practice, as of December 2026. First, on the standard harness an autonomous agent works with the connections of its [maker](#maker), because there is no signed-in user. Whatever your account may do, the agent may do, so scope it narrowly. The newer Microsoft Copilot harness offers triggers in preview, and there a shared agent can run with each user's own credentials, see [harness in Copilot Studio](#harness-in-copilot-studio). Second, every run consumes [Copilot Credits](#copilot-credits), even when all colleagues hold a Microsoft 365 Copilot licence, because the licence does not cover a run without a user. Third, check the runs after go-live. The Activity page lists each automated run step by step, and the Monitor page shows outcomes and trigger use over time.

Agents from the Agent Builder cannot run autonomously. They are declarative agents and always wait for a user.

_Common misconception:_ Autonomous does not mean uncontrolled. With instructions, narrow permissions and approval steps you define how far the agent may go alone.

_In practice:_

> “Can't our invoice agent simply start when an email comes in?”
>
> “Yes, with a trigger on the mailbox it becomes an autonomous agent. Let it only prepare the posting, the release stays with you. And remember that it works with your permissions and uses credits on every run.”

### Event Trigger

An event trigger is a trigger in [Copilot Studio](#copilot-studio) that lets an agent start on its own. The event comes from outside the chat: a new email, a file created in a SharePoint library, a new item in a list or a schedule, the Recurrence trigger. An agent with such a trigger is an [autonomous agent](#autonomer-agent).

Do not confuse it with the [trigger](#trigger) of a topic. A topic trigger decides inside a conversation which topic is up next. The event trigger sits one level higher. It starts the agent itself.

This is how you set one up on the standard harness. On the agent's Overview page you go to Triggers, select Add trigger, pick the event, for example “When a new email arrives (V3)”, and sign in to the connection. Then you scope it, for instance to one folder, so that it fires only for the right events. The triggers come from the [Power Platform connectors](#power-platform-connectors), as in Power Automate. When the event occurs, the agent receives a message with the data of the event, the trigger payload. You can add instructions to the payload that apply only to this trigger. General rules belong in the agent's [instructions](#instructions). The agent then picks its own [tools](#tools) and topics, which requires [generative orchestration](#generative-orchestration).

To test, cause the event once, select the test icon next to the trigger and choose the instance. The agent only reacts automatically once it is published.

A few pitfalls. On the standard harness, event triggers can only use the credentials of the [maker](#maker), the person who built the agent. Copilot Studio warns you before publishing. Users of the agent may then reach data through your account, so keep sensitive actions out. Admins can block the sharing of agents with embedded maker credentials, and they can block event triggers through data policies. Each trigger payload is billed like a user message in [Copilot Credits](#copilot-credits), with or without a Microsoft 365 Copilot licence. A Recurrence trigger every ten minutes produces 144 runs a day.

As of December 2026 the newer Microsoft Copilot harness also offers triggers, in preview. There you choose after publishing whether the agent runs only for you or is shared so that every user connects their own account.

_Common misconception:_ An event trigger is not a Power Automate flow. A flow executes fixed steps. The agent decides after the trigger what to do.

_In practice:_

> “I gave the agent a trigger on our applications mailbox. Now it can reach things I never intended.”
>
> “Triggers run with the permissions of whoever built the agent. Scope the trigger to one folder, let the agent only write drafts, and check what your account is allowed to do.”

### Copilot Connectors

Copilot connectors are connections that make content from systems outside Microsoft 365 available to Copilot. Without them Copilot only knows what lives in Microsoft 365. With a connector, data from ServiceNow, Salesforce, Confluence or a file share comes in as well. The full name is Microsoft 365 Copilot connectors. Until 2025 they were called Microsoft Graph connectors.

There are two models. A synced connector copies the content into [Microsoft Graph](#microsoft-graph), where it is added to the [semantic index](#semantischer-index). Copilot then searches it like a SharePoint library, with the access rights of the source system. A federated connector copies nothing. It queries the source system at the moment you ask, through [MCP](README.md#mcp) and with your own sign-in. That suits data that changes constantly or must not be copied.

Who sets them up? Synced connectors are an admin task in the Microsoft 365 admin center. The admin connects the source and decides what is indexed. The gallery lists more than a hundred ready-made connectors. Federated connectors are enabled by the admin. After that each user connects the source in Copilot Chat under Settings and Sources with their own account, which requires a Microsoft 365 Copilot licence. Once a connector is available you can pick it as [knowledge](#knowledge) in the [Agent Builder in Copilot](#agent-builder-in-copilot) or in [Copilot Studio](#copilot-studio).

One thing changed in late 2026. A synced connector only reads and indexes. A federated connector can, as of December 2026, also create, update or delete data in the source system where it offers such tools, on your behalf and with your approval.

Do not confuse them with [Power Platform connectors](#power-platform-connectors). Those are the building blocks an agent or a flow in Copilot Studio uses to perform actions, such as sending an email. Both are a [connector](README.md#connector) in the general sense, but they belong to different product worlds.

Two points on cost and data protection. In Copilot Studio, knowledge from the Graph index uses “tenant graph grounding”, which consumes [Copilot Credits](#copilot-credits) for users without a Microsoft 365 Copilot licence. And the usual question applies: are the permissions in the source system clean? A connector on a poorly permissioned wiki makes its content easy to find for everyone who has access there, see [oversharing](#oversharing).

_Common misconception:_ A connector does not give Copilot more rights than you have. Copilot only shows, and with a federated connector only changes, what your account in the source system allows.

_In practice:_

> “Copilot can't find our ServiceNow tickets. Do I have to export them?”
>
> “No, there is a Copilot connector for that. Ask IT to enable it. Depending on the type they index the tickets once, or you sign in to ServiceNow yourself under Sources in Copilot Chat.”

### API Plugin <a id="api-plugin"></a>

German: *API-Plugin*

An API plugin connects a [declarative agent](#deklarativer-agent) to an external system so the agent can act there, not just look things up. The basis is an API (programming interface) of that system and a description of it in the OpenAPI format, which tells the agent which functions exist and what input they need.

An example: your organisation's ticket system has a function “create ticket” that expects title, description and priority. The API plugin brings that function into the agent. When a colleague writes “Create a ticket, the printer on the third floor isn't printing”, the model sees that the function fits, fills in the fields and calls it. That is [tool use](README.md#tool-use).

As of December 2026 Microsoft documents API plugins together with MCP plugins, as the two kinds of custom actions for declarative agents. An MCP plugin does the same job through an [MCP](README.md#mcp) server, which publishes its tools itself, so the agent sees the current list.

The word “plugin” needs care. From 2023 to 2025 almost every Copilot extension was called a plugin. Then Microsoft spoke of “actions”. Since 2026 “plugin” mainly means an installable package that can bundle skills, connectors, MCP servers and agents, and that you find in the plugin store of the Copilot app. An API plugin is not such a package. It is one action inside one agent. When someone says “plugin”, ask what they mean.

For you as a maker this is mostly background. The [Agent Builder in Copilot](#agent-builder-in-copilot) cannot add actions to external systems. API and MCP plugins are built by developers. In [Copilot Studio](#copilot-studio) you reach the same goal with [tools](#tools): a connector action, an MCP server or a REST API tool, the last one in preview.

Two points are delicate. First, sign-in: the plugin has to identify itself to the target system, ideally on behalf of the user, so the agent cannot do more than the person in the chat. Second, safety: Copilot asks before it sends data to a plugin for the first time, and by default it asks again before a call that changes data. Developers can change these defaults. Whatever the API returns also lands in the model's context, and injected text in a record can lead to a [prompt injection](README.md#prompt-injection).

_Common misconception:_ An API plugin is not a [Copilot connector](#copilot-connectors). A synced connector brings content into the index to look up. The plugin calls functions in the system directly.

_In practice:_

> “Our agent knows the tickets but can't create one. Why is that?”
>
> “Reading goes through the connector. Creating needs an action: an API or MCP plugin from the developers, or we rebuild the agent in Copilot Studio and add the ticket system as a tool.”

### SharePoint Agent <a id="sharepoint-agent"></a>

German: *SharePoint-Agent*

A SharePoint agent is an [agent](README.md#agent) that answers questions about the content of a SharePoint site, a page or a document library. Microsoft calls them agents in SharePoint. The agent answers only from the sources you gave it, with references to the files. That is [grounding](README.md#grounding) on a clearly defined source.

How these agents are built is changing, as of December 2026. Until autumn 2026, creating one produced a `.agent` file in the library, and every site had a ready-made agent. Both are being replaced.

The ready-made site agent is now Copilot in SharePoint. With a Microsoft 365 Copilot licence you open it on a site and ask about the content there. For simple questions about one site you often need no agent of your own.

Your own agents are now created with the [Agent Builder in Copilot](#agent-builder-in-copilot). You still start in SharePoint: open a library and choose Copilot, then “Create an agent”, or select files first. The Agent Builder opens with that content as [knowledge](#knowledge), and you add a name and [instructions](#instructions). According to Microsoft, no `.agent` file has been saved since mid-November 2026. The result is a [declarative agent](#deklarativer-agent) that you find, edit and share in the Copilot app.

Existing `.agent` files keep working until the end of March 2027. After that they stop responding. Microsoft does not upgrade them automatically. The owner decides for each one: use Copilot in SharePoint instead, upgrade the agent with the button “Upgrade to Microsoft 365 agent”, or convert it into a [skill](README.md#skill) if it performs a repeatable task rather than answering questions. Two things change with the upgrade. Sharing no longer follows the site permissions. You share the agent itself, and users still need access to the documents behind it. And an upgraded agent no longer sits in the chat pane of the site. Microsoft has announced a web part that places agents on a page.

The scope stays the same. Such an agent answers questions. If it should create tickets, send emails or start on its own, use [Copilot Studio](#copilot-studio).

One mistake to avoid: an agent on a library where old and new versions of a document sit side by side. Restrict it to the folder with the valid documents.

_Common misconception:_ A SharePoint agent does not expose content that was protected before. It does make poorly maintained permissions easier to find, see [oversharing](#oversharing).

_In practice:_

> “I built an agent on our project library last spring. Do I have to do anything?”
>
> “Yes, before the end of March 2027. Open the .agent file and upgrade it, or check whether Copilot in SharePoint already answers the team's questions. Then share the upgraded agent with the team again.”

## Chapter 3: Copilot Studio: Basics

### Harness in Copilot Studio

The harness in [Copilot Studio](#copilot-studio) is the runtime your agent runs on, chosen when you create the agent. A [harness](README.md#harness) is the software around the model that decides when the model is called, what it sees and which tools it may use.

As of December 2026, Microsoft names three harnesses. The standard harness is the established runtime, which the interface calls the classic experience. You assemble the agent from parts: [instructions](#instructions), [knowledge](#knowledge), [tools](#tools), [topics](#topics) and triggers, and you choose between [generative orchestration](#generative-orchestration) and classic orchestration. The Microsoft Copilot harness is the newer runtime for long tasks with many steps. Until autumn 2026 it was called the GitHub Copilot harness, and older guides and some screens still show that name. You describe a goal, and the agent plans the steps, creates and edits Word, Excel, PowerPoint and PDF files, and uses skills and memory. The Customer Conversation harness is built for customer service over chat and phone.

The Microsoft Copilot harness has no topics; skills, workflows and hooks take their place. It has no [prompt tool](#prompt-tool) and fewer [channels](#channels): Teams, Microsoft Copilot and websites work, SharePoint and WhatsApp do not. Triggers that start the agent after an event are in preview there.

Billing differs most. On the standard harness, building and testing are free. [Copilot Credits](#copilot-credits) are counted only once the agent is published, and as a rule not for users with a Microsoft 365 Copilot licence who chat with it in Teams or Copilot. On the other two harnesses, credits are used from the moment you build, test or evaluate, and this usage is not included in the Copilot licence.

You cannot move an agent from one harness to the other. A preview feature copies a standard agent onto the Microsoft Copilot harness, but it leaves knowledge sources and child agents behind and uses credits.

The home page opens in the new experience. To reach the standard harness, select “Other ways to build” and choose the agent marked Standard, or select the three dots at the bottom of the left bar and then “Open classic experience”. That holds for the current session only. Some tenants also show a “New experience” toggle that you turn off. Older guides call this step “New classic agent”.

_Common misconception:_ The newer harness is not automatically the better one. For an agent that answers from documents and follows clear rules, the standard harness is more predictable and cheaper.

_In practice:_

> “Copilot Studio offers me a new way to build agents. Should I use it for my audit checklist agent?”
>
> “No, take the standard harness. Open ‘Other ways to build’ and pick the standard agent. You get topics and triggers, and testing uses no credits.”

### Topics

A topic is a scripted path through one part of a conversation in [Copilot Studio](#copilot-studio). With a topic you define, step by step, what the [agent](README.md#agent) says, asks and does in a specific situation.

You build a topic on the authoring canvas out of nodes. There are nodes for a message, a question, an adaptive card, a condition, setting a variable, calling a [tool](#tools), redirecting to another topic and, under “Advanced”, [generative answers](#generative-answers). Linked together they form a flowchart. A “Report a nonconformity” topic, for example, asks for site, clause and severity and then creates the entry through a tool.

Every topic starts with a [trigger](#trigger) node that decides when it runs. Under [generative orchestration](#generative-orchestration) the agent chooses the topic by its name and description. Under classic orchestration it starts when a message resembles the trigger phrases you entered. Topics can take inputs and return outputs; under generative orchestration the agent fills missing inputs from the conversation or asks.

There are two kinds. Custom topics are the ones you create, from blank or with “Add a topic” and “Add from description with Copilot”, where you describe the flow and Copilot builds the nodes. System topics come with every agent: “Conversation Start” for the greeting, “Fallback” when nothing matches, “Escalate” for handing over to a person, and others. You can edit system topics and turn them off, but not delete them. Two edits pay off early: say in Conversation Start who the agent is for, and replace the standard Fallback sentence with who to contact.

Use a topic when an answer must be the same word for word, when a subject must be blocked, or when inputs must be collected in a fixed order. For plain questions about documents, [knowledge](#knowledge) and good [instructions](#instructions) are enough.

A few pitfalls: avoid full stops in topic names, because a solution that contains such a topic cannot be exported. Under classic orchestration, two topics with similar trigger phrases make the agent ask which one you mean. Under generative orchestration it picks one, and overlapping descriptions make that pick unpredictable. Topics belong to the standard [harness](#harness-in-copilot-studio). As of December 2026, the newer Microsoft Copilot harness works without them.

_Common misconception:_ A Copilot Studio agent is not made of topics. Under generative orchestration, topics are one building block next to instructions, knowledge and tools, and many agents need only the system topics.

_In practice:_

> “Our agent should always ask for site, device and urgency first when someone reports a fault. Is an instruction enough for that?”
>
> “I would build a topic for that. Three question nodes in a fixed order, then a tool that creates the ticket. That way it asks for everything, every time.”

### Trigger

A trigger is what starts something in [Copilot Studio](#copilot-studio). The word is used for two different things, and mixing them up causes most of the confusion. A topic trigger starts a [topic](#topics) inside a running conversation. An [event trigger](#event-trigger) starts the whole agent from outside, with nobody chatting, for example when an email arrives, a file is created or a schedule fires. The “Triggers” section on an agent's Overview page, with its “Add trigger” button, means event triggers. They need generative orchestration, run with the maker's credentials, and their runs count towards [Copilot Credits](#copilot-credits). They have their own entry. This entry is about topic triggers.

Every topic begins with exactly one Trigger node. Which kind you see depends on the orchestration. Under [generative orchestration](#generative-orchestration), the default for new agents, the trigger is called “The agent chooses”. You describe what the topic is for, and the [language model](README.md#sprachmodell) decides from the topic's name, this description and the conversation whether to run it. Under classic orchestration the trigger is called “User says a phrase”. You enter trigger phrases, five to ten short examples such as “report a defect” or “log a complaint”. When someone writes something similar, language understanding picks the topic. If you switch an agent from classic to generative, Copilot Studio drafts a description from your phrases.

There are further trigger types for what happens in a conversation: a message is received, the user is inactive for a while, another topic redirects here, a plan completes, or an AI-generated response is about to be sent. The last two exist only under generative orchestration and let you check or replace an answer before it goes out. In the trigger's properties you can add a condition, for example “only in Teams”, and a priority for the case that several triggers fire at once.

Typical pitfalls: under classic orchestration, phrases that overlap between two topics lead to the “Multiple Topics Matched” question. Under generative orchestration, a description should say what the topic does and what it is not for, or the agent picks it for unrelated requests. And the agent can only choose what it can tell apart: a topic called “Topic 3” without a description has little chance.

_Common misconception:_ Trigger phrases are not keywords that must appear word for word. They are examples from which the system recognises the intent. Under generative orchestration they play no part at all; there the description counts.

_In practice:_

> “The agent won't start my expenses topic, even though I entered ten trigger phrases.”
>
> “Is the agent on generative orchestration? Then the description counts, not the phrases. Write that the topic submits expense reports, and test again.”

### Tools

Tools are the building blocks in [Copilot Studio](#copilot-studio) that let an [agent](README.md#agent) do more than answer: look up data, create a record, send an email, start a process. The general principle is described under [tool use](README.md#tool-use).

On an agent's Tools page you select “Add a tool”. As of December 2026, Microsoft lists seven types: a prebuilt [Power Platform connector](#power-platform-connectors) with actions such as “Send an email (V2)”, a custom connector, an [agent flow](#agent-flows) for several steps in a fixed order, a [prompt](#prompt-tool) for a repeatable text task, a REST API, an MCP server (see [MCP in Copilot Studio](#mcp-in-copilot-studio)) and [computer use](#computer-use-in-copilot-studio). In the same dialog you pick an existing tool or create a new one.

Each tool has a configuration page. Under Details you give it a name and a description. The description matters: under [generative orchestration](#generative-orchestration) the agent decides from name, description and conversation whether to call the tool. “Helps with orders” leads to wrong calls. Better: “Creates a purchase requisition. Not for status queries.” “Allow agent to decide dynamically when to use the tool” lets the agent pick the tool on its own; without it, only a [topic](#topics) calls the tool. “Ask the end user before running” asks for confirmation first and is off by default. Turn it on for anything that sends or changes something; it is your [approval](README.md#freigabe) step. And under authentication you choose whether the tool runs with the end user's credentials, which is the default, or with yours as the maker.

Inputs are filled by the model from the conversation by default, and the agent asks for what is missing. Under Completion you set what happens afterwards: the agent uses the result in its own answer, writes a response with generative AI, or sends fixed wording or an adaptive card.

Limits: an agent can have up to 128 tools, but Microsoft recommends 25 to 30, because the choice gets less accurate with more. Tools blocked by a data policy appear unavailable, and an information icon names the policy.

Older material calls tools “actions” or “plugins”. As of December 2026, “plugin” means something else at Microsoft: a package of skills, tools and agents that admins make available in Microsoft Copilot.

_Common misconception:_ A tool is not access to everything in a system. It is one specific capability, such as “send email”, with exactly the permissions of the connection behind it.

_In practice:_

> “I added ‘Send an email’ as a tool, but the agent never uses it.”
>
> “Rename it to what it does, for example ‘Send draft to lead auditor’, and describe when to use it. The agent chooses by name and description. And switch on the confirmation before it sends.”

### Power Platform Connectors

Power Platform connectors are prebuilt connections to services such as Outlook, Teams, SharePoint, Dataverse, SAP or ServiceNow. They belong to the Microsoft Power Platform and are the same connectors that [Power Automate](#power-automate) and Power Apps use. In [Copilot Studio](#copilot-studio) you add their actions as [tools](#tools), so that your [agent](README.md#agent) can read data or do something. They also supply the events for an [event trigger](#event-trigger). See also [connector](README.md#connector).

Well over a thousand connectors exist, in three classes. Standard connectors cover the Microsoft 365 world and are included in every Copilot Studio plan. Premium connectors reach business systems beyond it, for example SQL databases, SAP or Salesforce, and need a suitable licence. Custom connectors are built by your IT team for an internal system that no ready-made connector covers, such as a laboratory or certification database. Before makers can use one, it has to be shared across the organisation.

Every connector needs a connection, meaning credentials. By default a tool runs with the credentials of the person chatting with the agent, so everyone sees only what they could see anyway. You can switch a tool to maker-provided credentials. Then all users act through your account and see what you see. Use that only for read-only lookups of data everyone may know. More under [authentication](#authentication).

Some connectors can also serve as a knowledge source, in preview as of December 2026, among them Salesforce, ServiceNow, Azure SQL, Snowflake, Confluence, SAP OData and Google Sheets. Only metadata such as table and column names is indexed. The data stays in the system, and the agent queries it at runtime with the user's sign-in. See [knowledge](#knowledge).

The most important distinction: Power Platform connectors are not [Copilot connectors](#copilot-connectors), formerly Microsoft Graph connectors. Copilot connectors copy external content into the index of [Microsoft Graph](#microsoft-graph), so that Microsoft Copilot and agents can search it. Power Platform connectors call a system live, to read, write or act. Both are called “connector”, but they are set up in different places.

With data policies in the Power Platform admin center, admins sort connectors into business, non-business and blocked. A blocked connector appears unavailable in Copilot Studio, and an information icon names the policy. See [DLP](#dlp).

_Common misconception:_ “We have the ServiceNow connector” does not mean the agent knows what is in ServiceNow. As a tool it looks something up or writes on request; as a knowledge source you have to add it separately.

_In practice:_

> “Can I just hook the agent up to our ticketing system?”
>
> “If there is a ready-made connector, yes. For ServiceNow that is a premium connector, so check the licence first. If there is none, IT has to build a custom connector and share it.”

### Knowledge

Knowledge is the area in [Copilot Studio](#copilot-studio) where you define what your [agent](README.md#agent) draws its answers from. Technically this is [grounding](README.md#grounding): the agent searches the sources, picks the best passages and writes an answer with citations. The method behind it is [RAG](README.md#rag). It works well for “what does the procedure say about this” and less well for comparing two long documents.

With “Add knowledge” you can connect, on the standard [harness](#harness-in-copilot-studio): uploaded files, SharePoint sites, files and folders, OneDrive, public websites, Dataverse tables, Azure AI Search, enterprise data through [Copilot connectors](#copilot-connectors) and, in preview, business systems through [Power Platform connectors](#power-platform-connectors). Each source gets a name and a description. Under [generative orchestration](#generative-orchestration) the description decides when the agent searches there, so “Audit checklist: the questions we ask per clause” beats “Checklist”.

Limits, as of December 2026: an uploaded file may have up to 512 MB, and an agent can hold up to 500 files. Files with a [sensitivity label](#sensitivity-labels) or password protection are not supported. Added from SharePoint or OneDrive, they can show the status “Ready” and still give no answers. A public website must be indexed by Bing, and its URL may be at most two levels deep. On a SharePoint site, only files under 7 MB are used unless there is a Microsoft 365 Copilot licence in the tenant.

Permissions differ by source. For SharePoint, OneDrive, Dataverse and connectors the user signs in, and the agent answers only from content this person may open. Uploaded files are copied to the agent and answer for everyone who may use it. That is the most common cause of unintended sharing. Check with IT before uploading anything confidential.

Two settings under Settings, Generative AI decide a lot. With “Allow ungrounded responses” off, the agent blocks every answer for which it used no knowledge source and no tool, and the Fallback topic responds instead. That can also catch a harmless follow-up question. “Use information from the web”, shown as “Web Search” on the Overview page, searches all public websites through Bing. Turn it off unless the agent should research the open web. Both settings require generative orchestration. Under classic orchestration, knowledge is only a fallback through [generative answers](#generative-answers) when no [topic](#topics) matches.

_Common misconception:_ Knowledge is not “trained into” the model. The agent looks it up at runtime. Update a SharePoint document and the answers change; an uploaded file you upload again.

_In practice:_

> “The agent is making up deadlines that are not in our travel policy.”
>
> “Check whether ‘Allow ungrounded responses’ and ‘Web Search’ are on. Turn both off. Then it answers only when it has found something in your sources.”

### Generative Answers

Generative answers are the ability of an [agent](README.md#agent) in [Copilot Studio](#copilot-studio) to answer a question directly from its knowledge sources, even when nobody has built a [topic](#topics) for it. The agent searches the sources connected under [knowledge](#knowledge), condenses what it finds into an answer and attaches citations. As of December 2026, Microsoft uses the name for the capability, for a node in topics and for a line in billing.

How it comes into play depends on the orchestration. Under classic orchestration, generative answers are the fallback. Every agent has a system topic called “Conversational boosting”, after an earlier name of the feature. It contains a “Create generative answers” node that runs when no topic matches the question. Only when the search also finds nothing does the user land in the Fallback topic. Under [generative orchestration](#generative-orchestration), the default for new agents, this system topic is not used. The agent searches the knowledge itself whenever it judges that a question needs it, and changes you make to “Conversational boosting” have no effect.

You can also place the node in your own topics, under “Advanced” and then “Generative answers”. With “Search only selected sources” you limit it to the sources you tick. A topic about one standard, for example, searches only the approved SharePoint library for it. If those sources return nothing, the node does not fall back to the agent's other sources. You can also store the answer in a variable instead of sending it, for example to show it in an adaptive card.

Quality depends on the same things as [grounding](README.md#grounding): well-kept sources, [instructions](#instructions) that ask for citations, and the decision whether the agent may answer without a source. In Teams an answer shows at most 20 citations. If you present the answer through your own card, you have to render the citations yourself. Citations reduce [hallucinations](README.md#halluzination) but do not rule them out, so a person checks anything that is acted on.

For billing on the standard [harness](#harness-in-copilot-studio), a generative answer counts as two [Copilot Credits](#copilot-credits), a classic, scripted answer as one. As a rule nothing is charged for users with a Microsoft 365 Copilot licence who use the agent in Teams or Copilot, or for tests in the test pane.

_Common misconception:_ Generative answers are not free-form chatting with the model. They are tied to the sources. If the agent still answers too generally, “Allow ungrounded responses” or web search is usually switched on.

_In practice:_

> “Do I have to create a separate topic for every question about our audit procedure?”
>
> “No. Add the procedure as a knowledge source and the agent answers those questions with generative answers, including the citation. You only need topics for fixed flows.”

### Generative Orchestration

Generative orchestration is the mode in [Copilot Studio](#copilot-studio) in which the agent works out for itself how to handle a request. A language model, often called the orchestrator, reads the message and looks at the names and descriptions of all [topics](#topics), [tools](#tools), knowledge sources and other agents. It picks one or several, calls them in sequence, asks the user for anything that is missing and writes the answer from the results. As of December 2026, Microsoft uses both names, generative and classic orchestration. Both belong to the standard [harness](#harness-in-copilot-studio); the newer Microsoft Copilot harness always uses its own orchestration and offers no choice.

The counterpart is classic orchestration. There the agent starts the one topic whose trigger phrases most closely match the user's message. Tools run only when a topic calls them. [Knowledge](#knowledge) is used only as a fallback when no topic matches. That is predictable but rigid: what no topic covers, the agent cannot do.

Instead of collecting trigger phrases you write good names and descriptions: what this topic is for, what this tool does, what this source contains. The agent chooses by those, not by your [instructions](#instructions), which set role, tone, limits and procedure. So when the agent ignores a tool, fix its name and description first. “Create IT ticket: use when the user reports a technical problem” gets chosen, “Flow1” does not. The [activity map](#test-panel-und-activity-map) shows for every test which parts the agent picked.

New agents use generative orchestration by default. You switch under Settings, Generative AI, Orchestration; admins can turn the mode off for an environment. Many features need it: [event triggers](#event-trigger), web search, the setting “Allow ungrounded responses” and other agents as helpers. If you switch an older agent with many topics, Copilot Studio drafts descriptions from the trigger phrases. Test before you publish.

Known limits, as of December 2026: custom entities do not work as inputs for tools and topics. When two topics fit, the agent does not ask which one you mean but picks one. And it sees only a limited part of the conversation history. For billing, steps on the activity map such as tool calls and topic transitions count as agent actions and cost more Copilot Credits than a classic answer.

_Common misconception:_ Generative orchestration does not make topics redundant. For fixed procedures with mandatory questions a topic remains the right means; the agent only decides when it starts.

_In practice:_

> “Someone asked our agent about a leave request and it started the travel expenses topic. Why?”
>
> “Look at the descriptions of the two topics. With generative orchestration the agent chooses by description, not by trigger phrases. If both just mention ‘requests’, it mixes them up.”

### Instructions

Instructions are the text in which you tell an agent in [Copilot Studio](#copilot-studio) who it is, what it should do and what it should not do. Technically this is the agent's [system prompt](README.md#systemprompt): it is placed in front of every request, invisibly to the user. You find the field on the agent's Overview page under “Instructions”. It holds up to 8,000 characters.

With [generative orchestration](#generative-orchestration), the agent uses the instructions for three things: deciding which [tools](#tools), [topics](#topics) and [knowledge](#knowledge) sources to call, filling the inputs of a tool, and writing the answer. The orchestrator picks tools, topics and sources first of all by their names and descriptions. A tool called “Create IT ticket”, described as “Use when the user reports a technical problem”, gets chosen. “Flow1” does not. So fix names and descriptions first, and use the instructions for cases that are ambiguous or need a fixed order.

Microsoft's guidance suggests three short parts, written as Markdown sections: constraints (what the agent answers and what it declines), response format (length, structure, what must always be included) and guidance (which source or tool to use when). If you type a slash “/” in the field, you pick a tool, topic, knowledge source, other agent, variable or Power Fx formula from a menu instead of typing its name freely. An agent cannot follow an instruction about a tool or source it does not have, and it will not tell you so.

Some things cannot be steered here. Microsoft advises against instructions that change how citations are shown, because the agent may then discard valid answers. Search behaviour and the fallback message are out of reach too: you change that text in the Fallback system topic. And instructions are no security measure. “Do not give out salary data” is a request to the model, not an access control, and it offers only limited protection against [prompt injection](README.md#prompt-injection). Whatever the agent should not see must not be in its knowledge sources.

Add one rule at a time and repeat the same questions in the [test panel](#test-panel-und-activity-map) after each change. Triggers and prompts have instruction fields of their own, see [event trigger](#event-trigger) and [prompt tool](#prompt-tool). All of this describes the standard [harness](#harness-in-copilot-studio), as of December 2026.

_Common misconception:_ Longer instructions are not automatically better. Microsoft recommends keeping them as short and simple as possible, because contradictory rules make the agent less predictable.

_In practice:_

> “The agent makes up answers when the audit checklist says nothing. Can I forbid that in the instructions?”
>
> “A sentence helps, but the switch is in the settings: turn off ‘Allow ungrounded responses’ under Generative AI. Then put the contact person into the Fallback topic and test with your standard questions.”

### Entities and Variables <a id="entities-und-variables"></a>

German: *Entities und Variables*

Entities and variables are the two building blocks an agent in [Copilot Studio](#copilot-studio) uses to recognise and keep details from a conversation. An entity describes a kind of information, such as a date, an email address, an amount of money or a choice from a list. A variable is the container where the recognised value lands and is reused later.

Entities work in the question nodes of a [topic](#topics). If you ask “When should the audit take place?”, the prebuilt date entity also understands answers like “next Monday” and converts them into a real date. Copilot Studio ships many prebuilt entities: age, date and time, duration, email, money, city, phone number and more. You create your own custom entities under Settings › Entities, as a closed list, for example your organisation's sites with their spelling variants, or as a regular expression for the format of your certificate numbers. If someone gives several details in one sentence, the agent fills the matching variables at once. This is called slot filling.

Variables come in four scopes. Topic variables apply only within one topic. Global variables apply to the whole conversation, for example the selected cost centre that several topics need. System variables are filled by Copilot Studio itself: the text of the last message, the conversation ID, name and email of the signed-in person, or whether the conversation is running in the test panel. Environment variables come from the Power Platform. They are read-only in Copilot Studio and are maintained through [environments and solutions](#environments-und-solutions). Every variable has a type such as text, number, yes/no, date or table.

You calculate and compare with variables using Power Fx, the formula language of the Power Platform. A condition like “If amount is greater than 500, go to the approval topic” is one. Variables also flow as inputs into [tools](#tools) and [agent flows](#agent-flows) and receive their results. During testing, the Variables panel shows the current values.

One restriction as of December 2026: with [generative orchestration](#generative-orchestration) you cannot use custom entities as inputs for tools and topics. There you describe the input in words and the agent fills it using AI. If you need the custom entity, ask for it in a question node.

_Common misconception:_ A variable is not [memory](README.md#memory). A global variable lasts until the conversation ends. If you want to store values permanently, you need an agent flow or a data source.

_In practice:_

> “The agent asks for the cost centre three times, once in every topic. People find it annoying.”
>
> “Turn the topic variable into a global variable. Then the cost centre applies to the whole conversation and the other topics simply read it.”

### Agent Flows

Agent flows are fixed sequences in [Copilot Studio](#copilot-studio): a trigger, then a chain of actions that runs the same way every time. An example: the agent takes a certification request, and the flow writes it to a SharePoint list, asks the team lead for approval and reports the result back. That is [workflow automation](README.md#workflow-automatisierung), right inside the agent.

Agent flows are built like the cloud flows of [Power Automate](#power-automate), but you create and manage them in Copilot Studio. The actions come from the same [Power Platform connectors](#power-platform-connectors). On top come AI actions, such as running a prompt, and steps that wait for a person: approvals and “Request information”. That is how you build [human-in-the-loop](README.md#human-in-the-loop) directly into the process.

The difference from the agent itself is predictability. With [generative orchestration](#generative-orchestration), the agent decides case by case what to do. A flow always follows the same path. So everything where the order matters belongs in a flow: creating records, collecting approvals, calculations, routing. The agent handles understanding and asking back, and calls the flow as a [tool](#tools).

To be called as a tool, the flow starts with the trigger “When an agent calls the flow” and ends its answer with the action “Respond to the agent”. It is published. And it responds within 100 seconds. If you create the flow from the agent (Tools › Add tool › Agent flow), trigger and response are already in place. Then give it a name and a description that say when to use it, because the agent chooses by them.

Agent flows are billed in [Copilot Credits](#copilot-credits) per action run, not through Power Automate licences. Test runs in the designer and in the agent's test chat are free. As of December 2026, a flow called through “When an agent calls the flow” costs nothing while a signed-in user with a Microsoft 365 Copilot (Premium) licence is chatting with the agent. If the agent runs on its own, for example after an [event trigger](#event-trigger), the flow consumes credits whatever licences people hold. An existing cloud flow can be converted into an agent flow; there is no way back.

Agent flows belong to the standard [harness](#harness-in-copilot-studio); the newer Microsoft Copilot harness has its own format called workflows.

_Common misconception:_ An agent flow is not “AI” just because it lives in Copilot Studio. The AI sits in individual actions or in the calling agent; the flow itself is a fixed sequence.

_In practice:_

> “Should the agent create the inspection order in the system directly, or should that be a flow?”
>
> “A flow. The agent collects the details and asks back, the flow creates the record and gets the team lead's approval first. That way it happens the same every time.”

### Prompt Tool

The prompt tool is a [tool](#tools) in [Copilot Studio](#copilot-studio) that runs exactly one call to a language model: fixed instructions, plus inputs from the conversation, and out comes a text or a structured answer. In the interface the tool type is simply called “Prompt”. You create it in the agent under Tools › Add a tool › Prompt. That opens the prompt builder, an editor in which you write the instruction, add inputs with “+ Add content”, enter sample values and select Test.

Typical uses are clearly bounded subtasks. Pulling the standard, the clause and the severity out of an audit finding. Sorting an incoming enquiry into one of five categories. Reading the measured values from a lab report. Inputs are text. Images and PDFs work when you test a prompt on its own, but according to Microsoft not yet when the prompt runs as a tool inside an agent (as of December 2026). Optionally you attach Dataverse tables as knowledge so the prompt answers with [grounding](README.md#grounding) in your organisation's data. The same prompt can also sit inside a topic or run as the action “Run a prompt” in an [agent flow](#agent-flows). The same building block exists in [Power Automate](#power-automate) and Power Apps.

One special feature is the model choice per prompt. At the top of the prompt builder you pick a model. The default is a small, fast one. Next to it are larger general models and reasoning models, and, if your admin allows external models, models from Anthropic. You can also connect a model you deployed yourself in [Microsoft Foundry](#microsoft-foundry), formerly Azure AI Foundry. That applies only to prompts, not to the agent's primary model, which is set through [model selection](#model-selection). In Copilot Studio, prompts are billed in [Copilot Credits](#copilot-credits), and the rate depends on the tier of the chosen model.

The difference from the agent's [instructions](#instructions): the instructions steer the whole conversation, while a prompt tool does one bounded step with the same instruction every time. That makes it easy to test before the agent uses it. Two things are good to know as of December 2026. The prompt tool exists only in the standard [harness](#harness-in-copilot-studio). The Microsoft Copilot harness has no separate prompts and uses skills instead. And if you share an agent for co-authoring, the prompt is not shared automatically: share it with the other [maker](#maker) separately.

_Common misconception:_ A prompt tool is not a chat. It has no memory between two calls and sees only what you pass it as input.

_In practice:_

> “Our agent should pull the certificate number and the expiry date out of incoming emails. Does that go into the instructions field?”
>
> “Better as a separate prompt tool. You write the instruction once, test it with real emails and give it a clear name and description. The agent then calls it.”

### Model Selection

Model selection is the setting in [Copilot Studio](#copilot-studio) where you decide which [language model](README.md#sprachmodell) your agent uses. You find it on the agent's Overview page in the section “Model”. The chosen model is called the primary AI model: with [generative orchestration](#generative-orchestration) it plans which topics and tools to use and writes the answers.

A new agent starts with the default model. As of December 2026, in the standard [harness](#harness-in-copilot-studio) this is an entry called “GPT Chat Latest”. It keeps the agent on the current GPT chat model from OpenAI without you changing anything. Other models in the list carry tags. General stands for fast everyday models, Deep for models built for multi-step [reasoning](README.md#reasoning), Auto for models that switch between the two on their own. Preview and Experimental mark models that are not meant for production. Cross-geo means that data may be processed outside your region.

Models from Anthropic, xAI and Mistral count as external models. Administrators have to allow them twice: in the Power Platform admin center (“Turn on external models”) and per provider in the Microsoft 365 admin center. Microsoft describes Anthropic as its subprocessor, working under Microsoft's oversight. Models from xAI and Mistral run outside Microsoft under the provider's own terms. If you work in the EU, look at the tags closely: as of December 2026 the default model is listed for Europe without the cross-geo tag, the Anthropic models with it. Whether that is acceptable is a question for IT and data protection.

Three further model settings are often confused with the primary model. Deep reasoning is a preview feature you turn on in the agent's settings. The agent then brings in a reasoning model for single difficult steps, either on its own or because the word “reason” appears in the [instructions](#instructions). According to Microsoft it is available only in the United States and the EU, comes without a commitment on where data is processed, and costs additional [Copilot Credits](#copilot-credits). The [prompt tool](#prompt-tool) has its own model choice. And agents on the Microsoft Copilot harness have their own model list.

A model switch changes how the agent behaves. After every switch, test with the same questions as before, for example with [agent evaluations](#agent-evaluations), before everyone sees the agent.

_Common misconception:_ A bigger or newer model is not automatically the better choice. For a lookup agent with clear knowledge sources the default model is often enough, and it answers faster.

_In practice:_

> “I don't see any Anthropic models in our list. Don't we have them?”
>
> “External models have to be allowed by IT first, in the Power Platform admin center and in the Microsoft 365 admin center. Ask there whether that is wanted for your environment.”

### Maker

A maker is the person who builds something in [Copilot Studio](#copilot-studio) or elsewhere in the Power Platform: an [agent](README.md#agent), a flow in [Power Automate](#power-automate), an app. Microsoft uses the word to separate three roles. The maker builds. The end user chats with the finished agent. The admin manages environments, data policies, licences and credits. A maker does not have to be a developer. In an ambassador programme, you are the maker of every agent you create.

To build in an environment you need a security role there, as a rule Environment Maker. It lets you create agents, flows and connections, but gives you no access to the data in that environment.

The word matters most where credentials are concerned. Every [tool](#tools) has an [authentication](#authentication) setting with two options. “End user” is the default: the tool runs with the account of the person chatting, so everyone only reaches what they are allowed to see, and each user connects once when the agent asks. “Maker-provided” means the tool runs with your account for everybody. A workable rule of thumb: end user for anything that writes or sends, maker-provided only for read-only lookups of information everyone may see.

With an [event trigger](#event-trigger) you have no choice. As of December 2026, triggers can only use the maker's credentials, and an agent that should run on its own needs them for its actions too. Whoever can use the published agent may then reach data or start actions through your account. So scope a trigger narrowly, keep sensitive actions out, and let a person send or approve the result ([human-in-the-loop](README.md#human-in-the-loop)).

Makers can work together. Under [sharing](#sharing) you invite individual colleagues for co-authoring. They can then view, edit, configure, share and publish the agent, but not delete it, and they need the Environment Maker role as well. Chat access for users is a separate matter and goes through security groups.

A maker is responsible for more than the build. Clear names and descriptions, a test after every change, the question which data the agent may see, an agreed credit limit before publishing, and a look at the analytics afterwards. And every agent needs an owner who is still around next year.

_Common misconception:_ An agent does not automatically act with the rights of the person chatting. With maker-provided credentials and with triggers it acts as you, for everyone.

_In practice:_

> “My agent should file the audit report in the customer's SharePoint folder. I'll just connect it with my account, that's quickest.”
>
> “Then every user writes there in your name. For anything that writes, leave the tool on end user credentials. Your own account is only for harmless lookups.”

### Power Automate

Power Automate is Microsoft's tool for [workflow automation](README.md#workflow-automatisierung). You build flows with it: a trigger starts the flow, then a fixed chain of actions runs across your apps and services. When a form is submitted, save the answers to a list, ask the team lead for approval and send a confirmation. Power Automate is part of the Power Platform, like [Copilot Studio](#copilot-studio), and the two share the same [Power Platform connectors](#power-platform-connectors).

The most common kind is the cloud flow. It starts automatically on an event such as an incoming email, instantly at the press of a button, or on a schedule. Desktop flows are the second kind: they operate websites and desktop programs through the user interface.

In Copilot Studio you meet the same principle under the name [agent flows](#agent-flows). They are created and managed in Copilot Studio and billed in Copilot Credits. A cloud flow uses Power Automate licensing instead. You can convert a cloud flow into an agent flow, though not back. And when you add an [event trigger](#event-trigger) to an agent, its details are edited in Power Automate.

When does a flow beat an agent? When every run follows the same steps and the order matters: approvals, calculations, routing, data entry. A certification request that is checked for completeness, turned into a quote and put on a planning list is a workflow. A flow does this the same way every time and you can trace each run. An agent decides case by case.

Most real cases are mixed, and then the two work together. The fixed parts live in the flow. The model understands, classifies and phrases, for example through a prompt action inside the flow or through an agent that calls the flow as a tool. A person approves before anything has an effect outside ([human-in-the-loop](README.md#human-in-the-loop)). The agent is the front door, the flow is the engine.

On licensing, as of December 2026: as a rule, a Microsoft 365 licence covers cloud flows with standard connectors such as Outlook, SharePoint, Teams and Forms, while premium connectors need a Power Automate Premium licence, so ask your admin before you plan with one.

_Common misconception:_ Not every automation needs an agent. If the steps are always the same, a flow is simpler to build, easier to check and more predictable.

_In practice:_

> “I want an agent that checks every incoming certification request for completeness and puts it on the planning list.”
>
> “That runs the same way every time, so build it as a flow. If free text has to be read, add one AI step for that, and let a person approve before anything goes to the customer.”

## Chapter 4: Copilot Studio: Advanced

### MCP in Copilot Studio

MCP in Copilot Studio is a tool type that connects your agent to an MCP server. The [Model Context Protocol](README.md#mcp) is an open standard that lets agents discover and call the tools and data sources of another system. In Copilot Studio you add the server once as a [tool](#tools), and every tool it offers becomes available to the agent.

The difference from a single tool built on [Power Platform connectors](#power-platform-connectors) is scale and upkeep. A connector tool is one action, such as “create ticket”. An MCP server usually brings a whole bundle: search tickets, create, comment, close. Copilot Studio reads that list from the server and updates it when the operator changes something. MCP tools and MCP resources are supported, meaning functions and data content. MCP prompts, the server's ready-made prompt templates, are not.

You connect a server on the Tools page: Add a tool, New tool, Model Context Protocol. A wizard asks for a name, a description, the server address and the sign-in method (none, API key or OAuth 2.0). All tools of the server are switched on at first. Turn off “Allow all” to keep only the ones the agent needs. MCP requires [generative orchestration](#generative-orchestration), because the agent decides from the descriptions which tool to call and when.

The connection runs on the connector infrastructure, so the same data policies ([DLP](#dlp)) apply: admins can allow or block an MCP server like any other connector. Every call uses the credentials of the maker or of the individual user (see [Authentication](#authentication)).

Where do servers come from? Microsoft ships some of its own, for example for Dataverse. Software vendors and your own IT can provide more. Vendors can submit a server to Microsoft for certification, a programme that started in July 2026 and is still in preview as of December 2026. Either way, connect only servers you trust: check who operates them and which tools they expose, because changes on the server reach your agent automatically.

One pitfall: a server adds many tools at once. Use the [activity map](#test-panel-und-activity-map) to check which tools the agent really calls, and for tools that change data switch on “Ask the end user before running”, which is an [approval](README.md#freigabe) by the user.

_Common misconception:_ MCP is not a Microsoft product and not a replacement for connectors. It is a standard that sits alongside Power Platform connectors, and both live side by side in Copilot Studio.

_In practice:_

> “Our lab information system now has an MCP server. Do I still have to build a separate tool for every action?”
>
> “No. Add the server once and the agent knows every action in it. Switch off the ones it should not use, then check the activity map.”

### Computer Use in Copilot Studio

Computer use in Copilot Studio is a tool type that lets an agent operate a website or a Windows application the way a person would: it looks at the screen, clicks buttons, picks menus and types into fields. The main entry [Computer Use](README.md#computer-use) explains the principle. In Copilot Studio the feature has been generally available since May 2026.

You need it when a system has no interface, meaning neither a connector nor an MCP server. Typical cases are legacy business apps, portals and web forms. You create the tool under [Tools](#tools) (Add tool, New tool, Computer use) and give it a name, a description, a model and instructions in plain language: “Open the customer portal, search for the certificate number, copy the expiry date and the status into the form and submit it.” A vision model then reads screenshots and decides step by step what to click next. The tool's own Test button shows each step next to a live view of the machine.

The tool does not run in your browser but on a Windows machine. As of December 2026 there are three options: a hosted browser from Microsoft for first experiments (preview, not meant for production), a Cloud PC pool (preview) or a machine of your own that IT registers in Power Automate. Microsoft recommends dedicated machines with minimal permissions. Access control limits the tool to a list of websites and applications. Enforce HTTPS blocks unencrypted sites. Stored credentials keep portal logins out of the instructions. Human supervision names a person who is asked by email when the tool meets suspicious instructions on a page, for example an attempt at [prompt injection](README.md#prompt-injection). If nobody answers in time, the run stops.

The key question is whose permissions the tool uses. The default is maker-provided credentials, which suits an [autonomous agent](#autonomer-agent). If you share such an agent, everyone who uses it acts with your access on that machine. With end user credentials each person needs access to the machine. See [Authentication](#authentication).

Billing is per step in [Copilot Credits](#copilot-credits): five credits per step, fifteen with a premium model. Computer use is not covered by the Microsoft 365 Copilot licence, so agree a credit limit with your admin first.

_Common misconception:_ Computer use is not a substitute for a connector. It is the fallback when none exists. A connector is faster, cheaper and more reliable because it does not have to interpret screens.

_In practice:_

> “The customer's supplier portal has no API. Can we still have the inspection dates entered automatically?”
>
> “Yes, with computer use on a dedicated machine. Restrict the tool to the portal address, put the login into stored credentials and count the steps, because each one costs credits.”

### Child Agents and Connected Agents <a id="child-agents-und-connected-agents"></a>

German: *Child Agents und Connected Agents*

Child agents and connected agents are the two ways to build a [multi-agent system](README.md#multi-agent-system) in Copilot Studio. A child agent lives inside your agent and bundles one area of responsibility. A connected agent is a standalone agent to which your agent hands off tasks. You find both on the Agents page of your agent.

A child agent is lightweight. It has its own [instructions](#instructions), its own [tools](#tools) and its own knowledge, but no separate publishing and no settings of its own. An agent for the certification team, for example, gets one child agent for audit scheduling, one for certificates and one for travel expenses. Each has only the tools it needs and its own tool limit. Microsoft suggests splitting at roughly 30 to 40 options across tools, [topics](#topics) and agents, because beyond that the orchestrator picks wrong more often. For each child agent you define when it is used, by description or with a condition and a priority, which inputs it receives and what happens after it runs.

A connected agent can be many things: another Copilot Studio agent, an agent from [Microsoft Foundry](#microsoft-foundry), a Fabric data agent for data analysis, an agent built with the Microsoft 365 Agents SDK, or an external agent reached through the [A2A protocol](#a2a-protokoll). As of December 2026 the Foundry, Fabric and SDK connections are in preview, while A2A is generally available. A second Copilot Studio agent must be in the same environment, be published and allow connections in its settings (“Let other agents connect to and use this one”). The main agent describes the task, the connected agent returns the result. That is a [handoff](README.md#handoff) between agents.

Selection works the same way in both cases: with [generative orchestration](#generative-orchestration) the main agent decides from the request which child or partner agent to use, based on its description. Alternatively you redirect explicitly from a topic. In the instructions you can name agents directly with “/”. Two limits: an agent that has connected agents of its own cannot serve as a connected agent for another. And every hop costs time, so more levels mean slower answers.

These names apply to the standard harness. The newer Microsoft Copilot harness has connected agents too, and calls its lightweight helpers task agents.

_Common misconception:_ More agents do not automatically make a system smarter. Split only when a single agent noticeably picks the wrong tools, and then check in the activity map that the handoff works as planned.

_In practice:_

> “Our service agent has 60 tools by now and keeps picking the wrong one. Rebuild it?”
>
> “No, split it. Make a child agent each for quotes, invoices and appointment status, each with only its own tools. The main agent then just routes.”

### A2A Protocol <a id="a2a-protokoll"></a>

German: *A2A-Protokoll*

The A2A protocol (Agent2Agent) is an open standard for how one agent talks to another. It defines how an agent sends a task and how the other accepts it, asks back and delivers the result. Google started the standard; today it is maintained by the Linux Foundation. In Copilot Studio you use it to attach an agent on another platform as a [connected agent](#child-agents-und-connected-agents).

[MCP](README.md#mcp) connects an agent to tools: query a database, create a ticket, read a file. A2A connects an agent to another agent that thinks, plans and uses tools of its own. With MCP your agent receives a list of functions, with A2A a counterpart it can hand a whole task to. Microsoft sums up the choice like this: for an API use a custom connector, for tools use an MCP server, for an external agent use A2A.

Every A2A agent publishes an agent card, a small file at a fixed address that states what the agent can do. In Copilot Studio you go to Agents, choose “Add agent” and then “A2A agent”, enter the agent's endpoint address and set the sign-in: none, an API key or OAuth 2.0. Copilot Studio reads name and description from the card. The connection runs on the connector infrastructure, so data policies apply. With every request Copilot Studio sends a context ID and the chat history so far, so the external agent can follow the conversation. The result comes back to your main agent as a [handoff](README.md#handoff).

This direction, Copilot Studio as the agent that asks, has been generally available on the standard harness since April 2026. The opposite direction is new: as of December 2026, agents on the newer Microsoft Copilot harness can be offered to outside callers through an “A2A client” channel. That is a preview, visible only in environments with early release features. Agents built in [Microsoft Foundry](#microsoft-foundry) can offer an A2A endpoint as well.

For your organisation this means: before connecting, check who owns the external agent, what data you send it and which [agent identity](README.md#agent-identität) it acts under. The chat history travels with the task, and the external agent works outside your control. Microsoft states that the responsibility for a connected external agent lies with you.

_Common misconception:_ A2A does not replace MCP and MCP does not replace A2A. The two standards solve different problems and are often used together.

_In practice:_

> “Our calibration lab partner offers its scheduling agent over A2A. Is that the same as an MCP server?”
>
> “No. Over MCP you would get its functions; over A2A you hand it the whole question and it answers like a colleague. But first clarify with IT which data may leave the house.”

### Test Panel and Activity Map <a id="test-panel-und-activity-map"></a>

German: *Test Panel und Activity Map*

The test panel is the chat on the right side of Copilot Studio where you try out your agent while building it. You open it with “Test” at the top right. Microsoft labels it “Test your agent”, some guides say test pane. The activity map is the map next to it that shows what the agent did internally for each answer. Together they are the Copilot Studio version of a [trace](README.md#trace): you see not just the answer but the path to it.

In the test panel you write like a user would. To see the map for every answer, select the three dots at the top of the panel and turn on “Show activity map when testing”. If you work with [topics](#topics), click an agent response and the designer jumps to the node that produced it; “Track between topics” follows the conversation from topic to topic. “Variables” shows live which values the agent has stored. “Save snapshot” saves the conversation plus diagnostics as a file that contains the complete content of the agent, so handle it with care.

The activity map is only available with [generative orchestration](#generative-orchestration). It shows the orchestrator's plan as a chain of nodes: which topics, tools, knowledge sources and agents it selected, with which inputs and results, and how long each step took. Errors are highlighted. On a knowledge node you see the search query the agent built from your question, the sources it used and the sources it searched but did not use. “Show rationale” produces an AI-generated explanation of why a tool was chosen. That explanation can be wrong, so treat it as a hint, not as proof.

On the Activity page you find historical maps and transcripts for test conversations, for agents in Teams, Microsoft Copilot and SharePoint, and for runs started by an [event trigger](#event-trigger), which appear as “Automated”. By default you only see your own conversations.

Two limits: timer-based triggers such as inactivity triggers do not fire reliably in the test panel, so test them in Teams after publishing. And a test is not proof of quality. For repeatable checks with many questions use [agent evaluations](#agent-evaluations), which you can start from the test panel with the Evaluate icon.

_Common misconception:_ A good answer in the test panel does not mean it works for everyone. You test with your own permissions, so check answers from SharePoint [knowledge](#knowledge) with a colleague's account as well.

_In practice:_

> “The agent answers the question about the test interval with the old rule. Where did it get that?”
>
> “Open the activity map and click the knowledge node. It shows which document it used. The old procedure is probably still sitting in the SharePoint folder.”

### Agent Evaluations

Agent evaluations are the built-in testing feature of Copilot Studio. You create a test set of questions, run it against the agent and get a grade for each one. It is the Copilot Studio version of what the main entry [Evals](README.md#evals) describes. The feature has been generally available since March 2026 and lives on the Evaluation page of your agent.

A single response test set holds up to 100 test cases, each a question with an optional expected answer. A conversation test set holds up to 20 dialogues of up to 12 messages. Under “New evaluation” you write test cases yourself, let AI generate them from [instructions](#instructions) and [knowledge](#knowledge), take the questions from your last chat in the [test panel](#test-panel-und-activity-map), or import a CSV file. The file has two columns, “Question” and “Expected response”, so the question list you keep anyway becomes an automated test.

For grading you pick one or more test methods. “General quality” is the default: a language model checks whether the answer fits the question, rests on the sources, is complete and actually attempts an answer. “Compare meaning” compares the meaning with your expected answer, “Text similarity” the wording, and “Exact match” demands the same text character for character. “Keyword match” checks for required words. “Capability use” checks whether the agent used the expected tool or topic. “Content safety” looks for harmful content. With “Classification” you write your own grading instructions and labels, for example “compliant” and “non-compliant”. These are the method names as of December 2026.

The result is a pass rate per method plus details per test case, including the activity map. You can compare two runs of the same test set, and results stay available for 89 days. An evaluation runs with the account of the person who starts it. For colleagues who only test, there is the “Agent viewer” role, which you grant through [sharing](#sharing).

Microsoft recommends running a test set several times, because answers vary, and aiming for a pass rate of 80 to 90 percent, depending on the use case. One pitfall: “General quality” marks a justified refusal (“I have no information on that”) as a weakness. For such cases use “Classification” and define the refusal as correct.

_Common misconception:_ A high pass rate does not prove that the agent never produces a [hallucination](README.md#halluzination). It only checks the cases you wrote down. Keep adding real questions that went wrong to the test set.

_In practice:_

> “We updated the audit checklist. How do I know the agent now answers correctly everywhere?”
>
> “Run the test set with the 40 checklist questions again and compare it with last week's run. Whatever turns red, we look at.”

### Channels

Channels are the places where users talk to an agent built in [Copilot Studio](#copilot-studio). As long as you only work in the test panel, nobody sees the agent. Only “Publish” at the top right makes the current state live. Before the first publish you cannot connect a channel, and after every change you must publish again, otherwise the old version keeps running.

The most important channel in a company is “Teams and Microsoft Copilot”. On the Channels page you select it, keep “Make agent available in Microsoft Copilot” checked and choose “Add channel”. The agent then works as an app in Teams and in [Microsoft Copilot](#microsoft-copilot), where users address it with @. It requires [Authentication](#authentication) with Microsoft and [sharing](#sharing) with the people or groups who should use it.

Under “Availability options” you decide how others find the agent. “Copy link” gives you an installation link for a pilot group. “Show to my teammates and shared users” lists it under “Shared with you” in the Agent Store for everyone you shared it with. “Show to everyone in my org” submits it for admin approval. After that it appears under “Built for your org” in Teams and “Built by your org” in the Agent Store, and admins can preinstall and pin it.

Other channels: the demo website, a page hosted by Microsoft for feedback from colleagues, not meant for production. The custom website, where a code snippet embeds the agent into your own site or intranet. The SharePoint channel, which puts the agent on a site. Plus WhatsApp, mobile apps and further messaging channels. Which channels are allowed is controlled by admins. A blocked channel is greyed out, and the info icon next to it tells you why.

The channel also affects cost. In Teams and Microsoft Copilot, use by colleagues with a Microsoft 365 Copilot licence is as a rule covered by the licence. On a website, use is billed in [Copilot Credits](#copilot-credits) whatever licence people hold.

Two pitfalls: connected channels do not travel along when you move the agent between [environments](#environments-und-solutions); you reconnect them in the target environment. And the same agent from development and production carries the same name in Teams. A display name suffix per environment, in preview as of December 2026, prevents mix-ups.

_Common misconception:_ Publishing does not mean everyone in the company can see the agent. Sharing decides who may use it; the channel only decides where.

_In practice:_

> “I published the agent, but nobody can find it in Teams.”
>
> “Did you add the ‘Teams and Microsoft Copilot’ channel and share the agent with the department? Then send them the link from ‘Availability options’. For the whole company it needs admin approval.”

### Environments and Solutions <a id="environments-und-solutions"></a>

German: *Environments und Solutions*

Environments and solutions are the building blocks that let you develop, test and run agents in [Copilot Studio](#copilot-studio) in an orderly way. An environment is a self-contained area of the Power Platform with its own data, its own permissions and its own connections. Every agent lives in exactly one environment. A solution is a container that packages an agent with its parts so you can carry it from one environment to the next.

You see the current environment in the environment switcher at the top right of Copilot Studio. Check it before you create an agent: an agent cannot simply be moved to another environment later. If you do not find your agent, you are often just in the wrong environment.

For anything that goes live, the usual practice is separate environments, at least one for development and one for production, often with a test environment in between. Production should not be the default environment, where every maker in the tenant can build. Who may enter which environment is governed by security roles and groups. Admins also allocate [Copilot Credits](#copilot-credits) and set data policies per environment, so the environment decides which connectors and channels you may use.

The transport works like this. In the development environment you put the agent into a solution of your own. You export that solution as “managed”, meaning read-only, and import it into test and production. Nobody edits the agent there directly; changes always arrive with the next import. Anything that differs per environment, such as the SharePoint address, goes into environment variables and connection references rather than being hard-coded in the agent. See [Entities and Variables](#entities-und-variables) for more. Power Platform pipelines automate the process. This whole discipline is called ALM, application lifecycle management, and usually IT runs it with you.

Not everything travels along. Connected [channels](#channels), the [sharing](#sharing), a manual [authentication](#authentication) setup and the agent's icon are set up again in the target environment. For reusable building blocks such as topics, knowledge, tools, child agents or MCP connections there are component collections, which you can export and import between agents.

_Common misconception:_ A solution is not a backup. It transports one state, but version history and rollback are up to you and your IT, for example through pipelines.

_In practice:_

> “The agent runs well in my environment. Can I just share it with the whole department?”
>
> “For a pilot, yes. For regular operation put it in a solution, export it as managed and have IT import it into the production environment. The SharePoint address goes into an environment variable.”

### Authentication

Authentication in Copilot Studio determines whether users have to sign in to the agent and how. It decides which channels work, which knowledge sources and tools the agent may use, and whether you can control who talks to it. You find the setting under Settings, Security, Authentication. Changes only take effect after the next publish.

There are three options. “Authenticate with Microsoft” is the default for new agents: sign-in through Microsoft Entra ID, without any setup, in Teams, Microsoft Copilot, SharePoint and Power Apps. Only with this option can the agent search [knowledge](#knowledge) in SharePoint with the permissions of the person asking, and only with it does [sharing](#sharing) work as access control without extra setup. For an internal agent, keep it. “No authentication” means anyone with the link can chat and the agent does not know who is in front of it. That suits a public website agent with general knowledge. SharePoint knowledge and tools with user permissions are not possible this way, and admins can forbid the option through a data policy. “Authenticate manually” is for special cases, such as your own website with a login or another identity provider via OAuth 2.0. Only there does the switch “Require users to sign in” exist. This setup is a job for IT.

The second layer sits at the [tools](#tools). In each tool's settings you choose whose access it works with. “End user credentials” is the default: each person connects their own account the first time, and the agent sees and does only what that person is allowed to. “Maker-provided credentials” means all users act with the access of the person who built the agent. That fits read-only lookups in a shared source, and it is necessary when nobody is at the screen, meaning with an [event trigger](#event-trigger) or usually with [computer use](#computer-use-in-copilot-studio). The danger: anyone allowed to use the agent can do things through it that they have no permission for themselves, a form of [oversharing](#oversharing). Share such agents narrowly, and note that admins can switch off maker-provided credentials for an environment.

The agent itself has an identity too: since May 2026 every new agent gets a Microsoft Entra Agent ID. It complements user sign-in but does not replace it.

_Common misconception:_ “Authenticate with Microsoft” does not mean every employee can use the agent. That is controlled by sharing. Sign-in only tells the agent who is there.

_In practice:_

> “Can I just create the tool connection with my own account? Then nobody has to sign in.”
>
> “Then everyone works with your permissions, including in the audit database. Set the tool to end user credentials, so each person only sees what they are allowed to see.”

### Sharing

Sharing in Copilot Studio defines who may use, edit or review your agent. You open it with the three dots at the top right of the agent and “Share”. Do not confuse it with an [approval](README.md#freigabe), where a person confirms a critical action of the agent. Sharing is about access rights to the agent itself.

There are two kinds. Chat access goes to individuals, to security groups or to everyone in the organisation. Co-authoring goes to individual makers only. Co-authors may edit, configure, share and publish the agent, but not delete it. They need the Environment Maker role in the environment. On top come roles for looking on: “Analytics viewer”, for individuals only, may see the usage analytics. “Agent viewer” may run [agent evaluations](#agent-evaluations) without touching the agent. Anyone who should read transcripts of real conversations additionally needs the Dataverse role “Bot Transcript Viewer”.

The link to [Authentication](#authentication) matters. Chat access only works as a limit when the agent knows its users, meaning with “Authenticate with Microsoft” or a manual Entra sign-in with mandatory sign-in. With an agent without authentication, anyone with the link can chat, whatever the sharing says. For Teams and Microsoft Copilot, sharing is the precondition: someone can install the agent from a link and still not be able to chat if it was not shared with them. And sharing with everyone does not yet show the agent to everyone. Listing it for the whole organisation needs admin approval in the [channel](#channels).

Three things do not travel along automatically. [Agent flows](#agent-flows) and prompts are shared separately. Connections to other systems are tied to people: either every user signs in themselves, or IT sets up a shared connection. And the sharing itself is set up again when the agent moves to another environment. In managed environments, admins can limit who may share with whom, for example no security groups.

One pitfall concerns agents whose tools run with the maker's credentials. Every person you share with then acts with your permissions. Before a broad share, check which tools are set up that way.

_Common misconception:_ An agent that someone can find or install in Teams is not automatically usable for them. Only people included in the sharing can chat with it.

_In practice:_

> “Can I just share the audit assistant with everyone in the company?”
>
> “Check first: is authentication set to Microsoft and do all tools run with end user credentials? If so, share it with the department's security group first and run a pilot. Co-authoring stays with the two of us.”

### Microsoft Foundry

Microsoft Foundry is Microsoft's platform on Azure for developers who build agents and AI applications. Where [Copilot Studio](#copilot-studio) is the workshop for makers who put an agent together without programming, Foundry is the workshop for software teams who write code. It was called Azure AI Studio and later Azure AI Foundry. As of December 2026 the name is Microsoft Foundry.

The model catalogue (Foundry Models) offers thousands of models from Microsoft, OpenAI, Anthropic, Meta and others, including [open-source models](README.md#open-source-modell). The Foundry Agent Service runs agents: simple ones made of instructions, a model and tools, and hosted agents, where developers bring their own code and Foundry takes care of operation. Around that sit Azure services for search, document processing and speech, plus tools for [evals](README.md#evals) and monitoring.

When does a use case leave Copilot Studio for Foundry? When the platform gets in the way. Typical signs: the solution has to crawl many websites regularly, for example regulatory pages across countries. Users sign in without a Microsoft work account, as in a customer portal with its own login. A particular model or a fine-tuned one is required. Thousands of documents have to be processed in bulk. Or the result is software that developers version, test and deploy with their own toolchain. Such projects are handed over to developers, and your description of the use case becomes the brief.

Two things change with the move. Billing is Azure consumption: model usage, search, storage and hosting are paid by use, whatever Copilot licences people hold. And responsibility shifts: security, [guardrails](README.md#guardrails), tests and operation sit with the team that builds the solution.

Foundry and Copilot Studio are not an either-or. A Foundry agent can be attached to a Copilot Studio agent as a [connected agent](#child-agents-und-connected-agents), in preview as of December 2026. Developers can also publish a Foundry agent to Microsoft Copilot and Teams, where it counts as a [custom engine agent](#custom-engine-agent) and needs admin approval for the whole organisation. And a Foundry agent can offer an endpoint for the [A2A protocol](#a2a-protokoll). A common pattern: the heavy processing runs as code in Foundry, and a Copilot Studio agent in Teams is where the experts review and approve the results.

_Common misconception:_ Foundry is not the better Copilot Studio. It is a different tool for a different team, and most use cases in a department never need it.

_In practice:_

> “We want to monitor the regulators' websites in twelve countries and get a summary of the changes every week. Can I build that in Copilot Studio?”
>
> “The crawling and document processing belong in a developer project on Microsoft Foundry. What we can build ourselves is the agent in Teams where your experts review the changes.”

## Chapter 5: Data and Security

### Microsoft Graph

Microsoft Graph is the data layer of Microsoft 365. It holds your organisation's content and the connections between items: emails, files in OneDrive and SharePoint, Teams chats, calendars, meetings, contacts, and the knowledge of who works with whom on what. [Microsoft Copilot](#microsoft-copilot) pulls content and context from the Graph to anchor its answers in your work data.

The Graph stores relationships, not just documents. It knows who met whom and which file was sent afterwards. These links make Copilot useful. When you ask “What did I miss on the Huber audit?”, Copilot searches the Graph for emails, chats and files about that audit and builds an answer from them. That is [grounding](README.md#grounding): the language model works with your real data instead of guessing.

What the Graph does not do matters just as much. It never lifts permissions. Every request runs as the person who asked and returns only content that person could open anyway. This is called [security trimming](#security-trimming). Copilot sees no more than you do, but it finds what you could theoretically see much faster. Why that can turn into a problem is explained under [oversharing](#oversharing).

Three terms often get mixed up. The Graph is the data itself. The [semantic index](#semantischer-index) is the search layer on top, which looks for meaning rather than exact words. Work IQ is Microsoft's name for the intelligence layer above both. It combines the Graph with business data from Dynamics 365 and Power Platform and with connected systems, and Copilot and agents use it to reason over your work. As of December 2026, Microsoft's documentation speaks of “Microsoft Graph and Work IQ” together, and the chat has a Work IQ button, see [work grounding and web grounding](#work-grounding-und-web-grounding).

Grounding in the Graph depends on the licence. As of December 2026, only the Microsoft 365 Copilot (Premium) licence gives Copilot automatic access to your work data. Without it you upload files yourself, work with the content you have open, or use an agent that your organisation pays for by consumption, see [Copilot licences](#copilot-lizenzen). Data from other systems, such as a ticketing tool or a wiki, enters the Graph through [Copilot connectors](#copilot-connectors) and is indexed there with its access rights intact.

_Common misconception:_ Many people assume Copilot searches “the company's internet” and finds everything in it. In fact it only sees the Graph, and within it only what has been shared with you.

_In practice:_

> “Copilot just gave me a summary of the supplier negotiation. How does it know all that?”
>
> “From the Graph. Your emails, the Teams chat with purchasing and the minutes on SharePoint are all tied to that topic. Copilot only reads what you could open yourself.”

### Semantic Index <a id="semantischer-index"></a>

German: *Semantischer Index*

The semantic index is a search layer that Microsoft builds automatically on top of the data in [Microsoft Graph](#microsoft-graph). It lets [Microsoft Copilot](#microsoft-copilot) find content by meaning rather than by exact wording. Ask about the “notice period” and it also finds a document that only says “contract ends after three months”. Microsoft's documentation now mostly says “semantic indexing”.

Under the hood the index uses [embeddings](README.md#embeddings): text is turned into strings of numbers, and similar content ends up close together in that number space. Classic keyword search runs alongside. Together they supply the material Copilot inserts into the prompt before it reaches the language model. The pattern is called [RAG](README.md#rag): search first, then answer.

There are two levels. The user index covers your personal working set: your mailbox, your files, documents that mention you. The tenant index covers SharePoint files across the organisation that several people can access, plus data from [Copilot connectors](#copilot-connectors). Indexed formats include Word, PowerPoint, PDF, OneNote and SharePoint pages. New emails show up almost immediately, new SharePoint documents usually within a day.

The index does not change permissions. For every item it records who may see it and only returns hits you could open anyway, see [security trimming](#security-trimming). A link set to “People in your organisation” does not automatically put a file into the tenant index either. Only when you open the link does it enter your user index. Where content is still visible too widely, the cause is the sharing settings, not the index, see [oversharing](#oversharing).

For admins: the semantic index cannot be switched off. According to Microsoft it is part of Microsoft 365 search. A site that is excluded from search results also leaves the index. With Restricted Content Discovery a site stays indexed but no longer appears in organisation-wide search and Copilot answers. The index is stored in the region of the mailbox or site, so inside the EU for customers of the [EU Data Boundary](#eu-data-boundary).

Agents can use the index too. In [Copilot Studio](#copilot-studio) the setting is called “Tenant graph grounding with semantic search”. It improves answers from SharePoint [knowledge](#knowledge) and requires a Microsoft 365 Copilot licence in the tenant. For users without that licence it is billed in [Copilot Credits](#copilot-credits).

_Common misconception:_ Many people think Copilot reads every file in the company for each question. It actually queries the index and receives only a handful of matching passages.

_In practice:_

> “I asked for the ‘onboarding checklist’ and Copilot showed me a document called ‘First week for new colleagues’. How did that happen?”
>
> “That is the semantic index. It searches by meaning, not by file name. Still check whether it is the current version.”

### Work Grounding and Web Grounding <a id="work-grounding-und-web-grounding"></a>

German: *Work-Grounding und Web-Grounding*

Work grounding and web grounding are the two kinds of [grounding](README.md#grounding) that feed an answer from [Microsoft Copilot](#microsoft-copilot). With work grounding, Copilot pulls content from your work data: emails, files, chats and meetings in [Microsoft Graph](#microsoft-graph), prepared by the layer Microsoft calls Work IQ. With web grounding, it sends a search query to Bing and uses current web pages.

The switches have changed. [Microsoft Copilot Chat](#microsoft-copilot-chat) used to have two tabs, “Work” and “Web”. As of December 2026, Microsoft has replaced them with one Work IQ button at the top of the chat. With Work IQ on, Copilot may use your work data alongside the web and your attachments. With Work IQ off, it answers from the web and from what you attach, and it still knows your profile and saved preferences. The button is on by default if you have the Microsoft 365 Copilot (Premium) licence. Without that licence there is no work grounding to switch on, see [Copilot licences](#copilot-lizenzen). The change is still rolling out.

Web grounding does not change any Microsoft 365 permissions. Nor does it send your whole prompt to the web: Copilot generates a short search query from your question. Whole files, emails and your user identity do not go to Bing. In Copilot Chat the sources of an answer list the exact search queries for 24 hours.

Even so, web searches play by different rules than company data. According to Microsoft they fall outside the data protection addendum and outside the [EU Data Boundary](#eu-data-boundary). Microsoft commits not to use the queries for advertising or for training models.

Admins control web grounding with the policy “Allow web search in Copilot”. It has three settings: on, off, or off only where Copilot works with your work data. The policy still uses the old names Work mode and Web mode. Without a policy, web search is on. Your own switch is in the Copilot app under Settings, Personalization, Advanced. If the admin has turned web search off, it is greyed out.

A [maker](#maker) in Copilot Studio decides the same two things per agent: [knowledge](#knowledge) sources for work data, and the “Web Search” setting for the public web.

_Common misconception:_ Many people assume everything stays in-house once Work IQ is on. As long as web search is allowed, Copilot can still send a search query to Bing.

_In practice:_

> “I asked Copilot what the current edition of the standard requires, and it quoted our internal checklist from two years ago.”
>
> “Work IQ is on, so it found the checklist on SharePoint first. Ask for the public source explicitly, or switch Work IQ off for this question. And check the web source before you quote it.”

### Security Trimming

Security trimming means that a search only returns what the person asking is allowed to open. Everything else is cut out of the result before it reaches the language model, silently, as if it did not exist. Search in Microsoft 365 works this way, and [Microsoft Copilot](#microsoft-copilot) and agents in [Copilot Studio](#copilot-studio) build on it.

The mechanism: when you ask a question, the search in [Microsoft Graph](#microsoft-graph) runs with your identity. Hits you have no read permission for are removed, and only the rest is passed to the model as [grounding](README.md#grounding). That is why two colleagues can ask the same agent the same question and get different answers. If nothing is left, the agent does not say “access denied”. It says it found nothing, or it falls back to “I'm not sure how to help with that”.

For an agent with SharePoint as [knowledge](#knowledge), this only works when the agent knows who is asking. The [authentication](#authentication) setting has to be “Authenticate with Microsoft”, which is the default. With “No authentication” the agent gets nothing from SharePoint at all. Trimming does not apply to files you upload into the agent from your computer. Those are copied, and everyone who may use the agent gets answers from them.

Security trimming has three limits. It follows the permissions as they are, not as they should be: a file shared with the whole organisation passes the filter for everyone, see [oversharing](#oversharing). It covers knowledge, not actions: a tool or trigger that runs with the maker's credentials acts with the maker's rights for every user. And it does not protect the answer once it has been given. Whoever pastes it into a large group chat causes a [data leak](README.md#datenabfluss) by hand.

For you as a [maker](#maker): you can open every source, so your own test always looks fine. Test with a colleague's account too, ideally someone with ordinary permissions. If the agent finds nothing for them, check first whether they can open the file in SharePoint. If the agent tells them too much, fix the sharing of the site, not the agent.

_Common misconception:_ “The agent only searches our team's library, so only our team gets these answers.” Who gets an answer is decided by the permissions on each file and by who the agent is shared with, not by who built it.

_In practice:_

> “The audit assistant answers every question for me, but my colleague in the lab only gets ‘I'm not sure how to help with that’.”
>
> “That is security trimming. She has no read access to the checklist library, so for her the files do not exist. Ask the site owner to add her group, then test again with her account.”

### Oversharing

Oversharing means content is accessible to more people than it needs to be. Typical causes: a link set to “People in your organisation”, a Teams group with hundreds of members, an old project site with no owner, or a library where someone broke permission inheritance years ago. As long as nobody looks, it goes unnoticed. [Microsoft Copilot](#microsoft-copilot) changes that.

The reason lies in the permission model. Copilot only shows you content you have at least read access to. Every request runs in your security context, and the [semantic index](#semantischer-index) returns only hits you could open anyway. That is [security trimming](#security-trimming). So Copilot does not lift permissions or invent access. But it finds in seconds what previously only someone searching the right site on purpose would have found. If an employee asks “How much does my team lead earn?” and a salary list sits on a site with an organisation-wide link, Copilot provides the answer. Microsoft puts it this way: generative AI amplifies the risk of oversharing because it surfaces content quickly and proactively.

This is why oversharing is a central risk when rolling out Copilot. Not because Copilot is insecure, but because it exposes years of sharing habits.

Admins have tiered tools for the clean-up. Short term, Restricted Content Discovery keeps sensitive sites out of Copilot answers while permissions are reviewed. Medium term, the reports in SharePoint Advanced Management show problem areas, and site owners review their sharing. Long term, [sensitivity labels](#sensitivity-labels) and [DLP](#dlp) protect sensitive files regardless of where they sit. The Copilot security dashboard in the Microsoft 365 admin center summarises the current state.

As a [maker](#maker) you can create oversharing yourself. Files you upload as [knowledge](#knowledge) into an agent are copied, and everyone the agent is shared with gets answers from them, whatever the permissions on the original were. So upload only what the whole target group may read, and keep [sharing](#sharing) of the agent as narrow as its content requires.

You contribute as a user too. Share files with specific people instead of “everyone”. Check whether old sites are still needed. And if Copilot shows you something you should not be seeing, report it instead of using it. The entry on [data leakage](README.md#datenabfluss) describes what happens when such content leaves the company.

_Common misconception:_ Many people blame Copilot when confidential data appears. The sharing was wrong before; Copilot only found it faster.

_In practice:_

> “Copilot just summarised the management bonus list for me. I was not even looking for it.”
>
> “Then the file sits somewhere with an organisation-wide link. Send me the link, I will tell the site owner and IT. And please do not forward it.”

### Sensitivity Labels

Sensitivity labels are tags such as “Public”, “Internal” or “Highly confidential” that you attach to files, emails, teams and SharePoint sites. They come from Microsoft Purview Information Protection. A label can simply classify, or it can also protect: with a watermark, a header, or encryption that defines who may open, edit or copy the content. What [confidentiality](README.md#vertraulichkeit) means when working with AI in general is covered in the main entry.

In [Microsoft Copilot](#microsoft-copilot), labels act in three places. First, encryption: Copilot can only process protected content if you personally hold the “View” and “Extract” rights. Without the extract right, Copilot reproduces nothing from the file. Second, display: in Copilot Chat you see the label next to every cited file, and the answer itself carries the strictest label of all its sources. Third, inheritance: if you create something with Copilot in Word, PowerPoint or Outlook from a labelled file, the new document takes over the label including its protection.

For [agents](README.md#agent), labels decide what can serve as knowledge. In the [Agent Builder in Copilot](#agent-builder-in-copilot), uploaded files pass their strictest label on to the agent, and anyone without the extract right for it cannot use the agent. In [Copilot Studio](#copilot-studio), files that are encrypted by a label or protected by a password cannot be used as uploaded [knowledge](#knowledge), as of December 2026. The trap: such a file can still show the status “Ready” and never produces an answer. With SharePoint as a source, labels are respected for each user, but encrypted and password-protected files usually return nothing. Labels that only classify are not affected. If your agent ignores a document, check its label before you rewrite the instructions.

A label alone does not remove a file from Copilot. If your organisation wants “Highly confidential” content never to serve as a source, it needs a rule in [DLP](#dlp) that reacts to the label. Labels provide the classification, DLP the enforcement. Together they are the lasting answer to [oversharing](#oversharing), because the protection travels with the file rather than depending on where it is stored.

As a user, apply labels deliberately. When a “Confidential” label shows up in a Copilot answer, pause before pasting it into a chat with a large group.

_Common misconception:_ Many people think a “Confidential” label hides a file from Copilot. Without encryption or a DLP rule it remains a source, just a marked one.

_In practice:_

> “Copilot built me a draft from the board paper, and now my document says ‘Highly confidential’. Can I remove that?”
>
> “The label was inherited because the source is marked that way. Leave it on. If your text no longer contains anything confidential you can downgrade it, but you may have to give a reason.”

### DLP

DLP (Data Loss Prevention) stands for rules that stop confidential content from ending up where it does not belong. Around Copilot you meet it in two places that are easy to confuse. Microsoft Purview DLP decides which content [Microsoft Copilot](#microsoft-copilot) may process. Data policies in the Power Platform admin center decide what an agent in [Copilot Studio](#copilot-studio) may be built from.

Purview first. There is a dedicated policy location, called “Microsoft Copilot, Copilot Chat, and Copilot Cowork” as of December 2026. A policy is a condition plus an action. The most important condition is “content carries a specific sensitivity label”, the action “prevent Copilot from processing content”. A file labelled “Highly Confidential” may still appear in the citations, but its content does not flow into the answer, and in Word, Excel or PowerPoint the Copilot features are switched off for it. Agents with SharePoint knowledge follow the same rule. How labels work is covered under [sensitivity labels](#sensitivity-labels). Other rules look at your prompt: if it contains a sensitive information type such as a credit card number, the policy can block the web search or, in preview, the whole answer. Also in preview is a rule that keeps emails from external senders out of [grounding](README.md#grounding), as protection against [prompt injection](README.md#prompt-injection). One gap: files you upload in the chat are not scanned, only the typed prompt is.

Now the data policies. An admin sorts connectors into the groups business, non-business and blocked, per [environment](#environments-und-solutions). In Copilot Studio almost everything counts as a connector: every [Power Platform connector](#power-platform-connectors) used as a tool, knowledge sources such as uploaded documents or SharePoint, the [channels](#channels), event triggers, HTTP requests and chat without sign-in. As a [maker](#maker) you see the result directly. A blocked connector, source or channel is greyed out, and hovering over it shows the reason. If an existing agent violates a policy, publishing fails with an error banner whose details name the rule. That is not a bug. Send the details to your admin and ask whether there is an approved alternative or another environment for your use case.

Neither kind replaces tidy permissions. What a person could open without Copilot, they can usually still open, see [oversharing](#oversharing).

_Common misconception:_ “DLP checks everything I give Copilot.” Uploaded files are not scanned, so what you may upload is still decided by you and your organisation's rules.

_In practice:_

> “I want to publish my agent to Teams, but the channel is greyed out.”
>
> “Hover over it. If it names a data policy, the admin has blocked that channel for this environment. Send them the name of the policy and your use case, and ask which environment is meant for it.”

### Enterprise Data Protection

Enterprise Data Protection (EDP) is the umbrella term for the protection commitments Microsoft makes for prompts and responses in [Microsoft Copilot](#microsoft-copilot) and [Microsoft Copilot Chat](#microsoft-copilot-chat). In short: what you type into Copilot is treated the same way as your emails in Exchange and your files in SharePoint. It used to be called Commercial Data Protection.

EDP applies automatically as soon as you sign in with your work account (Microsoft Entra). In Copilot Chat you recognise it by the green shield at the top. If the shield is missing, you are probably signed in with a personal account, and then the consumer terms apply, not EDP.

Microsoft sums EDP up in five commitments. First: your data is secured, encrypted in transit and at rest, and isolated from other customers. Second: your data is private, covered by the Data Protection Addendum, the GDPR and the [EU Data Boundary](#eu-data-boundary). Third: your access controls and policies apply to Copilot, meaning permissions, [sensitivity labels](#sensitivity-labels), retention and audit. Fourth: you are protected against AI risks through filters for harmful content, protection against prompt injection and the Customer Copyright Commitment. Fifth: your prompts, responses and work data are not used to train the language models. This also holds for the models from OpenAI and Anthropic, which Microsoft runs under the same contractual terms.

The flip side: with EDP, prompts and responses are stored in the tenant and are available for audit, eDiscovery and retention policies. Your chats are protected from Microsoft and from third parties, but not from your own organisation's compliance tools. Uploaded files are stored in your OneDrive.

Three footnotes matter. Web search queries that Copilot sends to Bing are not covered by the Data Protection Addendum or the EU Data Boundary, although Microsoft makes separate commitments for them. Agents can bring their own terms, for example when a connector sends data to a system outside Microsoft. And EDP protects your data from the provider. It does not stop you from copying something out of an answer and emailing it to the wrong person. [DLP](#dlp) and common sense help against that kind of [data leakage](README.md#datenabfluss).

_Common misconception:_ Many people think EDP is an add-on product or tied to the Premium licence. As of December 2026 it applies to every [licence tier](#copilot-lizenzen), including Copilot Chat without the add-on. Only the available admin controls differ by subscription.

_In practice:_

> “Can I paste the contract drafts into Copilot Chat? I'm worried Microsoft will train on them.”
>
> “As long as the green shield is there, you're in with your work account and EDP applies: no training, and the data stays in the tenant. What you still shouldn't paste is governed by our [AI policy](README.md#ki-richtlinie), not by Microsoft.”

### EU Data Boundary

The EU Data Boundary (EUDB) is Microsoft's commitment to store and process customer data of organisations in the EU and EFTA within that region. [Microsoft Copilot](#microsoft-copilot) is one of the services this commitment covers. Your prompts, the responses and the data from [Microsoft Graph](#microsoft-graph) that Copilot draws on therefore stay in European data centres. The [semantic index](#semantischer-index) for EU customers is located in the EU as well.

It answers a common data protection question: where does my data go when I use Copilot? For [GDPR and AI](README.md#dsgvo-und-ki), data residency is one building block among several. On its own it does not make the use lawful, but in normal operation it spares you the third-country transfer debate.

For the model call itself there is an exception that admins control: flex routing. If it is allowed, the model computation may happen outside the EU during peak load, in the US, Canada or Australia. The data stays encrypted, storage stays in the EU, only the computing moves for a short time. For tenants created after 25 March 2026, flex routing is allowed by default. Older tenants should check the setting in the Microsoft 365 admin center under Copilot, Settings. [Copilot Studio](#copilot-studio) has its own setting in the Power Platform admin center. It follows the Microsoft 365 setting unless it is stricter.

Four exceptions are worth knowing, as of December 2026. Web search queries go to Bing and are not covered by the EUDB. Models from Anthropic are excluded from the EUDB and are therefore switched off by default for tenants in the EU; an admin has to enable them deliberately. This also affects [model selection](#model-selection) for agents: an Anthropic model is not covered by the commitment. A small amount of pseudonymised data may cross the boundary for security and operations. And organisations with a Multi-Geo configuration do not count as EUDB customers for Microsoft 365.

For makers: the boundary covers Microsoft's services only. A connector or an HTTP request that sends data to another provider's system follows that provider's rules.

_Common misconception:_ “The data stays in the EU” does not mean nobody outside the EU could ever access it. The EUDB is a commitment about where data is stored and processed, not an answer to every question about access by authorities in third countries.

_In practice:_

> “Our data protection officer wants it in writing that Copilot sends nothing to the US.”
>
> “For storage and processing the EU Data Boundary applies, it's in the Product Terms. As a blanket statement it isn't true, though: web search goes to Bing, and if flex routing is allowed, the model computation can run outside during peak load. Check the setting, then you can document it properly.”

## Chapter 6: Licences and Cost

### Copilot Licences <a id="copilot-lizenzen"></a>

German: *Copilot-Lizenzen*

Copilot licences decide what [Microsoft Copilot](#microsoft-copilot) may do for you. As of December 2026 Microsoft distinguishes three tiers and, on top, features that are billed by usage. You see your tier as a label under your name in the Copilot app and in the Office apps.

| Label | What it means |
|---|---|
| Copilot Chat (Basic) | No add-on licence. Chat with web data, no Copilot inside Word, Excel, PowerPoint and OneNote |
| Microsoft 365 Copilot (Basic) | No add-on licence, but Copilot features inside the apps. Still web data only |
| Microsoft 365 Copilot (Premium) | The paid add-on licence. Web data and work data, full Copilot in the apps |

Copilot Chat (Basic) is [Microsoft Copilot Chat](#microsoft-copilot-chat), included with eligible Microsoft 365 subscriptions. It uses your organisation's content only when you provide it: an uploaded file, a pasted text, the item you have open in Outlook or Teams. With Microsoft 365 Copilot (Basic) you can also draft in Word or analyse in Excel, but Copilot still does not search your work data. In both Basic tiers some features have fair use limits, and Microsoft does not publish the numbers.

Premium is the add-on your organisation buys per person, a [business plan](README.md#business-lizenz) in the sense of this dictionary. With it Copilot reaches your emails, files, meetings and chats on its own, through [Microsoft Graph](#microsoft-graph) and Work IQ ([work grounding](#work-grounding-und-web-grounding)). It includes [Researcher and Analyst](#researcher-und-analyst) and agents that work with your organisation's data.

Usage-based billing comes on top. Cowork, which carries out tasks for you, Code and Autopilot are billed by consumption in [Copilot Credits](#copilot-credits). According to Microsoft you need the Premium licence for them, and your admins must first set up a spending policy. Code and Autopilot are still previews. Separately, admins can switch on pay-as-you-go so that Basic users can use agents with work data. That is off by default.

[Enterprise Data Protection](#enterprise-data-protection) applies to all tiers as soon as you sign in with your work account.

If you work every day with your organisation's emails, minutes and reports, you need Premium. If you mostly draft, research and occasionally upload a file, Copilot Chat gets you a long way. If you build an agent, ask first which licence your users hold. An agent that is included for Premium users can cost credits for Basic users.

_Common misconception:_ “Copilot Chat is the free version, so it is not secure.” The tiers differ in access to work data and in features, not in data protection.

_In practice:_

> “Copilot can't find my emails from last week. It works for you, though.”
>
> “Look at the label under your name. Yours says Copilot Chat (Basic), mine says Premium. You have to open or upload the email, mine searches the mailbox by itself.”

### Copilot Credits

Copilot Credits are the unit in which Microsoft counts and bills the use of agents and other usage-based Copilot features. In [Copilot Studio](#copilot-studio) they were called “messages” until September 2025. Today the credit is the common currency, also for Cowork and other features that are billed by usage ([Copilot licences](#copilot-lizenzen)).

On the standard harness, Microsoft counts per activity. As of November 2026 the documented rates are:

| What the agent does | Credits |
|---|---|
| Classic answer from a scripted [topic](#topics) | 1 |
| [Generative answer](#generative-answers) | 2 |
| Agent action, such as a tool call or [trigger](#trigger) | 5 |
| Grounding in work data (tenant graph grounding) | 10 |
| [Agent flow](#agent-flows) actions, per 100 | 13 |

One request can use several rates at once. A generative answer from SharePoint knowledge costs 12 credits: 2 for the answer and 10 for the grounding. Prompt tools, document processing, reasoning models and voice have rates of their own. So when you design an agent, you also decide what it consumes. Microsoft offers an estimator for a rough calculation.

The most important rule is the licence inclusion. If a user with the paid Copilot licence talks to an agent in Copilot Chat, Teams or SharePoint, and the agent runs under that user's sign-in, these activities are not charged. Fair use limits apply. Three exceptions matter. First, users without the licence and agents on a website consume credits. Second, a run started by a trigger has no signed-in user, so it always consumes credits, whatever licences people hold. Third, the inclusion does not cover the Microsoft Copilot harness and computer use. On that harness credits are counted by tokens and tools, starting while you build ([harness in Copilot Studio](#harness-in-copilot-studio)).

An organisation gets credits as a monthly prepaid pack, through pay-as-you-go via an Azure subscription, or as a one-year pre-purchase. Unused credits from a monthly pack expire. If consumption reaches 125 percent of the prepaid capacity and no pay-as-you-go is set up, the agents in the affected [environment](#environments-und-solutions) are blocked. Admins can set a monthly limit per agent, a [rate limit](README.md#rate-limit) of your own organisation.

_Common misconception:_ “We have Copilot licences, so our agents cost nothing.” That holds for licensed users who chat with the agent in Copilot Chat, Teams or SharePoint. It does not hold for triggers, websites or colleagues without the licence.

_In practice:_

> “Our certificate agent is free for the team. Why does the version that reacts to incoming emails cost credits?”
>
> “Because nobody is signed in when a trigger starts it. Every run counts: 2 per generative step and 5 per action. Estimate the runs per month and agree a limit with the admins.”


---

License: content [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), code MIT. Microsoft, Microsoft 365, Copilot and Copilot Studio are trademarks of Microsoft Corporation. This extension is independent learning material and is not affiliated with Microsoft.
