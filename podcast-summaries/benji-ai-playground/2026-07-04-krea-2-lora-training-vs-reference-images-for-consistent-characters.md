---
title: "Krea 2 - LoRA Training VS Reference Images — For Consistent Characters?"
date: 2026-07-04
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=_jPdg4IazBU"
youtube: "https://www.youtube.com/watch?v=_jPdg4IazBU"
duration_min: 21
hosts: ["Benji"]
guests: []
description: "Benji shows that reference-image tricks with Krea 2 Turbo only transfer style and outfits, while a character LoRA trained in AI Toolkit locks in facial identity."
tags: ["lora-training", "consistent-characters", "comfyui", "image-generation", "krea"]
source_transcript: "benji-ai-playground/episodes/2026/07/2026-07-04-krea-2-lora-training-vs-reference-images-for-consistent-characters.md"
draft: false
---

## Thesis

Benji compares two ways of getting a consistent character out of Krea 2 Turbo, a text-to-image model. Feeding a reference image through ComfyUI's Qwen Image Edit conditioning nodes carries over outfits, colours and backgrounds, but not the face. In his view, only a character LoRA trained on a proper dataset reproduces the same identity.

## Key points

- **Reference latent trick.** Benji connects the Qwen Image Edit node to the reference latent method (offset by default) and runs an eight-step Euler sampler. The output inherits clothing and background style, but the face clearly differs. He likens it to IP-Adapter from the Stable Diffusion era and notes it is not an official Krea 2 feature.
- **Dataset captioning.** He captions 38 images of his character with the QwenVL prompt-caption custom node, using the Qwen3-VL 4B model in batch mode. He puts the character's name in the example prompt so it becomes the trigger word.
- **AI Toolkit settings.** He uses the one-click Windows installer, the Krea 2 Turbo training adapter, no quantization, linear rank 64, BF16 precision, the default learning rate, 3,000 steps with a checkpoint every 500, and differential guidance set to 4. He advises against low quantization for LoRA training if quality matters.
- **Training time.** He reports that the run took about an hour on his GPU.
- **Pick the checkpoint by eye.** In the samples, the likeness appears from roughly 1,500 to 2,000 steps. Benji thinks 3,000 steps overtrains and makes the character look older. After side-by-side tests he prefers the 2,000-step checkpoint over 2,500 for this character, while stressing that the best step count varies case by case.
- **Identity across models.** He has carried the same character from SDXL through Qwen Image and Z-Image Turbo to Krea 2. Texture and realism have improved, but he says the trained face has stayed the same.

## Quotes

> "not always the final checkpoint performs the best for your Lora character" — Benji

> "it won't be 100% replicating that facial identity" — Benji
