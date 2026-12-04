---
title: "LTX 2.3 IC-LoRA New Cool Features: V2V ControlNet & Motion Track in ComfyUI"
date: 2026-03-10
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=Jf1QzQKTH1w"
youtube: "https://www.youtube.com/watch?v=Jf1QzQKTH1w"
duration_min: 34
hosts: ["Benji"]
guests: []
description: "Benji tests LTX 2.3's Motion Track and Union Control IC-LoRAs in ComfyUI, finding Union ControlNet more useful for video-to-video while spline-based motion tracking lacks object-level precision."
tags: ["ltx-video", "comfyui", "controlnet", "video-to-video", "lora", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2026/03/2026-03-10-ltx-2-3-ic-lora-new-cool-features-v2v-controlnet-motion-track-in-comfy.md"
draft: false
---

## Thesis

Benji walks through the two new IC-LoRAs the LTX team released for LTX 2.3, Motion Track Control and Union Control, using the official ComfyUI workflows from the LTX GitHub repo. He concludes that Union Control, which combines pose, depth and Canny edge inputs in one LoRA, is the more useful tool for video-to-video work, while spline-based motion tracking works for short clips but cannot target specific objects precisely.

## Key points

- **Official custom nodes.** Benji notes that the LTX team's own ComfyUI nodes, such as the IC-LoRA loader with a latent downscale factor and the "add video IC-LoRA guide", expose strength, frame index and tile settings that native nodes lack, and calculate valid frame dimensions automatically.
- **Motion tracking limits.** Drawing spline trajectories moved a robot and a camel along their paths well, but Benji argues that without segmentation (as in Kling AI's motion control) a single dot cannot say whether a whole figure or just a hand should move, so detailed gestures came out wrong.
- **Sampler choice.** He reports that the default Euler sampler gives blurry, low-detail output with the eight-step distilled workflow and recommends the Res-2S sampler instead, crediting Patreon members for spotting this.
- **Low-VRAM option.** Benji adds a switch to choose between the LTX team's BF16 weights and Unsloth's Q2 GGUF distilled model with split VAE and text projection files; the GGUF needs no separate distilled LoRA.
- **Union Control video-to-video.** For a dance clip he builds the first frame with Qwen Image Edit and Z-Image Turbo, then guides motion with DW Pose (optionally blended with Depth Anything V2); he finds character consistency good but hands and faces behind Wan 2.2 Animate.
- **Detailer second pass.** The LTX 2.0 IC-LoRA Detailer works with LTX 2.3, Benji says; upscaling a roughly 512-pixel-wide first pass to 1080p at strength 0.4 sharpens faces and buildings, while 1.0 over-sharpens.

## Quotes

> "I don't think it's the AI's fault, but this is the way that how the implementation is that causing the inaccuracy in some for this kind of trajectory video generation." — Benji

> "you should not be fully rely on just motion track for all your video clips to run." — Benji
