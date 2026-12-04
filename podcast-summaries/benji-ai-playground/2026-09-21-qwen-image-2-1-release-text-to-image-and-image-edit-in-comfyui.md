---
title: "Qwen Image 2.1 Release! Text To Image and Image Edit in ComfyUI"
date: 2026-09-21
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=F7VeVDunaok"
youtube: "https://www.youtube.com/watch?v=F7VeVDunaok"
duration_min: 17
hosts: ["Benji"]
guests: []
description: "Benji tests Qwen Image 2.1 in ComfyUI and finds a fast 7B model with native transparency and ten-image editing that suits e-commerce, but still invents numbers and misjudges spatial size."
tags: ["qwen-image", "comfyui", "image-generation", "image-editing", "open-weights"]
source_transcript: "benji-ai-playground/episodes/2026/09/2026-09-21-qwen-image-2-1-release-text-to-image-and-image-edit-in-comfyui.md"
draft: false
---

## Thesis

Benji argues that Qwen Image 2.1 packs text-to-image, image editing, native transparency and multi-reference composition into a small 7 billion parameter model that runs fast locally in ComfyUI. In his view it is ready for e-commerce product and try-on images, but generated text, numbers, spatial size and unseen camera angles still need human correction.

## Key points

- **One model, many jobs.** Benji notes that Qwen previously shipped a separate model, Qwen Image Layered, for transparent images; 2.1 outputs RGBA with a real alpha channel directly, can extract a subject from a photo, and accepts up to 10 reference images for edits.
- **Local setup and speed.** The video walks through the diffusion model, Qwen3-VL text encoder and VAE from the Comfy Org Hugging Face repo in BF16, int8 and W4A8 builds. Benji says the int8 build needs about 16 GB, and he timed an image at 5 seconds for 25 steps and 10 seconds at 50, so he sees no need for a turbo LoRA.
- **Prompt structure over length.** Benji built a prompt enhancer custom node based on the official prompt-rewrite system prompts, arguing that Qwen responds to a formatted prompt rather than a long essay.
- **Hard text-to-image tests.** An exploded watch assembly, a quantum computing whiteboard, a trading terminal, a chalkboard syntax tree and a zoning blueprint all look plausible, but Benji points out wrong RSI markers and blueprint dimensions that do not add up. Asian skin no longer looks obviously plastic.
- **Edit and try-on.** Multi-reference try-on kept flower patterns, sunglasses and shirt details; an interior mock-up from five references placed objects well but not at true scale, since the model has no spatial measurement.
- **Camera angles and benchmark.** Angle changes fail when the reference lacks face information and improve once a character sheet is supplied. Benji cites a benchmark where the model edges past Nano Banana 2.0 by one point, but says scores are only a reference.

## Quotes

> "Quality image output does not equal a long-form essay of text prompts." — Benji

> "You cannot just one prompt generate everything with this image model." — Benji
