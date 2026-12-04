---
title: "Hunyuan OmniWeaving - New Multimodal AI Video An Open Source Breakthrough - Walkthrough Guide"
date: 2026-04-06
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=Mz3zP2yUFpI"
youtube: "https://www.youtube.com/watch?v=Mz3zP2yUFpI"
duration_min: 19
hosts: ["Benji"]
guests: []
description: "Benji tests Tencent's open-weights OmniWeaving, a single model for multi-reference video generation and prompt-based video editing, run locally through his own Windows-ready fork with a Gradio UI."
tags: ["ai-video", "video-editing", "open-weights", "multimodal", "local-ai"]
source_transcript: "benji-ai-playground/episodes/2026/04/2026-04-06-hunyuan-omniweaving-new-multimodal-ai-video-an-open-source-breakthroug.md"
draft: false
---

## Thesis

Benji argues that Tencent Hunyuan's OmniWeaving matters because it puts text-to-video, image-to-video, multi-image reference generation and instruction-based video editing into one relatively small open model built on HunyuanVideo 1.5. Before native ComfyUI support lands, he runs it through his own fork of the Python code and finds video editing strong, while multi-reference generation is still inconsistent.

## Key points

- **One model, many tasks.** Benji explains that OmniWeaving pairs a vision-language model with a diffusion transformer, and offers a "thinking mode" that plans the generation before sampling; in the code he read, it only applies to text-to-video, image-to-video and first/last-frame tasks.
- **Size.** He cites about 8.3 billion parameters for the diffusion transformer plus a 7-billion-parameter Qwen-VL text encoder, which he calls small for an all-in-one model compared with roughly 14-billion-parameter models such as Wan 2.2 or SkyReels V3.
- **Heavy weights, quantized.** The official FP32 weights total about 55 GB. Benji published FP8 versions that shrink the diffusion model from 31 GB to about 8 GB and the text encoder from 16 GB to about 7-8 GB, and added a 4-bit NF4 option for low-VRAM runs.
- **His fork.** He added Windows support, single-GPU VAE decoding, SDPA and Sage attention options, and a Gradio web UI covering every task, since the original repo was Linux and multi-GPU oriented.
- **Local performance.** On an RTX 6000 Pro, a 5-second, 81-frame video at 30 steps took 2 minutes 28 seconds; sampling used about 30 GB of VRAM, and VAE decoding pushed past 90% of GPU memory.
- **Results.** Multi-image reference tests (two people at a concert with Slash on stage) were hit or miss, while editing an LTX-generated clip to change shirt colour and hair to blonde kept the face and background intact without masking. He sees e-commerce UGC-style product videos as a strong use case.

## Quotes

> "Using two character reference images plus text-generated elements seems to be the sweet spot. More than two references tend to get messy." — Benji

> "Changing clothing and hair color worked perfectly." — Benji
