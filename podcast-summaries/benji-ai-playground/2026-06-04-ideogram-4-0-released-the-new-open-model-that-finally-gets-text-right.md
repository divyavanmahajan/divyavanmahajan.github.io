---
title: "Ideogram 4.0 Released! The New Open Model That FINALLY Gets Text Right"
date: 2026-06-04
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=HY_e5CZfJfQ"
youtube: "https://www.youtube.com/watch?v=HY_e5CZfJfQ"
duration_min: 11
hosts: ["Benji"]
guests: []
description: "Benji tests Ideogram 4.0, a 9.3B open-weight image model, in ComfyUI and argues its JSON prompting and text rendering make it the best open model for design work."
tags: ["image-generation", "comfyui", "open-weight-models", "typography", "prompt-engineering"]
source_transcript: "benji-ai-playground/episodes/2026/06/2026-06-04-ideogram-4-0-released-the-new-open-model-that-finally-gets-text-right.md"
draft: false
---

## Thesis

Benji argues that Ideogram 4.0, the company's first open-weight model, fixes image models' long-standing problem with spelling. It is a 9.3 billion parameter text-to-image model trained from scratch. Its structured JSON prompts with bounding boxes give precise control over layout. He concludes it is the best open-weight model for posters, typography and brand work, while character scenes are a secondary strength.

## Key points

- **Benchmarks.** Benji says it sits just behind Gemini 3.1 Flash Image on the Design Arena leaderboard, with GPT Image leading by a wider gap. He says it is far ahead among open-weight models despite being smaller than Qwen-Image (20B) or FLUX.2 (32B).
- **JSON prompting.** Prompts consist of a high-level description plus listed backgrounds, objects and text elements. Each element can have bounding-box coordinates, so it lands exactly where specified.
- **Setup.** FP8 and NF4 weights are available, with day-zero ComfyUI support. Benji puts the full model at about 25 GB. It needs both the main and the unconditional model, which removes the need for negative prompts, plus the Qwen3-VL 8B text encoder and the FLUX.2 VAE.
- **Sampling.** A dedicated Ideogram 4 scheduler offers quality, default and turbo presets, with CFG defaulting to 7.0. Turbo returns results in seconds on his workstation, while quality mode uses 48 steps. He recommends quality for product shots such as glass bottles.
- **Writing prompts.** The workflow includes a Gemma-based prompt builder that converts plain English to JSON. Benji uses his own Hermes agent instead and recommends the prompting guide in the official GitHub repo.
- **Tips.** Be specific. Use brand hex codes to steer colour. Give text elements both the literal string and a description. A blank image means the safety filter, which is built into the weights, was triggered.

## Quotes

> "AI image models have always had this one embarrassing problem. They can't spell." — Benji

> "Put brand hex codes in your prompt, and the model actually locks onto them." — Benji
