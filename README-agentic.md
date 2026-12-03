<!-- This file is generated. Edit internal/templates/ or dictionary-en/ instead. -->

# AI Dictionary · TÜV AUSTRIA: Agentic AI in Depth extension

**Terms for people who build or run agents, from harness to evals.** An extension of the [AI Dictionary · TÜV AUSTRIA](README.md) provided by [dbrains academy](https://dbrains.academy). [Deutsche Fassung](README-agentic.de.md).

The main dictionary explains what an agent is and how to work with one. This extension goes one step further: it is for people who assemble, test and run agents themselves, in Copilot Studio, Claude, ChatGPT or automation tools. The terms come from the documentation of Anthropic, OpenAI and Microsoft and from the Dictionary of AI Coding.

As of: **December 2026**.

In the [graph view](https://hieblle.github.io/tuv-ai-dictionary/?ext=copilot_agentic) the chapters of the extension can be shown via the chapter list in the bottom right.

## Contents

<details>
<summary><strong>Chapter 1: Building Blocks</strong> (6 terms)</summary>

- [Harness](#harness)
- [Skill](#skill)
- [Context Engineering](#context-engineering)
- [MCP](#mcp)
- [Computer Use](#computer-use)
- [Sandbox](#sandbox)

</details>

<details>
<summary><strong>Chapter 2: Several Agents</strong> (4 terms)</summary>

- [Multi-Agent System](#multi-agent-system)
- [Subagent](#subagent)
- [Handoff](#handoff)
- [Agent Identity](#agent-identität)

</details>

<details>
<summary><strong>Chapter 3: Operation and Quality</strong> (4 terms)</summary>

- [Trace](#trace)
- [Evals](#evals)
- [Compaction](#compaction)
- [Rate Limit](#rate-limit)

</details>


## Chapter 1: Building Blocks

### Harness

A harness is the software around the language model that turns the model into an [agent](README.md#agent). The model itself can only read text and write text. Everything else an agent needs comes from the harness: the system prompt, the tools, the handling of context, the approvals and the loop that keeps the whole thing running.

Think of it as the relationship between a skilled employee and their workplace. The [language model](README.md#sprachmodell) is the employee who thinks and writes. The harness is the workplace: the job description ([system prompt](README.md#systemprompt)), access to programs and data ([tool use](README.md#tool-use)), the rule for when an action needs an [approval](README.md#freigabe) first, and the routine that decides after each step what happens next. The harness calls the model, carries out what the model proposes and shows the model the result. Then the cycle starts again until the task is done.

This explains why the same model performs differently in different products. Microsoft Copilot Chat, an agent from the Agent Builder and an agent from Copilot Studio can run on the same model and still behave differently, because the harness provides other tools, other instructions and other limits. If you want to improve an agent, you usually work on the harness, not the model: better instructions, more suitable tools, stricter approvals.

In [Copilot Studio](README.md#copilot-studio) the word appears in the product itself. As of December 2026, Microsoft names three harnesses. The standard harness follows the topics and rules you define and suits predictable, rule-based agents. The Microsoft Copilot harness, which older material still calls the GitHub Copilot harness, takes a goal, breaks it into steps and tries another route when a step fails. It works with files, supports [skills](#skill) and memory and runs each task in a [sandbox](#sandbox). The Customer Conversation harness is built for customer conversations over chat and phone. The choice decides which features you get and how usage is billed, and an agent built on the Microsoft Copilot harness cannot be moved back to the standard harness. The details are under [Harness in Copilot Studio](README.md#harness-in-copilot-studio). You choose the model separately.

What happens to a long conversation is also the harness's job. Whether old messages are summarised ([compaction](#compaction)) or simply dropped is decided by the harness, not by the model.

_Common misconception:_ When an agent performs poorly, the model is rarely the reason. Usually the harness lacks the right tools or clear instructions.

_In practice:_

> “Copilot Studio offers several harnesses for my new agent. What is that?”
>
> “The basic setup around the model: tools, rules, the loop. For a lookup agent with clear rules the standard harness is enough. The Microsoft Copilot harness is for long, multi-step tasks, and there even testing can use up Copilot Credits.”

### Skill

A skill is a packaged set of instructions that an [agent](README.md#agent) loads when needed: a sequence of steps, examples, rules, often templates or small helper programs too. A skill called “write audit finding”, for example, contains the structure of a finding, the severity scale, two good sample findings and the rule that a major nonconformity needs the lead auditor's [approval](README.md#freigabe).

The difference from a [prompt template](README.md#prompt-vorlage) is timing. A prompt template is a static text that you copy and paste yourself. A skill sits in a library, and the agent decides on its own when it needs it: if it recognises that you want a finding written up, it loads the skill and works from it. The difference from a tool ([tool use](README.md#tool-use)) is the kind of thing it is: a tool gives access to a system, such as SharePoint or the CRM. A skill tells the agent how to do a specific task correctly. Tools are the hands, skills are the knowledge of how to use them.

The format was introduced by Anthropic and is now an open specification that Microsoft uses too. In Copilot Studio, skills exist for agents on the Microsoft Copilot harness and the Customer Conversation harness (as of December 2026, see [Harness in Copilot Studio](README.md#harness-in-copilot-studio)). A skill has a name, a description and instructions in Markdown. You write it from blank, let AI generate it or upload a file. The agent activates it when a request matches the description. For rules that must apply every time, this harness also has hooks: a hook runs a workflow at a fixed point, for example before every tool call.

Agents on the standard harness have no skills of this kind. There you write the know-how into the [instructions](README.md#instructions), build fixed sequences as [topics](README.md#topics) and save recurring transformations in the [Prompt Tool](README.md#prompt-tool). In the [Agent Builder](README.md#agent-builder), instructions and knowledge sources play this role.

Skills are written by whoever knows the task best, not by IT. The auditor who has written findings for years describes the process, attaches two successful examples and tests with a real case. A skill needs an owner who maintains it. If the template changes, the skill has to follow, otherwise the agent produces the old format for months.

_Common misconception:_ A skill does not make the agent smarter. It only gives it the knowledge that until now existed only in colleagues' heads.

_In practice:_

> “I explain to the agent every single time how our audit findings are structured.”
>
> “On the Microsoft Copilot harness, put that in a skill: structure, two examples, the severity rule. On the standard harness, write it into the instructions.”

### Context Engineering

Context engineering means deliberately controlling which information the AI gets for a task: which documents, which requirements, which examples, which history. [Prompt engineering](README.md#prompt-engineering) is about how you word your request. Context engineering is about everything that sits around it in the [context](README.md#kontext).

The term arose because the limits of the prompt became visible. For a short question, one good sentence is enough. For a task like “Create the quarterly report for the laboratory”, it is not the wording that decides but the material: the right figures, the report template from last quarter, and the note that two figures are confidential. If that is missing, the best prompt cannot save it. If it is there, a plain instruction is enough.

In everyday work, context engineering mostly means selecting. Not uploading everything there is, but what counts for the task. A [context window](README.md#kontextfenster) is limited, and too much material leads to [context loss](README.md#kontextverlust): the AI then overlooks exactly the paragraph that matters. Good practice is to trim material, leave out what is outdated and put important requirements at the beginning or the end. In Microsoft Copilot Chat, you control the context by attaching or referencing the specific files and emails instead of letting Copilot search through everything.

With agents, context engineering becomes the main job. An [agent](README.md#agent) works over many steps, and at every step it is decided what it currently sees. In Copilot Studio the parts have names: the [instructions](README.md#instructions), the [knowledge](README.md#knowledge) sources searched via [RAG](README.md#rag), the [tools](README.md#tools), on the newer harness also [skills](#skill), and the conversation so far. The agent chooses sources and tools by their names and descriptions. “Audit checklist 2026: the questions we ask per ISO 9001 clause” gets found, “Checklist” does not. Writing these descriptions well is context engineering too. In long conversations the agent only sees the recent part of the history (see [compaction](#compaction)), so lasting rules belong in the instructions.

For you as a user, the rule is simple: before you polish the prompt, check whether the AI has the material a person would need for the task. That is usually where the problem lies.

_Common misconception:_ Many people believe a poor answer is down to the wrong wording in the prompt. More often, the right material is simply missing from the context, or it is surrounded by too much that does not matter.

_In practice:_

> “I have reworded the prompt for the summary of the inspection report five times now, and the result stays superficial.”
>
> “Leave the prompt alone and look at the context. Attach the report, the checklist it was written against and the customer's email with their questions. That is context engineering, and it does more than any wording.”

### MCP

MCP stands for Model Context Protocol. It is an open standard that defines how an AI system connects to tools and data sources. Think of it like USB: one plug that fits many devices. The standard was published by Anthropic in 2024 and is now supported by Microsoft and other vendors.

Before MCP, the problem was variety. Every AI product needed its own connection to every target system. With MCP, the provider of a system sets up one MCP server, and any AI that speaks the standard can use it. The server describes which tools it offers, such as “search ticket”, “read ticket” or “create ticket”, and what information each one needs. The [agent](README.md#agent) reads this description and then knows how to phrase the call ([tool use](README.md#tool-use)).

In a Microsoft workplace you meet MCP mainly when you build agents. In Copilot Studio an MCP server is one of the types of [tools](README.md#tools): you add a tool, choose Model Context Protocol and connect an existing server through a wizard. From then on, every tool the server publishes is available to your agent, and changes on the server show up automatically. As of December 2026 this requires [generative orchestration](README.md#generative-orchestration), and Copilot Studio supports the tools and resources of a server. The details are under [MCP in Copilot Studio](README.md#mcp-in-copilot-studio). As a user in Copilot Chat or Teams you do not see MCP at all.

An example: your IT department runs an MCP server for the ticketing system. A colleague adds it to the help desk agent in Copilot Studio. You ask the agent in Teams: “Which open tickets from the purchasing department are older than two weeks?” The agent fetches the list through the server and summarises it.

Connection brings responsibility. An MCP server gives the agent access to data, sometimes with write permissions. Microsoft's advice is to connect only servers you trust: look at the tools the server exposes, know who operates it and review it regularly, because the operator can change the tools. A server from an unknown source can lead to [data leakage](README.md#datenabfluss) or smuggle in hidden instructions. Which servers are allowed should be set by IT as [guardrails](README.md#guardrails), not by each maker.

_Common misconception:_ MCP is not a product and not an AI. Whether an agent works well with the connected system depends on the model, its instructions and the descriptions of the tools.

_In practice:_

> “In Copilot Studio there is a tool type called Model Context Protocol. Do I need that for our ticketing system?”
>
> “If IT runs an MCP server for it, yes. You connect the server once and the agent gets all its tools. Check first which of them can change data.”

### Computer Use

Computer use means that an [agent](README.md#agent) operates websites and programs the way a person would: it sees the screen, clicks buttons, types into fields and reads what appears afterwards.

The mechanism runs in a loop of seeing and acting. The agent takes a screenshot, works out what the next sensible step is, and carries it out, for example “click on Sign in” or “type the certificate number into the search field”. Then it looks again and checks whether what it expected has happened. Technically, this is a special form of [tool use](README.md#tool-use) in which mouse, keyboard and screen are the tools.

The big advantage is with systems that have no technical interface. Many organisations have old programs, a supplier portal or a government website that can only be operated through the user interface. Examples: downloading delivery notes from a portal, transferring readings from a legacy laboratory system into Excel, filling in a web form with data from an inspection report.

In Copilot Studio, computer use is a tool you add to an agent. As of December 2026 it is available on the standard harness and planned for the Microsoft Copilot harness. You describe the task in plain language, and the tool carries it out with a virtual mouse and keyboard on a Windows machine that has been set up for it, not in your own browser. It works with websites and desktop apps, and its steps are billed in [Copilot Credits](README.md#copilot-credits). The setup is described under [Computer Use in Copilot Studio](README.md#computer-use-in-copilot-studio).

The risks are greater than with a chat. The agent operates real systems. If it clicks wrong, it has ordered, deleted or sent something. It also reads everything on the screen, including hidden instructions on a third-party website, which makes it vulnerable to [prompt injection](README.md#prompt-injection). So the rule is: give it a dedicated machine and an account with minimal rights, limit it to the websites and apps it needs, keep passwords in the tool's credential store and never in the instructions, and protect critical actions with an [approval](README.md#freigabe) step. Watch the first runs before you leave the agent unsupervised. Computer use is also slow and can break off when a website behaves differently than expected.

_Common misconception:_ Computer use is not a macro. A desktop flow in [Power Automate](README.md#power-automate) repeats the same recorded clicks. Computer use decides anew at each step based on what it sees.

_In practice:_

> “Our supplier portal has no technical interface. Could an agent fetch the delivery notes for us?”
>
> “Yes, with the computer use tool in Copilot Studio. But give it its own machine and a separate account with read-only rights, restrict it to the portal's address and watch the first run.”

### Sandbox

A sandbox is a sealed-off area in which an [agent](README.md#agent) can work without reaching real systems. It gets test data instead of customer data, restricted permissions instead of your permissions, and no access to production systems such as the real SharePoint, the CRM or the mail server.

The name comes from the children's sandpit: what happens in there stays in there. If the agent makes a mistake, deletes the wrong folder or sends an email to everyone, it hits copies, test addresses or an empty account. That is exactly where you try out new things.

An example: the certification office wants an agent that sorts incoming applications from the inbox and files them in the right customer folder. Instead of running it on the real data right away, IT provides a separate environment in Copilot Studio, a test SharePoint site with twenty made-up applications and a test mailbox. The agent runs there for two weeks. If it files documents in the wrong place or mixes up names, you see it without any real customer being affected. Only after that does it get access to the real system, initially with read permissions only.

In the Microsoft world, sandboxes exist on several levels. Power Platform has an environment type that is actually called Sandbox: a non-production environment for development and testing that can be copied and reset. Agents from Copilot Studio are ideally built there and only then moved to production (see [Environments und Solutions](README.md#environments-und-solutions)). The Microsoft Copilot harness runs each task in a sandbox of its own, a sealed container in which the agent edits files and runs code (as of December 2026). And [computer use](#computer-use) runs on a dedicated machine, not on your PC. The principle is always the same: separate data, separate permissions, separate effects.

The sandbox is the natural first step before the [level of autonomy](README.md#autonomiegrad) increases. Whatever works reliably in the sandbox may gradually move on to real data, preferably read-only at first and with [approval](README.md#freigabe) for anything that writes. That makes a sandbox one of the basic [guardrails](README.md#guardrails).

_Common misconception:_ The test panel in Copilot Studio is not a sandbox. A tool that the agent calls during a test really runs, so a test email is really sent and a test entry is really written. Only a separate environment with test data and test connections seals the agent off.

_In practice:_

> “Can't we just test the invoice agent on the real SharePoint library? Then we see straight away whether it works.”
>
> “Better in the test environment, on a test site with copies of ten old invoices. If it files something wrong there, it costs nothing. In the real library we would search for weeks.”

## Chapter 2: Several Agents

### Multi-Agent System <a id="multi-agent-system"></a>

German: *Multi-Agent-System*

A multi-agent system consists of several [agents](README.md#agent) that share a task. One coordinates, the others take on subtasks such as researching, writing or checking.

The orchestrator is the agent that receives the task, breaks it into parts, hands those parts out and assembles the results at the end. A [subagent](#subagent) is an agent that completes one such part and reports its result back to the orchestrator. Each subagent has its own instructions, often its own tools and its own [context](README.md#kontext). The orchestrator does not see every intermediate step, only the report.

An example: “Prepare the briefing for the surveillance audit at Huber Maschinenbau.” The orchestrator sends one subagent into SharePoint for the last audit reports and open findings, a second into the CRM for contacts and complaints, a third to check what has changed in the standard since the last audit. A fourth writes the briefing from the three reports, and a fifth checks it for gaps and contradictions. Research features such as [Deep Research](README.md#deep-research) often work this way internally.

Splitting the work helps for two reasons. First, each agent stays focused on its own job instead of managing one huge task in a single [context window](README.md#kontextfenster), where important details get lost. Second, a main agent with fewer options chooses more reliably. Microsoft's rule of thumb for Copilot Studio: once an agent has more than about 30 to 40 tools, topics and other agents to choose from, it starts picking the wrong one more often.

In Copilot Studio you build such a system on the Agents page of your agent. A child agent lives inside your agent and bundles one area with its own instructions, knowledge and tools. A connected agent is a standalone agent that your agent passes tasks to ([Child Agents und Connected Agents](README.md#child-agents-und-connected-agents)).

It gets messy when nobody can trace who decided what. A subagent can make a mistake that the orchestrator adopts unchecked and the writer spells out in full. Then the wrong date sits in the finished briefing. Check in the [activity map](README.md#test-panel-und-activity-map) which agent was called for what, and spot-check the final output. More agents also mean slower answers and more to test and govern, often without a better result if the task cannot really be split.

_Common misconception:_ Several agents are not automatically smarter than one. They make sense when a task can be cleanly broken into parts that can be worked on independently.

_In practice:_

> “Our certification agent now has over forty tools and keeps picking the wrong one.”
>
> “Then turn it into a multi-agent system. One child agent for scheduling, one for questions about standards, one for report drafts. The main agent only decides who gets the request.”

### Subagent

A subagent is an [agent](README.md#agent) that another agent starts to handle a subtask. The main agent describes the job, the subagent carries it out in its own [context window](README.md#kontextfenster) and hands back a report at the end. The main agent does not see what happens in between.

The separate context is the heart of it. Imagine asking a colleague to pull the expiry dates out of 40 calibration certificates. She reads all 40 certificates, and you get a table with 40 rows. A subagent works the same way: the long documents, the many search results and the intermediate steps stay with it, and only the result reaches the main agent. That keeps the main agent's context clean, so the overall goal does not drown in detail.

The second benefit is order. Each subagent has only the instructions, the knowledge and the tools for its own area. The main agent then chooses between a few clearly described specialists instead of dozens of tools. This is the division of labour in a [multi-agent system](#multi-agent-system). Unlike a full [handoff](#handoff), the main agent stays in control. The subagent does not take over, it delivers.

That is exactly where the risks come from. The main agent sees only the summary and cannot tell whether the subagent was thorough or stopped halfway. A mistake in the report travels on: the subagent misreads a date, the main agent adopts it, and it ends up in the finished document. So state the job precisely, ask for a clear return format (“table with certificate, expiry date, page”) and spot-check important figures in the [trace](#trace).

Microsoft uses subagent as the general word. In Copilot Studio the built-in form is called a child agent: a lightweight agent inside your main agent. By default it receives its task from the main agent in natural language and returns a summary of what it did. If you need more control, you define fixed inputs and outputs. The standalone variant is the connected agent, which has its own settings and can be published separately ([Child Agents und Connected Agents](README.md#child-agents-und-connected-agents)). One documented limit as of December 2026: source citations are not always kept when a result is passed back to the calling agent.

_Common misconception:_ A subagent is not a second model with more knowledge. It usually runs on the same model as the main agent and knows only what its brief and its own sources contain.

_In practice:_

> “The main agent gave the question to the child agent for standards. Why does the answer have no sources?”
>
> “Because only the summary comes back, and citations can get lost on the way. Open the activity map and look at what the child agent actually searched.”

### Handoff

A handoff is the moment when an [agent](README.md#agent) passes on a task or a conversation: to a specialised agent, or to a person when the agent is stuck or is not allowed to decide. The existing [context](README.md#kontext) goes with it: what the person wanted, what has already been settled and what is still open.

A handoff to a person is often called escalation. A service agent answers questions about invoices, recognises a complaint and passes the conversation to a colleague. Done well, the colleague sees the history and a short summary and does not have to start from scratch. Done badly, the customer explains their issue for the third time.

In Copilot Studio, agents on the standard harness have a system topic called Escalate (see [Topics](README.md#topics)). The agent goes there when someone asks for a person or when it cannot work out what the user wants. Out of the box it only sends a short message, which you can edit to name a contact or link to a ticket form. For a real transfer you add a Transfer conversation node, which passes the whole conversation, its variables and an optional private message to an engagement hub such as Dynamics 365 Customer Service, where a person carries on. The Customer Conversation harness gives each of its sub-agents an escalation path of its own (as of December 2026). Most internal agents in Teams have no such hub behind them. There a handoff means that the agent says who to turn to, or uses a tool to send its summary to the responsible team.

When one agent hands over to another, control moves in the pure form: the new agent continues the conversation and the old one is out. In a [multi-agent system](#multi-agent-system) with an orchestrator, the main agent keeps control and collects the results. Copilot Studio works the second way: your agent passes a task to a child agent or connected agent and carries on once it is done ([Child Agents und Connected Agents](README.md#child-agents-und-connected-agents)).

A handoff is different from an [approval](README.md#freigabe). With an approval, the agent asks you briefly and then carries on by itself. With a handoff, it gives the task away. Both are forms of [human-in-the-loop](README.md#human-in-the-loop). And decide who takes over when nobody happens to be there.

_Common misconception:_ A handoff is not a failure of the agent. An agent that hands over at the right moment is better than one that answers every question itself.

_In practice:_

> “The service agent pushed the conversation to me, but all I can see is the customer's last message.”
>
> “Then the handoff is missing its context. The Transfer conversation node can pass on the whole conversation and a private note for you.”

### Agent Identity <a id="agent-identität"></a>

German: *Agent-Identität*

Agent identity answers the question of whose permissions an [agent](README.md#agent) acts with: your user account, the account of the person who built it, or an identity of its own. This determines which files the agent may read, which emails it may send and which systems it may change.

In the simplest form the agent works with your account and sees exactly what you see. Agents from the [Agent Builder](README.md#agent-builder) work this way, and so do tools in Copilot Studio that are set to end user credentials. The agent cannot do more than you can, and whatever it does runs under your name.

It gets harder when an agent runs with its maker's account, in Copilot Studio called maker-provided credentials. Every user then gets what the maker may open, even if they would have no access themselves. A policy agent built by a colleague in HR may then reveal individual salaries to anyone who asks. This is a common cause of [data leakage](README.md#datenabfluss) inside an organisation. Runs started by an [event trigger](README.md#event-trigger) always use the maker's credentials, as of December 2026 (see [Authentication](README.md#authentication)).

That is why agents increasingly get an identity of their own, at Microsoft the Microsoft Entra Agent ID. Copilot Studio creates one automatically for every new agent: an entry in the directory with the maker as sponsor, so that IT can see each agent, apply access rules to it and block it. An Agent ID alone does not change whose credentials the tools use. That takes the next step, which Microsoft is testing in a preview programme as of December 2026: an agent account with its own mailbox and its own access rights. Microsoft Agent 365 is the matching admin view: a registry of all agents with owner, usage and risks.

An identity of its own comes with duties. Someone has to be responsible for the agent, its permissions belong in the regular access reviews, and when the agent is switched off or the owner leaves, the rights must be revoked or transferred.

For every agent you use or build, ask whose permissions it runs with. The answer decides what it can see and who is responsible when something goes wrong.

_Common misconception:_ An agent with its own identity does not automatically have more rights. Ideally it has fewer, but exactly the right ones, and everyone knows which.

_In practice:_

> “Our policy agent showed a colleague the draft of the new bonus scheme. That sits in a folder only HR can access.”
>
> “Then a tool runs with the maker's credentials, or the file was uploaded as a copy. Use SharePoint as the knowledge source and end user credentials, so everyone only gets what they may open themselves.”

## Chapter 3: Operation and Quality

### Trace

A trace is the record of the steps an [agent](README.md#agent) took on the way to its result: which tools it called with which inputs, what came back, how it judged that and what it did next. In a chat you check an answer. With an agent, the trace lets you also check the path that led there.

As a user you usually see only the sources under an answer. The full trace is for the person who builds the agent. In Copilot Studio it is called the activity map. While you test an agent on the standard harness, the map shows the plan step by step: which knowledge source the agent searched and with which query, which tool it called with which inputs, how long each step took and where an error occurred. Past runs are on the Activity page, including runs started by a trigger. By default you see only your own conversations there. On the Microsoft Copilot harness the same view is called activity trace (as of December 2026). More under [Test Panel und Activity Map](README.md#test-panel-und-activity-map).

The trace helps you in three situations. First, when checking a result: did the agent read the current price list or a version from two years ago? With [tool use](README.md#tool-use), the trace states exactly which source was used. Second, when finding faults: if an agent regularly returns wrong figures, the trace shows whether it picks the wrong source, misreads the right one, or reads correctly and calculates wrongly. Third, for security: during a [prompt injection](README.md#prompt-injection), the agent suddenly does something that was not part of the task, such as sending an email to an outside address. In the trace that step stands out, in the final result it often does not.

For organisations, the trace is also part of AI governance. Anyone who later has to explain why an agent sent a reminder or rejected an application needs the record. For high-risk uses, the [EU AI Act](README.md#eu-ai-act) as a rule requires automatic logging. Have it checked whether that applies to your case. Also clarify how long traces are kept and who may view them, because they often contain the same confidential data as the task itself.

You do not have to read every trace, but when a result surprises you, look there first.

_Common misconception:_ A trace shows what the agent did, not whether it was right. Checking is still your job.

_In practice:_

> “The agent says the calibration certificate is valid until March. Where did it get that from?”
>
> “Open the activity map for that answer. The knowledge step shows the search query and the file it used. If it is last year's list, you know where the error comes from.”

### Evals

Evals (short for evaluations) are systematic tests for an [agent](README.md#agent) or a prompt. You put together a fixed set of example tasks, define what a good answer looks like and let the agent work through all of them. The result is a number: how many of the 50 test cases did it get right? You repeat this run before and after every change.

Without evals, quality checking comes down to a feeling: “I tried it three times and it worked.” Because of [non-determinism](README.md#nicht-determinismus), that is not enough. The same task can turn out differently on the fourth attempt, and three tries say little about 500 real requests a month. A test set of 30 to 100 typical cases, including difficult ones and edge cases, shows this more clearly.

An example: an agent answers questions about the audit checklist. The test set contains 40 questions from auditors, each with the correct answer from the checklist. Plus five questions the checklist does not answer, where the agent should say it does not know instead of guessing ([hallucination](README.md#halluzination)). After every change to the instructions or knowledge sources, the test set runs again. If the pass rate drops, the change did harm, even if it felt good when you tried it out.

The grading is done either by a person who reviews the answers or by a second model that checks against criteria. The second option is faster but needs human spot checks.

In Copilot Studio this is the Evaluation page of your agent (see [Agent Evaluations](README.md#agent-evaluations)). A test set holds up to 100 test cases. You write them yourself, import them from a spreadsheet or have them generated from the agent's knowledge. Then you choose test methods: “General quality” lets a model grade relevance, grounding and completeness and “Compare meaning” checks against your expected answer. One documented pitfall: General quality can mark a justified “I do not know” as a weakness. For such cases Microsoft recommends the Classification method with your own criteria. On the Microsoft Copilot harness, evaluation is in preview as of December 2026.

When [iterating](README.md#iterieren) on an agent, they show whether a change is really an improvement. The test set is ideally built by the people who know the task: collect real cases, record the correct answers and maintain the set when the checklist changes.

_Common misconception:_ Evals are not a one-off acceptance test. They run again with every change, otherwise nobody notices when the agent slowly gets worse.

_In practice:_

> “We rewrote the instructions for the checklist agent. It feels better.”
>
> “Run the test set on the Evaluation page before you publish. Last time a change felt good too, and the pass rate dropped from 90 to 70 percent.”

### Compaction

Compaction means that the [harness](#harness) summarises an agent's history so far when the [context window](README.md#kontextfenster) fills up. The [agent](README.md#agent) then continues with the short version instead of the full history. This often happens in the middle of a task and without you triggering it.

The reason: an agent runs longer than a chat. Every tool call, every file it reads and every intermediate result ends up in the context. In a task with 40 steps, the window eventually fills up. Instead of stopping, the harness has the model summarise the history: what the task was, what is done, what is still open. The summary replaces the old history and there is room again. The term comes from coding agents, whose runs can last for hours.

Not every harness summarises. Some simply cut. For Copilot Studio, Microsoft documents this second way as of December 2026: an agent on the Microsoft Copilot harness keeps the last 100 messages of a conversation and drops the oldest. An agent on the standard harness with [generative orchestration](README.md#generative-orchestration) sees only the recent part of the conversation, and Microsoft gives no figure for how much. For you the effect is the same as with compaction, only harder: what was cut is not shortened but gone.

In both cases details get lost. A rule from your second message, such as “all amounts in euros without decimals”, may no longer be there. You know the symptom from [context loss](README.md#kontextverlust): the agent suddenly changes the format, switches the form of address, asks a question that was answered long ago or starts a finished step again. The tricky part: you still see the full conversation on your screen, even though the agent only knows part of it.

What you do about it: put important rules where they survive. In Copilot Studio that is the agent's [instructions](README.md#instructions), which apply to every turn, or a knowledge source the agent can read again, not a message in the chat. An agent with [memory](README.md#memory) can also keep facts beyond one conversation. Cut large tasks into smaller runs, each with a fresh conversation and a clear goal. And after a long run, check the result against the rules from the beginning.

_Common misconception:_ Compaction is not a bug but a workaround so the agent can keep working at all. The problem is not that it happens, but that the rules only lived in the history.

_In practice:_

> “The agent listed the first twenty invoices neatly in euros, and from the twenty-first it suddenly used cents and switched to English.”
>
> “The start of the conversation was compacted or cut, and your format rule went with it. Put the format in the agent's instructions, not in the chat.”

### Rate Limit

A rate limit is an upper limit on how much of an AI service you may use in a given period: messages per day, [tokens](README.md#token) per minute or credits per month. When you reach it, you get a message such as “try again later”.

What gets counted differs from product to product. In Microsoft Copilot Chat, some features are subject to fair use limits that depend on your licence (see [Copilot-Lizenzen](README.md#copilot-lizenzen)). For agents from Copilot Studio there are three kinds of limits, as of December 2026. Quotas cap the requests per minute and per hour in an environment. When one is reached, the user sees a failure notice. Capacity is the amount of [Copilot Credits](README.md#copilot-credits) your organisation has bought. If it is used up and no pay-as-you-go billing is set up, the agents of that environment are blocked and users read: “This agent is currently unavailable. It has reached its usage limit.” An admin can also set a monthly limit for a single agent. And runtime limits on the Microsoft Copilot harness stop a single turn after 90 minutes or 200 tool calls.

An [agent](README.md#agent) does not make one request but many: every step of its loop is a separate call to the model, and every file it reads counts as input. A task that feels like a single question to you can consist of 30 or 50 requests behind the scenes. A [multi-agent system](#multi-agent-system) multiplies that again. This is why agents hit a limit you never noticed in the chat.

You notice a limit when the agent stops in the middle of a task, shows an error message or does not answer at all. Check what was completed before you restart the run, otherwise the agent repeats the first steps.

What you can do: combine several small questions into one task instead of sending the agent off ten separate times. Give it the right files directly instead of letting it search, because every search costs requests. And before you publish an agent, agree with your admin on a credit limit. If a team regularly hits limits, that is a signal that capacity or licences no longer match how you work.

_Common misconception:_ A rate limit says nothing about the quality of the model. It is a volume rule set by the provider or by your own admin, not a weakness of the AI.

_In practice:_

> “Our agent in Teams only says it is currently unavailable and has reached its usage limit. Yesterday it worked fine.”
>
> “Then the Copilot Credits of the environment are used up, or the agent has hit its monthly limit. Ask the admin to look at the capacity in the Power Platform admin centre.”


---

License: content [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), code MIT.
