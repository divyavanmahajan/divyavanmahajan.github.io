---
title: "Wan 2.2 Pusa V1.0 - Multi-Features In One LoRA Fine Tune Model."
date: 2025-09-05
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=Lu_WgtRP-0w"
youtube: "https://www.youtube.com/watch?v=Lu_WgtRP-0w"
duration_min: 12
hosts: ["Benji"]
guests: []
description: "Benji finds the Pusa V1.0 LoRA for Wan 2.2 adds little video quality on its own, but its video-extension workflow in Kijai's WanVideo wrapper is convenient."
tags: ["video-generation", "wan-2-2", "lora", "comfyui", "video-extension"]
source_transcript: "benji-ai-playground/episodes/2025/09/2025-09-05-wan-2-2-pusa-v1-0-multi-features-in-one-lora-fine-tune-model.md"
draft: false
---

## Thesis

Benji tests Pusa V1.0, a LoRA fine-tune for Wan 2.2 from Raphael Liu's team, in ComfyUI. He concludes that it does not improve video quality over base Wan 2.2 with the LightX2V LoRA. In his view, its video-extension feature is the useful part, while start and end frames can already be done natively.

## Key points

- **Developer claims.** Benji relays the team's claims: Pusa uses vectorized timestep adaptation (VTA) for frame-level control, trained on 4,000 video samples, scored 87.32% on VBench I2V, and cost about $500 to train versus over $100,000 for similar models. With LightX2V it can run in four steps.
- **Downloads.** The official Hugging Face files are about 4.9 GB. Benji prefers Kijai's WanVideo_comfy repo, where the resized high-noise and low-noise versions are each about 1 GB.
- **Quality tests.** Run alone at the recommended strengths (1.5 high noise, 1.4 low noise), Benji says Pusa gives blurry text-to-video and image-to-video results. LightX2V alone looks clearer, for example in fire and smoke.
- **Stacking fix.** Stacking Pusa with LightX2V on both sampling groups brings quality back to normal. Benji says it is then basically the same as LightX2V alone.
- **Video extension.** In Kijai's wrapper, a new "add Pusa noise" node feeds image embeds into the sampler, and the last 24 frames serve as overlap. Benji extends an 81-frame clip with 201 more frames, from about 5 to 16 seconds. He calls overlap frames better than his earlier single-frame method.
- **Sigma tip.** Benji suggests keeping the sigma curve smooth. He puts the sweet spot for Wan 2.2 between 0.8 and 0.9, with 0.875 as the default switch from high to low noise.

## Quotes

> "if you're running this Laura model by itself, you're going to get a pretty blurry result." — Benji

> "you can get the same or even better quality without using Pusa at all." — Benji
