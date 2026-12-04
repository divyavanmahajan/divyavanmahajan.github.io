---
title: "Comfyui Create Your Own Anime Series With Z- Anime, LTX 2.3 Prompt Reply & AI Agent"
date: 2026-05-04
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=jMf1lMdNY-o"
youtube: "https://www.youtube.com/watch?v=jMf1lMdNY-o"
duration_min: 16
hosts: ["Benji"]
guests: []
description: "Benji builds a local anime pipeline: Z-Anime keyframes composited with Flux2Klein, animated in LTX 2.3 via the Prompt Relay Timeline node, with AI agents automating the image stage."
tags: ["comfyui", "anime-generation", "video-generation", "ai-agents", "open-source-models"]
source_transcript: "benji-ai-playground/episodes/2026/05/2026-05-04-comfyui-create-your-own-anime-series-with-z-anime-ltx-2-3-prompt-reply.md"
draft: false
---

## Thesis

Benji argues that open-source models running locally are now enough to make a short multi-shot anime series. His pipeline uses Z-Anime, a full fine-tune of Alibaba's Z-Image base model, for stills, Flux2Klein for consistent multi-character compositing, and LTX 2.3 for video. He prefers a hybrid approach: AI agents handle the batch image work, while he sets the video timing by hand.

## Key points

- **Z-Anime versus Z-Image Turbo.** Benji uses the Distill 8-step BF16 variant for inference and installs it the same way as Z-Image (diffusion models folder, GGUF in UNET, all-in-one in checkpoints). Side by side, he says Z-Anime gives sharper lines and colours, more like late-1990s/early-2000s anime, and better hands and katanas.
- **Green-screen compositing.** Instead of single text-to-image shots, he generates characters on a green background, then places them into reference environments with Flux2Klein. This keeps characters and backgrounds consistent across shots.
- **Second pass and upscale.** A Z-Anime pass at about 35% denoise restores the anime look after the Flux composite; he warns against going above 50%. An Nvidia super-resolution node upscales from 2K to 4K, which he calls optional.
- **Prompt Relay Timeline in LTX 2.3.** The updated node lets you set segment lengths manually, unlike the older node that split frames evenly. Benji pairs it with index-based keyframe injection (for example frames 0, 120 and 240 in a 361-frame, 15-second clip) to tell a short rainy-day story.
- **Agents for the heavy lifting.** His LangGraph script, run through OpenClaw or Claude Code with a Gradio interface, generates characters, environments, keyframes and prompt-relay-ready video prompts. He notes it is still rough and missed the background removal step.

## Quotes

> "If you want more anime aesthetics, you can push it higher, but I'd suggest not going over 50% because that'll start changing the core structure of the image." — Benji

> "So, image generation, hands off. Let the agents do the batch pipeline. But video generation, I still do that myself." — Benji
