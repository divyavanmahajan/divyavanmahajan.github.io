---
title: "ComfyUI New Built-In Comfy Kitchen Attention Mode - Speed and Quality Together"
date: 2026-08-21
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=5JF7nS2elaU"
youtube: "https://www.youtube.com/watch?v=5JF7nS2elaU"
duration_min: 10
hosts: ["Benji"]
guests: []
description: "Benji tests ComfyUI's new built-in Comfy Kitchen INT8 attention against SageAttention on MiniMax H3 and finds near-identical speed, slightly better action detail and none of Sage's install pain."
tags: ["comfyui", "attention-kernels", "ai-video", "minimax-h3", "inference-performance"]
source_transcript: "benji-ai-playground/episodes/2026/08/2026-08-21-comfyui-new-built-in-comfy-kitchen-attention-mode-speed-and-quality-to.md"
draft: false
---

## Thesis

Benji argues that Comfy Kitchen attention, the INT8-quantized kernel now shipped inside ComfyUI, removes the main reason to fight with SageAttention. In his MiniMax H3 text-to-video tests it runs a few seconds slower per clip but shows equal or better detail, and the saved time lets him drop the turbo LoRA in favour of more sampling steps.

## Key points

- **What it is.** Comfy Kitchen is Comfy Org's own GPU kernel library for CUDA and AMD; its attention kernel is INT8-quantized. The video cites early benchmarks putting it within 2% of SageAttention and about 60% faster than default PyTorch attention.
- **Installation.** Benji calls SageAttention hard to install, while Kitchen arrives with a normal ComfyUI update, including on Windows and AMD. It can be enabled per model with the model attention backend node (the safer route he prefers) or globally with a launch argument; because it is quantized, outputs may differ slightly.
- **Speed at 20 steps.** On a 10-second clip without the turbo model, Benji measured 2 minutes 54 seconds for Kitchen versus 2 minutes 48 seconds for Sage, a gap he considers irrelevant.
- **Quality.** In frame-synced side-by-sides, he saw more detail from Kitchen in a spinning action shot and clearer multi-scene cuts in a cooking demo; motion was otherwise close.
- **30 steps, no turbo.** At 30 steps Sage took 4:24 and Kitchen 4:31 on his GPU; he cautions that older hardware will differ. He prefers 20-30 steps without the turbo LoRA for quality and shares the test workflow, with prompts drafted by AI agents.

## Quotes

> "Sage attention is a nightmare to install. Compilers, CUDA toolkits, wheel roulette." — Benji

> "I'd rather have 20 or 30 steps to get more detailed, higher quality video graphics." — Benji
