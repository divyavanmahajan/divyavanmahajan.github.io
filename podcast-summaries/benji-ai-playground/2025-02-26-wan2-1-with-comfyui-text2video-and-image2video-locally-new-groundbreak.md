---
title: "Wan2.1 With ComfyUI Text2Video And Image2Video Locally - New Groundbreaking AI Video Model!"
date: 2025-02-26
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=bLnr1T7DyTI"
youtube: "https://www.youtube.com/watch?v=bLnr1T7DyTI"
duration_min: 12
hosts: ["Benji"]
guests: []
description: "Benji sets up Alibaba's newly open-sourced Wan 2.1 in ComfyUI and finds even its small 1.3B text-to-video model produces more dynamic motion than older local video models."
tags: ["wan-2-1", "comfyui", "text-to-video", "image-to-video", "open-source-models"]
source_transcript: "benji-ai-playground/episodes/2025/02/2025-02-26-wan2-1-with-comfyui-text2video-and-image2video-locally-new-groundbreak.md"
draft: false
---

## Thesis

Benji tests Wan 2.1, the video foundation model Alibaba open-sourced the day before recording, running it locally through Kijai's (KJ's) early ComfyUI wrapper. His view is that Wan 2.1 beats the older local video models on motion and camera dynamics, and that its 1.3B variant brings this to consumer GPUs. He warns that the wrapper is still a work in progress and is not yet suitable for non-technical users.

## Key points

- **A wide feature set.** Benji notes that, besides text-to-video and image-to-video, Alibaba lists video editing, inpainting, outpainting, multi-image referencing, visual text generation and video-to-audio. KJ's wrapper only covers the two basic modes so far.
- **Four model weights.** Benji lists text-to-video 14B, image-to-video 14B at 480p and 720p, and a 1.3B text-to-video model that Alibaba describes as consumer-grade. Benji says the 1.3B can run in under 8 GB. He advises people with less than 12-16 GB of VRAM to stay away from the 14B 720p model.
- **Installation.** The custom nodes would not install through ComfyUI Manager for him, so he cloned KJ's repository into the custom_nodes folder and ran pip install from the command prompt. A clean startup log, with no failure flag in front of the node, confirms the install worked.
- **Workflow.** His combined workflow is model loader, text encoder, empty latent (for text-to-video) or an input image with the 14B I2V 480p model, then sampler and VAE decode, plus RIFE frame interpolation to smooth the motion.
- **Results.** Benji says a car animation looked better and had richer motion than the same test in SkyReels. A jet-fighter image-to-video clip showed real object movement instead of the static camera pans of SVD-era models. He rates the 1.3B above LTX (about 0.9B) but still sees pixelation and some background morphing.

## Quotes

> "this 1.3 billion is able to run below 8 GB of RAM" — Benji

> "you can't run an older Mini Cooper like a Ferrari that's the same" — Benji
