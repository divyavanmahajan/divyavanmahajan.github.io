---
title: "Inside Lovable: Engineering the $13B Vibe Coding Machine — A Latent Space × Syntax.fm Special"
date: 2026-12-10
show: latent-space
url: "https://latent.space/p/lovable"
duration_min: 36
hosts: ["Alessio Fanelli", "swyx"]
description: "Lovable's CTO argues the bottleneck in building software has moved from writing code to wiring up services and running a business, so Lovable is bundling hosting, data, payments and business operations around its agent."
tags: ["vibe-coding", "coding-agents", "multi-agent", "model-routing", "rust", "developer-tools"]
source_transcript: "latent-space/episodes/2026/12/2026-12-10-inside-lovable-engineering-the-13b-vibe-coding-machine-a-latent-space.md"
draft: false
---

## Thesis

Lovable co-founder and CTO Fabian argues that models are now good enough that code generation is largely solved for his users. The remaining friction is in hosting, databases, payments, analytics and the real-world work of running a business. His engineering advice is to build for what current models can do rather than over-invest in future capabilities. He also says to verify agent output before scaling it across many parallel agents.

## Key points

- **Scale.** In the intro, swyx cites a $13 billion valuation, about 600 million in annualized revenue, more than 70 million projects built and over a billion visits a month.
- **From prompt to platform.** Fabian traces Lovable from a single LLM call with regex-extracted code (the GPT Engineer days) to forkable agents and computers. Up to 100 agents can explore solutions in parallel and merge the results. He adds that verification is what makes this scale. For businesses, that means product metrics and payments, not just build errors, since 80% of users want to monetize.
- **No CMS.** An internal "Kill CMS" memo argued that a database plus natural-language editing and a preview replaces a traditional CMS.
- **Avoiding slop.** Lovable's design team runs eval sets on initial generations so that, without user direction, output looks professionally designed rather than generic.
- **Model economics.** Pricing moved from one credit per message to output tokens after verbose new models hurt gross margin. A routing model sends simple requests to fine-tuned open-source models. The team has also "de-harnessed" to adapt quickly across model families.
- **Rewriting Vite in Rust.** Engineer Rafa rewrote Vite in Rust (Orange Juice) in about a week. Fabian says this was feasible because a build tool's outputs are verifiable, and RAM savings matter at a million runs a day.
- **Next frontier.** Lovable is moving into marketing, sales, support agents, incorporation (possibly via Estonia's API), bank accounts and credit cards for users and their agents.

## Quotes

> "I think as long as you're able to, to verify what you're doing, you can, you can start scaling it out, right?" — guest

> "we might have optimized our harness a lot for one model, but then, like, all of that work is kind of just thrown out the window" — guest
