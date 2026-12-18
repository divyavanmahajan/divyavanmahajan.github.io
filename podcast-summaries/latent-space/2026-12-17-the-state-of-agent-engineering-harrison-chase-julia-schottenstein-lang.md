---
title: "The State of Agent Engineering — Harrison Chase & Julia Schottenstein, LangChain"
date: 2026-12-17
show: latent-space
url: "https://latent.space/p/langchain-agents"
duration_min: 80
hosts: ["Alessio Fanelli", "swyx"]
guests: ["Harrison Chase", "Julia Schottenstein"]
description: "LangChain's leaders argue that agents are shifting from tasks to goals, which makes observability, governance, memory and context the hard problems of agent engineering."
tags: ["agents", "agent-engineering", "observability", "memory", "governance", "enterprise-ai"]
source_transcript: "latent-space/episodes/2026/12/2026-12-17-the-state-of-agent-engineering-harrison-chase-julia-schottenstein-lang.md"
draft: false
---

## Thesis

Harrison Chase describes LangChain as a platform for agent engineering, organised around agent behaviour: designed (runtime), observed (observability), improved and governed. He and Julia Schottenstein argue that agents are moving from narrow tasks to longer-running, proactive work toward goals. That shift makes context, memory, feedback, permissions and alignment the main difficulties.

## Key points

- **Company milestones.** The hosts cite a Series C at a $3 billion valuation, 400 teammates and 7,000 customers. Swyx highlights Raven One, a trajectory model for analysing up to five million tokens of traces, which he says is roughly 450 times cheaper than Opus.
- **Goals need alignment.** Chase's thought experiment: an agent told to eliminate all bugs might delete the codebase. The guests say goal design should centre on what people can easily give feedback on. They credit sales startup Actively with this insight.
- **Engine.** LangSmith Engine reads traces, clusters and ranks problems, then proposes a PR, an eval and datasets, with a human still approving merges. The guests say a planned goal mode will let users steer what it focuses on.
- **Internal agents.** Schottenstein describes LangChain's GTM agent, which ingests calls, Salesforce, warehouse data and Slack and proactively flags things. The guests put it at roughly 50 skills, with three engineers working on it full time. They argue companies should dedicate engineers to mission-critical internal agents.
- **Governance and memory.** Governance starts with cost controls and identity: whose credentials an agent uses. Memory in Deep Agents is split between user and agent level, and the guests admit memory controls still depend on prompting.
- **Customers.** The guests say Workday does about $600 million in revenue through agents and that LinkedIn's talent assistant is a half-billion-dollar business on LangChain's stack. They group uses into four buckets: revenue products, customer support, personal productivity and mission-critical internal workflows.
- **Next year.** Chase predicts more company "org harness" agents once permission and trust issues ease. Schottenstein mentions experiments with an "employee in a box."

## Quotes

> "But the hard part is actually tuning it to surface interesting things." — guest

> "AI is adding a lot of fluff that actually harms communication in a lot of cases." — guest
