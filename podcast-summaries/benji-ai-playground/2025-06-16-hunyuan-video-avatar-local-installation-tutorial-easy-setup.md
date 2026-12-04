---
title: "Hunyuan Video Avatar Local Installation Tutorial - Easy Setup!"
date: 2025-06-16
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=kqRyEnNFqZg"
youtube: "https://www.youtube.com/watch?v=kqRyEnNFqZg"
duration_min: 11
hosts: ["Benji"]
guests: []
description: "Benji installs Tencent's Hunyuan Video Avatar locally through the low-VRAM Wan2GP project, avoiding the official 24-96 GB VRAM requirement, and generates a talking avatar from an image and audio."
tags: ["hunyuan-video-avatar", "talking-avatar", "wan2gp", "low-vram", "local-install"]
source_transcript: "benji-ai-playground/episodes/2025/06/2025-06-16-hunyuan-video-avatar-local-installation-tutorial-easy-setup.md"
draft: false
---

## Thesis

Benji argues that Tencent's Hunyuan Video Avatar, a diffusion transformer model that turns an image plus audio into a talking avatar, is out of reach for most consumer PCs on its official requirements, but runs locally through the Wan2GP project. He walks through a manual install on Windows and shows a first generated clip.

## Key points

- **A different kind of avatar model.** Benji contrasts Hunyuan Video Avatar with earlier talking-avatar frameworks built on Stable Video Diffusion. It is based on Hunyuan Video, can detect multiple speakers and segment which audio belongs to which character, and adds more emotion to facial expressions. Tencent has released the full model weights.
- **The VRAM problem.** Benji points to the GitHub page's stated minimum of 24 GB of VRAM and recommended 96 GB, which he says most home computers cannot meet.
- **Wan2GP as the workaround.** Wan2GP aggregates open-source video models in one UI and is optimised for low VRAM. It claims a 6 GB general minimum; Benji reads its notes as needing 10 GB for Hunyuan Video Avatar, supported since version 5.4.
- **Manual install over one-click.** Benji prefers the standard install to Pinokio-style one-click installers for customisation. On an RTX 4090 he follows the stable path (PyTorch 2.6, CUDA 12.4), installs Triton for Windows and SageAttention 2, and notes Blackwell/RTX 50 cards need the beta path with PyTorch 2.7 and CUDA 12.8.
- **Generating and tuning.** He selects the 720p, 13-billion-parameter avatar model, adds a reference image and prompt, and lets the first run download the full weights. His 10-second clip is lip-synced to his audio; the audio can be trimmed to generate further segments. For under 24 GB of VRAM he recommends int8 quantization, and says the best settings depend on the hardware.

## Quotes

> "By the way, the GP stands for GPU poor. Well, this is kind of a mean word, but hey, that's just the reality." — Benji

> "You'll want to select integer 8 quantization for lower VRAM." — Benji
