---
title: "Wan2.2 SVI v2.0 Pro Update - Long Length Video No More Ping-Pong Artifacts!"
date: 2025-12-30
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=GQQY6tt_Kpw"
youtube: "https://www.youtube.com/watch?v=GQQY6tt_Kpw"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji tests the SVI 2.0 Pro LoRA for Wan 2.2 in ComfyUI and finds it removes ping-pong motion in chained clips, with 15-30 seconds the practical sweet spot."
tags: ["wan-video", "comfyui", "video-generation", "long-video", "lora"]
source_transcript: "benji-ai-playground/episodes/2025/12/2025-12-30-wan2-2-svi-v2-0-pro-update-long-length-video-no-more-ping-pong-artifac.md"
draft: false
---

## Thesis

Benji argues that the SVI (Stable Video Infinity) 2.0 Pro update makes long image-to-video generation with Wan 2.2 noticeably more usable, mainly by ending the repetitive back-and-forth "ping-pong" motion between 5-second segments. He is clear that it does not remove the underlying limit: transformer-based video models still drift as sequences get longer, so he treats 15 to 30 seconds as the realistic target.

## Key points

- **What changed.** Benji says the 2.0 Pro high-noise and low-noise LoRAs, available on the SVI Hugging Face repo and in Kijai's WanVideo_comfy repo, work with Wan 2.2 and fix the looping motion he found in version 2.
- **Native workflow.** The official example workflow uses native ComfyUI nodes plus an updated KJ node pack. Benji highlights that latent data is passed directly between sampler groups instead of VAE encoding and decoding at every step, which he says speeds up runtime; only five overlapping frames are used to stitch segments.
- **Chaining segments.** Each segment is 81 frames at 16 fps, about 5 seconds. Benji estimates around 10 sampler groups for a one-minute video, each needing its own prompt; he used Qwen3 Max to write per-segment prompts from the start image.
- **Where quality holds.** In his 60-second coffee-shop test, lighting stayed consistent as the camera rotated, but Benji saw colour fidelity drift from around 41 seconds.
- **Loop instead of copy-paste.** Benji built a leaner version that keeps the first anchor segment separate and runs extensions in a loop, feeding prompts through an index switch and a total-seconds input.
- **Best fit.** He says SVI suits steady, slow or static shots, not fast fight scenes or rapid cuts. In a lakeside walk using a repeated "keep walking" prompt, the motion no longer repeated.

## Quotes

> "This Laura, it's like steroids. It helps you hold things together a bit longer, but it's not magic." — Benji

> "For 15 to 30 seconds, I'd say SVI 2.0 Pro really hits the sweet spot for video content." — Benji
