---
title: "Top 100 Papers of 2026 — NeurIPS 2026 Preview with alphaXiv"
date: 2026-12-06
show: latent-space
url: "https://lspace.beehiiv.com/podcast/s/latent_space_the_ai_engineer_podcast/top_100_papers_of_2026_neurips_2026_preview_with_alphaxiv"
duration_min: 90
hosts: ["Alessio Fanelli", "swyx"]
guests: ["Rehan", "Lino", "Daniel"]
description: "The alphaXiv team walks through its top 100 papers of 2026, arguing that rising compute costs pushed academic research toward harnesses, analysis, architectures and cheap post-training methods."
tags: ["research-papers", "neurips", "post-training", "inference", "interpretability", "world-models"]
source_transcript: "latent-space/episodes/2026/12/2026-12-06-top-100-papers-of-2026-neurips-2026-preview-with-alphaxiv.md"
draft: false
---

## Thesis

The alphaXiv team (co-founders Rehan and Daniel, CTO Lino) present their top 100 papers of 2026, picked from alphaXiv readership and then filtered with researchers. Their argument is that frontier labs now win every benchmark, so academic work has moved to areas that need little compute: agent harnesses, post-training analysis, new architectures and interpretability checks. swyx frames the list as a filter for a flood of papers that he says is up 16.7x over ten years.

## Key points

- **Recursive Language Models.** Daniel calls RLMs the most influential harness paper of the year: treating context as an external variable lets nested sub-agents scale up test-time compute. He says Prime Intellect's agent and Claude Code's dynamic workflows drew on it.
- **Self-distillation and its limits.** Rehan says on-policy self-distillation was hyped as a fix for continual learning (Cursor used it for Composer 2.5), but in practice models either learn new tasks less or forget old ones. Paper #21 shows it breaks down across back-to-back tasks.
- **Fine-tuning with sampling.** Rehan's pick sits between SFT and RL: the base model rewrites an expert solution in its own words, Monte Carlo sampling produces more traces, and SFT runs on those traces.
- **Inference and kernels.** One guest says 2026 is the first year agents write strong kernels (the HawkEye paper). Another reads DFlash and DSpark as diffusion finding a role as the drafter in speculative decoding.
- **Architectures and open models.** Rehan argues loop transformers pay off for reasoning and memory, not for pre-training perplexity. Lino says DeepSeek V4.1 replaced the whole architecture, with a causal encoder-decoder, heavy KV-cache compression and n-grams.
- **Interpretability, robotics, tools.** Lino highlights Dead Salmon (sparse autoencoders score above random on a randomly initialised BERT) and FastWAM, where co-training on video lifts action success from about 10%. Daniel describes alphaXiv's Open Research harness, and Lino reports 5-10% JPEG XL encoding-speed gains from auto research.

## Quotes

> "the tricky thing with self-distillation or in general is there's really no silver bullet right now to like continue learning." — Rehan

> "it just unlocks or, or it shows like a, a, a way, an approach to really scale up test-time compute" — Daniel
