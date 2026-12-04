---
title: "LTX 2.3 Reference2Video V2V Video Editing LoRA - ComfyUI Examples and Usage Walkthrough"
date: 2026-04-10
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=E_XRBRykDwE"
youtube: "https://www.youtube.com/watch?v=E_XRBRykDwE"
duration_min: 15
hosts: ["Benji"]
guests: []
description: "Benji walks through LTX 2.3 LoRAs for mask-based reference-to-video inpainting and anime-to-real style transfer, showing that matching pose, mask size and detailed prompts drive results."
tags: ["video-editing", "comfyui", "lora", "inpainting", "style-transfer"]
source_transcript: "benji-ai-playground/episodes/2026/04/2026-04-10-ltx-2-3-reference2video-v2v-video-editing-lora-comfyui-examples-and-us.md"
draft: false
---

## Thesis

Benji demonstrates two LTX 2.3 LoRAs from Alissonerdx's Hugging Face repo: a mask-based reference-to-video inpainting LoRA and an anime-to-real style-transfer LoRA. With them, characters and objects can be swapped, or cartoons restyled, without ControlNet. He argues that without motion guidance, results depend on matching the reference to the masked region and on detailed prompts.

## Key points

- **What it does.** Benji masks a region (a speaking character, a car) and supplies a reference image. In his demos he turns an office speaker into a Korean-movie-style zombie, a medieval character, Catwoman and an old lady, while keeping the original footage. Object replacement and style transfer use the same reference-image approach.
- **Trimmed workflow.** He rebuilt the repo's workflow and replaced point-editor masking with SAM 3 text-prompted segmentation, which suits automated or server-side pipelines. He also added a GGUF quantized option for quick tests and an IC LoRA detailer, recommending strength around 0.4 because above 0.6 edges get too sharp.
- **Resolution trick.** LTX normally runs a half-resolution first pass and then upscales. Benji sets the downscale factor to one and adds a 1.5x upscale in the second pass, going from 960x512 to 1,920x1,024.
- **Reference matching.** The reference should share the angle and proportions of the masked subject, so he sometimes edits the reference pose first. Prompts need full detail on outfit, expression and dialogue. Block mask size changes how much stray hair leaks through.
- **Limits.** A Mini Cooper swap on a rainy Japanese road kept the motion, but produced a second car in far shots. Benji says the anime-to-real LoRA gives semi-realistic output that works best on steady close-ups, and misses on fast motion.

## Quotes

> "Remember, this in-paint mask Laura doesn't use ControlNet to guide motion. It's just an in-paint region." — Benji

> "So far, steady close-up shots work really well for style transfer to realistic styles." — Benji
