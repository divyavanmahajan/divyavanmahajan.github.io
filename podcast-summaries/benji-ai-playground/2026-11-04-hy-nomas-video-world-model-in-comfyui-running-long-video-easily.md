---
title: "Hy-Nomas Video World Model in ComfyUI - Running Long Video Easily!"
date: 2026-11-04
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=JMDPignEbP0"
youtube: "https://www.youtube.com/watch?v=JMDPignEbP0"
duration_min: 20
hosts: ["Benji"]
guests: []
description: "Benji shows how Tencent's Hy-Nomas world model runs locally in ComfyUI, using history frames and timed JSON prompts to build long, coherent one-shot videos."
tags: ["comfyui", "world-models", "ai-video", "prompt-engineering", "local-ai"]
source_transcript: "benji-ai-playground/episodes/2026/11/2026-11-04-hy-nomas-video-world-model-in-comfyui-running-long-video-easily.md"
draft: false
---

## Thesis

Benji argues that world models such as Tencent's open-weights Hy-Nomas change how long AI video is made: instead of forgetting the scene every few seconds, the model keeps history frames and extends the same world segment by segment. Running in ComfyUI on about 24 GB of VRAM, he says, it makes local world-model generation practical, provided prompts follow its structured JSON format.

## Key points

- **Structured prompting.** Benji says Hy-Nomas was trained on JSON prompts with time segments and action tags, so timed events (a fox stopping at 5 seconds) are respected, while loose text prompts are ignored after the first segment. He built an agent prompt skill to generate this JSON.
- **Setup.** The ComfyUI-Hy-Nomas custom node needs three files: the distilled diffusion model, an FP8 VAE, and the Qwen 2.5 VL 7B text encoder that Qwen Image users already have.
- **Performance figures.** Citing the node's author, Benji says a 20-second chained 720p world takes about 3 minutes on an RTX 4090, against the 80 to 100 GB of VRAM other real-time world models need.
- **Interactive drive mode.** The WASD keyboard mode works but in his tests lagged, degraded colours and ate memory; he treats it as a toy rather than a tool.
- **Extending worlds.** Chaining segment nodes with Extend World, incrementing indexes and seeds and keeping resolution fixed, he produced a 40-second, four-segment selfie walk from a mall to a park. Per-segment override prompts are possible, and durations are set in the JSON rather than by frame counts.
- **Memory and camera control.** In a cyberpunk test, buildings and an orange banner reappeared consistently as the camera panned. Pre-recorded WASD trajectories can drive the camera, but frame counts must match the prompt timings.

## Quotes

> "Loose prompts get ignored after the first segment. The structured format is what makes follow-ups work." — Benji

> "Basically, it is just for fun, not really usable for long-length video." — Benji
