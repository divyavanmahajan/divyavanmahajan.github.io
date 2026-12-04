---
title: "LongCat Avatar in ComfyUI – You Might Never Pay for AI Avatars Again"
date: 2025-12-23
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=eZTdaLbzqL4"
youtube: "https://www.youtube.com/watch?v=eZTdaLbzqL4"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji shows how to run Meituan's open LongCat Video Avatar locally in ComfyUI and argues its lip-sync and expressions already rival or beat Infinite Talk."
tags: ["ai-avatars", "comfyui", "lip-sync", "open-source-models", "video-generation"]
source_transcript: "benji-ai-playground/episodes/2025/12/2025-12-23-longcat-avatar-in-comfyui-you-might-never-pay-for-ai-avatars-again.md"
draft: false
---

## Thesis

Benji argues that LongCat Video Avatar, an open model from Meituan's LongCat team, makes local, audio-driven talking-head video good enough to replace paid avatar tools for many creators. He walks through running it in ComfyUI via an early branch of Kijai's WanVideoWrapper and judges its lip-sync and facial expressions better than older open frameworks.

## Key points

- **What the model is.** Benji describes LongCat Video Avatar as built on the 13.6-billion-parameter LongCat Video diffusion transformer. It supports audio-text-to-video, audio-text-image-to-video from a single portrait, and video continuation for minutes-long clips.
- **Fixes over older models.** He says earlier systems such as Infinite Talk and EMO freeze during silent moments and degrade after a few seconds, while LongCat stays expressive in pauses and keeps identity consistent using cross-chunk latent stitching.
- **Installation.** The model runs from a separate "longcat_avatar" branch of WanVideoWrapper (downloadable as a ZIP), plus the MelBandRoFormer node to isolate vocals. The VAE and text encoder are the same as for Wan 2.1/2.2, and distill LoRAs allow fewer sampling steps.
- **Workflow settings.** Benji uses 81 frames per window (the official example uses 93), 13 overlap frames and a 1,000-frame cap. Audio is processed at 32 fps while video outputs at 16 fps. Block swap depends on VRAM, and SDPA attention can replace Sage Attention.
- **Chaining sampling groups.** Each group produces about 5 seconds. The first uses the reference image latent, and later groups feed on the previous latent. He advises disabling unused groups, or the avatar sits frozen after the audio ends.
- **Results.** In a test with a TTS voice-over of a Grok-written joke, lip movement was clean in close-ups but less crisp in wider shots. Benji suggests more sampling steps, and checking the audio scale and audio CFG settings.

## Quotes

> "the lip syncing and facial expressions are really solid. Better than some older AI avatar frameworks I've tried." — Benji

> "In some ways, it's already outperforming infinite talk." — Benji
