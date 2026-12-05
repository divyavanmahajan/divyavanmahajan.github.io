---
title: "The Harness Wars: Where Microsoft, AWS, Google, Databricks and Snowflake Build and Run Agents"
description: "The agent harness, the loop, tools, memory and runtime around a model, is where the agent platforms now compete. A side-by-side look at what five vendors ship in December 2026, who couples harness and model, and how to stay portable."
pubDate: 2026-12-05
author: "Divya van Mahajan"
categories: ["AI", "Enterprise Architecture"]
tags: ["ai-agents", "agent-platforms", "platform-strategy", "ai-strategy"]
series: "platform_plays-007"
draft: false
linkedin: false
---

In [my last post](/posts/2026/12/enterprise-context-layers-compared/) I compared the context layers that tell agents how a business works. Before that, I [compared the strategies](/posts/2026/12/microsoft-google-aws-agentic-strategies/) of Microsoft, Google and AWS. This post looks at the layer in between: the **agent harness**, the place where agents are built and run.

By harness I mean everything around the model that turns it into an agent: the loop, tools, memory, sessions, sandbox and hosting. In practice it covers five things: no-code and low-code builders, pro-code SDKs and frameworks, runtimes, orchestration of many or long-running agents, and the choice of model underneath.

A year ago this was plumbing. Ben Thompson [argued](/podcasts/stratechery/2026/03/agents-over-bubbles/) that what made Claude Opus 4.5 compelling was the change to the Claude Code harness, not the model on its own. Databricks makes the same point from the other side: "the core agent loop is just 1% of the work" ([Databricks](https://www.databricks.com/blog/agent-bricks-dais-2026)).

And Satya Nadella gave buyers a test worth keeping. On [The Pragmatic Engineer](/podcasts/pragmatic-engineer/2026/11/software-engineering-after-code-becomes-cheap-with-satya-nadella/) he warned that coupling harness, model and memory means lock-in, and said you should be able to "replace any model and still hill climb on an eval that's your private eval" ([video](https://www.youtube.com/watch?v=0NE89Nzfk20&t=2950s)).

## Five harness stacks

### Microsoft: one harness behind everything

Microsoft's big move in 2026 is to put **one harness** under all its agent products. The [Copilot harness in Foundry Agent Service](https://devblogs.microsoft.com/foundry/microsoft-copilot-harness-in-foundry/) (public preview, 28 October) runs the agent loop and sandbox for you; you bring skills, tools and a supported Foundry model.

- **No-code and low-code:** in [Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/whats-new), the Microsoft Copilot harness now sits next to the older "standard" harness. It adds skills, memory, Work IQ grounding and model choice from a dropdown. As [La Madre](https://lamadre.ai/insights/copilot-studio-ignite-2026-harness-billing-local-development) reports, the new harness went GA at Ignite, and Microsoft's own tests claim multitool task success rose from 87.0% to 98.9%. One catch: on the new harness, Copilot Credits are consumed from the first build and test, not only after you publish.
- **Hosting for makers:** [Copilot Managed Runtime](https://news.microsoft.com/events/ignite/2026/book-of-news/) is now GA. It hosts apps and agents built in Copilot Code, Cowork, Copilot Studio and compatible third-party tools. Agents can now be built locally, kept in GitHub and published to Copilot Studio from a CLI.
- **Pro-code:** [Microsoft Agent Framework 1.0](https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/) (April) replaces Semantic Kernel and AutoGen. It supports sequential, concurrent, handoff, group-chat and Magentic-One orchestration, pause and resume for long-running workflows, and both MCP and A2A. [Copilot SDK 2.0](https://www.infoq.com/news/2026/11/microsoft-ignite-2026-recap/) is GA, with a Rust runtime in six languages and the same harness Microsoft and GitHub use internally.
- **Runtime:** [Foundry Agent Service](https://learn.microsoft.com/en-us/azure/foundry/agents/overview) runs prompt agents and *hosted agents* built with Agent Framework, LangGraph, the OpenAI Agents SDK, the Anthropic Agent SDK or your own code. At Ignite, [hosted agents](https://devblogs.microsoft.com/foundry/hosted-agents-foundry-agent-service-ignite-2026/) gained GA resilience for long jobs, idle timeouts of up to four hours, GA network egress controls, and a preview for running on your own AKS clusters.
- **Coding harness:** GitHub Copilot, with MAI-Code-2 now GA on GitHub ([InfoQ](https://www.infoq.com/news/2026/11/microsoft-ignite-2026-recap/)).
- **Models:** more than 11,000 models in Foundry, from OpenAI, Anthropic, Mistral and others. The model router covers the top 50, and Microsoft claims it saves up to 65% compared with a single frontier model ([InfoQ](https://www.infoq.com/news/2026/11/microsoft-ignite-2026-recap/)). Microsoft's own MAI models now come with [licensed weights](https://blogs.microsoft.com/blog/2026/11/17/ignite-2026-building-the-frontier-ecosystem/) for trusted customers.
- **Where it runs:** Azure, your own AKS clusters, and Foundry Local on Azure Local for sovereign setups ([InfoQ](https://www.infoq.com/news/2026/11/microsoft-ignite-2026-recap/)).

*What only Microsoft has:* the same harness runs in a maker's Copilot Studio agent, a developer's Foundry agent and GitHub Copilot. Skills and habits carry across.

### AWS: many harnesses, one runtime

AWS treats the harness as your choice and sells the runtime underneath it.

- **No-code:** [AWS Quick](https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates) is where business users build their own agents. AWS says about 100,000 Allianz employees use it to build and share agents (vendor figure).
- **Pro-code:** [Strands](https://strandsagents.com/docs/user-guide/sdk/) is open source. Since re:Invent it comes in two forms: the ready-made *Strands harness* with tested defaults, and the *Harness SDK* to build your own, in Python, TypeScript and now Rust. AWS claims the harness used 28% fewer tokens than other popular harnesses across six benchmarks ([AWS](https://aws.amazon.com/blogs/aws/aws-builds-new-paths-from-idea-to-app-for-developers/)).
- **Runtime:** [AgentCore Runtime](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html) is framework-agnostic (LangGraph, Strands, CrewAI or custom code) and model-agnostic (Bedrock, Claude, Gemini, OpenAI). It speaks MCP and A2A. Sessions run for up to 8 hours on microVMs or up to 14 days on Instances.
- **A rival's harness, hosted:** [Claude Managed Agents for Amazon Bedrock](https://aws.amazon.com/bedrock/claude-managed-agents/) (preview) runs the harness Anthropic built for Claude as a managed service, with tools on AgentCore and data kept in AWS.
- **Coding harness:** Kiro. [Shared Kiro Crew](https://www.aboutamazon.com/news/aws/kiro-crew-shared-ai-agent-enterprise) (30 November) gives a team one crew with shared memory and skills, its own identity and budget, and policy-as-code over which models, tools and MCP servers agents may use. Developers can bring in their memories from Claude Code and Codex.
- **Models:** more than 300,000 organisations run inference on Bedrock, AWS says. New are Amazon Ergo, an open-weights model aimed at agents and coding, and smart routing within a model family (gated preview) ([AWS](https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates)).
- **Where it runs:** AWS, and now Claude on-premises through [AWS AI Factories](https://www.aboutamazon.com/news/aws/aws-anthropic-claude-on-premises-managed-agents). Kiro Crew can run [on your own hardware](https://aws.amazon.com/blogs/aws/aws-builds-new-paths-from-idea-to-app-for-developers/).

*What only AWS has:* the most open runtime, including one that hosts a rival's harness as a first-class service.

### Google: a platform and one universal agent

Google runs two tracks: a developer platform and one agent for every employee.

- **The platform:** [Gemini Enterprise Agent Platform](https://cloud.google.com/blog/products/ai-machine-learning/introducing-gemini-enterprise-agent-platform) (Cloud Next, 22 April) replaces Vertex AI. It includes the low-code **Agent Studio**, the **Agent Development Kit (ADK)**, a rebuilt **Agent Runtime** for agents that keep state for days, and Memory Bank. Model Garden offers more than 200 models, including Anthropic's Claude Opus, Sonnet and Haiku.
- **No-code:** [Agent Designer](https://cloud.google.com/blog/products/ai-machine-learning/the-new-gemini-enterprise-one-platform-for-agent-development) in the Gemini Enterprise app lets any employee build trigger-based workflows. Long-running agents work in cloud sandboxes and report to an Agent Inbox.
- **Pro-code:** [ADK 2.0](https://adk.dev/2.0/) turns ADK into a graph-based workflow engine for Python, TypeScript and Go. [Agent Runtime](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/runtime) accepts any containerised framework and supports A2A (preview), the protocol Google wrote ([previous post](/posts/2026/12/microsoft-google-aws-agentic-strategies/)). The [Agents CLI](https://www.infoq.com/news/2026/04/agents-cli-google-cloud/) lets coding agents such as Claude Code or Cursor set up, test and deploy agents.
- **The Gemini agent:** launched at [Gemini at Work](https://cloud.google.com/blog/products/ai-machine-learning/welcome-to-gemini-at-work-2026) in October, it creates sub-agents with their own identities for jobs that run for hours or days. It connects to any MCP server. Google's line is that "Gemini is the agent, and the model underneath it is a separate choice": it routes between Gemini and Claude today.
- **Coding harness:** [Antigravity 2.0](https://blog.google/innovation-and-ai/sundar-pichai-io-2026/) (I/O, May), a desktop app to orchestrate groups of agents.

*What only Google has:* in IDC's view, quoted by [TechTarget](https://www.techtarget.com/news/Gemini-Enterprise-Agent-Platform-adds-connective-tissue-to-Vertex-AI/857168/), the combination of its own chips, developer tools and an end-user AI app.

### Databricks: a harness of harnesses, next to the data

Databricks has turned [Agent Bricks](https://www.databricks.com/blog/agent-bricks-dais-2026) from an agent builder into a developer platform for any model and any harness.

- **Harness choice:** LangGraph, Agno, CrewAI, the Claude Code SDK or the OpenAI Agents SDK, deployed with autoscaling on Databricks Apps. **Omnigent**, an open-source *meta-harness*, composes Claude Code, Codex and custom agents in one workflow. CTO Matei Zaharia told the summit: "We need a new open layer above the harness level" ([SiliconANGLE](https://siliconangle.com/2026/06/17/key-takeaways-day-two-databricks-data-ai-summit/)).
- **No-code:** business users get Genie One. The older no-code builders, Knowledge Assistant and Supervisor Agent, are [no longer recommended](https://docs.databricks.com/aws/en/agents/concepts/) for new agents.
- **Runtime:** Agent Runtime on Databricks Apps, a durable agent server for long jobs, sandboxes, and memory backed by Lakebase.
- **Models:** OpenAI, Anthropic, Gemini, Qwen, Kimi and Grok, plus custom models trained with reinforcement learning. **Unity Gateway** gives one API, so you can switch models without changing agent code. It also governs MCP servers and skills, with [hard spend caps](https://www.databricks.com/blog/whats-new-unity-catalog-data-ai-summit-2026).
- **Coding harness:** Genie Code, which customers use to build dashboards, apps and agents ([Databricks](https://www.databricks.com/blog/announcing-ga-genie-ontology)).
- **Where it runs:** Databricks on AWS, Azure and Google Cloud.

*What only Databricks has:* it openly treats the harness as a commodity and puts its bet one layer up, on supervision and governance.

### Snowflake: the agent comes to the data

Snowflake keeps the harness inside its governed boundary.

- **Managed agents:** [Cortex Agents](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents) are database objects that bundle model, tools and instructions. You create them in Snowsight, SQL or REST, with no loop, runtime or sandbox to run yourself. Tools include Cortex Analyst, Cortex Search, code execution and remote MCP servers. The recommended model setting is "auto".
- **Pro-code:** the Cortex Agent SDK became GA on [18 November](https://docs.snowflake.com/en/release-notes/new-features-2026).
- **No-code:** Snowflake CoWork, formerly [Snowflake Intelligence](https://docs.snowflake.com/en/user-guide/snowflake-cortex/model-availability), is the agent app for business users.
- **Coding harness:** [CoCo](https://docs.snowflake.com/en/user-guide/cortex-code/cortex-code) runs in Snowsight, a CLI and a desktop app, with skills, sub-agents, hooks and MCP. [Cloud Agents](https://docs.snowflake.com/en/user-guide/cortex-code/cortex-code-snowsight/cloud-agents) run each session in an isolated container, on AWS, Azure and Google Cloud. Multi-agent runs and persistent files are not yet included.
- **Models and gateway:** Cortex lists [models](https://docs.snowflake.com/en/user-guide/snowflake-cortex/model-availability) from Anthropic, OpenAI, Google, Meta and others. [Cortex AI Gateway](https://docs.snowflake.com/en/release-notes/2026/other/2026-11-03-cortex-ai-gateway-ga) (GA, 3 November) accepts OpenAI and Anthropic API formats from any client, including coding agents.

Snowflake reports more than 9,100 accounts using CoCo ([DAanalytics](https://www.daanalytics.nl/snowflake-expedition-2026-announcements/), vendor figure).

## Side by side

- **No-code builder for business users:**
  - *Microsoft:* Copilot Studio, plus Cowork and Copilot Code.
  - *AWS:* Quick.
  - *Google:* Agent Designer in the Gemini Enterprise app.
  - *Databricks:* Genie One; older builders are being retired.
  - *Snowflake:* CoWork.
- **Pro-code SDK:**
  - *Microsoft:* Agent Framework and Copilot SDK.
  - *AWS:* Strands harness and Harness SDK.
  - *Google:* ADK 2.0.
  - *Databricks:* bring your own, plus Omnigent.
  - *Snowflake:* Cortex Agent SDK.
- **Runtime and long-running work:**
  - *Microsoft:* Foundry hosted agents (sessions wait up to 4 hours; resilient long jobs).
  - *AWS:* AgentCore (8 hours, or 14 days on Instances).
  - *Google:* Agent Runtime (state for days).
  - *Databricks:* Agent Runtime on Apps with a durable server.
  - *Snowflake:* managed Cortex Agents; Cloud Agents for CoCo.
- **Coding harness:** GitHub Copilot, Kiro, Antigravity, Genie Code, CoCo.
- **Own models:** Microsoft (MAI), AWS (Ergo, open weights), Google (Gemini). Databricks trains custom models for customers. Snowflake mainly offers partner models.
- **Who couples harness and model:**
  - *Microsoft and Google:* one house harness, open to many models.
  - *AWS and Databricks:* any harness, any model.
  - *Snowflake:* any model, but agents run inside Snowflake.
- **Open standards:** all five support MCP. In the sources I read, only Microsoft, AWS and Google support A2A. Databricks and Snowflake bet on MCP and gateways.
- **Where agents run:**
  - *Microsoft:* Azure, own AKS, Azure Local.
  - *AWS:* AWS, Claude on-premises, Kiro Crew on your own hardware.
  - *Google:* Google Cloud.
  - *Databricks and Snowflake:* all three clouds.

## What it means

**1. Microsoft and Google build one harness. AWS and Databricks sell a place to run anyone's.** This is the [integration versus modularization](/posts/2026/12/microsoft-google-aws-agentic-strategies/) split again. Microsoft and Google now have a single house harness, shared by makers, developers and their coding agents. Both say the model underneath is a separate choice. AWS and Databricks go the other way: bring LangGraph, Claude Code or Strands, and they will host and govern it. AWS even hosts Anthropic's harness as a product.

**2. The harness is now the product, and the moat.** Thompson's Claude Code point now applies to whole platforms. Microsoft took the harness [behind GitHub Copilot](https://lamadre.ai/insights/copilot-studio-ignite-2026-harness-billing-local-development) and put it into Copilot Studio and Foundry. Google tells you to delegate outcomes to one agent. Databricks thinks the next layer is a harness of harnesses. When a harness carries your skills, memory and evaluations, switching gets expensive, even if the model can be swapped.

**3. Nadella's warning applies to Microsoft too.** He is right that coupling harness, memory and model creates lock-in. But every vendor, Microsoft included, keeps memory inside its own harness: Copilot memory, Memory Bank, Kiro shared memory, Lakebase sessions. Model choice is now table stakes. Memory and skill portability are not. Uber's [harness- and model-agnostic](/podcasts/pragmatic-engineer/2026/10/ubers-ai-infra-from-the-inside/) building blocks show what the stricter version looks like.

## What I would do

- **Choose two harnesses on purpose, not one by default.** One no-code builder for business users, chosen for governance and billing. One pro-code runtime for engineering teams, chosen for openness. They have different buyers and exit costs.
- **Put a gateway between every harness and every model.** Model routing, spend caps and traces belong to you, not to the harness. Every vendor here now ships a gateway (Azure AI Gateway, Bedrock Gateway, Agent Gateway, Unity Gateway, Cortex AI Gateway), which tells you where control is moving.
- **Keep skills, memory and evaluations in your own formats.** Skills as Markdown files in Git, memory in a store you can export, and a private evaluation set you run against every harness and model. That is Nadella's acid test.
- **Require MCP for tools and A2A for agent-to-agent calls.** Ask each vendor to show both in production: can a Copilot Studio agent call an AgentCore agent, and the reverse?
- **Test long-running hosting before you scale it.** Check session limits, recovery after a crash, idle billing and network egress rules.
- **Budget for the build phase.** Some harnesses now bill from the first test run.

## References

- Microsoft, "[Microsoft Ignite 2026 Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/)", 17 November 2026; "[Ignite 2026: Building the frontier ecosystem](https://blogs.microsoft.com/blog/2026/11/17/ignite-2026-building-the-frontier-ecosystem/)" (Nadella keynote), 17 November 2026.
- Microsoft, "[Introducing the Microsoft Copilot harness in Foundry Agent Service](https://devblogs.microsoft.com/foundry/microsoft-copilot-harness-in-foundry/)", 28 October 2026; "[Hosted agents in Foundry Agent Service at Ignite 2026](https://devblogs.microsoft.com/foundry/hosted-agents-foundry-agent-service-ignite-2026/)", 18 November 2026; "[What is Microsoft Foundry Agent Service?](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)" (docs); "[What's new in Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/whats-new)" (docs); "[Microsoft Agent Framework Version 1.0](https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/)", 3 April 2026.
- InfoQ, "[Microsoft Ignite 2026 recap](https://www.infoq.com/news/2026/11/microsoft-ignite-2026-recap/)", November 2026; La Madre, "[Copilot Studio at Ignite 2026: new harness and billing](https://lamadre.ai/insights/copilot-studio-ignite-2026-harness-billing-local-development)", 20 November 2026.
- Amazon, "[AWS re:Invent 2026 news briefing](https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates)", updated 3 December 2026; "[AWS and Anthropic bring Claude on-premises](https://www.aboutamazon.com/news/aws/aws-anthropic-claude-on-premises-managed-agents)", 2 December 2026; "[Kiro launches a shared, self-learning AI workspace](https://www.aboutamazon.com/news/aws/kiro-crew-shared-ai-agent-enterprise)", 30 November 2026.
- AWS, "[AWS builds new paths from idea to app for developers](https://aws.amazon.com/blogs/aws/aws-builds-new-paths-from-idea-to-app-for-developers/)", 30 November 2026; "[Claude Managed Agents for Amazon Bedrock](https://aws.amazon.com/bedrock/claude-managed-agents/)" (product page); "[Host agent or tools with AgentCore Runtime](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html)" (docs); Strands Agents, "[Harness SDK](https://strandsagents.com/docs/user-guide/sdk/)" (docs).
- Google Cloud, "[Introducing Gemini Enterprise Agent Platform](https://cloud.google.com/blog/products/ai-machine-learning/introducing-gemini-enterprise-agent-platform)" and "[The new Gemini Enterprise: one platform for agent development](https://cloud.google.com/blog/products/ai-machine-learning/the-new-gemini-enterprise-one-platform-for-agent-development)", 22 April 2026; "[Welcome to Gemini at Work 2026](https://cloud.google.com/blog/products/ai-machine-learning/welcome-to-gemini-at-work-2026)", 8 October 2026; "[Agent Runtime](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/runtime)" (docs); "[ADK 2.0](https://adk.dev/2.0/)" (docs).
- Google, "[Sundar Pichai at I/O 2026](https://blog.google/innovation-and-ai/sundar-pichai-io-2026/)", May 2026; "[7 highlights from Google Cloud Next '26](https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/google-cloud-next-26-recap/)", April 2026.
- TechTarget, "[Gemini Enterprise Agent Platform adds 'connective tissue' to Vertex AI](https://www.techtarget.com/news/Gemini-Enterprise-Agent-Platform-adds-connective-tissue-to-Vertex-AI/857168/)", 23 April 2026; InfoQ, "[Google Cloud Introduces Agents CLI](https://www.infoq.com/news/2026/04/agents-cli-google-cloud/)", 28 April 2026.
- Databricks, "[Announcing GA of Genie Ontology](https://www.databricks.com/blog/announcing-ga-genie-ontology)", 11 November 2026.
- Databricks, "[Agent Bricks: Data + AI Summit 2026](https://www.databricks.com/blog/agent-bricks-dais-2026)", 16 June 2026; "[What is Agent Bricks?](https://docs.databricks.com/aws/en/agents/concepts/)" (docs, updated 17 November 2026); "[What's new with Unity Catalog at Data + AI Summit 2026](https://www.databricks.com/blog/whats-new-unity-catalog-data-ai-summit-2026)", June 2026.
- SiliconANGLE, "[Key takeaways from day two of the Databricks Data + AI Summit](https://siliconangle.com/2026/06/17/key-takeaways-day-two-databricks-data-ai-summit/)", 17 June 2026.
- Snowflake, "[Cortex Agents](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents)", "[Overview of Snowflake CoCo](https://docs.snowflake.com/en/user-guide/cortex-code/cortex-code)", "[Cloud Agents](https://docs.snowflake.com/en/user-guide/cortex-code/cortex-code-snowsight/cloud-agents)", "[Model availability](https://docs.snowflake.com/en/user-guide/snowflake-cortex/model-availability)" (docs); "[2026 feature updates](https://docs.snowflake.com/en/release-notes/new-features-2026)"; "[Cortex AI Gateway GA](https://docs.snowflake.com/en/release-notes/2026/other/2026-11-03-cortex-ai-gateway-ga)", 3 November 2026.
- DAanalytics, "[Snowflake Expedition 2026: announcements and what to check](https://www.daanalytics.nl/snowflake-expedition-2026-announcements/)", 5 November 2026.
- The Pragmatic Engineer, "[Software engineering after code becomes cheap, with Satya Nadella](https://www.youtube.com/watch?v=0NE89Nzfk20)", 16 November 2026 ([summary](/podcasts/pragmatic-engineer/2026/11/software-engineering-after-code-becomes-cheap-with-satya-nadella/)); Uber's AI infra ([summary](/podcasts/pragmatic-engineer/2026/10/ubers-ai-infra-from-the-inside/)); Stratechery, Agents over bubbles ([summary](/podcasts/stratechery/2026/03/agents-over-bubbles/)).
