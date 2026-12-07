---
title: "The Point of No Return: GLM 5.2 Approaches the Frontier"
date: 2026-06-23
show: in-the-loop-ai
episode: 194
url: "https://share.transistor.fm/s/de1593c7"
youtube: "https://www.youtube.com/watch?v=uxtjkT6bZqU"
duration_min: 30
hosts: ["Ejaaz Ahamadeen", "Josh Kale"]
guests: []
description: "Cheap Chinese open-weight models like GLM 5.2 are closing in on US frontier models just as Washington switches off Anthropic's strongest model, forcing a rethink of AI regulation."
tags: ["open-weights", "chinese-ai", "ai-regulation", "benchmarks", "model-routing"]
source_transcript: "in-the-loop-ai/episodes/2026/06/2026-06-23-the-point-of-no-return-glm-5-2-approaches-the-frontier.md"
draft: false
---

## Thesis

Ejaaz and Josh argue that two trends have converged. Zhipu's open-weight GLM 5.2 nearly matches US frontier models at a fraction of the cost, while the US government has reportedly shut off Anthropic's Fable 5 over security concerns. Ejaaz believes open models with comparable capability are likely within about six months. In his view, banning individual closed models will not work as a regulatory framework.

## Key points

- **Benchmarks and price.** Josh says GLM 5.2 sits within one point of GPT 5.5 on SWE-bench Pro. Ejaaz puts it at five to seven times cheaper than GPT 5.5 and Claude Opus 4.8. He cites fifth place on DeepSWE, which made it the top open model, 17 points ahead of Kimi K2. It also took second place on the Vending Benchmark, behind Opus 4.7.
- **Zhipu's valuation.** Josh notes the stock is up roughly 15x on the year. He cites a market cap of about $136 billion against $107 million in 2025 revenue, which he puts at about 1,300 times sales.
- **Running it at home.** Josh cites an analysis by Mike Schweinbach. It says local inference needs about $20,000 of hardware, produces around 20 tokens per second and takes roughly five and a half years to break even. Ejaaz expects distilled versions to run on cheaper hardware later.
- **The Fable 5 shutdown.** Ejaaz relays a senator's account of a red-team exercise. In it, the model reportedly breached NSA systems in hours, a task that would take an expert months. He argues that a government off switch pushes enterprises toward open models. He also concedes that US labs can compete on price with distilled models such as Sonnet.
- **Open weights, not open source.** Josh explains that these releases share trained weights but not the training data or recipe. He questions where Chinese labs source their data.
- **Multi-model routing.** Ejaaz highlights Sakana AI's Fugu and OpenRouter's Fusion API. These tools spread prompts across many models, and he says Fusion runs 30 to 50% cheaper than frontier models alone. Josh says GLM 5.2 still fails his personal "vibe test" against American closed models.

## Quotes

> "For a fraction of the cost, you can create a near frontier model that does like, I don't know, 95% of the work," — Ejaaz Ahamadeen

> "And I hate to break it to you, but the math ain't really math in on this so well." — Josh Kale
