---
title: "Simon Willison: AI Agents Made Me More Productive. So Why Am I Working Harder?"
date: 2026-12-15
show: turing-post
url: "https://www.turingpost.com/podcast/s/turing_post/simon_willison_ai_agents_made_me_more_productive_so_why_am_i_working_harder"
youtube: "https://www.youtube.com/watch?v=9C8JZTmpbE4"
duration_min: 29
hosts: ["Ksenia Se"]
guests: ["Simon Willison"]
description: "Simon Willison argues coding agents have collapsed the cost of software, raising ambitions and workloads alike, while frontier models now resist prompt injection better than he expected."
tags: ["ai-agents", "coding-agents", "model-evaluation", "prompt-injection", "local-models", "data-journalism"]
source_transcript: "turing-post/episodes/2026/12/2026-12-15-simon-willison-ai-agents-made-me-more-productive-so-why-am-i-working-h.md"
draft: false
---

## Thesis

Simon Willison argues that coding agents became reliable enough in the past year that he can build in an hour what once took a week. That has raised his ambitions rather than freed his time. Agents now handle the easy work, so his day is full of hard, high-level decisions. He urges people to use the new capabilities to build personal, "weird" things that would never have existed otherwise.

## Key points

- **Evaluating models.** Willison says frontier models now ace most benchmarks, so price and time are the more useful comparisons. He points to Artificial Analysis and Epoch AI. He recommends building personal benchmarks, which is easier now that models can design evals themselves. His pelican-on-a-bicycle test does not cover tool calling or long context, so he is testing a 3D Yonkers-mech-stomps-Manhattan task as a replacement.
- **Inflection points.** He dates reliable coding agents to models released last November. He defines "Fable-class" models as ones that reach any achievable goal when given the tools. He expects the next shifts to come from lower prices and faster output, citing 500 versus 80 tokens a second.
- **Working harder.** Willison says he has never worked harder, because agents remove the low-effort tasks he once used to recharge. His coping rule is that every project must be written up. He is about five write-ups behind.
- **Games and fun.** He describes asking Opus 5.5 to make a game fun. It spent 12 hours in Claude Code running 1,000 simulated matches and succeeded.
- **Prompt injection.** He explains the "lethal trifecta": private data, untrusted instructions and an exfiltration channel. Frontier models now seem far less gullible, and he lets them into his email. He still wants proof, because 200,000 failed attacks do not rule out the next one.
- **Local models and journalism.** His favourite model of the year is Qwen 3.8 27B, a 17 GB file that runs on his Mac. He sees air-gapped local models as a way for journalists to protect sensitive sources. His goal is for his data tools to contribute to a Pulitzer-winning story at a small newspaper.

## Quotes

> "I thought fun was the last remaining uniquely human trait. Like, no machine can make something fun." — Simon Willison

> "You don't have to memorize the trivia, but you do still need to understand it." — Simon Willison
