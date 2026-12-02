<!-- This file is generated. Edit internal/templates/ or dictionary-en/ instead. -->

# AI Dictionary · TÜV AUSTRIA: Agentic AI in Depth extension

**Terms for people who build or run agents, from harness to evals.** An extension of the [AI Dictionary · TÜV AUSTRIA](README.md) provided by [dbrains academy](https://dbrains.academy). [Deutsche Fassung](README-agentic.de.md).

The main dictionary explains what an agent is and how to work with one. This extension goes one step further: it is for people who assemble, test and run agents themselves, in Copilot Studio, Claude, ChatGPT or automation tools. The terms come from the documentation of Anthropic, OpenAI and Microsoft and from the Dictionary of AI Coding.

As of: **November 2026**.

In the [graph view](https://hieblle.github.io/tuv-ai-dictionary/?ext=agentic) the chapters of the extension can be shown via the chapter list in the bottom right.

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

This explains why the same model performs differently in different products. Claude in a chat, Claude in an agent tool and a Copilot agent can run on the same model and still behave differently, because the harness provides other tools, other instructions and other limits. If you want to improve an agent, you usually work on the harness, not the model: better instructions, more suitable tools, stricter approvals.

You increasingly meet the term directly in the interface. In Copilot Studio you pick a harness when you create an agent, for example one for customer conversations or a general one (as of October 2026). That choice sets the basic equipment your agent gets before you add your own instructions and knowledge sources. The model behind it stays the same. [Compaction](#compaction), the summarising of the history when the context window fills up, is also done by the harness and not by the model.

_Common misconception:_ When an agent performs poorly, the model is rarely the reason. Usually the harness lacks the right tools or clear instructions.

_In practice:_

> “Copilot Studio wants me to choose a harness. What is that?”
>
> “The basic setup around the model: tools, rules, approvals. You are choosing what kind of workplace your agent gets. The model is the same in all of them.”

### Skill

A skill is a packaged set of instructions that an [agent](README.md#agent) loads when needed: a sequence of steps, examples, rules, often templates or small helper programs too. A skill called “create quote in company template”, for example, contains the template, the pricing logic, three good sample quotes and the rule that discounts above ten percent need [approval](README.md#freigabe).

The difference from a [prompt template](README.md#prompt-vorlage) is timing. A prompt template is a static text that you copy and paste yourself. A skill sits in a library, and the agent decides on its own when it needs it: if it recognises that you want a quote, it loads the skill and works from it. You do not need to know it exists. The difference from a tool ([tool use](README.md#tool-use)) is the kind of thing it is: a tool gives access to a system, such as SharePoint or the CRM. A skill tells the agent how to use that access to do a specific task correctly. Tools are the hands, skills are the knowledge of how to use them.

In everyday work you will meet skills in Claude, where you create them as files or activate ready-made ones from a catalogue, for example for Excel analyses or presentations. In Microsoft 365 Copilot, instructions and knowledge sources in the [Agent Builder](README.md#agent-builder) play a similar role, and ChatGPT knows the principle through Custom GPTs. The idea is the same everywhere: write down once how something is done at your company instead of explaining it afresh in every chat.

Skills are built by whoever knows the task best, not by IT. The sales colleague who has written quotes for years describes the process, attaches the template and two successful examples and tests it with a real case. Sharing happens in the team through a shared folder, a library in the product or the admin who approves the skill company-wide. Important: a skill needs an owner who maintains it. If the company template changes, the skill has to follow, otherwise the agent produces quotes in the old format for months.

_Common misconception:_ A skill does not make the agent smarter. It only gives it the knowledge that until now existed only in colleagues’ heads.

_In practice:_

> “I explain to the agent every single time how our quotes are structured. It’s annoying.”
>
> “Put that in a skill: template, two examples, the discount rule. Then it loads it by itself as soon as someone wants a quote, and the whole team can use it.”

### Context Engineering

Context engineering means deliberately controlling which information the AI gets for a task: which documents, which requirements, which examples, which history. [Prompt engineering](README.md#prompt-engineering) is about how you word your request. Context engineering is about everything that sits around it in the [context](README.md#kontext).

The term arose because the limits of the prompt became visible. For a short question, one good sentence is enough. For a task like “Create the quarterly report for sales”, it is not the wording that decides but the material: the right figures, the report template from last quarter, the list of customers the boss wants to see, and the note that two figures are confidential. If that is missing, the best prompt cannot save it. If it is there, a plain instruction is enough.

In everyday work, context engineering mostly means selecting. Not uploading everything there is, but what counts for the task. A [context window](README.md#kontextfenster) is limited, and too much material leads to [context loss](README.md#kontextverlust): the AI then overlooks exactly the paragraph that matters. Good practice is to trim material, leave out what is outdated and put important requirements at the beginning or the end. In Microsoft 365 Copilot, you control the context by attaching specific files and emails instead of letting Copilot search through everything.

With agents, context engineering becomes the main job. An [agent](README.md#agent) works over many steps, and at every step it is decided what it currently sees: the [system prompt](README.md#systemprompt), the relevant [skills](#skill), search results from company knowledge via [RAG](README.md#rag), the history so far. Whoever builds an agent spends more time getting this assembly right than on the prompt itself.

For you as a user, the rule is simple: before you polish the prompt, check whether the AI has the material a person would need for the task. That is usually where the problem lies.

_Common misconception:_ Many people believe a poor answer is down to the wrong wording in the prompt. More often, the right material is simply missing from the context, or it is surrounded by too much that does not matter.

_In practice:_

> “I have reworded the prompt for the proposal summary five times now, and the result stays superficial.”
>
> “Leave the prompt alone and look at the context. Attach the proposal as a PDF, plus our price list and the customer's email with their requirements. That is context engineering, and it does more than any wording.”

### MCP

MCP stands for Model Context Protocol. It is an open standard that defines how an AI system connects to tools and data sources. Think of it like USB: one plug that fits many devices.

Before MCP, the problem was variety. Every AI product needed its own connection to every target system. SharePoint to Copilot, SharePoint to Claude, SharePoint to ChatGPT, each one built differently. With MCP, the provider of a system sets up one MCP server, and any AI that speaks the standard can use it. The server describes which tools it offers, such as “search file”, “read file” or “create ticket”, and what information each one needs. The AI reads this description and then knows how to phrase the call. The principle behind this is [tool use](README.md#tool-use).

As an employee, you will meet MCP in the settings. In Claude these connections are called [connectors](README.md#connector), in ChatGPT apps or connectors, and in Microsoft 365 Copilot you will find them under connectors or plugins. Behind them there is often an MCP server. You see a list such as “SharePoint”, “Jira”, “Salesforce” or “company wiki”, switch on what you need, and from that moment the AI can read or write there.

An example from administration: your IT department provides an MCP server for the ticketing system. You activate it in Claude or Copilot and ask: “Which open tickets from the purchasing department are older than two weeks?” The AI fetches the ticket list through the server and summarises it. Without MCP you would have to export the list and upload it.

Connection brings responsibility. An MCP server gives the AI access to data, sometimes with write permissions. Which servers are approved and with which permissions should be set by IT as [guardrails](README.md#guardrails), not by each individual. A server from an unknown source can lead to [data leakage](README.md#datenabfluss) or smuggle in hidden instructions. So the rule is: only use connectors your company has approved, and the first time you use one, check what the AI actually reads.

_Common misconception:_ MCP is not a product and not an AI. It is only the plug. Whether an agent works well with the connected system depends on the model, its instructions and its [skills](#skill).

_In practice:_

> “There is now a connector for our CRM in the Claude settings. What is that?”
>
> “That is an MCP server that IT has approved. If you switch it on, Claude can look things up directly in the CRM instead of you uploading exports.”

### Computer Use

Computer use means that an [agent](README.md#agent) operates websites and programs the way a person would: it sees the screen, clicks buttons, types into fields and reads what appears afterwards.

The mechanism runs in a loop of seeing and acting. The agent takes a screenshot or reads the structure of the page, works out what the next sensible step is, and carries it out, for example “click on Sign in” or “type the invoice number into the search field”. Then it looks again and checks whether what it expected has happened. This repeats until the task is done. Technically, this is a special form of [tool use](README.md#tool-use) in which mouse, keyboard and screen are the tools. If only websites are involved, people also speak of a browser agent (browser use). In ChatGPT the feature was first called Operator and is now part of ChatGPT Agent.

The big advantage is with systems that have no technical interface. Many companies have old programs, a supplier portal or a government website that can only be operated through the user interface. An agent with computer use needs no technical integration for these, it uses the same interface you do. Examples: downloading delivery notes from a portal, transferring data from a legacy system into Excel, comparing prices on five retailer sites. ChatGPT Agent, Claude and Copilot offer such features to varying depths.

The risks are greater than with a chat. The agent operates real systems with your permissions. If it clicks wrong, it has ordered, deleted or sent something. On top of that, it reads everything that appears on the screen, including hidden instructions on a third-party website. That makes it vulnerable to [prompt injection](README.md#prompt-injection). So the rule is: run computer use only with restricted accounts or in a [sandbox](#sandbox), enter passwords and payment details yourself, and protect critical actions with an [approval](README.md#freigabe) step. Watch the first runs on screen before you leave the agent with a task unsupervised. Agents with computer use are also slow, and they break off when a website behaves differently than expected, for example because of a pop-up or a bot check.

_Common misconception:_ Computer use is not a macro that repeats the same clicks every time. The agent decides anew at each step based on what it sees. That makes it more flexible, but also less predictable.

_In practice:_

> “Our supplier portal has no technical interface. Could an agent fetch the delivery notes for us?”
>
> “Yes, with computer use an agent operates the portal through the user interface like you do. But set up a separate account for it with read-only rights and watch the first run.”

### Sandbox

A sandbox is a sealed-off area in which an [agent](README.md#agent) can work without reaching real systems. It gets test data instead of customer data, restricted permissions instead of your permissions, and no access to production systems such as the real SharePoint, the CRM or the mail server.

The name comes from the children’s sandpit: what happens in there stays in there. If the agent makes a mistake, deletes the wrong folder or sends an email to everyone, it hits copies, test addresses or an empty account. None of it has consequences for customers, colleagues or accounting. That limits the damage to the area where a mistake costs nothing, and that is exactly where you try out new things.

An example: the HR department wants an agent that sorts applications from the inbox and files them in the applicant folder. Instead of running it in the real SharePoint right away, IT sets up a test tenant, meaning a second, separate Microsoft 365 environment with twenty made-up applications and a test mailbox. The agent runs there for two weeks. If it files documents in the wrong place or mixes up names, you see it without any real applicant data being affected. Only after that does it get access to the real system, initially with read permissions only.

Technically, sandboxes exist on several levels. Coding agents such as Claude Code or GitHub Copilot run programs in an isolated container that disappears after the run. [Computer use](#computer-use) ideally runs in its own browser with its own account. Copilot Studio and Microsoft 365 offer test environments for agents before they are published to the company. The principle is always the same: separate data, separate permissions, separate effects.

The sandbox is the natural first step before the [level of autonomy](README.md#autonomiegrad) increases. Whatever works reliably in the sandbox may gradually move on to real data, preferably read-only at first and with [approval](README.md#freigabe) for anything that writes. That is why a sandbox is one of the most important [guardrails](README.md#guardrails).

_Common misconception:_ A copy of the real customer database is not a sandbox. The permissions may be restricted, but the [personal data](README.md#personenbezogene-daten) is real, and [data leakage](README.md#datenabfluss) would be just as bad as in the production system.

_In practice:_

> “Can’t we just test the invoice agent in the real SharePoint? Then we see straight away whether it works.”
>
> “Better in the test tenant with copies of ten old invoices. If it files something wrong there, it costs nothing. In the real system we would be searching for it for weeks afterwards.”

## Chapter 2: Several Agents

### Multi-Agent System <a id="multi-agent-system"></a>

German: *Multi-Agent-System*

A multi-agent system consists of several [agents](README.md#agent) that share a task. One coordinates, the others take on subtasks such as researching, writing or checking.

The roles have fixed names. The orchestrator is the agent that receives the task, breaks it into parts, hands those parts out and assembles the results at the end. A subagent is an agent that completes one such part and reports its result back to the orchestrator. Each subagent has its own instructions, often its own tools and its own [context](README.md#kontext), meaning its own memory for this one subtask. The orchestrator does not see every intermediate step, only the report.

An example from sales shows the division of labour. The task is: “Prepare a briefing for the first meeting with Huber Maschinenbau.” The orchestrator sends one subagent to search the web for company data and recent news, a second into the CRM for previous contacts, a third into SharePoint for similar quotes. A fourth writes the briefing from the three reports, and a fifth checks it for gaps and contradictions. You receive the finished document. [Deep Research](README.md#deep-research) in ChatGPT or Gemini and some Copilot agents work this way internally.

Splitting the work helps for two reasons. First, each agent stays focused on its own job instead of managing one huge task in a single [context window](README.md#kontextfenster), where important details get lost. Second, several subagents can work at the same time, which saves time. A reviewer who did not write the text is also more likely to spot errors than the author.

It gets messy when nobody can trace who decided what. A subagent can make a mistake that the orchestrator adopts unchecked and the writer spells out in full. Then the wrong number sits confidently in the finished briefing. The more agents involved, the more important it is that the system shows its sources and intermediate results and that you spot-check the final output. More agents also mean higher cost and longer run times, often without a better result if the task cannot really be split.

_Common misconception:_ Several agents are not automatically smarter than one. They make sense when a task can be cleanly broken into parts that can be worked on independently of each other.

_In practice:_

> “The research took ten minutes and then a 20-page dossier came back. What happened in the background?”
>
> “That was a multi-agent system. An orchestrator sent out several subagents that searched in parallel, and one wrote it all up at the end. Check the numbers anyway.”

### Subagent

A subagent is an [agent](README.md#agent) that another agent starts to handle a subtask. The main agent describes the job, the subagent carries it out in its own [context window](README.md#kontextfenster) and hands back a report at the end. The main agent does not see what happens in between.

The separate context window is the heart of it. Imagine asking a colleague to pull the notice periods out of 40 supplier contracts. She reads all 40 contracts, and you get a table with 40 rows. A subagent works the same way: the long documents, the many search results and the intermediate steps all go into its own context, and only the result reaches the main agent. That keeps the main agent's context clean, so the overall goal does not drown in detail.

The second benefit is speed. Several subagents can work at the same time: one searches the CRM, one the mailbox, one the file share. A single agent would do this one after the other. The main agent waits, collects the reports and turns them into the final result. This is the division of labour in a [multi-agent system](#multi-agent-system), and the subagent is the working part of it. Unlike a [handoff](#handoff), the main agent stays in control. The subagent does not take over, it delivers.

That is exactly where the risks come from. The main agent sees only the summary and cannot tell whether the subagent was thorough or stopped halfway. A mistake in the report travels on: the subagent misreads a deadline, the main agent adopts it unchecked, and it ends up in the finished document. So if you send a subagent off, state the job precisely, ask for a clear return format (“table with contract, deadline, location in the text”) and, for important figures, spot-check the subagent's [trace](#trace) if the tool shows it.

In products you meet this under different names. Claude Code starts subagents for research or code review, each with its own context and its own set of tools. In Copilot Studio they are called child agents and bundle one area of a larger agent. In the OpenAI Agents SDK, an agent can call other agents like tools. The principle is the same everywhere: one subtask, one context, one report back.

_Common misconception:_ A subagent is not a second model with more knowledge. It usually runs on the same model as the main agent and knows only what its brief contains.

_In practice:_

> “The agent handed the research to a subagent. So why can't I see which pages it read?”
>
> “Because the subagent has its own context and only returns the report. If a figure looks odd, open its steps or ask directly for the source.”

### Handoff

A handoff is the moment when an [agent](README.md#agent) passes on a task or a conversation: to another agent that specialises in that part, or to a person when the agent is stuck or is not allowed to decide. The existing [context](README.md#kontext) goes with it: what the person wanted, what has already been settled and what is still open.

A handoff to a person is often called escalation. A support agent answers questions about invoices, recognises a complaint about an employee and passes the conversation to a colleague. Done well, the colleague sees the history and a short summary and does not have to start from scratch. Done badly, the customer explains their issue for the third time. In Copilot Studio you define for each agent how it hands over to a person and when, for example on certain keywords, after two failed attempts or when the customer asks for it.

Handing over to another agent is the basic principle behind many systems with several agents. A first-contact agent works out what the request is about and then passes it to the agent for travel expenses, for IT incidents or for contract questions. The difference to a [multi-agent system](#multi-agent-system) with central control: there, an orchestrator keeps control and collects the results. In a handoff, control moves. The new agent continues the conversation and the old one is out.

A handoff is different from an [approval](README.md#freigabe). With an approval, the agent asks you briefly and then carries on by itself. With a handoff, it gives the task away. Both are forms of [human-in-the-loop](README.md#human-in-the-loop), but your role differs: in one case you confirm, in the other you take over.

What matters for you is what arrives with the handoff. If an agent escalates to your team, check that the full context comes with it and that the customer is told a person is now taking over. And decide who is responsible when the agent hands over and nobody happens to be there.

_Common misconception:_ A handoff is not a failure of the agent. An agent that hands over at the right moment is better than one that answers every question itself.

_In practice:_

> “The support agent pushed the conversation to me, but all I can see is the customer's last message.”
>
> “Then the handoff is missing the summary. You can set that up in the agent so you see the whole history when you take over.”

### Agent Identity <a id="agent-identität"></a>

German: *Agent-Identität*

Agent identity answers the question of whose permissions an [agent](README.md#agent) acts with: your user account, the account of the person who built it, or its own account that is managed like an employee's. This determines which files the agent may read, which emails it may send and which systems it may change.

You know the simplest form from [connectors](README.md#connector): the agent works with your account and sees exactly what you see. That makes sense for personal helpers. It cannot do more than you can, and whatever it does runs under your name.

It gets harder with agents built for a whole team. If an agent runs with its creator's account, every user gets answers from documents the creator may open, even if they would have no access themselves. An agent for questions about the salary policy, built by a colleague in HR, may then reveal individual salaries to anyone who asks. This is a common cause of [data leakage](README.md#datenabfluss) inside the company, without anyone meaning any harm.

That is why agents increasingly get their own account with their own, deliberately tailored permissions. Microsoft calls this Entra Agent ID: the agent appears in the directory like an employee, with an owner, roles and access rights that can be reviewed and revoked. In Copilot Studio this is the prerequisite for an agent working on its own, for example pre-sorting applications overnight while no person is signed in. An agent with its own account is also recognisable as a separate actor in the [trace](#trace).

An account of its own comes with duties. Someone has to be responsible for the agent, just as a manager is for an employee. Its permissions belong in the access concept and in the regular reviews run by AI governance. And there has to be an offboarding process: when the agent is switched off or the owner changes, the rights must be revoked or transferred, otherwise a forgotten account keeps working with wide-ranging access.

For you this means: for every agent you use or build, ask whose permissions it runs with. The answer decides what it can see and who is responsible when something goes wrong.

_Common misconception:_ An agent with its own account does not automatically have more rights. Usually it has fewer, but exactly the right ones, and everyone knows which.

_In practice:_

> “Our policy agent showed a colleague the draft of the new bonus scheme. That sits in a folder only HR can access.”
>
> “Then the agent runs with the account of the person who built it. It needs its own identity with access only to the published policies.”

## Chapter 3: Operation and Quality

### Trace

A trace is the record of the steps an [agent](README.md#agent) took on the way to its result: which tools it called with which inputs, what came back, how it judged that and what it did next. In a chat you check an answer. With an agent, the trace lets you also check the path that led there.

In everyday use you mostly see traces as expandable intermediate steps. Microsoft 365 Copilot shows “Searching SharePoint” or “Reading file”, ChatGPT Agent and Claude show which page they opened and which command they ran. In Copilot Studio the detailed view is called Activity Map: for each run you see which knowledge source the agent queried, which action it triggered and where it stopped.

The trace helps you in three situations. First, when checking a result: did the agent really read the current price list or a version from two years ago? With [tool use](README.md#tool-use), the trace states exactly which file was opened. Second, when finding faults: if an agent regularly returns wrong figures, the trace shows whether it picks the wrong source, misreads the right one, or reads correctly and calculates wrongly. Each of these needs a different fix. Third, for security: during a [prompt injection](README.md#prompt-injection), the agent suddenly does something that was not part of the task, such as sending an email to an outside address. In the trace that step stands out, in the final result it often does not.

For companies, the trace is also part of AI governance. Anyone who later has to explain why an agent placed an order or rejected an application needs the record. For certain uses the [EU AI Act](README.md#eu-ai-act) explicitly requires this kind of logging. So clarify how long traces are kept and who may view them, because they often contain the same confidential data as the task itself.

You do not have to read every trace. But when a result surprises you, it is the first place to look.

_Common misconception:_ A trace shows what the agent did, not whether it was right. Checking is still your job.

_In practice:_

> “The agent says the delivery date is 12 March. Where did it get that from?”
>
> “Expand the steps. The trace shows which file it read. If it is the old order list, you know where the error comes from.”

### Evals

Evals (short for evaluations) are systematic tests for an [agent](README.md#agent) or a prompt. You put together a fixed set of example tasks, define what a good answer looks like and let the agent work through all of them. The result is a number: how many of the 50 test cases did it get right? You repeat this run before and after every change.

Without evals, quality checking comes down to a feeling: “I tried it three times and it worked.” Because of [non-determinism](README.md#nicht-determinismus), that is not enough. The same task can turn out differently on the fourth attempt, and three tries say little about how the agent will perform on 500 real requests a month. A test set of 30 to 100 typical cases, including deliberately difficult ones and edge cases, shows this much more clearly.

An example from HR: an agent answers questions about the travel expense policy. The test set contains 40 real questions from the inbox, each with the correct answer from the policy. Plus five questions the policy does not answer, where the agent should say it does not know instead of guessing ([hallucination](README.md#halluzination)). After every change to the instructions or knowledge sources, the test set runs again. If the hit rate drops, the change did harm, even if it felt good when you tried it out.

The grading is done either by a person who reviews the answers or by a second model that checks against criteria. The second option is faster but needs human spot checks so that the grader does not make the same mistakes as the agent under test. Copilot Studio offers Agent Evaluations for this: you upload a test set, choose grading criteria and get a report for each run. The developer platforms from OpenAI, Anthropic and Google have similar features.

Evals are the step where many pilot projects fail or never make it into regular operation. When [iterating](README.md#iterieren) on an agent, they show whether a change is really an improvement. The test set is ideally built by the people who know the task: collect real cases, record the correct answers and maintain the set when the policy changes.

_Common misconception:_ Evals are not a one-off acceptance test. They run again with every change, otherwise nobody notices when the agent slowly gets worse.

_In practice:_

> “We rewrote the instructions for the travel expense agent. It feels better.”
>
> “Run the test set before it goes live. Last time a change felt good too, and the hit rate dropped from 90 to 70 percent.”

### Compaction

Compaction means that the [harness](#harness) summarises an agent's history so far when the [context window](README.md#kontextfenster) fills up. The [agent](README.md#agent) then continues with the short version instead of the full history. This often happens in the middle of a task and without you triggering it.

The reason: an agent runs longer than a chat. Every tool call, every file it reads and every intermediate result ends up in the context. In a task with 40 steps, the window eventually fills up. Instead of stopping, the harness has the model summarise the history: what the task was, what is done, what is still open. The summary replaces the old history and there is room again. Some products show this, for example Claude with a short note that the history was compacted. Others do it silently in the background.

Every summary loses details. An instruction from your second message, such as “all amounts in euros without decimals”, may not survive the short version. You know the symptom from [context loss](README.md#kontextverlust): the agent suddenly changes the format, switches the form of address, asks a question that was answered long ago or starts a finished step again. The difference: with context loss in a chat, the long conversation itself is the cause. With compaction, the harness decides, and you still see the full history even though the agent only knows the short version.

What you do about it: put important instructions where they survive the summary. That is a file the agent can read again, its [memory](README.md#memory) or the agent's own instructions, not a message in the history. Cut large tasks into smaller runs, each with fresh context and a clear goal. If you notice a run getting long, have the agent write its status to a file and start again deliberately instead of waiting for the automatic summary. And after a long run, check the result specifically against the instructions from the beginning.

_Common misconception:_ Compaction is not a bug but a workaround so the agent can keep working at all. The problem is not that it happens, but that the instructions only lived in the history.

_In practice:_

> “The agent booked the first twenty invoices neatly in euros, and from the twenty-first it suddenly used cents and switched to English.”
>
> “That was compaction. The history got summarised and the format rule fell out. Put the format in the agent's instructions, not in the chat.”

### Rate Limit

A rate limit is an upper limit on how much of an AI service you may use in a given period: messages per day, [tokens](README.md#token) per minute or credits per month. When you reach it, you get a message such as “You have reached your limit, try again in two hours”, or the service switches to a smaller model.

What gets counted differs from product to product. ChatGPT and Claude count messages or tokens in a rolling time window. Microsoft 365 Copilot rarely shows limits in the chat, but it bills agents from Copilot Studio and automated actions through credits that the company buys. Which limits apply to you depends on the [business licence](README.md#business-lizenz) your company has. The limits for personal accounts and company accounts often differ considerably.

With agents, the topic becomes more important. An [agent](README.md#agent) does not make one request but many: every step of its loop is a separate call to the model, and every file it reads counts as input. A task that feels like a single question to you can consist of 30 or 50 requests behind the scenes. A [multi-agent system](#multi-agent-system) multiplies that again. This is why agents hit a limit you never noticed in the chat, and why an agent run takes minutes rather than seconds.

You notice a rate limit when the agent stops in the middle of a task, shows an error message or becomes noticeably slower. Some products wait automatically and continue later, others abort. In that case, check what was completed before you restart the run, otherwise the agent repeats the first steps.

What you can do: combine several small questions into one task instead of sending the agent off ten separate times. Give it the right files directly instead of letting it search for them, because every search costs requests. Do not schedule large runs shortly before a deadline. And if your team regularly hits limits, that is a signal for purchasing or IT that the licence no longer matches how you work.

_Common misconception:_ A rate limit says nothing about the quality of the model. It is a volume rule set by the provider, not a weakness of the AI.

_In practice:_

> “The agent stopped halfway through the analysis. Yesterday it worked fine.”
>
> “Probably the rate limit. The run consists of dozens of requests, so the quota fills up faster than in the chat. Check what is already done and let it finish the rest in an hour.”


---

License: content [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), code MIT.
