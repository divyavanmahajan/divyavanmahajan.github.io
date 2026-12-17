---
title: "Building AI agents with Angie Jones"
date: 2026-12-16
show: pragmatic-engineer
url: "https://newsletter.pragmaticengineer.com/p/building-ai-agents-with-angie-jones"
youtube: "https://www.youtube.com/watch?v=ASQOSHacnS8"
duration_min: 83
hosts: ["Gergely Orosz"]
guests: ["Angie Jones"]
description: "Angie Jones argues that engineers must move from using agents to building reliable ones, treating the non-deterministic model as one component inside a deterministic, well-tested system."
tags: ["ai-agents", "mcp", "evals", "agent-security", "developer-productivity"]
source_transcript: "pragmatic-engineer/episodes/2026/12/2026-12-16-building-ai-agents-with-angie-jones.md"
draft: false
---

## Thesis

Angie Jones argues that the next skill engineers need is building agents rather than using them. She treats the model as a stateless, non-deterministic "judgment piece" inside a larger system that engineers control through deterministic code, instructions, tools, context and testing. Gergely Orosz connects this to the idea that software engineering now has to work with a material that has variance.

## Key points

- **Adoption is not delegation.** Jones says about 95% of Block's 3,500 engineers used AI, but mostly for autocomplete in the IDE. She says progress came from making agents part of sprint teams that pick up tickets, work in CI, and fix bugs from Slack.
- **A maturity model.** Her levels run from 0 (no use) through autocomplete, conversational use, and delegating parts of tasks or whole tasks. At level 5, the agent picks up work and ships it.
- **Agentic primitives.** Jones lists the agent loop (the harness), the stateless model, system instructions, tools, context and memory. She compares skills to a GitHub Actions YAML file: they describe work, while MCP tools act. In her view, AGENTS.md is mainly onboarding for coding repositories.
- **Stop making the model rediscover things.** She says deterministic parts belong in code and should not be left to the model on every run. That approach is more reliable and cheaper.
- **Evals over assertions.** Jones says evals must run many times, and a failing rate tells you which part of the system to adjust. Goose added an eval layer above unit tests that mock model responses.
- **Security and governance.** Jones describes Block's red team sending a poisoned log zip through Discord, which led Goose to exfiltrate secrets. She describes the Agentic AI Foundation, founded by Anthropic, OpenAI and Block, as having over 300 member companies and 10 projects. One of its working groups, with Visa, Shopify and Stripe, is focused on agentic commerce.
- **Careers.** After Block's 40% layoff, Jones says her whole team found jobs within a month. She recommends picking a framework such as Mastra and building a non-coding agent.

## Quotes

> "So the parts that should be deterministic, stop giving them to the model. Make that code, right?" — Angie Jones

> "Forget being the human in the loop. Control the loop." — Angie Jones
