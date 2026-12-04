---
title: "Sec 4B New Way For Video Mask Editing - SAM2 Is Obsolete?"
date: 2025-10-17
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=zByo6_W9FN8"
youtube: "https://www.youtube.com/watch?v=zByo6_W9FN8"
duration_min: 16
hosts: ["Benji"]
guests: []
description: "Benji finds the SeC-4B video segmentation model tracks objects across scene cuts and occlusions better than SAM 2.1 in ComfyUI, though neither is perfect on fast action."
tags: ["video-segmentation", "comfyui", "sam2", "masking", "wan-video"]
source_transcript: "benji-ai-playground/episodes/2025/10/2025-10-17-sec-4b-new-way-for-video-mask-editing-sam2-is-obsolete.md"
draft: false
---

## Thesis

Benji tests SeC-4B, a roughly 4-billion-parameter video object segmentation model that uses a vision language model for semantic understanding, against SAM 2.1 in ComfyUI. He concludes that SeC-4B usually produces more complete and more confident masks, especially across camera cuts and occlusions, but that SAM 2 still wins on some footage, so the headline question has no simple answer.

## Key points

- **Claims and requirements.** Benji relays that the model beats SAM 2.1 by over 11 points on hard benchmarks and tracks forward, backward or both ways from any frame. He recommends FP16 as the balance of size and quality, FP8 for low VRAM, and a GPU with about 10 GB or more.
- **Installation.** The Comfyui-SecNodes custom node installs through ComfyUI Manager, and the model file goes in the models/sams folder alongside earlier Segment Anything models. Benji extended the example workflow to run SAM 2 side by side.
- **Fight-scene test.** Using frame five as the annotation frame with bidirectional tracking, SeC-4B kept a cap and vest masked through the clip, including when the subject crouched behind a pole, while SAM 2.1 dropped parts of the body.
- **Hard case.** On a John Wick action clip featuring Donnie Yen, both models lost the character in a wide running shot, Benji says, but SeC-4B masked hands on a wall sensor that SAM 2 missed.
- **Wan 2.2 Animate.** Benji swaps SAM 2 nodes for SeC nodes in a Wan 2.2 Animate workflow. A mountain-bike clip with trees crossing the rider tracked better than SAM 2.1 but gave too little pose for good results; a clearer clip let him replace bike and rider with a horse. He expects it to suit Wan VACE too.

## Quotes

> "it can even track objects across scene cuts, not just within one continuous camera shot." — Benji

> "Sometimes SAM 2.1 actually works better for certain videos. So there's no black and white answer here." — Benji
