---
title: "MiniMax H3 Latent Upscale in ComfyUI - Multi-Stage Sampling"
date: 2026-08-25
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=eUhIsMHfmsA"
youtube: "https://www.youtube.com/watch?v=eUhIsMHfmsA"
duration_min: 10
hosts: ["Benji"]
guests: []
description: "Benji shows a two-stage MiniMax H3 workflow in ComfyUI: generate at 0.6-0.7 megapixels, then latent-upscale to 1080p with a community upscaler and his forked node that keeps the model resident."
tags: ["ai-video", "comfyui", "minimax-h3", "latent-upscaling", "gpu-memory"]
source_transcript: "benji-ai-playground/episodes/2026/08/2026-08-25-minimax-h3-latent-upscale-in-comfyui-multi-stage-sampling.md"
draft: false
---

## Thesis

Benji demonstrates a second-stage latent upscale for MiniMax H3, similar to LTX's two-stage sampling: draft the video at low resolution, then re-sample it at up to 2 megapixels in latent space. He says it works for text-to-video and reference-to-video alike, and that his fork of an existing node makes it faster on high-VRAM cards.

## Key points

- **The upscaler.** The latent upscale model is a community release on Hugging Face, not MiniMax's official 2K upsampler. Benji notes that some of the author's own test outputs still need improvement, and that it comes in FP16, FP32 and BF16 files of about 600 MB.
- **Forked node.** He based his node on ComfyUI-MMH3-UltimateUpscale by bbaudio-2025, which handles long videos in chunks and suits limited VRAM. His fork adds a keep-model-resident option because, on 24 GB-plus GPUs, loading and offloading the small model for every chunk wastes time; he keeps offloading as an option for 12 GB cards.
- **Settings.** Benji drafts at 0.6 or 0.7 megapixels (sometimes 0.4, about 480p) and upscales to a 2-megapixel maximum, reaching 1080p. The upscale width and height must be wired back into the MiniMax H3 node, and RTX Video Super Resolution can add frame interpolation and push output towards 2K or 4K.
- **Reference-to-video.** For the second pass he uses a dedicated upscale sampler that takes the latent upscale model, matched to the first-stage mode. His 15-second Mortal Kombat and Tekken-style fight scenes, with prompts drafted by an AI agent, gave one failure and one usable result.
- **File location.** The model belongs in the latent upscale models folder under ComfyUI's models directory, not the upscaler or diffusion model folder.

## Quotes

> "And with just that 600 megabytes, I don't think I need to load and offload every time with this." — Benji

> "This is the main point that I want to introduce is that we can use not only text to video, but you can use references as well." — Benji
