---
title: "ComfyUI Qwen 3 VL Create Powerful Prompts For Image And Video Generation"
date: 2025-10-21
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=3j9c_-mRKfg"
youtube: "https://www.youtube.com/watch?v=3j9c_-mRKfg"
duration_min: 12
hosts: ["Benji"]
guests: []
description: "Benji uses the Qwen3-VL vision language model inside ComfyUI as an automatic prompt writer, turning input images and videos into detailed prompts for Qwen Image and Wan 2.2."
tags: ["comfyui", "vision-language-models", "prompt-engineering", "ai-video", "image-generation"]
source_transcript: "benji-ai-playground/episodes/2025/10/2025-10-21-comfyui-qwen-3-vl-create-powerful-prompts-for-image-and-video-generati.md"
draft: false
---

## Thesis

Benji shows that Qwen3-VL can replace hand-written prompts in local ComfyUI workflows: it reads an input image or video and writes a detailed description that a diffusion model then uses to generate new content. He builds both an image and a video pipeline from ComfyUI's default templates to argue that custom workflows are easier to build than people fear.

## Key points

- **Comparison with MiniCPM-V.** Given the same instruction to write dialogue every 3 seconds for a clip, Benji says Qwen3-VL gave a fuller response covering the whole 0 to 12 seconds.
- **Image pipeline.** Starting from the Qwen Image text-to-image template, Benji feeds an earlier AI image into the QwenVL advanced node (Qwen3-VL 4B Instruct FP8, which he says fits most local PCs) and uses its output as the prompt, with the Qwen Image Lightning four-step LoRA. The result recreates the composition as text-to-image, not image-to-image.
- **Refinement and upscaling.** He adds a low-strength second sampler pass, an image compare node, and Ultimate SD Upscale with a RealESRGAN 4x model, reaching about 3,800 pixels wide. Adding a style LoRA turns the same scene into a Korean-style version.
- **Video pipeline.** In the Wan 2.2 text-to-video template, Qwen3-VL describes an input video second by second at 24 fps, and that timeline becomes the prompt. Benji says time-based prompts work well with Wan 2.1 and 2.2; a rooftop dancer and a hugging couple were reproduced with matching actions. A VRAM and cache cleanup node helps on smaller GPUs.
- **Broader view.** Benji notes that image and video prompting uses only the model's long-context video understanding; vision language models also serve OCR, vision agents, coding bots, analytics and robotics.

## Quotes

> "It gives you a very long detailed description almost like an essay going deep into every element in your input image." — Benji

> "using timebased durations in the prompt actually works really well with one 2.1 and 2.2." — Benji
