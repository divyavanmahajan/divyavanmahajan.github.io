---
title: "Z-Image Base Released – AI That Nails Hands, Textures & Human Emotions!"
date: 2026-01-28
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=s7ppsl_LbzI"
youtube: "https://www.youtube.com/watch?v=s7ppsl_LbzI"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji tests the undistilled Z-Image Base model in ComfyUI and finds strong realism, hands, bilingual text and multi-character prompt following, with material rendering still short of perfect."
tags: ["z-image", "comfyui", "image-generation", "open-weights", "prompt-engineering"]
source_transcript: "benji-ai-playground/episodes/2026/01/2026-01-28-z-image-base-released-ai-that-nails-hands-textures-human-emotions.md"
draft: false
---

## Thesis

Benji argues that Z-Image Base, the full undistilled foundation model behind Z-Image Turbo from Alibaba's Tongyi Lab, is a better starting point for creators who want control: it accepts CFG and negative prompts and is meant for fine-tuning. His tests show photorealistic emotion, clean hands and accurate bilingual text from a 6 billion parameter model, though wet materials and small details still slip.

## Key points

- **Base versus Turbo.** Benji explains that Turbo is a distilled version that runs in few steps and is locked to CFG 1, while Base supports CFG, negative prompts and LoRA or ControlNet training. Two more family members, Z-Image Omni and Z-Image Edit, are still to come.
- **Running it locally.** The Comfy Org repo has BF16 weights, and FP8, FP4 and GGUF quantized versions exist for 8-12 GB cards. The text encoder and VAE are the same as Turbo's. ComfyUI's blog reports 13.3 seconds for a 1,024 pixel, 30-step image on an RTX Pro 6000, which Benji says matches his own timing.
- **Test prompts from Qwen3.** Benji had Qwen3 write prompts aimed at Z-Image's documented strengths. An emotional close-up with tears looked photorealistic, and a menu sign rendered matching English and Chinese text with five-fingered hands.
- **Materials and multiple characters.** In a rainy Tokyo alley the soaked jeans looked real, but raindrops on the shoulder looked like stickers. A three-friend picnic scene got every action right except a camera pointed slightly off.
- **Benji's comparison workflow.** He feeds a reference image (often a plasticky older Flux output from Pinterest) to Qwen3-VL for a description, generates with Z-Image in two passes and upscales to 2K or 4K with SeedVR2. In his view Z-Image consistently beats older models on skin and fabric without any skin-detail LoRA.

## Quotes

> "A lot of image generators are bigger than this and still can't render a decent human hand." — Benji

> "I will give it a pass for this one for prompt adherence, but materials still need improvement." — Benji
