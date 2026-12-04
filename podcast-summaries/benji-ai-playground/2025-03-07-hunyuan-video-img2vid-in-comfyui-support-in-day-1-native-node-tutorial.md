---
title: "Hunyuan Video Img2vid In ComfyUI - Support In Day 1 Native Node (Tutorial Guide)"
date: 2025-03-07
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=XsEi02yH_hI"
youtube: "https://www.youtube.com/watch?v=XsEi02yH_hI"
duration_min: 15
hosts: ["Benji"]
guests: []
description: "Benji sets up Tencent's newly released Hunyuan Video image-to-video model with ComfyUI's day-one native nodes and finds it runs locally with stable motion, improved by a second sampling pass."
tags: ["image-to-video", "hunyuan-video", "comfyui", "local-ai", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/03/2025-03-07-hunyuan-video-img2vid-in-comfyui-support-in-day-1-native-node-tutorial.md"
draft: false
---

## Thesis

Benji walks through Tencent's Hunyuan Video image-to-video model, which ComfyUI supported natively on release day. He argues that it works as a local proof of concept: motion is smooth and mostly free of deformation, although output falls short of the official website's server-side generations. A second sampling pass, he finds, noticeably sharpens results.

## Key points

- **Model and files.** Citing the ComfyUI blog post, Benji says the model has 13 billion parameters, outputs 720p like the text-to-video version, and can run on many consumer GPUs. Existing users need two new files: the image-to-video diffusion model and the LLaVA-LLaMA-3 vision file for CLIP Vision; the VAE and text encoder are unchanged.
- **Native nodes.** The new HunyuanImageToVideo node takes the start image, frame count (129 frames, about 5 seconds), width and height, and a dedicated text-encode node combines the text prompt with CLIP Vision output. Benji says only positive prompts are needed and they need not be long.
- **Speed and LoRAs.** TeaCache works with the image-to-video model, and Benji reports that a Hunyuan Video reward LoRA (MPS) ran without errors; he believes earlier text-to-video LoRAs are compatible.
- **Second sampler.** Feeding latents into a second sampler gave clearer faces, sharper hair and more stable motion. On his machine the first pass took about 3 minutes and the second about 5.
- **Comparisons.** Against SkyReels, a Hunyuan fine-tune that needs different node connections, Benji finds Hunyuan's character motion more natural. A seascape test produced smooth waves, while one local character test still showed hands morphing; he expects quantized files later to lower VRAM needs.

## Quotes

> "so far it's proof of concept that the AI models are able to run locally on a local PC" — Benji

> "the text prompts in hanyuan video don't need to be too long like an essay" — Benji
