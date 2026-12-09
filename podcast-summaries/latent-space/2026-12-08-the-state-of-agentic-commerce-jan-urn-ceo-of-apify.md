---
title: "⚡ The State of Agentic Commerce — Jan Čurn, CEO of Apify"
date: 2026-12-08
show: latent-space
url: "https://latent.space/p/apify"
duration_min: 24
hosts: ["Alessio Fanelli", "swyx"]
description: "Apify's Jan Čurn argues agents will eventually need wallets and economic autonomy. For now, a single API key to a marketplace of tools is how agents actually buy."
tags: ["agentic-commerce", "payments", "marketplaces", "mcp", "web-scraping", "security"]
source_transcript: "latent-space/episodes/2026/12/2026-12-08-the-state-of-agentic-commerce-jan-urn-ceo-of-apify.md"
draft: false
---

## Thesis

Jan Čurn, co-founder and CEO of Apify, argues that the first purchases agents make will be API calls rather than consumer goods. He expects agents to eventually hold their own money. Today, though, customers still hand agents fixed API keys, so Apify sells one key to a large community-built marketplace of tools. swyx frames Apify as a candidate "OpenRouter of tools." Čurn says the company's moat is the network effect of that marketplace.

## Key points

- **Marketplace scale.** Čurn describes about 100,000 tools ("actors"), mostly for web data, built by roughly 5,000 community developers. He says Apify has around 100,000 customers and about $80M ARR, growing three times year over year. Payouts to creators are about $2M per month, four times last year's level.
- **Agentic payments are still tiny.** Čurn puts x402 global monthly volume at about $1.5M and MPP, the open protocol from Stripe and Tempo, at about $1,500. Most customers subscribe with a credit card, copy an API key once and never return to the UI.
- **Why support them early.** Apify bills variably, by events or compute, which makes these standards hard to fit. Čurn calls the recent MPP support, announced with Stripe, a strategic bet. The aim is to avoid spending half a year rebuilding billing later.
- **Homegrown billing.** Apify moved from Braintree to Stripe for payments but built its own billing system. A bug this year capped invoices at 1,000 per day; the fix raised the cap to 10,000.
- **Network as moat.** Čurn says OpenRouter became the default marketplace for inference, which is why Stripe paid a premium for it. He argues that as software becomes cheap to write, networks and distribution are what cannot be generated.
- **Security and 2027 plans.** Čurn says Apify is investigating an ongoing incident and contacted customers immediately. He believes systems in general can no longer be fully protected. For 2027 he points to agent experience via MCP and integrations such as Lovable. He calls distribution the real bottleneck.

## Quotes

> "if we want agents to, to, to complete ever longer jobs and more complicated ones, uh, at some point we'll have to give them money and, uh, some, uh, like economic autonomy." — Jan Čurn

> "I just believe, like, systems in general are, are impossible to protect now." — Jan Čurn
