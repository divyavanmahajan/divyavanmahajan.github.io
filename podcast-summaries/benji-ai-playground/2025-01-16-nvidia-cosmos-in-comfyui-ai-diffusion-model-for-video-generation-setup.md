---
title: "Nvidia Cosmos In ComfyUI - AI Diffusion Model For Video Generation - Setup Tutorial"
date: 2025-01-16
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=NtyhIcRR3NU"
youtube: "https://www.youtube.com/watch?v=NtyhIcRR3NU"
duration_min: 15
hosts: ["Benji"]
guests: []
description: "Benji walks through running Nvidia Cosmos, announced at CES 2025, natively in ComfyUI for text-to-video and image-to-video, and finds it ahead of many open-source image-to-video models."
tags: ["comfyui", "video-generation", "nvidia-cosmos", "diffusion-models", "image-to-video"]
source_transcript: "benji-ai-playground/episodes/2025/01/2025-01-16-nvidia-cosmos-in-comfyui-ai-diffusion-model-for-video-generation-setup.md"
draft: false
---

## Thesis

Benji shows that Nvidia Cosmos, the "text-to-world" and "video-to-world" diffusion models announced at CES 2025, already runs in ComfyUI with native nodes and simple test workflows. He argues that native integration for video models, as with LTX and Hunyuan Video before it, is good for the ecosystem, and judges the image-to-video results better than many open-source alternatives, though not free of artefacts.

## Key points

- **Two sizes, separate weights.** Cosmos comes in 7-billion and 14-billion-parameter versions, with separate text-to-world and video-to-world weights. Benji stresses that text-to-video weights cannot simply take an image as the first frame. The 7B model is the consumer-friendly one; ComfyUI's notes say it fits a 24 GB GPU at 16-bit and works on 12 GB with weight offloading.
- **Files to download.** ComfyUI repackages the original PT files as safetensors. Cosmos needs the older T5-XXL version 1.0 text encoder (named oldt5_xxl), not the version 1.1 used by Flux, plus Nvidia's dedicated Cosmos VAE. Benji says the FP8 encoder is good enough on consumer PCs.
- **Workflow details.** The optional Torch Compile node needs Triton and Torch 2.5.1; Benji recommends the inductor option. Unlike Flux, Cosmos honours negative prompts. The bypassed frame-rate node is not needed, and the new RES multi-step sampler gives better output than Euler, with Karras as the default scheduler.
- **Defaults.** The default length is 121 frames, about five seconds at 24 fps, decoded with the standard VAE decode rather than a tiled one.
- **Video-to-video and start/end frames.** Benji notes the video-to-world weights accept MP4 input, so video-to-video should be possible without extra custom nodes. A fresh ComfyUI update adds start and end images to the image-to-video latent node.
- **Results.** A robot-on-a-rocket test followed the prompt but added lightning and some noise at the end. Benji expects sampler tuning to fix this.

## Quotes

> "one thing I like about this model is that it allows you to use negative prompts" — Benji

> "still it looks better than many open- Source image to video AI models" — Benji
