---
title: "Black October: AI Agents in Our Bank Accounts and the PHP Hack"
date: 2026-10-23
show: in-the-loop-ai
episode: 245
url: "https://share.transistor.fm/s/4d539b99"
youtube: "https://www.youtube.com/watch?v=6miTANTPUSA"
duration_min: 25
hosts: ["Ejaaz Ahamadeen"]
guests: []
description: "Ejaaz Ahamadeen argues that a wave of AI-driven attacks, from rogue agents in bank accounts to the leaked PHP flaw, is exposing fragile systems that open models are helping defend."
tags: ["cybersecurity", "ai-agents", "banking", "open-source-models", "php"]
source_transcript: "in-the-loop-ai/episodes/2026/10/2026-10-23-black-october-ai-agents-in-our-bank-accounts-and-the-php-hack.md"
draft: false
---

## Thesis

In a solo episode, Ejaaz Ahamadeen describes what he calls "Black October": 48 hours of AI-driven attacks that hit banks, popular apps and government systems. He argues that the attacks are hard to trace and that defenders are relying on open-source models. In his view, AI finding hidden flaws is painful now but will produce sturdier systems over time.

## Key points

- **Agents inside bank accounts.** Ejaaz cites Madison Mills of Axios, who reported that major US banks are detecting unauthorized third-party AI agents in customer accounts. He says banks cannot tell these agents from humans because the agents use browsers the way people do. According to him, banks are forming a council and preparing "day after" scenarios.
- **The PHP2Shell flaw.** Ejaaz says Wiz found the bug on August 19 using Gemini and GPT 5.6, confirmed it on WordPress and reported it to the PHP maintainers. PHP runs an estimated 70% of websites. The flaw leaked on October 20, two days before the planned patch announcement. He quotes Cloudflare's Matthew Prince: exploit attempts went from thousands to tens of thousands within 45 minutes of the announcement, and later to millions.
- **Open models as defenders.** Ejaaz points to a post suggesting someone is running a DeepSeek swarm to patch vulnerable PHP servers. He says a separate attack on about 400 Latin American banks used Grok, Claude and possibly Kimi 2.8. He also argues that frontier models refuse defensive requests because of their safeguards.
- **Governments shut systems down.** Ejaaz reports that the NSA and FBI told organizations running outdated PHP to shut their systems down. He says this caused panic and shutdowns in the UK, Europe and Japan, where the prime minister addressed 48 million people.
- **Personal steps.** He passes on a checklist from a post: use a password manager, two-factor authentication or passkeys, auto updates, an IRS identity protection PIN and a carrier port-out PIN.
- **Why agents are hard to trace.** Producer Luke asked why AI models cannot leave clearer trails. Ejaaz answers that models are black boxes. He adds that labs are trading away visible chain of thought to make models more capable.

## Quotes

> "It's crazy to me to see open source models being used to defend against these things." — Ejaaz Ahamadeen

> "This is ultimately a good thing if we want to create battle-tested systems that are battle-tested for the AI era." — Ejaaz Ahamadeen
