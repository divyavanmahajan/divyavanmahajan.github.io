---
title: "Wan 2.2 Animate V2 Update And Video Detail Enhancer - This Trick Fixes Blurry Hands & Faces"
date: 2025-10-05
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=pwA44IRI9tA"
youtube: "https://www.youtube.com/watch?v=pwA44IRI9tA"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji tests the Wan 2.2 Animate V2 model in ComfyUI and shows how a second-pass video-to-video enhancer cleans up mask shadows, blurry hands and faces."
tags: ["wan-video", "comfyui", "video-generation", "character-animation", "lora"]
source_transcript: "benji-ai-playground/episodes/2025/10/2025-10-05-wan-2-2-animate-v2-update-and-video-detail-enhancer-this-trick-fixes-b.md"
draft: false
---

## Thesis

Benji argues that the V2 update of Wan 2.2 Animate, run through Kijai's ComfyUI-WanVideoWrapper, gives better motion, facial expressions and character consistency with far simpler pre-processing. Remaining flaws from low-step sampling, such as mask shadows and soft hands, can be fixed with a second video-to-video sampling pass that he packages as a separate enhancer workflow.

## Key points

- **Smaller model, easier setup.** Benji notes the V2 model sits in the same Hugging Face repo, is smaller than the earlier FP8 scaled file, and no longer needs manual point-editor clicks: YOLO and ViTPose models auto-detect the character, face and body pose.
- **Character swap test.** Swapping a piano player and then an AI character into a DJ reference video at 500 frames, Benji says hairstyle, T-shirt and jacket details carry over, headphones from the source video no longer leak into the character, and identity holds across camera cuts.
- **Context options trade-off.** He finds the WanVideo context options node more stable for long clips, but prefers the default frame window approach because it looks better.
- **Second-pass enhancer.** At four sampling steps a dark shadow appears around the 7-second mark due to the mask. Benji's V2V enhancer encodes the video through the VAE and resamples it with a text-to-video model, removing the shadow and sharpening walls, equipment, knuckles, earrings and faces.
- **Enhancer settings.** The workflow stacks the Wan 2.2 low-noise model, the LightX2V 250928 LoRA, an optional RealismBoost LoRA from FusionX and an HPS/MPS reward LoRA. Benji suggests a denoise of about 0.5 for poor first passes and 0.2 for light refinement, MiniCPM-V captions as prompts, and 720p rather than 480p, likening it to the old high-res fix.
- **Hardware realism.** He handles 500 to 600 frames comfortably but warns that clip length depends on the GPU, and recommends keeping the enhancer as a dedicated workflow because it adds extra models and memory.

## Quotes

> "Think of it like a second pass of video sampling. It really helps clean things up." — Benji

> "Some people have illusions about what their old GPU can do. They think it'll perform like an H100, but that's just not how it works." — Benji
