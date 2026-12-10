---
title: "Building a bare-metal cloud provider with 48 people: Railway"
date: 2026-12-09
show: pragmatic-engineer
url: "https://newsletter.pragmaticengineer.com/p/building-a-bare-metal-cloud-provider"
youtube: "https://www.youtube.com/watch?v=S6r0rjsbcGg"
duration_min: 98
hosts: ["Gergely Orosz"]
guests: ["Jake Cooper"]
description: "Railway's Jake Cooper argues that owning redundant bare-metal hardware, heavy automation and agent-driven engineering let a team of under 50 run a cloud serving millions of users."
tags: ["cloud-infrastructure", "bare-metal", "rust", "ai-agents", "security", "engineering-culture"]
source_transcript: "pragmatic-engineer/episodes/2026/12/2026-12-09-building-a-bare-metal-cloud-provider-with-48-people-railway.md"
draft: false
---

## Thesis

Railway founder and CEO Jake Cooper argues that a small team can run a cloud provider on its own hardware. He says this works if the hardware is designed for redundancy, operations are heavily automated, and engineers who have taste, structure and agency steer AI agents. He also argues that AI will create far more software than existing CPU capacity can host. Host Gergely Orosz presses him on the economics, the team's size and Railway's October security incident.

## Key points

- **Scale.** Cooper cites about 5 million users, 250 million deploys per month, more than $100 million in revenue, eight data centers and a team of 48.
- **Bare-metal economics.** After Google Cloud outages, Cooper took a bare-metal plan to a skeptical board. His napkin math showed a server paying for itself in about two and a half months. The payback period is longer now that hardware costs more, but he reports 60% gross margins on metal. Railway still rents capacity on Google Cloud and AWS when demand outpaces the hardware it can buy.
- **No on-site staff.** Railway designs its own racks with dual or triple redundancy. Cooper describes pulling a cable on a rack carrying customer workloads with no disruption. On-site contractors replace failed parts from automatically generated tickets.
- **Agents as users.** According to Cooper, AI-native usage through tools like Claude or Cursor rose from under 5% to 70% this year. He credits Railway's open, Stack Overflow-style support forum for making it visible to models.
- **Rust and verification.** Cooper would start in Rust today because its compile-time checks suit the agent validation loop. He expects to remove Go from the stack. He says the team's custom Rust file system was written purely with agents and formal validation.
- **Culture.** Onboarding is a six-week ramp that ends with engineers choosing what the company needs. AI spending is uncapped, at roughly $5 million a year on Anthropic. Cooper rejects the "996" schedule (9am to 9pm, six days a week) and says individual contributors rarely need to work weekends.
- **Security incident.** Cooper says attackers using models with their safeguards removed targeted customers' AI keys for distillation attacks. Railway now continuously scans its own code with models and favors broad, fast public disclosure.

## Quotes

> "Inference makes tokens, tokens makes code, code has to be hosted somewhere" — Jake Cooper

> "You should be writing almost an infinite number of tests. They're basically free now, right?" — Jake Cooper
