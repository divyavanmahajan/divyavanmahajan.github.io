---
title: "The Age of Inference: Etched Startup Proves the Next AI Hotspot"
date: 2026-07-07
show: in-the-loop-ai
episode: 200
url: "https://share.transistor.fm/s/3b784234"
youtube: "https://www.youtube.com/watch?v=Brlu437Iqio"
duration_min: 27
hosts: ["Ejaaz Ahamadeen", "Josh Kale"]
guests: []
description: "The hosts argue that inference, not pre-training, is becoming the main AI compute workload, and that specialised chips like Etched's transformer ASIC are positioned to serve it."
tags: ["ai-chips", "inference", "etched", "nvidia", "asics"]
source_transcript: "in-the-loop-ai/episodes/2026/07/2026-07-07-the-age-of-inference-etched-startup-proves-the-next-ai-hotspot.md"
draft: false
---

## Thesis

Josh Kale and Ejaaz Ahamadeen argue that inference, meaning serving models through pre-fill and decode, is overtaking training as the dominant use of AI compute. They say general-purpose NVIDIA GPUs are poorly utilised for this work. They use the startup Etched as their main example of how specialised hardware could win that market. Ejaaz expects the biggest gains to go to frontier labs that integrate their own chips.

## Key points

- **Demand shift.** Josh says inference has gone from about one-third of demand to two-thirds and may approach 80% by year end. He notes that NVIDIA holds roughly 75% of chip share despite not being optimised for inference.
- **Etched's bet.** Josh says NVIDIA GPUs reach only 30 to 40% utilisation on inference. According to the hosts, Etched was founded in 2023 by two founders now aged 24, has over $1 billion in customer contracts and has raised over $800 million. It builds whole racks around a transformer-specific ASIC.
- **Engineering claims.** Ejaaz explains that halving voltage cuts power needs by about 75%. Etched also uses "cluster scale memory," a shared memory pool across chips. Josh recounts a failed first test at TSMC caused by clock signals that had to align within 50 picoseconds. Some engineers quit, and the team solved it two weeks later.
- **Architecture risk.** Etched hard-codes the transformer computation graph into silicon. Ejaaz notes that a new non-transformer architecture would force a redesign.
- **Vertical integration.** OpenAI's Jalapeno chip, built with Broadcom in about nine months, is inference-focused but not hard-coded to transformers. Ejaaz predicts a frontier lab will acquire Etched within three years.
- **Market views (hosts' opinions).** Ejaaz calls inference chips an asymmetric bet and points to Cerebras, MediaTek and Broadcom. Josh cautions against counting out NVIDIA, which acquired Groq for about $20 billion.

## Quotes

> "So if you believe in agents, if you believe in autonomous work in the future, you have to bet on inference chips." — Ejaaz Ahamadeen

> "in order to build the best chip at inference, you need to be one and the same with the actual model that is serving the tokens itself." — Ejaaz Ahamadeen
