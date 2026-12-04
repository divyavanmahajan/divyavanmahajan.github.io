---
title: "LTX Video 0.9.8 New Release - The Fastest Long Length Video Generation AI Model!"
date: 2025-07-23
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=E5czKaoYaL4"
youtube: "https://www.youtube.com/watch?v=E5czKaoYaL4"
duration_min: 22
hosts: ["Benji"]
guests: []
description: "Benji finds LTX Video 0.9.8 can produce a minute of video in ComfyUI, but coherence and prompt adherence break down after roughly 15 to 20 seconds."
tags: ["video-generation", "ltx-video", "comfyui", "long-form-video", "lora"]
source_transcript: "benji-ai-playground/episodes/2025/07/2025-07-23-ltx-video-0-9-8-new-release-the-fastest-long-length-video-generation-a.md"
draft: false
---

## Thesis

Benji tests LTX Video 0.9.8, which Lightricks built for long video generation by splitting a clip into overlapping temporal chunks. His verdict is that the model can technically produce up to a minute of video, but it only stays coherent for about 15 seconds. Length alone, he argues, does not make the content meaningful.

## Key points

- **Variants and add-ons.** The release, published on July 16th, comes as a 13B distilled model (about 27 GB), an FP8 version (about 14 GB) and a smaller 2B model. It also includes a new upscaler and an official in-context LoRA (IC LoRA) detailer of about 1.3 GB. Benji notes that earlier IC LoRAs cover depth, pose and canny control, and that a training script lets users build their own.
- **Workflow.** In ComfyUI, the 13B checkpoint includes its VAE and uses the T5-XXL text encoder. A multi-prompt provider assigns different prompts to sections of the timeline, separated by slashes. At 24 fps, 15 seconds is 361 frames and one minute is 1,441 frames. The looping sampler uses an STG guider instead of CFG.
- **Speed and memory.** Benji says the 13B model needs about 24 GB of VRAM. Each chunk took 20 to 28 seconds at his resolution, and runs with the detailer used 30 to 40 GB.
- **Drift beyond 15 seconds.** In one-minute F1 car tests, the scene drifted after about 20 seconds into unrelated archery, baseball and Olympic-style footage. Benji suspects the model is pulling clips from its training data. A monkey clip ended with the animal disappearing.
- **Detailer helps quality, not coherence.** A side-by-side comparison shows sharper cars after the IC LoRA detailer, but the video still lost consistency after about 10 seconds, with a car driving backwards.

## Quotes

> "Realistically, you might only be able to generate 15 seconds for the best performance with this AI model so far." — Benji

> "Just because it can generate a video doesn't mean it creates meaningful content." — Benji
