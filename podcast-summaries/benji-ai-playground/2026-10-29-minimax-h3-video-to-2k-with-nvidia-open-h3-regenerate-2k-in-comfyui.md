---
title: "MiniMax H3 Video to 2K With Nvidia Open-H3-Regenerate-2K In ComfyUI"
date: 2026-10-29
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=eiJbJMFU52M"
youtube: "https://www.youtube.com/watch?v=eiJbJMFU52M"
duration_min: 16
hosts: ["Benji"]
guests: []
description: "Benji runs NVIDIA's open Open-H3-Regenerate-2K in ComfyUI two ways and finds a simple two-stage upscale with Kijai's extracted rank-384 LoRA beats the full 12 GB pipeline."
tags: ["ai-video", "comfyui", "minimax-h3", "video-upscaling", "nvidia"]
source_transcript: "benji-ai-playground/episodes/2026/10/2026-10-29-minimax-h3-video-to-2k-with-nvidia-open-h3-regenerate-2k-in-comfyui.md"
draft: false
---

## Thesis

NVIDIA has open-sourced Open-H3-Regenerate-2K, a three-step regeneration pass that turns a low-resolution MiniMax H3 draft into 2K video. Benji builds two ComfyUI workflows for it. He concludes that his usual two-stage latent upscale, loaded with Kijai's extracted rank-384 LoRA, gives sharper results than the custom-node pipeline using NVIDIA's full 12 GB LoRA, and runs in about a minute per clip on his GPU.

## Key points

- **What NVIDIA released.** Benji says the research page shows results NVIDIA reports as better than the official 2K API service. The video description cites NVIDIA's blinded study preferring the open model in 87% of 200 judgments. The core is a regenerate-2K LoRA combined with a sharp curve branches LoRA, plus a fast H3 VAE.
- **File sizes.** The original LoRA is 12 GB in FP32. Kijai's extracted versions come at rank 16 (about 155 MB) and rank 384 BF16 (about 5 GB), so Benji's method needs roughly 6 GB of LoRA weights.
- **Method 1.** Benji uses the MMH3 Ultimate Upscale pack's latent upscale with a multiplier of three for 2K (2.0 gives 1080p), the extracted LoRA, the LMS sharpening LoRA and a three-step scheduler.
- **Method 2.** The ComfyUI-Open-H3-Regenerate custom node loads the 12 GB LoRA, the StreamRender H3 VAE decoder and SOL attention, which he says NVIDIA's engine requires. Its output looked blurrier, which he blames on settings he had not connected rather than on the model.
- **Tests.** Starting from 0.4-megapixel (480p) drafts, method 1 recovered faces in far walking shots and detail in hands, knuckles, eyebrows and shading. Adding the sharp curve LoRA gave crisper edges and colour.
- **Speed.** Benji reports about one minute per 2K clip, faster than his usual latent-upscale second stage. For final polish he would still use Topaz Starlight Mini or another free upscaler.

## Quotes

> "Three steps able to upscale to 2K, and that's the selling point of that." — Benji

> "So, I think running the refiner with the rank 384 BF16 is good enough with the comfy UI setup." — Benji
