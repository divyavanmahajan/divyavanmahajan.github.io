---
title: "Insights from Lauren Tan, Lydia Hallie, Steve Yegge: AI Coding Agents Got Faster. Can We Keep Up?"
date: 2026-12-14
show: turing-post
url: "https://www.turingpost.com/podcast/s/turing_post/insights_from_lauren_tan_lydia_hallie_steve_yegge_ai_coding_agents_got_faster_can_we_keep_up"
youtube: "https://www.youtube.com/watch?v=ZINu6a3kVnA"
duration_min: 21
hosts: ["Ksenia Se"]
description: "As coding agents write, run and fix code, the engineer's job shifts to defining success, building verification environments, and deciding how fast change should reach users."
tags: ["coding-agents", "ai-engineering", "software-development", "verification", "open-source"]
source_transcript: "turing-post/episodes/2026/12/2026-12-14-insights-from-lauren-tan-lydia-hallie-steve-yegge-ai-coding-agents-got.md"
draft: false
---

## Thesis

Ksenia Se recaps talks from the AI Engineer Code Summit in San Francisco. She argues that the engineer's job is expanding around the code. Engineers now define what success looks like and build checks that let agents work independently. They also decide how quickly change should reach users and where they want to stay hands-on.

## Key points

- **The shift happened fast.** Se cites Andrej Karpathy moving from about 80% manual coding to 80% agent coding. She also notes Simon Willison's view that November models such as GPT 5.1 and Claude Opus 4.5 became reliable enough for daily use.
- **Turn unstated decisions into tests.** Lydia Hallie of Claude Code describes a login migration that logs out users who are mid-task. Her fix is a test the agent must pass. Engineers then become managers of dozens of parallel sessions.
- **The codebase teaches the next agent.** Lauren Tan saw agents copy timer workarounds until the app slowed down. Her team enforces rules instead, including restricting React's useEffect. They shipped 11,000 pull requests in October with about 0.5% reverted, after roughly six months spent building trust in the environment.
- **Speed can outrun users.** Steve Yegge's software factory produced 50 to 100 features a day for his game Wyvern, until players asked for a roadmap. He advises slowing down and says he rebuilds his factories every couple of months.
- **Small teams build their own tools.** Quinn Slack's Amp runs the company with agents and built only the parts of a CRM it needed rather than recreating Salesforce. Brandon Thomas's ArtCraft built a Photoshop-like editor in a day and open-sources its creative tools.
- **Some decisions need hands-on discovery.** Thariq Shihipar had an agent build a small language for describing fighting-game moves, so he could adjust details like rock size himself. Se closes with three questions: How will I know this worked? What will the next agent learn? Where do I want my time back?

## Quotes

> "So the engineering challenge now includes deciding how quickly the work should reach the people it's meant to serve." — Ksenia Se

> "Nuance tends to lead to slop." — Lauren Tan (slide, as quoted by Ksenia Se)
