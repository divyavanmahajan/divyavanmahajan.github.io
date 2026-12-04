---
title: "Wan 2.1 MiniMax-Remover And NAG for Video Object Removal - Handy VFX AI Tool!"
date: 2025-06-21
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=KqkdKtx91SM"
youtube: "https://www.youtube.com/watch?v=KqkdKtx91SM"
duration_min: 19
hosts: ["Benji"]
guests: []
description: "Benji tests MiniMax-Remover, a small Wan 2.1-based object-removal model, with NAG prompt guidance in ComfyUI and finds it needs a second VACE refiner pass to remove shadows."
tags: ["minimax-remover", "object-removal", "comfyui", "wan-2-1", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/06/2025-06-21-wan-2-1-minimax-remover-and-nag-for-video-object-removal-handy-vfx-ai.md"
draft: false
---

## Thesis

Benji tries MiniMax-Remover, a Wan 2.1-based model that removes masked objects from video by cutting "bad noise" in latent space, paired with Normalized Attention Guidance (NAG) for stronger negative prompts. His verdict: it is a useful, cheap VFX tool, but at 1.3 billion parameters it often leaves shadows and gaps, so a second Wan 2.1 VACE refiner pass is needed for clean results.

## Key points

- **How it works.** The model uses a diffusion transformer, searches for the noise belonging to the selected object, removes it and decodes the video with the VAE. Benji notes the model is only about 2.25 GB, which he blames for its limits, and expects a 14B version would do much better.
- **Mixed test results.** Removing a walking man left a "ghost" holding a camera because the camera was not segmented; other clips kept shadows. Benji finds small objects are far easier to remove than ones that fill much of the frame, as the official demos also show.
- **Workflow.** He builds it in the Wan Video Wrapper: video loader, point editor and video segmentation to mask the object (mask expand of 20 to 30 for people), 12 inference steps, CFG at 1 and a low shift. One clean removal took 54 seconds.
- **NAG for negative prompts.** Borrowing the NAG demo idea, Benji puts "human" and "shadows" as negative prompts and describes the empty scene in the positive prompt. It helps but does not guarantee shadows disappear.
- **Refiner pass.** A second group with Wan 2.1 VACE (FusionX VACE FP16), DWPose and Depth Anything V2 at about 50% strength, plus a realism LoRA and 2x upscaling at 720p, repairs broken hands and removes leftover shadows. Benji warns FP16 at this resolution needs more VRAM than an RTX 4090 offers; the ComfyUI MultiGPU nodes can spread the load.

## Quotes

> "But if you've got a larger object or something that takes up a big mass in the video scene, it's harder for the AI to completely remove that object." — Benji

> "This is how we can completely optimize the video output after object removal." — Benji
