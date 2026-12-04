---
title: "New AI Video AccVideo 8.5X Faster Than Hunyuan Video! How It Run In ComfyUI"
date: 2025-04-02
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=lzUY5ocAQow"
youtube: "https://www.youtube.com/watch?v=lzUY5ocAQow"
duration_min: 10
hosts: ["Benji"]
guests: []
description: "Benji tests AccVideo, a distilled Hunyuan Video variant claimed to be 8.5x faster, and finds it produces Hunyuan-quality clips in about two minutes locally."
tags: ["ai-video", "comfyui", "hunyuan-video", "distillation", "low-vram"]
source_transcript: "benji-ai-playground/episodes/2025/04/2025-04-02-new-ai-video-accvideo-8-5x-faster-than-hunyuan-video-how-it-run-in-com.md"
draft: false
---

## Thesis

Benji tries AccVideo, a framework that distils Hunyuan Video using synthetic datasets so that it needs far fewer sampling steps. The authors claim it is 8.5x faster. Benji reports that in his tests it kept the quality you would expect from Hunyuan Video and cut generation to roughly two minutes per clip, which makes it worth trying for anyone already using Hunyuan Video.

## Key points

- **Claimed and measured speed.** Benji reports a 3-second video in 3 minutes at 15 steps, a 5-second clip in 2 minutes 46 seconds, and 1 minute 55 seconds at 5 steps. He says the chart on the project page shows about 8x faster inference at 720p.
- **How it works.** AccVideo is based on the Hunyuan Video 720p text-to-video weights and reuses the same text encoder and VAE. Benji describes the distillation as a teacher training a student to work faster.
- **Three ways to run it.** Kijai's ComfyUI repackage offers GGUF quantizations (he recommends Q8 as closest to the original), an fp8 safetensors file of about 13 GB, and a 5-step LoRA (rank 16, fp8) of only 174 MB.
- **LoRA workflow.** He swaps the standard loader for the Hunyuan Video LoRA loader with double blocks so the AccVideo LoRA can be stacked with the MPS reward LoRA. At 10 steps and 97 frames, a clip took 1 minute 56 seconds.
- **GGUF workflow.** Loading the quantized model directly, he says, is even faster. An elf-by-the-river scene, with prompts written by DeepSeek, took about 2 minutes. He also notes compatibility with Sage Attention, torch compile and model patch order.
- **Ecosystem advantage.** Benji says the many character LoRAs available for Hunyuan Video are a reason to stay in that ecosystem, although text-to-video results still vary from seed to seed.

## Quotes

> "I used 15 Steps and was able to generate a 3second video in only 3 minutes" — Benji

> "if you're a huan video user you should try this one out" — Benji
