---
title: "NVIDIA PiD Setup in ComfyUI - 4K AI Images Without an Upscaler"
date: 2026-05-28
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=Be9u6zo85TE"
youtube: "https://www.youtube.com/watch?v=Be9u6zo85TE"
duration_min: 12
hosts: ["Benji"]
guests: []
description: "Benji tests NVIDIA's Pixel Diffusion Decoder in ComfyUI and finds it gives sharper 4K images from Z-Image Turbo than RTX Video Super Resolution or SeedVR2 upscaling."
tags: ["comfyui", "nvidia", "image-upscaling", "image-generation", "diffusion-decoder"]
source_transcript: "benji-ai-playground/episodes/2026/05/2026-05-28-nvidia-pid-setup-in-comfyui-4k-ai-images-without-an-upscaler.md"
draft: false
---

## Thesis

Benji argues that NVIDIA's Pixel Diffusion Decoder (PiD), which replaces the usual VAE decoder with a four-step diffusion decoder working in pixel space, can produce 4K images without a separate upscaler. In his side-by-side tests it adds more real detail than RTX Video Super Resolution and SeedVR2, though he stresses that which output is best stays subjective.

## Key points

- **Model support.** Benji says PiD supports Flux-1, Flux-2, SD3 and Z-Image. Because Z-Image and Z-Image Turbo use the Flux-1 VAE, the Flux-1 PiD checkpoints work with them directly.
- **Files needed.** ComfyUI needs a small PiD text encoder based on a 2-billion-parameter Gemma model (BF16 or FP8) and a PiD diffusion model. Each comes in 1,024-to-4,096 and 512-to-2,048 pixel variants, and all use four sampling steps only.
- **Workflow.** The latent from a Z-Image Turbo sampler goes into a new native PiD Conditioning node, then a custom sampler with CFG 1 and no negative prompt. It fills a 4,096-pixel latent and keeps the original composition.
- **Against RTX Video Super Resolution.** Benji says the RTX node only enlarges pixels, while PiD sharpened eyes and skin without changing their structure. He prefers PiD and reports no extra artefacts or over-sharpened shine so far.
- **Against SeedVR2.** SeedVR2 output looked less blurry than RTX but still smoothed details. PiD added eyebrows, hair, armour shading, glove knuckles, water reflections and helmet visor detail.
- **Aspect ratios and next steps.** Other aspect ratios work if 1,024 stays within the input dimensions; a 1,024 by 512 two-pass image became a 4K output with a clear background boat. Benji is testing PiD with the Flux-2 VAE and Klein next.

## Quotes

> "Without an actual image upscaler, we're just using a different decoder." — Benji

> "There's no absolute answer like this is the best upscaler. It's really subjective." — Benji
