---
title: "Wan 2.2 Animate A Groundbreaking Model & VACE Fun Long-Length Workflow!"
date: 2025-09-19
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=6cDWP5AY7CQ"
youtube: "https://www.youtube.com/watch?v=6cDWP5AY7CQ"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji previews the newly released Wan 2.2 Animate and demonstrates a looping Wan 2.2 VACE Fun workflow, arguing overlap frames and the Pusa LoRA give smoother, correctly directed long videos."
tags: ["wan-animate", "wan-vace", "long-video", "comfyui", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/09/2025-09-19-wan-2-2-animate-a-groundbreaking-model-vace-fun-long-length-workflow.md"
draft: false
---

## Thesis

Benji covers two releases. Wan 2.2 Animate, which had just launched, focuses on character swapping and motion control. His own looping ComfyUI workflow for Wan 2.2 VACE Fun produces long videos from start and end frames. He argues that passing several overlap frames between segments gives much smoother long videos than chaining image-to-video clips from a single last frame. He also says the Pusa LoRA is what keeps motion pointing the right way.

## Key points

- **Wan 2.2 Animate release.** Benji describes Wan Animate as unified character animation and replacement with consistent lighting and colour tone. He notes that Comfy-Org had uploaded BF16 14B weights minutes before recording, and he promises a full walkthrough later.
- **Simplified looping workflow.** His VACE Fun workflow drops the separate first 81-frame sampler, so every segment runs inside one loop. Users set video seconds and FPS, and the workflow calculates the total frames. Defaults are 81 frames per segment and 10 overlap frames, and travel prompts are split by line.
- **Overlap frames vs image-to-video.** Benji shows an earlier image-to-video demon clip that stands up and sits back down at each 5-second stitch. With VACE, he says, the model inherits motion from the previous 10 frames, so transitions stay smooth. Some colour shifting remains, and he says he will cover a fix later.
- **Reversed motion and Pusa.** In a 30-second sports-car test at 16 FPS (six loops), the car drove backwards without Pusa, even with LightX2V and the HPS2.1 reward model. With Pusa enabled, the car and camera moved correctly. He disputes claims that Pusa is useless.
- **Verdict on Fun models.** Benji calls Alibaba PAI's Fun series experimental and mostly for research. He expects the stronger releases to come from the official Wan team, as Wan 2.2 Animate shows.

## Quotes

> "the AI can understand what the motion was like in those last 10 frames." — Benji

> "this is exactly when you should use this Laura model, especially when you combine it with a reward." — Benji
