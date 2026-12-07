---
title: "OpenAI Just Gave Away Their Secret Formula... For Free?"
date: 2025-08-06
show: in-the-loop-ai
episode: 40
url: "https://share.transistor.fm/s/2a0979ae"
youtube: "https://www.youtube.com/watch?v=m8LGexHT3aA"
duration_min: 27
hosts: ["Josh Kale", "Ejaaz Ahamadeen"]
guests: []
description: "OpenAI's GPT-OSS models trade frontier performance for density, privacy and local use, opening AI to regulated industries and cheap self-hosting."
tags: ["open-source", "openai", "local-ai", "model-efficiency", "privacy"]
source_transcript: "in-the-loop-ai/episodes/2025/08/2025-08-06-openai-just-gave-away-their-secret-formula-for-free.md"
draft: false
---

## Thesis

Josh Kale and Ejaaz Ahamadeen discuss OpenAI's release of GPT-OSS, its first open-weights models since GPT-2. They do not see it as a frontier leap. In their view, its value is density: strong performance per parameter in a package small enough to run locally. They expect that to matter for privacy, cost and a future that mixes on-device and cloud AI.

## Key points

- **Two sizes, built for local use.** There is a 120B and a 20B parameter model. Ejaaz says the 20B can run on a phone and the 120B on a high-end laptop. Josh notes the 120B weights fit in 56 GB.
- **Early impressions.** Ejaaz says the models match o4-mini on paper. In his testing they felt faster than o3 and handled tool use well. Josh finds the results on par with other models but nothing novel. He would not switch, because he values ChatGPT's memory and cross-device sync.
- **Who benefits.** Josh points to healthcare, finance, legal and government users that cannot share data with OpenAI. He also mentions indie developers, whose cost per query could fall from about a penny to near zero. Ejaaz doubts that enterprises will self-host. He cites OpenAI's reported $10 billion in annual recurring revenue, with roughly a third from enterprise, and says those customers already use private Azure instances.
- **Technical tricks.** Josh walks through mixture of experts, sliding window attention, RoPE with YaRN and attention sinks. He says none is clearly novel, but together they make the models efficient. Ejaaz highlights the user-selectable high, medium and low reasoning levels.
- **Against Chinese models.** Ejaaz cites critic Jason Lee, who calls the model a hallucination machine overfit to benchmarks. He also cites a comparison showing DeepSeek R1, with 671B total and 37B active parameters, outperforming the 120B model while being far larger.
- **Hybrid future.** Josh argues that Apple had the right idea and failed to execute it: a local model with personal context that hands harder queries to the cloud. He expects OpenAI's hardware plans and the anticipated GPT-5 to follow the same approach.

## Quotes

> "It's like OpenAI giving away their secret recipe to how their frontier models work." — Ejaaz Ahamadeen

> "it's probably the most condensed knowledge base in the history of humanity." — Josh Kale
