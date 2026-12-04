---
title: "Wan 2.2 AI Video Model Tutorial Guide To Get Started In ComfyUI - It Released Finally!"
date: 2025-07-29
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=kDgOhDQZMy0"
youtube: "https://www.youtube.com/watch?v=kDgOhDQZMy0"
duration_min: 31
hosts: ["Benji"]
guests: []
description: "Benji tests the day-zero Wan 2.2 release in ComfyUI and argues that the 5B hybrid model suits consumer GPUs, while the 14B mixture-of-experts models give better quality but need far more VRAM."
tags: ["wan-video", "comfyui", "ai-video-generation", "open-source-models", "mixture-of-experts"]
source_transcript: "benji-ai-playground/episodes/2025/07/2025-07-29-wan-2-2-ai-video-model-tutorial-guide-to-get-started-in-comfyui-it-rel.md"
draft: false
---

## Thesis

Benji gives his first impressions of Wan 2.2, an open-source video model released under Apache 2.0 with day-zero ComfyUI support. He argues that the 5B hybrid text/image-to-video model is the practical choice for most local users. The 14B mixture-of-experts models produce clearly better motion and physics, in his view, but their memory demands put them out of reach of typical consumer PCs.

## Key points

- **Three model types.** Benji walks through the release: 14B text-to-video and image-to-video models built as mixture-of-experts, plus a 5B hybrid (TI2V) model that supports 720p at 24 fps and uses a new Wan 2.2 VAE.
- **High- and low-noise pairs.** Each 14B model ships as a high-noise and low-noise pair. Benji says an FP16 file is about 28 GB, so a pair needs around 50 GB of storage, and he saw about 61 GB of VRAM in use. FP8 still needs roughly 30 GB; GGUF quantized pairs such as Q8 are an alternative.
- **Two-stage sampling.** In the 14B workflow, a first KSampler Advanced runs steps 0-10 on the high-noise model and returns leftover noise; a second finishes the steps on the low-noise model. The 14B workflow uses the Wan 2.1 VAE, and CLIP Vision is no longer needed.
- **5B in practice.** Benji says the 5B model needs about 10 GB and runs on 12-16 GB cards. On his GPU, 30 steps at 720p (1280x736) took 3 minutes 16 seconds, and he says its output comes close to Wan 2.1's 14B model. Sage Attention reduced face detail in his test.
- **Resolution and physics.** He recommends 720p over 480p for faces and natural motion. He reports better physics, such as a motorbike leaning into a corner and consistent car shadows, and attributes this to training on lighting.

## Quotes

> "running FP16 with the 14 billion parameter model is going to require about 60 GB of VRAM to temporarily store the models unloaded in your local GPU." — Benji

> "So, the 14B model is obviously way better than the 5B model." — Benji
