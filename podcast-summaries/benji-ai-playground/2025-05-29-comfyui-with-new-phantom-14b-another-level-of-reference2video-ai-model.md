---
title: "ComfyUI With New Phantom 14B - Another Level Of Reference2Video AI Model!"
date: 2025-05-29
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=Ti3Z3DSRDw8"
youtube: "https://www.youtube.com/watch?v=Ti3Z3DSRDw8"
duration_min: 15
hosts: ["Benji"]
guests: []
description: "Benji tests ByteDance's Phantom 14B reference-to-video model in ComfyUI and finds it reproduces faces, outfits and products far more faithfully than the 1.3B version, with CausVid LoRA cutting render times."
tags: ["ai-video", "comfyui", "reference-to-video", "wan-2-1", "e-commerce"]
source_transcript: "benji-ai-playground/episodes/2025/05/2025-05-29-comfyui-with-new-phantom-14b-another-level-of-reference2video-ai-model.md"
draft: false
---

## Thesis

Benji argues that ByteDance's Phantom 14B, a fine-tune of Wan 2.1 14B for subject-referenced video, delivers a clear jump in how accurately it copies characters and objects from reference images. Paired with the CausVid LoRA and block swapping in the Wan video wrapper, it becomes practical to run locally, and he sees real uses such as product videos for e-commerce.

## Key points

- **Release and lineage.** Benji notes Phantom 14B arrived around May 27, shortly after the Wan 2.1 14B base, and a month after the 1.3B version he covered earlier.
- **Speed vs fidelity.** Without CausVid, Benji measured about 9 minutes for an 81-frame video with two reference images; with the CausVid 14B LoRA it drops to 2-3 minutes, with some loss in reference style. He recommends 8-12 sampling steps (he uses 10) and the flow-match CausVid scheduler.
- **Hardware.** By Benji's measurements the FP16 weights are about 29 GB and need over 30 GB of VRAM; FP8 is about 15 GB on disk and averaged 16 GB VRAM, peaking near 20 GB. On a 24 GB card he suggests swapping 10-20 blocks.
- **Subject consistency.** His tests reproduce distinct faces, elf ears, a ponytail and even backgrounds. A black Mystery Ranch backpack with an orange zipper pull holds its shape across angles, though logos and textures stay blurry.
- **Model size matters.** Benji argues that the parameter count, more than workflow tweaks, explains why 14B keeps item detail that 1.3B could not.
- **Workflow details.** Phantom accepts up to four reference images (he mostly uses two). He finishes with a model-based video upscale node, 2x in ComfyUI, and suggests separate software for 4K.

## Quotes

> "I think this is really great news for e-commerce businesses." — Benji

> "Sometimes it's all about the AI model itself." — Benji
