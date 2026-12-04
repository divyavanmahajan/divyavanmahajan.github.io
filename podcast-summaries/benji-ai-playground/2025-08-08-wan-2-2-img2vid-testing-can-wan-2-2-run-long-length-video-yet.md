---
title: "Wan 2.2 Img2Vid Testing - Can Wan 2 2 Run Long-Length Video Yet?"
date: 2025-08-08
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=Uq62xr_2TkA"
youtube: "https://www.youtube.com/watch?v=Uq62xr_2TkA"
duration_min: 9
hosts: ["Benji"]
guests: []
description: "Benji's tests suggest Wan 2.2 image-to-video can extend clips with multi-frame first-last-frame looping, but it degrades past about 15 seconds; Wan 2.1 VACE still stitches better."
tags: ["wan-2-2", "wan-vace", "long-video", "comfyui", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/08/2025-08-08-wan-2-2-img2vid-testing-can-wan-2-2-run-long-length-video-yet.md"
draft: false
---

## Thesis

Benji tests whether Wan 2.2's image-to-video model can produce long videos by looping its first-last-frame method. His conclusion is that it works as a temporary fix for clips under about 15 seconds, but for longer extensions Wan 2.1 VACE still gives smoother stitching and colour, so he advises waiting for an official Wan 2.2 VACE.

## Key points

- **Multiple start frames.** Benji found that the first-last-frame-to-video node accepts several frames as the start image. He fed four frames from a demo clip, with no end image, and the output continued that footage before turning into AI-generated content.
- **Looping workflow.** He ported his Wan 2.1 VACE long-video setup to Wan 2.2: a for-loop of samplers, travel prompts where each new line drives the next chunk, 129-frame chunks of roughly 5 seconds, and an overlap of six frames (eight or ten also work) when extending a loaded video.
- **Where it breaks.** In his tests, Wan 2.2 starts to degrade after about 15 seconds whatever he changes: colour saturation drops, motion gets unnatural, and by 29 seconds water and leaves look cartoonish. He also saw choppiness at the 5- and 10-second joins and a colour temperature drifting whiter.
- **Wan 2.1 VACE comparison.** Benji says Wan 2.1 VACE, using masking and control-video conditioning, shows no flicker or jumps between 5-second segments, though it has face-consistency limits. He has produced videos over 30 seconds with it.
- **Where Wan 2.2 wins.** Prompt adherence is stronger: when the travel prompt changes "guy" to "demon", Wan 2.2 follows it clearly.

## Quotes

> "So, I'd say the best extension length is under 15 seconds." — Benji

> "Right now, I'd say just wait for the official Juan AI team to release the real Juan 2.2 vase model." — Benji
