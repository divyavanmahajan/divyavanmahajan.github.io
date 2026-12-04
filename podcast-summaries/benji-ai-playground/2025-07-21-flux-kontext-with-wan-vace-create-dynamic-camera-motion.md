---
title: "Flux Kontext With Wan Vace Create Dynamic Camera Motion"
date: 2025-07-21
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=-vXr0R1QOE8"
youtube: "https://www.youtube.com/watch?v=-vXr0R1QOE8"
duration_min: 19
hosts: ["Benji"]
guests: []
description: "Benji tests camera-motion LoRAs for Wan 2.1 image-to-video and argues that first-and-last-frame control with Flux Kontext images and Wan VACE gives steadier, more controllable camera moves."
tags: ["ai-video", "comfyui", "wan-vace", "flux-kontext", "lora", "camera-motion"]
source_transcript: "benji-ai-playground/episodes/2025/07/2025-07-21-flux-kontext-with-wan-vace-create-dynamic-camera-motion.md"
draft: false
---

## Thesis

Benji compares two ways to get dynamic camera motion (push-in, crash zoom, push-out) from AI video. Camera-motion LoRAs applied to single-image image-to-video do produce the movement, but he finds the rest of the scene and the character uncontrollable. His preferred approach is to generate start and end frames with Flux Kontext and let Wan 2.1 VACE interpolate between them, chaining several such segments into a longer clip without any motion LoRA.

## Key points

- **Two motion LoRAs tested.** Benji tries Remade AI's Crash-zoom-in LoRA and a newer Motion-Lora-Camera-Push-In for Wan 14B 720p image-to-video. He says the distilled lightx2v LoRA gave poor results with the crash zoom, so he turned it off; a 30-step push-in run took about two and a half minutes.
- **Failure modes.** Benji shows bad outputs: faces turning ghost-like, a man's face with a woman's hair, random car traffic appearing, fingers pointing at people or bleeding. He calls single-image generation a lucky draw over seeds and prompts.
- **Flux Kontext for frames.** He generates a close-up in Flux and a matching far or drone shot with Flux Kontext (using a turbo LoRA for low step counts), then feeds both as first and last frames into a Wan FusionX VACE workflow with detail-enhancer and realism LoRAs.
- **Stitching segments.** The final 12-second clip uses four sampling stages: push-in, a tracking shot driven by a simple prompt, a push-out back to the first reference image, and a free walking segment with no end frame. He also mentions an earlier 20-second version.
- **Is training needed?** Benji questions whether camera-motion LoRAs are necessary when VACE with start and end frames, control videos, masks and reference images already offers that flexibility, while leaving the choice to viewers.

## Quotes

> "As I always say, using just a single image to video method like this feels like gambling." — Benji

> "So this isn't ideal for a real production level way of creating videos." — Benji
