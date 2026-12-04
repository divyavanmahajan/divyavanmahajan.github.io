---
title: "MAGREF -Video In ComfyUI - Wan 2.1 Based Model With A New Level For Reference2Video AI Video!"
date: 2025-06-19
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=rwnh2Nnqje4"
youtube: "https://www.youtube.com/watch?v=rwnh2Nnqje4"
duration_min: 11
hosts: ["Benji"]
guests: []
description: "Benji runs MAGREF, a Wan 2.1 fine-tune for mask-guided reference-to-video, in ComfyUI with the LightX2V distill LoRA and finds it keeps faces and products closer than Wan 2.1 VACE."
tags: ["magref", "reference-to-video", "comfyui", "wan-2-1", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/06/2025-06-19-magref-video-in-comfyui-wan-2-1-based-model-with-a-new-level-for-refer.md"
draft: false
---

## Thesis

Benji presents MAGREF (mask guidance for any-reference video generation) as a Wan 2.1 fine-tune that places one or more reference subjects into a generated video with better likeness than Wan 2.1 VACE. He shows it running in ComfyUI through both Kijai's Wan Video Wrapper and native nodes, sped up with the LightX2V step-distill LoRA.

## Key points

- **What MAGREF does.** It supports single-ID references (one face across scenes) and multi-ID references combining people, objects, clothing or backgrounds. Benji groups it with Wan 2.1 VACE, Hunyuan Video Custom, ByteDance Phantom and SkyReels.
- **Hardware.** The official full weights need around 70 GB of VRAM, which Benji calls unrealistic for consumer PCs. Kijai's repackaged single file is currently only available in FP8. VAE and text encoder are the same as Wan 2.1.
- **Wrapper workflow.** References get their backgrounds removed and are placed on one white canvas at Wan 2.1 resolution. That canvas feeds CLIP Vision and the image-to-video encoder, so MAGREF is wired like image-to-video rather than like VACE.
- **LightX2V LoRA.** The LoRA distils Wan 2.1 14B for few-step sampling using the Self-Forcing approach. The repo suggests four or eight steps; Benji uses eight in the wrapper and six in the native workflow. He skipped a Self-Forcing video because its 1.3B model is only good for prototyping.
- **Results.** Benji rates likeness at about 90%, ahead of VACE and in his view ahead of Phantom. An e-commerce test of a woman presenting a handbag kept stitching, clasp and strap details. The native-node version took about 1 minute 26 seconds.

## Quotes

> "I'd say it's not 100% similarity, but about 90% close, which is something the normal when 2.1 vase model lacks when you try referencing a specific character." — Benji

> "Honestly, I think this one's even better than Bite Dance Phantom for character referencing." — Benji
