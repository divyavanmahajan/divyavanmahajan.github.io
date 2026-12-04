---
title: "MiniMax H3 Singularity: New Sampling Settings for Fast Motion"
date: 2026-09-28
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=RXZtimmlrng"
youtube: "https://www.youtube.com/watch?v=RXZtimmlrng"
duration_min: 16
hosts: ["Benji"]
guests: []
description: "Benji shows that splitting the sigma schedule across multiple samplers in ComfyUI gives MiniMax H3 Singularity sharper, smoother fast-motion video than the usual two-pass latent upscale."
tags: ["ai-video", "comfyui", "minimax-h3", "sampling", "lora"]
source_transcript: "benji-ai-playground/episodes/2026/09/2026-09-28-minimax-h3-singularity-new-sampling-settings-for-fast-motion.md"
draft: false
---

## Thesis

Benji argues that for fast-motion and fight scenes in MiniMax H3, how you structure sampling matters more than which model you run. Using the same Singularity fine-tune (still version 1.3), the same characters and the same prompts, he compares the traditional two-pass sampling with latent upscale against a split-sigma, multi-sampler workflow built from native ComfyUI nodes, and finds the second gives clearly sharper frames and more coherent motion.

## Key points

- **The old two-pass method blurs action.** Benji says the standard approach, one sampler followed by a latent upscale pass, is fast (2 to 3 minutes for a 15-second clip on his machine) but leaves blurred fast motion, pixelated hair and poorly rendered water, bubbles and rocks.
- **Split sigmas, like high/low noise passes.** The new workflow splits the sigma schedule: a first pass of two steps produces only low-resolution latent noise, and a second sampler with a refiner adds detail at higher resolution. Benji compares the idea to the high- and low-noise two-step sampling used by an earlier video model he tested, and uses 14 steps in the second pass as recommended by the Singularity author.
- **First-pass resolution barely matters.** He ran the first pass at 0.5 megapixels and still got a native 1.5-megapixel output that he judges sharper than his earlier 1080p two-pass results. The trade-off is much longer generation time.
- **LoRA placement.** He stacks the Singularity model with the turbo 4-step LoRA, the Combat V2 and Motion Repair LoRAs, and the LMS sharpness LoRA. To avoid a plasticky texture, he suggests adding a realism LoRA or lowering the LMS LoRA in the second pass to roughly 0.4 to 0.7.
- **Two-character fight test.** With two reference images and prompts written by an AI agent with a skill based on the model page's prompting guide, Benji finds the multi-sampler version has more believable physics, crisper graphics and even better audio.

## Quotes

> "basically it doesn't matter how large is the resolution settings in the first pass." — Benji

> "having different tweaks of a way of sampling, and applying the right Laura in the right time, right places in the pipeline." — Benji
