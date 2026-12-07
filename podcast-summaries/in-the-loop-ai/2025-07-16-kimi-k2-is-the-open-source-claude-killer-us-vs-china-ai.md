---
title: "Kimi K2 is the Open Source Claude-Killer | US vs China AI"
date: 2025-07-16
show: in-the-loop-ai
episode: 30
url: "https://share.transistor.fm/s/859d559a"
youtube: "https://www.youtube.com/watch?v=-eIhtnlkG2s"
duration_min: 43
hosts: ["Josh Kale", "Ejaaz Ahamadeen"]
guests: []
description: "Moonshot's open-weight Kimi K2 shows Chinese labs matching frontier models through efficiency rather than compute, putting pressure on Claude, Grok 4 and OpenAI's delayed open model."
tags: ["open-source-ai", "mixture-of-experts", "kimi-k2", "us-china", "llm-training"]
source_transcript: "in-the-loop-ai/episodes/2025/07/2025-07-16-kimi-k2-is-the-open-source-claude-killer-us-vs-china-ai.md"
draft: false
---

## Thesis

Josh Kale and Ejaaz Ahamadeen argue that Kimi K2, a 1-trillion-parameter open-weight model from China's Moonshot team, rivals top closed models at a fraction of the cost. They see it as another DeepSeek-style case where hardware constraints pushed Chinese researchers toward software efficiency. Josh adds that open-sourcing still signals that China is behind.

## Key points

- **Mixture of experts.** Josh explains that the model was trained on 15.5 trillion tokens and has 384 experts. For each query it activates only 32 billion parameters and picks the eight best-suited experts.
- **Training breakthrough.** Josh points to an unusually smooth loss curve, which he credits to a new MuonClip optimizer. Ejaaz notes that the reinforcement learning and reasoning techniques DeepSeek pioneered have not yet been applied, so the model has room to improve.
- **Cost and adoption.** Ejaaz cites a price of about 20% of Claude's and claims K2 beats Claude at coding. He also points to a Rowan Cheng post showing it topping o3 on creative writing benchmarks. OpenRouter data shows K2 overtaking xAI in token market share a few days after launch.
- **Context window claim.** A deleted post from Crystal, a Moonshot team member, described a 2-million-token context window and a lab of about 200 people. Josh notes this would be eight times Grok 4's figure but treats the claim as unconfirmed.
- **Two versions and local use.** The Base model is for researchers who want to fine-tune it. Instruct powers the chat experience at kimi.com, which Josh finds very fast. Ejaaz argues that locally run open models address privacy concerns about companies such as OpenAI holding personal memory data.
- **US vs China.** Josh contrasts Grok 4 Heavy's costly mixture of agents with K2's cheaper experts, and says China has more energy available. Ejaaz cites the founders' Carnegie Mellon and Tsinghua backgrounds but expects the US to keep its lead at the application layer. Both hosts speculate about why OpenAI delayed its open-weights model for safety testing.

## Quotes

> "they don't have the mega GPU clusters we have, they don't have all the cutting edge hardware, but they do have the software prowess to find these efficiencies." — Josh Kale

> "we know at this point now if you're open sourcing your model you're doing it because you're behind" — Josh Kale
