---
title: "HoloCine Wan 2.2 In ComfyUI - Creating Coherent Multi-shots of AI Video Easily!"
date: 2025-10-28
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=D2NIKvXldTA"
youtube: "https://www.youtube.com/watch?v=D2NIKvXldTA"
duration_min: 12
hosts: ["Benji"]
guests: []
description: "Benji tests HoloCine, a Wan 2.2-based model that generates coherent multi-shot videos from one structured text prompt, finding the idea strong but results hit or miss."
tags: ["comfyui", "ai-video", "wan-video", "text-to-video", "lora"]
source_transcript: "benji-ai-playground/episodes/2025/10/2025-10-28-holocine-wan-2-2-in-comfyui-creating-coherent-multi-shots-of-ai-video.md"
draft: false
---

## Thesis

Benji introduces HoloCine, a model from HKUST and Ant Group built on Wan 2.2 that generates several shots in one video while keeping characters, style and backgrounds consistent, without start or end frame images. Running it locally in ComfyUI, he finds that multi-shot storytelling from a text prompt works and that Wan 2.2 character LoRAs carry over, but quality varies a lot with settings.

## Key points

- **What it does.** Benji says HoloCine natively produces coherent multi-shot sequences across a few hundred frames, removing the old step of generating consistent images per scene (for example with Qwen image editing) and stitching them together.
- **Model files.** The official Hugging Face repo has full and sparse models, each in high- and low-noise versions like Wan 2.2. The full models are large (he cites 57 GB), so he uses Kijai's FP8 versions at about 15 GB each, stored in a diffusion_models subfolder.
- **Workflow and prompts.** A basic Wan 2.2 text-to-video workflow with Sage Attention, torch compile, LightX2V and reward LoRAs. Prompts use a global caption plus per-shot captions, in the square-bracket format from the project page or a JSON-like format. Defaults are 241 frames at 480p; he used eight steps split 4/4 between high and low noise, notes 14 steps gives better results, and trims the first frames to remove artifacts.
- **Results.** A 1920s masquerade prompt produced the described characters across several camera angles, but motion was too fast and petals fell randomly. A coastal-cliff prompt with his character LoRA matched the character's face. A robot-and-scientist lab prompt failed, showing only fragments of the characters.
- **Use cases.** Benji suggests training a LoRA of a product or branded character to make multi-angle ad videos from text prompts.

## Quotes

> "Generating multiple shots with coherent style and consistent characters is exactly what video creators have been wanting, and this makes it possible natively." — Benji

> "Honestly, this AI model still feels a bit hit or miss, depending on your settings. There's no magic formula yet." — Benji
