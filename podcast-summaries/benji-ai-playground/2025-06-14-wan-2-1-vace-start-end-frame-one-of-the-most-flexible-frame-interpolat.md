---
title: "Wan 2.1 Vace Start End Frame - One Of The Most Flexible Frame Interpolation Method!"
date: 2025-06-14
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=CmAGOcbU1T4"
youtube: "https://www.youtube.com/watch?v=CmAGOcbU1T4"
duration_min: 20
hosts: ["Benji"]
guests: []
description: "Benji uses Wan 2.1 VACE in ComfyUI for start/end-frame interpolation, guiding the in-between frames with DWPose and Depth Anything V2 to avoid the morphing other interpolation models show."
tags: ["wan-vace", "frame-interpolation", "comfyui", "controlnet", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/06/2025-06-14-wan-2-1-vace-start-end-frame-one-of-the-most-flexible-frame-interpolat.md"
draft: false
---

## Thesis

Benji argues that Wan 2.1 VACE is one of the most flexible ways to do start/end-frame video generation, because the frames between the start and optional end image can be guided by ControlNet motion from a source video. He finds that supplying only a start frame plus ControlNet usually looks more natural than forcing an end frame.

## Key points

- **Why VACE.** Benji says earlier start/end-frame models tend to morph during transitions even with similar frames. VACE lets him borrow only the motion from a source clip, such as a woman walking on a beach, without its person or background.
- **Workflow structure.** He uses the WanVideoWrapper start-to-end-frames node to build the image list and mask, then feeds them into the native WanVaceToVideo node, which he sees as easier to extend. Black mask frames are kept; white frames are left for the AI to generate. He uses 129 frames, 12 sampling steps with the FusionX VACE model, and an optional LoRA loader.
- **Start frame only.** Disabling the end-frame reference gives the AI more freedom. In his flower-holding example, Benji prefers this result because the forced end pose produced an unnatural grab at the flowers.
- **Two ControlNets for turnarounds.** DWPose alone fails on character spins, he says, so the advanced workflow adds a second VACE node with Depth Anything V2, applied after Segment Anything isolates the character. A Flux-generated start frame at 720p produced a clean 360-degree spin.
- **Without ControlNet and a gotcha.** Bypassing the motion guide lets the model invent its own motion. Benji also reports that routing the trim latent through an "any switch" node caused a kernel-size error at VAE decode, so it has to be connected manually.

## Quotes

> "We're telling the AI that it only needs to do its creativity animations in the white color space." — Benji

> "you'll notice that the DW pose or open pose do not do well for character turnarounds." — Benji
