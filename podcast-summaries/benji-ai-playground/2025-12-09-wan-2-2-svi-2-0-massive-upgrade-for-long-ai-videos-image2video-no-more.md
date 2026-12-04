---
title: "Wan 2.2 + SVI 2.0: Massive Upgrade for Long AI Videos Image2Video - No More Stiff Motion!"
date: 2025-12-09
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=XGB4qBkCFSM"
youtube: "https://www.youtube.com/watch?v=XGB4qBkCFSM"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji shows that Stable Video Infinity 2.0 on Wan 2.2 produces long image-to-video clips with better motion, prompt adherence and consistency, and replaces node chains with a loop workflow."
tags: ["long-form-video", "image-to-video", "wan-video", "comfyui", "lora"]
source_transcript: "benji-ai-playground/episodes/2025/12/2025-12-09-wan-2-2-svi-2-0-massive-upgrade-for-long-ai-videos-image2video-no-more.md"
draft: false
---

## Thesis

Benji argues that Stable Video Infinity (SVI) version 2, now supporting Wan 2.2 14B models, is a clear step up for long image-to-video generation compared with the Wan 2.1 version he tested a month earlier. He also shows a loop-based ComfyUI workflow that replaces the official template's long chain of repeated node groups with one prompt list.

## Key points

- **What changed in SVI 2.** Benji explains that version 1 shipped many task-specific LoRAs for dance, short and talking-head videos. Version 2 adds an image-to-video model with text prompt streaming, which applies different prompts to different parts of the video.
- **Wan 2.1 versus 2.2.** With the same prompt and starting image, Benji's fire-wielding demon gets cleaner flames and keeps her face and outfit through a full turn on Wan 2.2. He says prompt adherence is also better.
- **Required pieces.** The workflow runs on the WanVideoWrapper with LightX2V, the SVI Wan 2.2 image-to-video LoRA and the matching high- and low-noise models. Benji warns that without the LoRA you get glitches, color shifts and quality loss. He uses FP16 models and mentions the Wan2.2-Remix fine-tune on Civitai as an alternative.
- **Loop instead of "meatball spaghetti".** The official template chains 81-frame, 5-second groups that each need their own prompt. Benji passes frames through a loop with all "travel prompts" in one text box and generates a 30-second Greek-mythology scene. He keeps 16 fps, uses a flow shift of 8 (10 for high-action scenes) and sets 480p or 720p.
- **Bidirectional error correction.** Benji credits SVI's correction of both earlier and later frames for smooth joins between segments. Version 2 also adds camera scene switching.

## Quotes

> "Without SVI, if you just generate image to video clips and manually connect the last frame of one to the start of the next, it'll feel choppy every 5 seconds." — Benji

> "So honestly one 2.1 is kind of outdated." — Benji
