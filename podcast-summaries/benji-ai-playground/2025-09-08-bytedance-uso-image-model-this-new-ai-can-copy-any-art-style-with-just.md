---
title: "ByteDance USO Image Model - This New AI Can Copy ANY Art Style With Just One Photo!"
date: 2025-09-08
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=zCrwq-bp5lw"
youtube: "https://www.youtube.com/watch?v=zCrwq-bp5lw"
duration_min: 11
hosts: ["Benji"]
guests: []
description: "Benji tests ByteDance's USO add-on for Flux in ComfyUI, showing single-image subject consistency with optional style transfer, and pairs it with Wan 2.2 for transformation videos."
tags: ["style-transfer", "flux", "comfyui", "image-generation", "wan-2-2"]
source_transcript: "benji-ai-playground/episodes/2025/09/2025-09-08-bytedance-uso-image-model-this-new-ai-can-copy-any-art-style-with-just.md"
draft: false
---

## Thesis

Benji argues that ByteDance's Unified Style-Subject Optimized (USO) model works like an IP-Adapter built for Flux: from one reference image it keeps a character's identity while changing its style, scene or pose, with no character-specific LoRA. He sees it as evidence that Flux.1-dev, more than a year after launch, can still get useful new add-ons.

## Key points

- **Setup.** Benji says the official ByteDance Hugging Face repo gives two safetensors files without clear placement instructions. He recommends the Comfy-Org "USO 1.0 Repackaged" repo, which puts one file in the LoRA folder and the projector in the model patch folder. The workflow also needs Flux.1-dev and a CLIP vision model.
- **ComfyUI template.** After updating ComfyUI, the Flux USO reference-image template appears under Browse Templates. Benji notes it is one of the first templates to use subgraphs and relies on a new beta native node. He says it works only with Flux.1-dev by default.
- **Subject plus optional style.** The subject image is scaled to a target megapixel count. One or two style images then pass on only lighting, colour and composition. His example turns a female demon into a futuristic 3D render without copying the robot in the style image.
- **Customisation.** Benji swaps the default VAE-encoded latent for an empty latent image so he can set the output size. He says text prompts still matter for keeping details like outfits, as in a 2D ink-painting example.
- **Prompt-only mode.** If the style group is bypassed, the subject image alone sets identity and the text prompt controls pose, background and mood.
- **Transformation videos.** Benji feeds a USO-styled image and the original into Wan 2.2's first-and-last-frame generation to make morphing videos, such as anime to realism.

## Quotes

> "USO maintains better character consistency using just one image and without needing a character specific Laura model" — Benji

> "It shows that Flux 1D still has life in it." — Benji
