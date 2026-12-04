---
title: "Krea 2 In ComfyUI Locally - This 12B T2I Model Is A Beast!"
date: 2026-06-24
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=k8-9qGbPfpM"
youtube: "https://www.youtube.com/watch?v=k8-9qGbPfpM"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji tests Krea AI's open-weight 12B Krea 2 model in ComfyUI and finds the eight-step Turbo variant strong across realism, 3D and anime, especially with a light second pass."
tags: ["image-generation", "comfyui", "open-weights", "krea", "text-to-image"]
source_transcript: "benji-ai-playground/episodes/2026/06/2026-06-24-krea-2-in-comfyui-locally-this-12b-t2i-model-is-a-beast.md"
draft: false
---

## Thesis

Benji walks through running Krea 2, Krea AI's 12-billion-parameter open-weight text-to-image model, locally in ComfyUI. His view is that the Turbo variant is the one for everyday use. Eight steps give 2K images in a single pass across realism, 3D, cartoon and anime styles, and a low-denoise second pass adds skin and material detail without an upscaler.

## Key points

- **Raw vs Turbo.** Benji explains that Krea 2 Raw is the base model meant for LoRA training and needs about 50 steps at CFG 3.5. Turbo produces similar quality in eight steps. Krea's recommended workflow is to train LoRAs on Raw and apply them to Turbo.
- **Local requirements.** ComfyUI has BF16, FP8-scaled and NVFP4 versions of the weights, and Benji says the NVFP4 Turbo runs on a minimum of 8 GB of VRAM. The workflow needs three components: the diffusion model, the Qwen3-VL 4B text encoder and the Qwen VAE.
- **Samplers.** He compares eR-SDE (from Krea's demo workflow), Restart multistep and Euler with simple, normal or beta schedulers. He finds all three stable but notes that single-pass skin can look shiny or plastic.
- **Style range.** In his tests, 2D cartoons, Pixar-like 3D renders with detailed fur, and anime or Final Fantasy-style images all work. He also finds human anatomy and hands better than in models like Flux, but suggests style LoRAs for stronger results.
- **Two-pass detail.** A second pass at 1.5x scale (to 4K) with denoise around 0.15 adds texture to skin, eyebrows, hands and clothing. Benji highlights eye and water-drop reflections, car paint, e-commerce fashion and influencer-style selfies.
- **Licence.** He says the models are free to use unless annual revenue reaches $1 million, with terms similar to Flux.

## Quotes

> "The second sampling pass is good enough that I don't even need an image upscaler here." — Benji

> "This AI model tends to pay attention to reflections, especially on eyeball reflections and water drops" — Benji
