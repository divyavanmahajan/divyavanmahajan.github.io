---
title: "Wan 2.1 In ComfyUI Native Integration for Stunning Video Generation!"
date: 2025-02-27
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=ttlS0I-eClA"
youtube: "https://www.youtube.com/watch?v=ttlS0I-eClA"
duration_min: 21
hosts: ["Benji"]
guests: []
description: "Benji walks through running Wan 2.1 with ComfyUI's new native nodes: which model files to download, sampler choices, a TeaCache speed-up, MMAudio sound effects and upscaling."
tags: ["wan-2-1", "comfyui", "text-to-video", "image-to-video", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/02/2025-02-27-wan-2-1-in-comfyui-native-integration-for-stunning-video-generation.md"
draft: false
---

## Thesis

Benji shows that Wan 2.1 now runs in ComfyUI with native nodes, no custom node pack required, and builds a combined text-to-video and image-to-video workflow with sound effects and upscaling. His advice for most consumer GPUs is the 480p image-to-video model and the small 1.3B text-to-video model, with retries across seeds as part of the process.

## Key points

- **Files to download.** Four parts go into the ComfyUI model subfolders: the UMT5-XXL text encoder, the VAE, a diffusion model and CLIP Vision. Benji recommends the FP8 text encoder below 16 GB of VRAM and the recommended CLIP Vision file over the older IP-Adapter one, which left noise in his results.
- **Model choice.** The repackaged BF16 files run without Triton or SageAttention. The 480p image-to-video file is 32 GB, larger than Kijai's under-20 GB versions, and Benji expects most people to skip 720p. He says the 1.3B text-to-video model shares the 14B architecture and works fine with a good prompt. He cites ComfyUI's blog figure of about four minutes for five seconds of 480p on an RTX 4090.
- **Sampler settings.** Following ComfyUI's default workflow and Wan's own generate.py, he uses the UniPC sampler with the simple scheduler; DPM++ also works.
- **Speed.** A TeaCache patch from the ComfyUI_Patches_ll pack sped up generation by about 20% in his tests. Text-to-video at 40 steps and 81 frames took 2 minutes 58 seconds; image-to-video at 20 steps took 7 minutes 34 seconds.
- **Post-processing.** Grouped nodes add MMAudio sound effects and an SDXL Ultimate SD Upscale pass. His alien-invasion image-to-video needed a second seed to match the prompt, and still showed dark lighting glitches at the end.

## Quotes

> "if you have a good text prompt to instruct using the 1.3b there are no issues generating videos" — Benji

> "for image to video and even text to video it's just like gambling we have to try with different seed numbers" — Benji
