---
title: "Flux1 Krea Dev - This AI Model Killed the “Plastic Skin” Problem Overnight"
date: 2025-08-01
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=avVCe75j0oo"
youtube: "https://www.youtube.com/watch?v=avVCe75j0oo"
duration_min: 11
hosts: ["Benji"]
guests: []
description: "Benji tests FLUX.1 Krea [dev] in ComfyUI and finds it clearly beats the original FLUX.1 [dev] on skin texture, water, fabric and overall natural look."
tags: ["flux", "text-to-image", "comfyui", "photorealism", "quantization"]
source_transcript: "benji-ai-playground/episodes/2025/08/2025-08-01-flux1-krea-dev-this-ai-model-killed-the-plastic-skin-problem-overnight.md"
draft: false
---

## Thesis

Benji argues that FLUX.1 Krea [dev], a fine-tune of FLUX.1 [dev] from Black Forest Labs and Krea, largely fixes the "plastic" skin and over-processed AI look of the original model. In same-seed, same-settings comparisons he prefers Krea in almost every case, and he sees it as part of a wider move toward natural-looking output.

## Key points

- **The model.** Benji describes Krea Dev as a 12-billion-parameter flow transformer fine-tuned for aesthetics and realism, with weights on Hugging Face. Because the architecture matches FLUX.1 [dev], it runs in ComfyUI from day one by swapping the model file.
- **Lower-VRAM options.** He points to a QuantStack GGUF repo with quantized versions from Q2 to Q8 and tests the Q4 build alongside the official safetensors file.
- **Two-pass sampling.** Benji runs a second sampler at 0.5 denoise to add detail, but suggests around 0.25 keeps images more natural, and notes the second pass sometimes over-sharpens edges.
- **Realism tests.** He highlights varied jackets and non-repeating banner text in a street scene, and correct five-fingered hands holding a cup on both passes.
- **Side-by-side with FLUX.1 [dev].** With identical prompts, seeds and settings, Benji finds Krea better on water (small waves versus flat water), jacket and leather texture, and skin, which he says shows fewer artifacts and less plastic. He also says background figures make Krea's street scenes feel more lifelike.
- **Design trend.** Benji says design in general is moving away from oversaturated colors and over-processed upscaling toward natural styles, which he personally prefers.

## Quotes

> "It's great to see AI models not just staying the same, but actually improving, especially when companies collaborate to make them better." — Benji

> "For me, I'd much rather go with that natural look and feel." — Benji
