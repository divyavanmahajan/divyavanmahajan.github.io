---
title: "AWS re:Invent 2026: Capacity, Inference and Trust for the Agent Era"
description: "AWS's re:Invent 2026 announcements, sorted by the layers that matter for running agents in production: models and chips, the agent control plane, data and context, security, and the work agents themselves. Plus what changed in AWS's strategy."
pubDate: 2026-12-04
author: "Divya van Mahajan"
categories: ["AI", "Enterprise Architecture"]
tags: ["aws", "ai-agents", "agent-governance", "enterprise-context", "ai-strategy"]
series: "platform_plays-003"
draft: false
linkedin: false
---

AWS published a long [re:Invent 2026 news briefing](https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates), with more than 80 launches. Its framing is that agents need three things: **capacity, inference and trust**. In Amazon's words, "Capacity, inference, and trust are the foundation the agent era runs on." Below I've sorted the announcements by layer, then added what I think changed. All figures are Amazon's own.

## Models and chips: AWS now has a model of its own

- **Amazon Ergo** is an open-weights reasoning model for software engineering and agents. Amazon pitches it as the fastest and lowest-cost model for enterprise agents, running at more than 400 output tokens per second on Bedrock on Trainium3, and also available in Kiro. The AI Daily Brief [reported](/podcasts/ai-daily-brief/2026/12/bezos-is-back-with-americas-best-open-ai-model/) that Jeff Bezos announced it himself: a 1.1-trillion-parameter mixture-of-experts model with 55 billion parameters active per token.
- **Trainium3SR** pairs Trainium3 with a new SRAM-based chip to make inference faster. Trainium4 is said to be beating its targets ahead of a 2027 launch. There are also Graviton5 instances and Nitro v7. For customers who want Nvidia, there are P7-VeraRubin UltraServers.

## The agent control plane: the biggest step

- **AWS Greenlight** (preview) lets you write the rules an agent must follow in plain language. Automated reasoning then turns them into deterministic rules "that get followed every time."
- **Amazon Bedrock Gateway** (gated preview) sets dollar spending limits per user, group or IAM role. Requests stop before they reach the model once a limit is hit, and every change is logged. **Smart routing** sends each request to the cheapest suitable model within a family.
- **IAM for agents**, AgentCore cost visibility and payments, and CloudWatch agent experiments complete the picture. Amazon calls its approach "trust in depth": an agent gets only the access its job needs, every action traces back to who took and approved it, and there are rules the agent can't work around.

## Data and context: a semantic layer, free to build

- **AWS Context** is now generally available. It builds "a living map" of how a company's data connects, including business terms, rules and policies, so agents query a graph instead of searching many separate sources. Creating and storing context graphs is free across Aurora, RDS, DynamoDB, Athena, Redshift and S3 Tables.
- **Amazon Athena now runs on DuckDB** (preview), and DuckDB SQL is to become "the universal language for AWS analytics" across EMR and Redshift through 2027. The reason given: agents fire off dozens of queries at once and need answers in milliseconds.

## Security at machine speed

- **AWS Continuum**, AWS's autonomous security service, now covers discovering and protecting agents, responding to threats and securing the software supply chain. It uses frontier models including Anthropic's Mythos and OpenAI's GPT-6 Cyber.
- AWS's MadPot honeypot research found that **internet-exposed AI systems are now the fastest-growing target**: self-hosted inference servers, model gateways and MCP servers.
- **Project C2** combines AI agents with automated reasoning. AWS says it found more than 800 bugs across 22 popular open-source projects.

## Work and developer agents

- **AWS Quick** is becoming a place where people and agents work together, with AI document tools, industry solutions and a Kiro integration. 3M is rolling it out to 30,000 employees, and about 100,000 Allianz employees use AllianzGPT on Quick to build and share agents.
- **Kiro Crew** is a shared team workspace for coding agents: shared memory and skills, and one developer's corrections become skills for the whole team.
- **Partners:** AWS AI Factories now run **Claude on-premises**, inside customers' own data centres, for the first time. OpenAI's GPT-6 Cyber comes to Bedrock with up to $25 million in credits.

## What changed

**1. AWS is no longer purely modular.** In 2024, Ben Thompson described AWS as betting that every layer of AI would become a commodity, with customers simply using AI wherever their data already sits. My [previous post](/posts/2026/12/ai-stack-integration-two-years-on/) looked at how that view has held up. This re:Invent shows AWS hedging: its own top open model, its own inference silicon, and a model served on its own chip, while Bedrock stays multi-model. That matches the two-tier pattern: integrated at the frontier, modular below it.

**2. Governance is now a product, not a slide.** Spending caps per identity, deterministic policy enforcement, and an identity for each agent are exactly what enterprises have been asking for before scaling agents. The open question is scope: does Bedrock Gateway govern only Bedrock models, or everything an organisation runs?

**3. Context is the new battleground.** AWS Context, free to build, is a clear bid to hold the semantic layer that agents depend on. Microsoft made the same move with Microsoft IQ two weeks earlier, and Databricks and Snowflake are competing for the same ground. I cover the Microsoft side in [the companion post on Ignite 2026](/posts/2026/12/microsoft-ignite-2026-agents/).

## Questions I'd ask AWS

- When will Greenlight be generally available, and how is it priced?
- Can Bedrock Gateway and IAM for agents govern models and agents outside Bedrock?
- How does AWS Context work alongside existing catalogues such as Unity Catalog or Purview, rather than replacing them?

## References

- Amazon, "[AWS re:Invent 2026: AI innovations, AWS news and launches](https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates)", updated 3 December 2026.
- The AI Daily Brief, "[Bezos Is Back With America's Best Open AI Model](/podcasts/ai-daily-brief/2026/12/bezos-is-back-with-americas-best-open-ai-model/)", 2 December 2026.
- Ben Thompson, "[AI Integration and Modularization](https://stratechery.com/2024/ai-integration-and-modularization/)", Stratechery, June 2024.
