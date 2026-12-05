---
title: "Who Owns the Front Door? How Microsoft, Google, AWS, Databricks and Snowflake Put Agents in Front of People"
description: "The interaction layer is where people meet agents: chat, copilots inside apps, background agents, team spaces, browsers and phones. A side-by-side look at what the five big platforms shipped in 2026, how far each one reaches into rivals' apps, and why only two of them have a real installed base."
pubDate: 2026-12-05
author: "Divya van Mahajan"
categories: ["AI", "Enterprise Architecture"]
tags: ["ai-agents", "copilots", "platform-strategy", "ai-strategy"]
series: "platform_plays-008"
draft: false
linkedin: false
---

This series has looked at the layers under an agent: the [context layer](/posts/2026/12/enterprise-context-layers-compared/) that tells it how the business works, the [harness](/posts/2026/12/agent-harness-compared/) that runs it, and the [three hyperscaler strategies](/posts/2026/12/microsoft-google-aws-agentic-strategies/) behind them. This post looks at the top layer: **where people actually meet agents**.

By "interaction layer" I mean everything a person touches: a work chat assistant, copilots inside apps, personal agents that keep working in the background, shared spaces where people and agents work as a team, coding tools, voice, browsers and phones.

Two lines from this autumn sum up the stakes. Satya Nadella at Ignite: "Copilot is the new OS for work." ([Microsoft](https://blogs.microsoft.com/blog/2026/11/17/ignite-2026-building-the-frontier-ecosystem/)). Thomas Kurian at Gemini at Work: "Work now starts in the prompt window." ([Google Cloud](https://cloud.google.com/blog/products/ai-machine-learning/welcome-to-gemini-at-work-2026)). Both want to own that window. AWS, Databricks and Snowflake want a window too, but they start from a much smaller crowd.

## The five front doors

### Microsoft: Copilot as one app for asking, delegating and building

At Ignite (17 November) Microsoft folded its assistant features into one [Copilot app](https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/):

- **Home** (GA) is the single starting point where **Chat** and **Cowork** meet. One composer, with Auto picking the model and effort; Auto can suggest moving a request from Chat to Cowork. **Today**, a daily command centre across mail, calendar and Teams, is in private preview.
- **Cowork** (GA since June) carries out multi-step tasks: it sends mail, schedules meetings, edits Office files, runs event-triggered automations, and since August it can act in Edge on the user's device with their sign-ins ([What's new in Cowork](https://learn.microsoft.com/en-us/copilot/cowork/whats-new)). It offers OpenAI, Anthropic and xAI models.
- **Autopilot** (rolling out to Frontier customers) is a long-running personal agent with its own Entra Agent ID, a named manager, memory and a cloud computer. People @mention it in Teams and Outlook like a colleague ([Microsoft Tech Community](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/autopilot-meet-your-trusted-personal-teammate/4572611)).
- **Copilot Workspaces** (Frontier early access) replaces Copilot Notebooks as a shared, multiplayer space where people and agents work on the same project ([Computerworld](https://www.computerworld.com/article/4250734/microsoft-positions-copilot-as-a-hub-for-team-collaboration.html)).
- **Office in Copilot** (GA) puts full Word, Excel and PowerPoint inside the app. **Copilot Code** builds apps and dashboards from plain language (GA planned for December), with GitHub Copilot for developers ([InfoQ](https://www.infoq.com/news/2026/11/microsoft-ignite-2026-recap/)).
- **Role plugins** for sales, service, finance and legal, plus **Salesforce in Copilot** (preview, 38+ sales skills) and Dynamics 365 plugins with 100+ skills.

*Adoption (vendor claims):* over 30 million paid Microsoft 365 Copilot seats in July. Microsoft did not update the count in October ([Motley Fool](https://www.fool.com/investing/2026/11/15/microsoft-ignite-starts-nov-17-will-microsoft-update-its-paid-copilot-seat-count/)). It says nearly 80% of the Fortune 500 use Cowork ([Tech Community](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/whats-new-in-copilot-cowork-at-ignite-2026/4572242)), and Volkswagen Group is equipping more than 330,000 employees ([Microsoft](https://news.microsoft.com/source/2026/11/17/microsoft-ignite-2026-empowering-human-ambition-intelligence-and-trust/)).

*What only Microsoft has:* the apps people already spend the day in (Outlook, Teams, Office, Windows, Edge), and the work graph behind them.

### Google: one Gemini agent, everywhere, including inside Microsoft 365

Google has two layers. The **Gemini Enterprise app** ([April](https://cloud.google.com/blog/products/ai-machine-learning/whats-new-in-gemini-enterprise)) added long-running agents, an **Agent Inbox** to manage them, a no-code Agent Designer and team **Projects**. **Workspace Intelligence** ([April](https://workspace.google.com/blog/product-announcements/introducing-workspace-intelligence)) turned Google Chat into a command line for work.

In October, the **Gemini agent** pulled this into one universal agent for work ([Google Cloud](https://cloud.google.com/blog/products/ai-machine-learning/welcome-to-gemini-at-work-2026)):

- **Reach:** web, iOS, Android, Windows, Mac, the command line, **Google Workspace, Microsoft 365 and Slack**, and headless inside third-party apps.
- **Inside Workspace:** it works inline in Gmail, Docs, Sheets, Slides, Chat and Calendar, and suggests work you can hand it.
- **Coworker agents:** you describe a role and Gemini creates an agent with its own Workspace account, email address, calendar, Drive and directory entry. Colleagues add it to a Chat space or @mention it. It acts under its own identity and sees only what is shared with it.
- **Models:** it routes between Gemini and Anthropic's Claude.
- **Status:** private preview, coming to selected Workspace plans; pricing not announced ([Applied AI Insider](https://appliedaiinsider.com/articles/gemini-agent-any-office-suite)). Futurum reports Google does not plan a per-seat fee for coworker agents ([Futurum](https://futurumgroup.com/insights/google-collapses-enterprise-ai-into-a-single-gemini-agent-at-gemini-at-work-2026/)).

The consumer side is where Google has no peer. **Gemini Spark** is a 24/7 personal agent that now uses Chrome auto browse with your signed-in accounts ([Google](https://blog.google/innovation-and-ai/products/gemini-app/gemini-spark-updates-july-2026/)). **Android Halo** shows what your agent is doing at the top of the phone screen ([Google](https://blog.google/products-and-platforms/platforms/android/android-halo/)). **Search agents** monitor the web for you ([Google](https://blog.google/products-and-platforms/products/search/search-io-2026/)).

*Adoption (vendor claims):* nearly 90% of the Fortune 100 use Gemini Enterprise. The Gemini app passed 900 million monthly users in May ([Google I/O](https://blog.google/innovation-and-ai/sundar-pichai-io-2026/)) and was reported at one billion in October ([NQ Brief](https://nqbrief.com/en/tech/alphabet-q3-2026-earnings-gemini-users/), citing 9to5Google). AI Mode in Search has over 1 billion monthly users.

*What only Google has:* both front doors, work and consumer: Workspace plus Search, Chrome and Android.

### AWS: Quick wants to be a workspace, starting from the PC

AWS has no office suite or consumer agent at work (Alexa+ and Rufus are consumer products, outside this comparison). Its front door is **AWS Quick**, extended at re:Invent ([Amazon](https://www.aboutamazon.com/news/aws/aws-quick-ai-for-work)):

- **Quick Docs, Sheets and Slides:** AI-native files where the agent has its own cursor, makes tracked edits and keeps data live. Docs preview in December, Sheets and Slides in January 2027.
- **Proactive assistance** (preview): Quick watches email, meetings, chat, documents and dashboards and prepares the follow-up before you ask ([AWS](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-quick-proactive-capabilities/)). There is also a **voice mode**.
- **HP AI PCs** in 2027: Quick plans in the cloud and runs much of the work on the device.
- **Kiro** handoff: Quick drafts a task brief and passes it to Kiro, AWS's coding agent. **Shared Kiro Crew** gives a developer team one agent with shared memory, skills, schedules, identity and budget ([Kiro](https://kiro.dev/blog/crew-for-teams/)).
- **Amazon Connect Customer** covers the customer-facing side, with new agentic service features ([Amazon](https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates)).
- **Reach:** a Teams extension where users @mention AWS Quick ([AWS docs](https://docs.aws.amazon.com/quick/latest/userguide/teams-extension.html)), plus MCP-based action connectors ([AWS](https://aws.amazon.com/blogs/machine-learning/your-complete-guide-to-aws-quick-at-aws-reinvent-2026/)).

*Adoption (vendor claims):* 3M is scaling Quick to 30,000 employees, and about 100,000 Allianz employees use AllianzGPT on Quick ([Amazon](https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates)). Gartner's Jason Wong told CIO Dive that most IT leaders have not yet noticed the tool ([CIO Dive](https://www.ciodive.com/news/AWS-quick-adds-office-tools-takes-aim-copilot/875926/)).

### Databricks: Genie One, the data coworker that goes where you chat

Databricks renamed its business-user interface twice this year: Databricks One became Genie in April, then **Genie One** in June ([release notes](https://docs.databricks.com/aws/en/ai-bi/release-notes/2026)). Genie One is an agentic coworker for business teams on web, desktop, iOS and Android ([Databricks](https://www.databricks.com/company/newsroom/press-releases/databricks-launches-genie-one-all-new-agentic-coworker-every-team)). It answers from governed data, creates documents and dashboards, schedules tasks and runs skills.

Its distinctive move is that it does not insist on being the front door. **Genie in Slack** went GA on 12 November ([Databricks](https://www.databricks.com/blog/genie-slack-now-generally-available-governed-ai-cowork-right-where-work-happens)), and a Teams app is available. On Azure, Genie can be reached from **Microsoft 365 Copilot Chat and Copilot Cowork** (plugin, public preview), Copilot Studio and Excel ([Microsoft Learn](https://learn.microsoft.com/en-us/azure/databricks/integrations/msft-genie)). Through **Genie MCP** the same context reaches ChatGPT and Claude ([Databricks](https://www.databricks.com/blog/announcing-ga-genie-ontology)). Every answer runs with the asker's permissions.

### Snowflake: CoWork for business users, Cortex Agents inside Copilot

Snowflake Intelligence is now **Snowflake CoWork**: its old documentation URL redirects to the [CoWork overview](https://docs.snowflake.com/en/user-guide/snowflake-cortex/snowflake-cowork). It is a conversational agent over structured and unstructured data, with memory, skills, Deep Research, scheduled reports and mobile apps. At its Expedition event in November, Snowflake added role profiles and announced **Snowflake Bots**, background agents for CoWork and CoCo, as coming soon ([BlueCloud](https://www.blue.cloud/blog-posts/snowflake-expedition-2026-whats-new-and-why-it-matters)). **CoCo** (formerly Cortex Code) is its coding agent for data teams ([Snowflake docs](https://docs.snowflake.com/en/user-guide/cortex-code/cortex-code)).

Like Databricks, Snowflake also sends its agents into Microsoft's front door. Cortex Agents work in Teams and Microsoft 365 Copilot ([Snowflake docs](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents-teams-integration)). A Copilot federated connector over MCP is reported as GA, and Work IQ can feed Microsoft 365 content into Snowflake's AI gateway ([StartupHub.ai](https://www.startuphub.ai/ai-news/artificial-intelligence/2026/snowflake-pushes-agents-into-microsoft-365)).

## Side by side

- **Work chat assistant:**
  - *Microsoft:* Copilot Home (Chat and Cowork).
  - *Google:* the Gemini agent and Gemini Enterprise app.
  - *AWS:* Quick.
  - *Databricks:* Genie One.
  - *Snowflake:* CoWork.
- **Copilots inside apps:**
  - *Microsoft:* Office, Teams, Outlook, Edge and Windows.
  - *Google:* Gmail, Docs, Sheets, Slides, Chat and Calendar.
  - *AWS:* Quick Docs, Sheets and Slides (preview).
  - *Databricks and Snowflake:* dashboards and Excel add-ins.
- **Background personal agent:**
  - *Microsoft:* Autopilot (Frontier).
  - *Google:* long-running agents, coworker agents and Spark.
  - *AWS:* Quick proactive assistance (preview).
  - *Databricks:* Genie One autonomous monitoring.
  - *Snowflake:* Bots (coming soon).
- **Team space:**
  - *Microsoft:* Copilot Workspaces and Teams.
  - *Google:* Projects, Chat spaces and coworker agents.
  - *AWS:* shared Kiro Crew for developers; Quick sharing.
  - *Databricks and Snowflake:* Slack and Teams channels.
- **Coding:**
  - *Microsoft:* GitHub Copilot and Copilot Code.
  - *Google:* the Gemini agent and Antigravity.
  - *AWS:* Kiro.
  - *Databricks:* Genie Code.
  - *Snowflake:* CoCo.
- **Browser, voice and devices:**
  - *Microsoft:* Edge and Windows.
  - *Google:* Chrome, Android Halo, Search.
  - *AWS:* voice mode and HP AI PCs (2027).
  - *Databricks and Snowflake:* mobile apps.
- **Works inside other vendors' apps:**
  - *Microsoft:* Salesforce and Dynamics inside Copilot (it pulls others in).
  - *Google:* Gemini in Microsoft 365 and Slack.
  - *AWS:* Quick in Teams.
  - *Databricks:* Slack, Teams, Copilot, ChatGPT and Claude.
  - *Snowflake:* Teams and Microsoft 365 Copilot.
- **How other agents appear in it:**
  - *Microsoft:* plugins, connectors and MCP; Agent 365 sees Anthropic, Databricks, OpenAI and Salesforce agents.
  - *Google:* tools registry, any MCP server and third-party agents; Google wrote A2A.
  - *AWS:* MCP connectors and AgentCore.
  - *Databricks and Snowflake:* MCP both ways.
- **Agent identity:**
  - *Microsoft:* Entra Agent ID with a named manager.
  - *Google:* own Workspace account and @agents email.
  - *AWS:* shared Kiro Crew identity.
  - *Snowflake:* CoCo Bots act under the user's own identity.

## What it means

**1. This is the Aggregator contest, and only two players have the crowd.** Ben Thompson [argued in September](https://stratechery.com/2026/apps-agents-and-aggregation/) that agents turn apps into implementation details, and that Microsoft's new Copilot is a bid to be both platform and Aggregator ([my summary](/podcasts/stratechery/2026/09/apps-agents-and-aggregation/)). Whoever owns the window where work starts gets to decide which apps and agents are suppliers. Microsoft has Office, Teams, Windows and Edge. Google has Workspace, Search, Chrome and Android. Futurum's Keith Kirkpatrick put it plainly to [CIO Dive](https://www.ciodive.com/news/AWS-quick-adds-office-tools-takes-aim-copilot/875926/): "Microsoft still has the advantage in scale and in being the default." AWS, Databricks and Snowflake reach business analysts and their own customers' builders, not every employee.

**2. Everyone is trying envelopment, in a different direction.** Microsoft pulls rivals' systems *into* Copilot (Salesforce, Snowflake, Genie). Google pushes its agent *on top of* Microsoft 365 and Slack. AWS puts Quick into Teams and onto HP PCs. Databricks and Snowflake take the honest second position: they accept that someone else owns the front door and aim to be the best data agent behind it. That matches the [context post](/posts/2026/12/enterprise-context-layers-compared/): the data platforms win by being called, not by being opened.

**3. The unit is moving from apps to agents, and from seats to tasks.** Autopilot and Google's coworker agents have their own identities. Kiro's shared crew has its own budget. Microsoft now measures Cowork in work completed rather than tokens. Gartner, quoted by [Computerworld](https://www.computerworld.com/article/4250734/microsoft-positions-copilot-as-a-hub-for-team-collaboration.html), says about 66% of organisations using Copilot have deployed at least two other enterprise assistants. So most companies will run more than one front door whether they plan to or not. Governance also changes, as Kirkpatrick noted about proactive agents: "Organizations are no longer just controlling what an AI can answer; they are controlling what it can notice, act on and change while nobody’s looking" ([CIO Dive](https://www.ciodive.com/news/AWS-quick-adds-office-tools-takes-aim-copilot/875926/)).

## What I would do

- **Pick the main work front door based on where people already work.** For most large firms that is Microsoft 365 or Google Workspace. A stand-alone assistant has to beat a default that is already installed.
- **Allow a second, specialist front door for data and analytics.** Genie One or Snowflake CoWork can earn a place with analysts, but make sure they also answer inside the main front door, through Teams, Slack or MCP.
- **Make "can it call agents built elsewhere?" a hard requirement.** Ask for MCP and A2A support in both directions, plus a plugin or tool registry that admins control. A front door that only shows its own vendor's agents is a walled garden.
- **Treat background and coworker agents as a new kind of worker.** Decide who owns each one, what identity it uses, what it can see and how it is switched off. Do this before the first Autopilot or coworker agent goes live.
- **Watch for bundling.** Office included in the Copilot licence and coworker agents without a seat fee are good deals. They also tie the front door, the context layer and the [control plane](/posts/2026/12/microsoft-google-aws-agentic-strategies/) into one purchase. Keep those as separate decisions.
- **Measure tasks done, not seats.** Track tasks finished, hours saved and rework rates per front door. Seat counts tell you what was bought, not what was used.

## References

- Microsoft: Satya Nadella, "[Ignite 2026: Building the frontier ecosystem](https://blogs.microsoft.com/blog/2026/11/17/ignite-2026-building-the-frontier-ecosystem/)", 17 November 2026; "[Microsoft Ignite 2026: Empowering human ambition, intelligence and trust](https://news.microsoft.com/source/2026/11/17/microsoft-ignite-2026-empowering-human-ambition-intelligence-and-trust/)", 17 November 2026; Jared Spataro, "[Copilot at Microsoft Ignite](https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/)", 17 November 2026; "[Autopilot: meet your trusted personal teammate](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/autopilot-meet-your-trusted-personal-teammate/4572611)" and "[What's new in Copilot Cowork at Ignite 2026](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/whats-new-in-copilot-cowork-at-ignite-2026/4572242)", Tech Community, 17 November 2026; "[What's new in Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/whats-new)", Microsoft Learn, December 2026.
- Independent on Microsoft: Steef-Jan Wiggers, "[Recap of Microsoft Ignite 2026](https://www.infoq.com/news/2026/11/microsoft-ignite-2026-recap/)", InfoQ, 26 November 2026; Matthew Finnegan, "[Microsoft positions Copilot as a hub for team collaboration](https://www.computerworld.com/article/4250734/microsoft-positions-copilot-as-a-hub-for-team-collaboration.html)", Computerworld, 19 November 2026; Daniel Sparks, "[Will Microsoft update its paid Copilot seat count?](https://www.fool.com/investing/2026/11/15/microsoft-ignite-starts-nov-17-will-microsoft-update-its-paid-copilot-seat-count/)", Motley Fool, 15 November 2026.
- Google: Thomas Kurian, "[Welcome to Gemini at Work 2026: Introducing the Gemini agent](https://cloud.google.com/blog/products/ai-machine-learning/welcome-to-gemini-at-work-2026)", 8 October 2026; "[What's new in Gemini Enterprise](https://cloud.google.com/blog/products/ai-machine-learning/whats-new-in-gemini-enterprise)" and "[Introducing Workspace Intelligence](https://workspace.google.com/blog/product-announcements/introducing-workspace-intelligence)", 22 April 2026; Sundar Pichai, "[I/O 2026](https://blog.google/innovation-and-ai/sundar-pichai-io-2026/)", 19 May 2026; "[Google Search's I/O 2026 updates](https://blog.google/products-and-platforms/products/search/search-io-2026/)", May 2026; "[Android Halo](https://blog.google/products-and-platforms/platforms/android/android-halo/)", 19 May 2026; "[Gemini Spark now integrates with Chrome](https://blog.google/innovation-and-ai/products/gemini-app/gemini-spark-updates-july-2026/)", 30 July 2026.
- Independent on Google: Keith Kirkpatrick, "[Google Collapses Enterprise AI Into a Single Gemini Agent](https://futurumgroup.com/insights/google-collapses-enterprise-ai-into-a-single-gemini-agent-at-gemini-at-work-2026/)", Futurum, 9 October 2026; John Martines, "[Google's New AI Agent Works in Microsoft 365, Too](https://appliedaiinsider.com/articles/gemini-agent-any-office-suite)", Applied AI Insider, 11 October 2026; "[Alphabet posts $127.6 billion in Q3 revenue](https://nqbrief.com/en/tech/alphabet-q3-2026-earnings-gemini-users/)", NQ Brief, 28 October 2026.
- AWS: "[AWS re:Invent 2026 news briefing](https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates)", updated 3 December 2026; Jigar Thakkar, "[AWS Quick's new AI-native productivity tools](https://www.aboutamazon.com/news/aws/aws-quick-ai-for-work)", 30 November 2026; "[AWS Quick proactive capabilities (preview)](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-quick-proactive-capabilities/)", November 2026; "[AWS Quick Microsoft Teams extension](https://docs.aws.amazon.com/quick/latest/userguide/teams-extension.html)" (documentation); "[Your complete guide to AWS Quick at re:Invent 2026](https://aws.amazon.com/blogs/machine-learning/your-complete-guide-to-aws-quick-at-aws-reinvent-2026/)", 17 November 2026; "[Shared Kiro Crew](https://kiro.dev/blog/crew-for-teams/)", 30 November 2026.
- Independent on AWS: "[AWS Quick adds office tools, takes aim at Copilot](https://www.ciodive.com/news/AWS-quick-adds-office-tools-takes-aim-copilot/875926/)", CIO Dive, 30 November 2026.
- Databricks: "[Databricks Launches Genie One](https://www.databricks.com/company/newsroom/press-releases/databricks-launches-genie-one-all-new-agentic-coworker-every-team)", 16 June 2026; "[Genie in Slack is now Generally Available](https://www.databricks.com/blog/genie-slack-now-generally-available-governed-ai-cowork-right-where-work-happens)", 12 November 2026; "[Announcing GA of Genie Ontology](https://www.databricks.com/blog/announcing-ga-genie-ontology)", 11 November 2026; "[AI/BI and Genie One release notes 2026](https://docs.databricks.com/aws/en/ai-bi/release-notes/2026)"; "[Microsoft Genie integrations overview](https://learn.microsoft.com/en-us/azure/databricks/integrations/msft-genie)", Microsoft Learn, 24 November 2026.
- Snowflake: "[Overview of Snowflake CoWork](https://docs.snowflake.com/en/user-guide/snowflake-cortex/snowflake-cowork)", "[Cortex Agents for Microsoft Teams and Microsoft 365 Copilot](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents-teams-integration)" and "[Overview of Snowflake CoCo](https://docs.snowflake.com/en/user-guide/cortex-code/cortex-code)" (documentation). Independent: "[Snowflake Expedition 2026: What's New and Why It Matters](https://www.blue.cloud/blog-posts/snowflake-expedition-2026-whats-new-and-why-it-matters)", BlueCloud, 17 November 2026; "[Snowflake Pushes Agents Into Microsoft 365](https://www.startuphub.ai/ai-news/artificial-intelligence/2026/snowflake-pushes-agents-into-microsoft-365)", StartupHub.ai, 1 December 2026.
- Ben Thompson, "[Apps, Agents, and Aggregation](https://stratechery.com/2026/apps-agents-and-aggregation/)", Stratechery, 28 September 2026.
