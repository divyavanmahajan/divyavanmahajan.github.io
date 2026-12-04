---
title: "Untwisting RoPE in ComfyUI - One Style Transfer Framework for Most DiT Image Models"
date: 2026-06-02
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=XspNd80PADY"
youtube: "https://www.youtube.com/watch?v=XspNd80PADY"
duration_min: 13
hosts: ["Benji"]
guests: []
description: "Benji shows how Untwisting RoPE brings training-free, IP-Adapter-style style transfer to diffusion transformer models such as Z-Image Turbo, Flux-2 Klein and Qwen Image Edit in ComfyUI."
tags: ["comfyui", "style-transfer", "diffusion-transformers", "image-generation", "image-editing"]
source_transcript: "benji-ai-playground/episodes/2026/06/2026-06-02-untwisting-rope-in-comfyui-one-style-transfer-framework-for-most-dit-i.md"
draft: false
---

## Thesis

Benji argues that Untwisting RoPE, a frequency control framework for shared attention in diffusion transformers, fills the gap IP-Adapter left when image generation moved away from Stable Diffusion and SDXL. It needs no training and no extra model downloads. The main thing to understand is that it transfers style, not specific objects or characters.

## Key points

- **What it is.** Benji describes a framework from an anonymous author, packaged as ComfyUI custom nodes that he installed with a git clone. It supports Z-Image, Anima, Flux-2 Klein, and the Qwen Image and Qwen Image Edit families, and ships example workflows for each.
- **How it plugs in.** In the Z-Image Turbo text-to-image demo, the reference image is scaled to match the empty latent, VAE-encoded and fed as a reference latent through RF inversion nodes. Benji says three nodes always go together, and he prefers native ComfyUI nodes over the author's extra helpers.
- **Style results.** Using the same piano prompt with different references (a Christmas dining room, an elf, a cyberpunk street, an anime image), Benji shows lighting, colours and mood carried into very different outputs.
- **Flux-2 Klein setup.** For the 9-billion-parameter Klein model, the author suggests block values per model. Benji's tip from trial and error: rescale total pixels first, then resize so the input and style images have exactly the same dimensions.
- **Style versus objects.** A monster in the style image did not appear in the output. Benji explains that to copy an exact object or character you still need Flux-2 Klein's multi-reference input in the conditioning; the framework only passes style.
- **Qwen Image Edit and limits.** With Qwen Image Edit, Benji turned a dusty city scene into fantasy and cyberpunk versions. He finds results "freestyle", like IP-Adapter, and says shorter prompts lean more on the reference image.

## Quotes

> "It's training free. It doesn't require any additional model downloads." — Benji

> "The reference styles only inject the latent data to the untwisted rope." — Benji
