---
title: "Three Agentic Strategies: Microsoft, Google and AWS Through the Platform Lens"
description: "Microsoft, Google and AWS all announced agent platforms in 2026, and on paper they look alike. Seen through platform strategy, they are playing three different games: the incumbent's envelopment, the full-stack aggregator, and the arms dealer moving up the stack."
pubDate: 2026-12-04
author: "Divya van Mahajan"
categories: ["AI", "Enterprise Architecture"]
tags: ["platform-strategy", "ai-agents", "microsoft", "google", "aws", "aggregation-theory", "ai-strategy"]
series: "platform_plays-005"
draft: false
linkedin: false
---

In 2026, all three big clouds told the same story: agents are here, they need context and governance, and we have a platform for both. Lay their announcements side by side and the feature lists converge: agent identities, spending caps, model routing, sandboxes, a context graph and a gateway.

Seen through the platform frameworks from this series, though, they are playing three different games. This post compares Microsoft ([Ignite, November](/posts/2026/12/microsoft-ignite-2026-agents/)), AWS ([re:Invent, December](/posts/2026/12/aws-reinvent-2026-agents/)) and Google (Cloud Next in April, I/O in May and Gemini at Work in October), and asks which strategy each one is following.

## What Google announced (the one I haven't covered yet)

- **Gemini Enterprise Agent Platform** ([Cloud Next '26, April](https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/google-cloud-next-26-recap/)) is the successor to Vertex AI: one place to build, govern and scale agents. It includes Agent Studio (low-code), Gemini models and Anthropic's Claude.
- **Agentic Data Cloud** adds a Knowledge Catalog, which acts as "a dynamic map of your entire business", and a **Cross-Cloud Lakehouse** on Apache Iceberg, so you can query data where it sits, "even if it's in AWS".
- **TPU 8t and 8i**: Google claims 80% better performance per dollar for inference. The agentic security agents come from the Wiz acquisition.
- **The Gemini agent** ([Gemini at Work, October](https://cloud.google.com/blog/products/ai-machine-learning/welcome-to-gemini-at-work-2026)): "your new single, universal agent for work". It is reachable from Workspace, *Microsoft 365* and Slack. It can create coworker agents with their own Workspace accounts. "Gemini is the agent, and the model underneath it is a separate choice": it routes between Gemini and Claude. Governance covers a cryptographically attested identity per agent, an Agent Sandbox, an **Agent Gateway** that acts as a firewall for all agent traffic, and real-time spending caps.
- **For consumers** ([I/O, May](https://blog.google/innovation-and-ai/sundar-pichai-io-2026/)): Search agents that monitor and book things for you, **Gemini Spark** (a personal agent that will run inside Chrome), and Antigravity 2.0 for managing groups of agents. Gemini 4 Argon followed in October.
- **Standards:** Google wrote A2A (agent-to-agent communication, now at the Linux Foundation), AP2 (agent payments) and, with Shopify, UCP (agentic commerce).

## The same features, three different games

### Microsoft: the incumbent's envelopment

Microsoft calls Copilot "the new OS for work". Office now runs *inside* Copilot, and so does Salesforce. Copilot Code builds your own SaaS apps, Autopilot works around the clock, and Work IQ underneath is "the most important database for any organization".

This is **platform envelopment** played from an installed base: take the place where knowledge workers already spend their day, then absorb the neighbouring apps into it. It is also the move Ben Thompson [described in September](https://stratechery.com/2026/apps-agents-and-aggregation/): a bid to be both the *platform* and the *Aggregator*. Copilot wants to be the one interface every other app becomes a supplier to. Microsoft's long-standing aim has been to own the interface and make others integrate on its terms. In the agent era, that interface is the agent.

On the stack axis Microsoft sits in the middle, as it did in 2024: model-agnostic in the platform (11,000 models, a router), but designing its own models together with the tools they run in (Decision, Code 2, Cyber 2), and its own silicon (Maia, Cobalt).

### Google: the full-stack aggregator, now in the enterprise

Google is the only one of the three that owns **every layer and both front doors**: chips (TPU 8), frontier models (Gemini 4), the agent software it runs on (Antigravity), consumer entry points (Search, Chrome, Android, the Gemini app) and a work suite (Workspace). In 2024, Nadella called Google "the Apple or maybe the new Google model" of AI, the vertically integrated one. Thompson said it was "up to Google to prove me wrong" about integration. In 2026 Google is making that case at scale. Kurian says plainly that "vertical integration delivers significantly better price-performance than the generic setups."

Its enterprise move is aggressive in a specific way. The Gemini agent runs *inside Microsoft 365 and Slack*, and the lakehouse reads *data stored in AWS*. That is envelopment aimed at the other two: be the agent and the context layer on top of a rival's installed base. Google's third play is **standards**. A2A, AP2 and UCP let it write the rules for how agents talk, pay and shop, the protocol play from [my agentic commerce post](/posts/2026/12/ai-shopping-agents-platform-plays/).

### AWS: the arms dealer moving up the stack

AWS's slogan is the tell: "Capacity, inference, and trust are the foundation the agent era runs on." That is a supplier's pitch. AWS has no work suite and no consumer agent of its own in this space (Amazon's retail front door is defended separately, with Rufus and by blocking other companies' agents). Its traditional strategy is the one Thompson described in 2024: treat every layer as modular and win on **data gravity**, meaning customers use AI where their data already lives.

2026 shows it hedging in both directions:
- **Down the stack**, it now has its own open-weights model (Ergo) served on its own chip (Trainium3SR).
- **Up the stack**, AWS Quick, Kiro Crew and Connect are its first real bids for an interface of its own.

Its sharpest differentiator is in governance: **automated reasoning**, meaning mathematical proof, turns plain-language rules into deterministic limits that an agent can't argue its way around (Greenlight). Its biggest giveaway is context: AWS Context graphs are free to build, which makes sense for a company that earns money on the compute and storage underneath.

## Where they converge, and where the fight really is

Line the three up layer by layer and the convergence is striking:

- **Front door (interface):**
  - *Microsoft:* Copilot (Chat, Cowork, Code, Autopilot, Workspaces).
  - *Google:* the Gemini agent, Search agents, Spark and Chrome.
  - *AWS:* Quick, Kiro and Connect, all recent.
- **Context:**
  - *Microsoft:* Microsoft IQ, served to any MCP harness.
  - *Google:* Knowledge Catalog and the Cross-Cloud Lakehouse.
  - *AWS:* AWS Context (free graphs) and DuckDB SQL everywhere.
- **Control plane:**
  - *Microsoft:* Agent 365, Azure AI Gateway, Entra Agent ID and an MCP Firewall.
  - *Google:* attested agent identity, Agent Gateway and per-project spending caps.
  - *AWS:* Greenlight, Bedrock Gateway, IAM for agents and AgentCore.
- **Models:**
  - *Microsoft:* multi-model with its own MAI models.
  - *Google:* Gemini first, plus Claude.
  - *AWS:* multi-model on Bedrock, plus Ergo.
- **Silicon:**
  - *Microsoft:* Maia and Cobalt.
  - *Google:* TPU 8.
  - *AWS:* Trainium and Graviton.

Two things stand out.

**1. Context and control are now the control points.** Models trail the frontier by a few months and are increasingly swappable (see [The Other Axis](/posts/2026/12/ai-stack-integration-two-years-on/)). So the lasting lock-in comes from whoever holds an organisation's *context*, meaning its business definitions, permissions and memory, and whoever *governs its agents*. That is why all three now offer a context graph and an agent gateway, and why two of them give the context layer away or bundle it at no extra charge.

**2. Each one wants to govern the others.** Microsoft IQ serves any MCP-compatible harness. The Gemini agent works inside Microsoft 365 and Google's lakehouse reads AWS data. AWS Context discovers Databricks and Snowflake catalogues. Each is pitching itself as the neutral layer *over* a multi-vendor estate. In Christensen's terms, agent governance is not yet good enough, so integrated suites win today. Open standards (MCP, A2A, Iceberg) are the forces that will make this layer modular later.

## How they fit the predictions

- **Thompson 2024 (integration versus modularization).** Google, the integrated player, is being proved right at the frontier. Microsoft is still in the middle, now by design. AWS, the modular one, is integrating downwards. The prediction that models would become commodities holds a few months behind the frontier.
- **Thompson 2026 (platform plus Aggregator).** Microsoft and Google are both bidding to be the one interface for work, with Microsoft starting from Office and Google from Search, Android and Workspace. AWS isn't, which leaves it as the main supplier to other companies' agents. That is a good business, but it is the position aggregation theory says gets commoditised.
- **Envelopment (Eisenmann, Parker and Van Alstyne).** All three are trying it. Microsoft envelops SaaS apps, Google envelops Microsoft's and AWS's estates, and AWS envelops data platforms through its catalogues.
- **Standards as a platform play.** Google is the most active here (A2A, AP2, UCP). Microsoft is going after the *rules for verification and transparency* through NIST. AWS is going after the query language (DuckDB SQL).

## What I take from it

- **Choose the front door, the context layer and the control plane as three separate decisions.** The vendors would like you to make them one decision. That is exactly the bundling they are counting on.
- **Ask every vendor whether its control plane governs *other vendors'* agents and models,** and how its identities federate. If the answer is "only ours", it's a product feature, not a control plane.
- **Keep context portable:** open table formats (Iceberg), MCP for tools, A2A for agents, and business definitions you can export. Context is where the next lock-in is being built.
- **Expect the feature lists to keep converging.** What differs is the strategy behind them, and that tells you where each vendor will push you next.

## References

- Google, "[7 highlights from Google Cloud Next '26](https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/google-cloud-next-26-recap/)", April 2026; Thomas Kurian, "[Welcome to Gemini at Work 2026: Introducing the Gemini agent](https://cloud.google.com/blog/products/ai-machine-learning/welcome-to-gemini-at-work-2026)", 8 October 2026; Sundar Pichai, "[I/O 2026: Welcome to the agentic Gemini era](https://blog.google/innovation-and-ai/sundar-pichai-io-2026/)", 19 May 2026; "[Google Search's I/O 2026 updates](https://blog.google/products-and-platforms/products/search/search-io-2026/)".
- Microsoft: see [Microsoft Ignite 2026: Copilot Wants to Be the Operating System for Work](/posts/2026/12/microsoft-ignite-2026-agents/) and its sources.
- AWS: see [AWS re:Invent 2026: Capacity, Inference and Trust for the Agent Era](/posts/2026/12/aws-reinvent-2026-agents/) and its sources.
- Ben Thompson, "[AI Integration and Modularization](https://stratechery.com/2024/ai-integration-and-modularization/)" (June 2024) and "[Apps, Agents, and Aggregation](https://stratechery.com/2026/apps-agents-and-aggregation/)" (September 2026), Stratechery.
- Thomas Eisenmann, Geoffrey Parker and Marshall Van Alstyne, "[Platform Envelopment](https://www.hbs.edu/faculty/Pages/item.aspx?num=38631)", *Strategic Management Journal*, 2011.
