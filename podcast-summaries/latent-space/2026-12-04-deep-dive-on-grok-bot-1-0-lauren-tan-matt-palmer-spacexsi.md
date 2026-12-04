---
title: "Deep Dive on Grok Bot 1.0 — Lauren Tan & Matt Palmer, SpaceXSI"
date: 2026-12-04
show: latent-space
url: "https://lspace.beehiiv.com/podcast/s/latent_space_the_ai_engineer_podcast/deep_dive_on_grok_bot_1_0_lauren_tan_matt_palmer_spacexsi"
duration_min: 63
hosts: ["Alessio Fanelli", "swyx"]
guests: ["Lauren Tan", "Matt Palmer"]
description: "Lauren Tan and Matt Palmer argue that Grok Bot works as a connected, proactive, multiplayer AI teammate with its own computer, and that lean skills and internal product-market fit matter more than raw shipping volume."
tags: ["personal-agents", "agent-skills", "multiplayer-agents", "coding-agents", "harness-engineering", "dogfooding"]
source_transcript: "latent-space/episodes/2026/12/2026-12-04-deep-dive-on-grok-bot-1-0-lauren-tan-matt-palmer-spacexsi.md"
draft: false
---

## Thesis

Recorded at AIE for the Grok Bot 1.0 launch, Lauren Tan and Matt Palmer of SpaceX SI (formerly Cursor) describe bots as the next form of agents: digital coworkers that are connected to your tools, proactive, able to join meetings and work alongside people in Slack. They argue that much of today's harness and skill work patches gaps in current models and will shrink as models improve, while product judgment still decides what ships.

## Key points

- **Levels of adoption.** Palmer suggests a path: connect three tools and ask questions (he onboarded at Cursor without messaging his manager Lee Robinson), then hand recurring work to a bot, then run teams of bots that kick off Cursor cloud agents. Tan sees an end-to-end "factory" as a possible level four.
- **Connectors, meetings and multiplayer.** Tan has connected her bot to her calendar, Google Sheets, her bank account, X Money and X. Bots join meetings, answer in the chat and work with colleagues in Slack threads. Each bot has its own VM, and Palmer notes that any Cursor plugin is also a Grok Bot plugin.
- **Skills as principles, not bug lists.** Tan's PStack favours short principle skills such as "attack the premise" and "In Your Own Words", and uses a `disable model invocation` front-matter field to limit context pollution. A host puts the practical ceiling at about 100 skills. Tan expects PStack to "disappear" as models absorb these behaviours.
- **Evals for skills.** PStack's eval playbook builds a rubric and uses an LLM judge from a different model family, because Tan found that models favour responses from their own family.
- **Identity is still hard.** Tan runs 10 or 15 bots that talk to each other, but says models struggle to tell who is speaking and miss social cues, such as giving more weight to the head of product, so the harness has to help.
- **Shipping discipline.** Tan says the team shipped 11,000 PRs in a month but ships only features that reach internal product-market fit, often behind feature flags. She warns that "productivity theater" spends tokens without producing anything.

## Quotes

> "only maybe, like, less than 20% of those PRs go to new features. The rest of it goes to, uh, polishing, you know, fixing bugs" — Lauren Tan

> "the bottleneck has really become intent. Does the agent actually understand what you said, and is it building the right thing?" — Lauren Tan
