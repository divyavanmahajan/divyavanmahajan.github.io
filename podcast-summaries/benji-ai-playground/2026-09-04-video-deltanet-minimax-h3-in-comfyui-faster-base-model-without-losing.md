---
title: "Video DeltaNet Minimax H3 in ComfyUI — Faster Base Model Without Losing Quality"
date: 2026-09-04
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=kqyPTv77j3g"
youtube: "https://www.youtube.com/watch?v=kqyPTv77j3g"
duration_min: 10
hosts: ["Benji"]
guests: []
description: "Benji tests Video DeltaNet, a linear-attention patch for MiniMax H3 in ComfyUI, and finds it slightly slower than Turbo LoRA setups but cleaner in fast-motion scenes."
tags: ["ai-video", "comfyui", "minimax-h3", "attention", "inference-speed"]
source_transcript: "benji-ai-playground/episodes/2026/09/2026-09-04-video-deltanet-minimax-h3-in-comfyui-faster-base-model-without-losing.md"
draft: false
---

## Thesis

Benji presents Video DeltaNet (VDN-H3), an open-source patch that changes how MiniMax H3 handles attention so generation cost grows linearly rather than quadratically with clip length. Comparing raw, unenhanced output, he finds it a little slower than the common Turbo LoRA plus Sage Attention setup but noticeably cleaner when the motion is fast.

## Key points

- **How it works.** Benji explains that nearby frames keep exact full attention, while distant context is compressed into a lightweight state with constant cost. He cites the project's benchmark of a 14.4-second clip rendered in about 11 seconds on eight B200 GPUs, and a speed-up of roughly 2.6x over the dense model on long clips.
- **Consumer install.** A ComfyUI node port runs on a single consumer GPU; Benji uses his Pro 6000 card. Setup is one patch node between the H3 loader and the sampler plus the stage-dmd-step-250 checkpoint from the VDN Hugging Face repo, placed in a VDN models folder.
- **Versus FastVideo.** In a text-to-video combat clip (10 seconds, 0.8 megapixels), Benji says the FastVideo fine-tune starts pixelating in fast motion while VDN stays smoother. He deliberately shows raw first-sampling output, criticising demos that stack enhancements and present that as the model's output.
- **Three-way timing.** For reference-to-video with identical settings, Benji reports VDN alone at 2:22 with no LoRA, Turbo LoRA with Sage Attention at 1:51, and Turbo LoRA with Comfy Kitchen attention at 1:54.
- **Stacking the Turbo LoRA.** Adding the Turbo LoRA to VDN saved only a few seconds on 10-second scenes, by his account. Benji concludes VDN suits users who want quality with reasonable speed, while Turbo LoRA with Sage Attention remains the broadly trusted default.

## Quotes

> "Instead of every frame talking to every other frame, Video Delta Net splits attention into two branches." — Benji

> "I do that on purpose to test the true raw output of each model." — Benji
