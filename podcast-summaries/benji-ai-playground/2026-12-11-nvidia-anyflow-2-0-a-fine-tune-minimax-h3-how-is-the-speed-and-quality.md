---
title: "Nvidia AnyFlow 2.0 A Fine Tune Minimax H3 - How Is The Speed And Quality Run In ComfyUI?"
date: 2026-12-11
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=D_NEE4r832U"
youtube: "https://www.youtube.com/watch?v=D_NEE4r832U"
duration_min: 15
hosts: ["Benji"]
description: "Benji tests NVIDIA's four-step AnyFlow 2.0 LoRA against his Turbo Fusion LoRA on MiniMax H3 in ComfyUI and finds similar speed and somewhat less visual richness."
tags: ["video-generation", "comfyui", "lora", "distillation", "nvidia"]
source_transcript: "benji-ai-playground/episodes/2026/12/2026-12-11-nvidia-anyflow-2-0-a-fine-tune-minimax-h3-how-is-the-speed-and-quality.md"
draft: false
---

## Thesis

Benji runs NVIDIA's AnyFlow 2.0 distilled LoRA for MiniMax H3 side by side with his own Turbo Fusion LoRA setup, using the same prompt and seed. He concludes that AnyFlow is a solid option for fast generation with a simpler sampler setup. In his tests, though, it was not faster than his Turbo Fusion workflow, and its output looked slightly less rich.

## Key points

- **How AnyFlow works.** Benji explains that normal diffusion takes 20 to 50 steps through a 14B to 33B network. AnyFlow distils this to four steps using "distributional trajectory regression" (DTR), with 128 basis functions for H3 and a fake score model. The basis head is folded into the LoRA, so memory use stays the same as MiniMax H3. NVIDIA claims generation time drops by around 80%.
- **Test setup.** Both workflows use reference-to-video with two characters, seed 42, 0.7 megapixels and 10-second clips. The reference images go through Benji's BEN3 background removal node. AnyFlow uses its own loader and sigma nodes with a single sampler and needs no sparse attention patch. Benji uses eight steps rather than the four-step minimum to avoid blur and deformation.
- **Timing.** Turbo Fusion took 22 seconds for two high-sigma steps without the LoRA, then 53 seconds for eight LoRA steps. That is roughly 1 minute 20 seconds in total. AnyFlow at eight steps took 1 minute 28 seconds.
- **Quality comparison.** The dialogue and story content match across both outputs, but camera motion and backgrounds differ. Benji found Turbo Fusion richer, with smoother motion in a camera orbit. He also notes that some of its sharpness may come from his split-sigma setup.
- **SOL attention experiment.** Adding SOL attention to AnyFlow, which he labels unofficial, cut the run to 1 minute 2 seconds. However, edges on a wet white dress and raindrop detail began to pixelate.
- **Broader trend.** Benji says NVIDIA research since the MiniMax H3 launch has brought a 5-second clip from 5 to 10 minutes down to about a minute.

## Quotes

> "You cut the steps and video quality is usually the first thing to die." — Benji

> "But overall, this is a pretty good approach if you like one of the options to use for fast generations." — Benji
