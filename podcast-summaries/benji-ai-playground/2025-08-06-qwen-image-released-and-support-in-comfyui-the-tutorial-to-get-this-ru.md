---
title: "Qwen image Released And Support In ComfyUI! The Tutorial To Get This Running Locally"
date: 2025-08-06
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=9LgZ6Hx8HYQ"
youtube: "https://www.youtube.com/watch?v=9LgZ6Hx8HYQ"
duration_min: 13
hosts: ["Benji"]
guests: []
description: "Benji installs the 20B Qwen Image model in ComfyUI and compares it with Flux Dev, finding it clearly stronger at multilingual in-image text while Flux Dev suits cinematic shots."
tags: ["qwen-image", "flux", "comfyui", "text-rendering", "image-generation"]
source_transcript: "benji-ai-playground/episodes/2025/08/2025-08-06-qwen-image-released-and-support-in-comfyui-the-tutorial-to-get-this-ru.md"
draft: false
---

## Thesis

Benji introduces Qwen Image, a 20-billion-parameter image model from the Qwen team, shows how to run it locally in ComfyUI, and tests it against Flux Dev. His view is that its standout strength is rendering long, multilingual text inside images, while neither model wins everywhere: pick the model to fit the job.

## Key points

- **Model files.** Benji uses the Comfy-Org repackaged repo: a Qwen Image VAE, the Qwen 2.5 VL text encoder (FP8 or BF16), and the diffusion model. He estimates the BF16 version at about 40 GB on disk and similar VRAM, the FP8 at about 20 GB. GGUF quantisations from QuantStack and city96 go in the unet folder; he suggests Q4 for 16 GB cards.
- **Setup.** The Qwen Image text-to-image template appears under Browse Templates only after updating ComfyUI (a git pull) and its front end. The workflow is simple, using a standard KSampler.
- **Text in images.** The default prompt mixes Chinese and English in double quotes. Benji says the model renders traditional Chinese characters on 1970s/80s Hong Kong-style signs mostly cleanly, with occasional extra strokes, which he has not seen other image models manage.
- **Side-by-side with Flux Dev.** At 40 steps with the same prompts and dimensions, compositions are often similar. Benji prefers Flux Dev for close-up, cinematic shots, and Qwen Image's filtered colour look for a dancer image.
- **Neon city test.** On a prompt with grouped quoted text on neon signs, Benji says Qwen Image clearly wins, placing text groups in separate regions, while Flux Dev shows broken text. He links this to the model's size and training data.

## Quotes

> "If you want a close-up shot or something more cinematic style, I think the Flux Dev is better." — Benji

> "there's not really one model fits all or you know the Flux is the best one or whatsoever" — Benji
