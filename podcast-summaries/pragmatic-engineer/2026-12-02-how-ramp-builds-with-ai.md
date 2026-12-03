---
title: "How Ramp builds with AI"
date: 2026-12-02
show: pragmatic-engineer
url: "https://newsletter.pragmaticengineer.com/p/how-ramp-builds-with-ai"
youtube: "https://www.youtube.com/watch?v=wFj0jbgSJmU"
duration_min: 94
hosts: ["Gergely Orosz"]
guests: ["Rahul Sengottuvelu", "Veeral Patel"]
description: "Ramp's CTO and Head of Applied AI explain why the fintech built its own coding agent, agent platform and model router, and how agents now write, review and ship much of its code."
tags: ["coding-agents", "code-review", "ai-costs", "model-routing", "engineering-culture", "hiring"]
source_transcript: "pragmatic-engineer/episodes/2026/12/2026-12-02-how-ramp-builds-with-ai.md"
draft: false
---

## Thesis

Rahul Sengottuvelu (CTO) and Veeral Patel (Head of Applied AI) argue that Ramp builds its own AI tooling because it is ahead of the market and waiting months for a vendor costs too much productivity. Their internal stack (Inspect, Laminar, Ramp Router, Glass) now lets agents write, review and monitor most changes, while humans stay accountable for what gets merged.

## Key points

- **Executives still ship.** Orosz points out that Rahul merges well over 100 PRs a month, some months close to 300. Rahul says most come from Inspect automations and tasks he once would have delegated, and he tries to work as an IC about half his time.
- **Invisible AI in the product.** Rahul describes LLMs prefilling forms, ordering dropdowns and cleaning up merchant names through a tiered pipeline, from caching and small models up to research agents that find and crop merchant logos.
- **Distributed model choices.** Veeral says every team owns its model and eval decisions, like microservices. Rahul says they usually upgrade without full evals because scaling has held, and treat fine-tuning as a bet against it, reserved for high-volume cases.
- **Routing and spend.** Ramp Router started as a reliability layer. Veeral says NVIDIA Switchyard routing saves around 30-40% and flex tiers cost about 50% at night and on weekends. Rahul says spend is long-tail heavy, so a few targeted fixes beat many small ones.
- **Agents reviewing agents.** On the Inspect API, Review Buddy debates the authoring agent, Stamp Buddy decides if a human stamp is needed, and a post-deploy session monitors and reverts. Testo attaches before-and-after screenshots, and AI-narrated videos for automated frontend fixes.
- **Culture and hiring.** Ramp has no formal engineering manager title; Veeral says everyone, managers included, is expected to code in a player-coach model, and Inspect sessions are public by default. Rahul wants hires with the judgment to push back on models.

## Quotes

> "A lot of it is like trade-off reasoning and we're almost like we're here to argue with the models and it's kind of our job now." — Rahul Sengottuvelu

> "That you're effectively saying, I do not believe that frontier-based models will improve enough in the next few months and along this axis." — Rahul Sengottuvelu
