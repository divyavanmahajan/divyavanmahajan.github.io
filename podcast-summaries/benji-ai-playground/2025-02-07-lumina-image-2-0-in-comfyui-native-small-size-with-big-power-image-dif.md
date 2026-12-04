---
title: "Lumina Image 2.0 In ComfyUI Native - Small Size With Big Power Image Diffusion Model"
date: 2025-02-07
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=lgrM9xfh250"
youtube: "https://www.youtube.com/watch?v=lgrM9xfh250"
duration_min: 17
hosts: ["Benji"]
guests: []
description: "Benji finds Lumina Image 2.0, a 2-billion-parameter diffusion model now native in ComfyUI, fast and versatile across styles, though weaker than Flux on hands and dependent on structured prompts."
tags: ["comfyui", "image-generation", "diffusion-models", "lumina-image", "prompt-engineering"]
source_transcript: "benji-ai-playground/episodes/2025/02/2025-02-07-lumina-image-2-0-in-comfyui-native-small-size-with-big-power-image-dif.md"
draft: false
---

## Thesis

Benji argues that Lumina Image 2.0, now natively supported in ComfyUI, gets a lot out of a small model. At 2 billion parameters it runs fast on consumer hardware and covers anime, 3D, cyberpunk and hyper-realistic styles from one checkpoint. It still falls short of Flux on anatomy, especially hands, and he finds it needs long, structured prompts to give good results.

## Key points

- **Simple native workflow.** Benji shows the official ComfyUI example: positive and negative prompts, an SD3 latent image, model sampling with shift 3, and a plain KSampler. He compares it to the Stable Diffusion 1.5 era rather than the custom sampling nodes Flux needed at launch. ComfyUI 0.3.13 or later is required, and he recommends updating with git pull rather than through ComfyUI Manager.
- **Gemma 2 as text encoder.** The model uses a 2-billion-parameter Gemma 2 encoder instead of T5-XXL. Benji says it follows prompt instructions better and handles structured prompts, Chinese text and spatial placement of elements.
- **Built-in control features.** He points to the "unified multi-image generation" demo on the Hugging Face page, which pairs a pose map with the generated image in one output. He reads this as a sign that ControlNet-style capability is built into the model.
- **Packaging.** The all-in-one checkpoint (model, encoder and VAE) is about 10 GB. Benji recommends it over the split files, which add up to more than 10 GB.
- **Speed and quality.** Benji estimates generation takes less than half the time of Flux (12 billion parameters). A second KSampler pass at denoise 0.5 adds detail. Hands often still show six fingers or awkward nails, and faces are acceptable rather than excellent.
- **Prompting matters.** Short, lazy prompts give poor images. Benji gets his best results from detailed prompts that state the instruction, elements, camera view, mood and lighting.

## Quotes

> "remember back then in stable diffusion we had those fine-tune checkpoints and those checkpoints were specifically for one style only" — Benji

> "this image generation model performs well when using very structured text prompts" — Benji
