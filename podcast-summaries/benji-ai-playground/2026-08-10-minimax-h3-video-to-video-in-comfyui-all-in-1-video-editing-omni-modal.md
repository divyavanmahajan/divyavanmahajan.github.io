---
title: "MiniMax H3 Video-to-Video in ComfyUI — All-In-1 Video Editing Omni-modal"
date: 2026-08-10
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=3LdtyMeELWk"
youtube: "https://www.youtube.com/watch?v=3LdtyMeELWk"
duration_min: 12
hosts: ["Benji"]
guests: []
description: "Benji shows that MiniMax H3 video-to-video in ComfyUI is driven by structured text prompts and reference images, with ControlNet optional, enabling character swaps and edits without masking."
tags: ["minimax-h3", "comfyui", "video-to-video", "video-editing", "prompt-engineering"]
source_transcript: "benji-ai-playground/episodes/2026/08/2026-08-10-minimax-h3-video-to-video-in-comfyui-all-in-1-video-editing-omni-modal.md"
draft: false
---

## Thesis

Benji argues that MiniMax H3 video-to-video differs from the older approach, which relied entirely on ControlNet. With H3 the work is mostly text prompt engineering combined with reference images and the source footage, and ControlNet is sometimes optional. He walks through six test cases, focusing on how he sets up the inputs, and shows character swaps and edits that blend in without masking or segmentation.

## Key points

- **Input setup matters most.** For a TikTok dance swap, Benji uses a character image with a transparent background, which he finds more accurate for referencing, plus a separate city-street background image. He says either ControlNet (Depth Anything V2 or DWPose) alone is usually enough, so he bypasses one of them.
- **Essay-length prompts.** H3 prompts define subjects (character, background) and tag the reference images and videos. Benji uses an AI agent or his new ComfyUI-H3-VisionPromptor nodes (a Vision Prompter and a Vision Analyzer) to generate them. For captioning he recommends a lighter Qwen 3 VL model over the 32-billion-parameter H3 text encoder.
- **Limits on motion fidelity.** Benji says H3's consistency is good but detailed motions are not always followed, especially in longer clips, even with ControlNet.
- **Editing without masks.** In a concert clip he adds fire coming off the stage using only text prompts and a depth map, with no reference images. He notes the clean boundaries around the fence and performer. A drone shot gets snow and a faster push-in camera move from the prompt alone.
- **Clothing and character swaps.** A clothing swap blends naturally even with the arms moving over the garment. Benji also shows a podcast-style single-character swap and a male/female dual-character swap. In the dual swap, the agent-structured prompt added an ice-cream bite that was not in the reference video, which he sees as useful creativity rather than pure mimicry.

## Quotes

> "So, don't expect this to totally mimic the same motions of your reference video." — Benji

> "So clean that it doesn't look like masking or segmentation, any of those techniques anymore." — Benji
