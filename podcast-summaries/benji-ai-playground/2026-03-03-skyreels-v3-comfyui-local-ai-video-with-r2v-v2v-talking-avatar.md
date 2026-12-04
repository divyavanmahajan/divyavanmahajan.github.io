---
title: "SkyReels V3 ComfyUI - Local AI Video With R2V V2V Talking Avatar!"
date: 2026-03-03
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=jI_WNV5nJ-Y"
youtube: "https://www.youtube.com/watch?v=jI_WNV5nJ-Y"
duration_min: 21
hosts: ["Benji"]
guests: []
description: "Benji tests SkyReels V3, a Wan-based open-weight video model, in ComfyUI and finds its shot switching, multi-subject referencing and talking avatar strong for a local model, with extensions degrading past short lengths."
tags: ["ai-video", "comfyui", "skyreels", "local-ai", "lip-sync"]
source_transcript: "benji-ai-playground/episodes/2026/03/2026-03-03-skyreels-v3-comfyui-local-ai-video-with-r2v-v2v-talking-avatar.md"
draft: false
---

## Thesis

Benji argues that SkyReels V3, released a month earlier with little attention, is a capable local video model. He tests its four ComfyUI model files: shot switching, reference-to-video, video extension and talking avatar. His view is that consistency is good for a local model, but long extensions degrade, so short steps work best.

## Key points

- **Built on Wan.** SkyReels V3 is fine-tuned from Wan Video and reuses the Wan 2.1 VAE and text encoder, so Benji says setup means swapping in one of the FP8 diffusion models from Kijai's repo. He expects less high-motion action than Seedance 2. He also notes that a SkyReels V4 research paper promises 1080p, 32 fps and 15-second clips in an all-in-one "omni" model.
- **Shot switching.** Using Qwen 3 VL captions and cinematography keywords such as cut-in and reverse shot, the V2V shot model produced a new camera angle while keeping the character's face. Benji used 25 overlap frames, FlowMatch Pusa sampling and eight steps as the sweet spot.
- **Multi-subject reference.** The R2V model takes up to four reference images, but Benji found three characters the practical maximum, and two even better. Prompts should tag each character by image number and describe outfit and hairstyle.
- **Video extension limits.** The official page claims extensions from 5 to 30 seconds. Benji saw artifacts the further the loop ran and suggests two extensions of 5-10 seconds each.
- **Talking avatar.** A two-stage pipeline first generates 81 reference frames, then applies audio-driven lip sync in 81-frame batches with Wav2Vec2 embeddings and FlowMatch distill at four steps. Benji rates the quality about the same as InfiniteTalk, with more flexibility in frame rate and sampling settings.

## Quotes

> "I'm honestly surprised this small model can do such things. The consistency is actually pretty impressive for a local model." — Benji

> "Yes, it can do 30 seconds, but that's the limitation. You might want to stick with 5 seconds each or even just 10 seconds extensions." — Benji
