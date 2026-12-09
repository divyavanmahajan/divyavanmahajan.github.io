---
title: "Interoperable Context: OpenAI, Microsoft, Nvidia and Notion Want Your Agent Context to Travel"
description: "Four companies signed a short letter promising standards so the skills, instructions and knowledge you build for one AI agent work in another. What it covers, what it leaves out (your agent's memory), who is missing, and what an enterprise architect should do now."
pubDate: 2026-12-09
author: "Divya van Mahajan"
categories: ["AI", "Enterprise Architecture"]
tags: ["enterprise-context", "context-engineering", "ai-agents", "platform-strategy", "mcp"]
series: "platform_plays-010"
draft: false
linkedin: false
---

On Monday, 7 December, OpenAI, Microsoft, Nvidia and Notion published a short open letter called [Interoperable Context](https://interoperable-context.org/en/letter). Bloomberg broke the story; [The Verge](https://www.theverge.com/ai-artificial-intelligence/1051371/nvidia-microsoft-openai-ai-agents-connect), [SiliconANGLE](https://siliconangle.com/2026/12/07/nvidia-microsoft-openai-and-notion-form-ai-data-interoperability-consortium/) and others followed. The promise: the context you build for one AI agent should work in the next one.

In [The Context Wars](/posts/2026/12/enterprise-context-layers-compared/) I argued that context is where the next lock-in is being decided. This letter is the first time big vendors have said, in writing, that some of that context should be portable. It is worth reading closely, because the most interesting part is what it leaves out.

## What was announced

The letter is about 600 words long. Its core is one commitment:

> "Where standards already exist, we will adopt and extend them. Where they don’t, we will develop them together as AI evolves."

The four companies call themselves collaborators and invite others to join a working group by email. That is all. There is no specification, no governance body, no list of deliverables and no dates. [CIO.com](https://www.cio.com/article/4257901/openai-microsoft-nvidia-push-standards-to-let-enterprises-switch-ai-agents-more-easily.html) noted that the letter "did not specify a timeline for developing new standards or identify which forms of context would be prioritized."

Notion seems to be the driver. Its CEO Ivan Zhao [wrote on X](https://thetechsignal.co/2026/12/07/interoperable-context-ai-agents-openai-microsoft-nvidia-notion/) that "Customers’ context belongs to customers, and it should work across every model and every agent." Microsoft's Charles Lamanna [said](https://www.pymnts.com/news/artificial-intelligence/2026/tech-giants-team-up-to-make-ai-data-portable/) customers "should own and control the data that powers their agents". These are statements of intent, not product commitments.

## What "context" means here

The letter defines context as "our habits and preferences, the sources we trust, how we work, what a good email looks like." It then gives three examples of context that should be interoperable:

- **A shared knowledge base** that many agents can use.
- **Plugins, skills and instructions** "reused from a single source in any agent".
- **Documents and artifacts** that one agent creates and another can pick up.

The business case is easy to follow. A team adopts a new coding agent that already knows the codebase. A support team runs several agents on one knowledge base with the same skills.

Then comes the carve-out. The letter says users and platforms "may reasonably expect conversation histories, memories, personalization, and other internal states to be kept private within an agent or host platform". Providers may also protect "proprietary model and system information".

So the line is this. What you **write** (instructions, skills, documents, connectors) should travel. What the platform **learns** about you (memory, personalization, chat history) can stay where it is. That second category is exactly what makes switching hard. As Counterpoint's Neil Shah told CIO.com: "You might be able to port your files to a rival agent, but leaving behind two years of learned behavioral memory will still feel like starting from scratch".

## How it fits next to MCP, Agent Skills and A2A

The letter names four existing standards as "just the start". Each covers a different slice of context:

- **[MCP](https://modelcontextprotocol.io/)** connects agents to tools and live data. Anthropic created it.
- **[AGENTS.md](https://agents.md/)** is a plain file of instructions for coding agents, which its site says is "used by over 60k open-source projects". OpenAI started it.
- **[Agent Skills](https://agentskills.io/)** packages procedures as folders with a `SKILL.md` file. Anthropic created it and [says](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation) more than 70 agent platforms support it.
- **[Agent Plugins](https://agent-plugins.org/)** bundles skills and MCP server settings into one package. Its steering committee has maintainers from Amazon, Cursor, Microsoft, OpenAI and Vercel.

**A2A**, the agent-to-agent protocol that Google started, is not named. That makes sense: the letter is about what agents read and reuse, not how they talk to each other.

There is an awkward overlap. MCP, AGENTS.md and Agent Skills, plus A2A, already live at the Linux Foundation's [Agentic AI Foundation](https://aaif.io/news/agentic-ai-foundation-announces-four-new-projects) (AAIF), which OpenAI co-founded with Anthropic and Block a year ago. [Implicator](https://www.implicator.ai/nvidia-openai-microsoft-notion-form-new-consortium-expand/) points out that the letter does not say how the new group will govern its work or whether it will work with that foundation. A second venue for the same standards is not obviously a good thing.

What the existing standards don't cover yet is where a working group could add something: a common format for a shared knowledge base, a way to hand a half-finished artifact from one agent to another, and permissions and provenance that travel with the context. Gartner's Sumit Agarwal made the last point to CIO.com: "Data payloads may also need to include source details and identity and access controls so that systems can enforce context boundaries correctly".

## Who is missing, and why that matters

The four logos are OpenAI, Microsoft, Nvidia and Notion. [ITPro](https://www.itpro.com/artificial-intelligence/agentic-ai/nvidia-openai-and-microsoft-team-up-on-agent-interoperability-consortium) noted that "Anthropic and Google were notably missing". Anthropic created two of the four standards the letter builds on. Google runs A2A and Gemini. AWS, Salesforce, SAP, ServiceNow, Databricks and Snowflake are not there either. I found no public response from Anthropic or Google.

This matters for two reasons. First, portability is only as good as the destinations. If the agent you want to move to is not in the group, the pledge does not help you. Second, it says something about motive. Shah again: "Every vendor loves open standards when they are trying to commoditize a rival’s advantage, but that approach changes the moment it threatens their own margins". Skills and MCP both started at Anthropic. A pledge to make skills portable, signed by Anthropic's competitors, also makes it easier to move those skills *away* from Claude. That is my reading, not something the letter says. It can be good for customers and good for the signatories at the same time.

## What an enterprise architect should do now

You don't need to wait for the working group. Most of the value is already available in the formats the letter names.

1. **Write context in open formats.** Repository instructions in `AGENTS.md`. Procedures as Agent Skills. Packages in the Agent Plugins layout. Connections to your systems through MCP. Then one source feeds every agent you use, which is the letter's own example.
2. **Own your context layer.** Keep authoritative knowledge (policies, definitions, runbooks, templates) in stores you control: Git repositories, a governed knowledge base, your semantic layer. Treat any assistant's memory as a cache, not as the system of record. This is the same advice as in [The Context Wars](/posts/2026/12/enterprise-context-layers-compared/): own the exact core.
3. **Keep the harness, the model and the context separate.** The [harness](/posts/2026/12/agent-harness-compared/) and the [front door](/posts/2026/12/agent-interaction-layer-compared/) will keep changing. Your context should not have to change with them.
4. **Ask every vendor export questions.** Can I export my agents' instructions, skills and plugins in Agent Skills / Agent Plugins format? Can agents from other vendors read your context layer over MCP, on equal terms? Can I export knowledge graphs or ontologies in an open format? Can I export memory, and in what form? Do permissions and provenance come with the export? Will you join this group or the AAIF? The answers to the first five questions count for more than the last one.

## What to watch

- **Who signs next.** Anthropic, Google and AWS joining would turn this from a coalition into an industry standard.
- **The first deliverable.** A knowledge-base format, an artifact hand-off format or a permissions model would each show what the group thinks is missing.
- **The AAIF question.** Whether new work goes to the Linux Foundation or stays in a vendor-run group.
- **Memory.** Whether anyone moves memory from the private side of the line to the portable side. That is where switching costs really sit.
- **Shipping products.** Whether Copilot, ChatGPT and Notion actually export in these formats. Pledges are cheap; export buttons are not.

## What the podcasts said

The [AI Daily Brief of 8 December](https://divyavanmahajan.github.io/podcasts/ai-daily-brief/2026/12/apparently-anthropic-just-solved-math/) covered the letter in its headlines. Host Nathaniel Whittemore summed up the scope: "MCP, agents.md, agent skills, plugins, connectors." His verdict: "I am here for anything that reduces lock-in, so all of this sounds good to me." He also quoted Zhao: "We care about what the agent reads and writes."

Three weeks earlier, Microsoft's Satya Nadella made the same argument on [The Pragmatic Engineer](https://divyavanmahajan.github.io/podcasts/pragmatic-engineer/2026/11/software-engineering-after-code-becomes-cheap-with-satya-nadella/): keep the context layer separate from the model, because then "Your memory and context is yours". Note the word *memory*. The letter his company signed puts memory on the private side of the line.

The lock-in worry has come up on the AI Daily Brief all year:

- [AI's Battle for Your Context](https://divyavanmahajan.github.io/podcasts/ai-daily-brief/2026/01/ais-battle-for-your-context/) (January): every new app launch gathers more personal context, which raises "the switching costs of leaving".
- [How to build a personal context portfolio and MCP server](https://divyavanmahajan.github.io/podcasts/ai-daily-brief/2026/04/how-to-build-a-personal-context-portfolio-and-mcp-server/) (April): a do-it-yourself version of the letter, with your context kept as markdown files you own.
- [CEO-led AI gets 3x the ROI](https://divyavanmahajan.github.io/podcasts/ai-daily-brief/2026/06/ceo-led-ai-gets-3x-the-roi/) (June): the debate over whether Claude Tag was "turning your company's context into vendor lock-in".
- [How to choose your personal AI agent](https://divyavanmahajan.github.io/podcasts/ai-daily-brief/2026/10/how-to-choose-your-personal-ai-agent/) (October): "fairly big switching costs around personal agents because of all the context and settings."

The episodes are summarised on this site; the quotes are from the transcripts.

## References

- Interoperable Context, "[Interoperable Context: Promoting greater choice across the AI ecosystem](https://interoperable-context.org/en/letter)", last updated 7 December 2026.
- The Verge, "[Nvidia, Microsoft, and OpenAI team up to connect AI agents](https://www.theverge.com/ai-artificial-intelligence/1051371/nvidia-microsoft-openai-ai-agents-connect)", 7 December 2026.
- SiliconANGLE, "[Nvidia, Microsoft, OpenAI and Notion form AI data interoperability consortium](https://siliconangle.com/2026/12/07/nvidia-microsoft-openai-and-notion-form-ai-data-interoperability-consortium/)", 7 December 2026.
- Implicator.ai, "[OpenAI's Agent Pact Leaves Your Memories Behind](https://www.implicator.ai/nvidia-openai-microsoft-notion-form-new-consortium-expand/)", 7 December 2026.
- The Tech Signal, "[OpenAI, Microsoft, Nvidia and Notion pledge portable context for AI agents](https://thetechsignal.co/2026/12/07/interoperable-context-ai-agents-openai-microsoft-nvidia-notion/)", 7 December 2026.
- PYMNTS, "[Tech Giants Team Up to Make AI Data Portable](https://www.pymnts.com/news/artificial-intelligence/2026/tech-giants-team-up-to-make-ai-data-portable/)", 7 December 2026.
- ITPro, "[Nvidia, OpenAI, and Microsoft team up on agent interoperability consortium](https://www.itpro.com/artificial-intelligence/agentic-ai/nvidia-openai-and-microsoft-team-up-on-agent-interoperability-consortium)", 8 December 2026.
- CIO.com, "[OpenAI, Microsoft, Nvidia push standards to let enterprises switch AI agents more easily](https://www.cio.com/article/4257901/openai-microsoft-nvidia-push-standards-to-let-enterprises-switch-ai-agents-more-easily.html)", 8 December 2026.
- Agentic AI Foundation, "[Agentic AI Foundation Announces Four New Projects](https://aaif.io/news/agentic-ai-foundation-announces-four-new-projects)", 22 October 2026; Anthropic, "[Donating Agent Skills to the Agentic AI Foundation](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation)", 22 October 2026.
- [Agent Plugins](https://agent-plugins.org/), [AGENTS.md](https://agents.md/), [Agent Skills](https://agentskills.io/), [Model Context Protocol](https://modelcontextprotocol.io/).
