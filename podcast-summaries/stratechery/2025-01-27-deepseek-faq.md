---
title: "DeepSeek FAQ"
date: 2025-01-27
show: stratechery
url: "https://stratechery.com/2025/deepseek-faq/"
hosts: ["Ben Thompson"]
guests: []
description: "Thompson explains DeepSeek's V3 and R1 efficiency gains, argues the low training cost is plausible, and assesses winners and losers as AI models commoditize."
tags: ["deepseek", "reasoning-models", "nvidia", "chip-export-controls", "open-weights", "model-commoditization"]
source_transcript: "stratechery/episodes/2025/01/2025-01-27-deepseek-faq.md"
draft: false
---

## Thesis

In a question-and-answer format, Ben Thompson argues that the market reaction to DeepSeek says more about prior assumptions than about the models themselves. He sees V3 as the real breakthrough in efficiency and R1 as proof that OpenAI's reasoning lead can be replicated with open weights. In his view, model commoditization benefits consumers and big consumer tech companies, while creating uncertainty for Nvidia and API-dependent labs.

## Key points

- **Where the efficiency came from.** Thompson traces DeepSeekMoE and multi-head latent attention (DeepSeekMLA) back to V2, then the load balancing and multi-token prediction added in V3. DeepSeek reported 2,788 thousand H800 GPU hours, or $5.576 million at $2/GPU hour, for the final training run only.
- **The number is plausible.** Thompson works through V3's 671 billion parameters, 37 billion active per token, FP8 calculations and 14.8 trillion training tokens. He argues the claimed cost fits. He also notes DeepSeek programmed 20 of the 132 processing units on each H800 for cross-chip communication, dropping down to PTX below CUDA.
- **Chip ban and H800s.** Thompson argues the H800 was legal under the ban, and that DeepSeek's optimizations only make sense under its bandwidth limits. He also suggests earlier versions of the ban pushed DeepSeek toward these innovations.
- **Distillation.** He thinks it would be odd if DeepSeek had not distilled leading models. In his view, this lets others free-ride on frontier training costs, which he links to the slow divorce of Microsoft and OpenAI.
- **R1 and R1-Zero.** Thompson considers R1-Zero, trained with pure reinforcement learning, the bigger deal. He says R1 matches o1 but not OpenAI's o3: DeepSeek leads on efficiency, not overall.
- **Winners and losers.** Thompson names Meta, Apple, Amazon and Microsoft as long-run beneficiaries and Google as worse off. He calls Anthropic the weekend's biggest loser. He expects Nvidia to face more uncertainty, though Satya Nadella pointed to the Jevons paradox.

## Quotes

> "We are watching the assembly of an AI takeoff scenario in realtime." — Ben Thompson

> "DeepSeek is absolutely the leader in efficiency, but that is different than being the leader overall." — Ben Thompson
