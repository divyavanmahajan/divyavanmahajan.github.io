---
title: "FlashVSR UpRes With 1 Step! Explore This AI Video Enhancer With Other Methods in ComfyUI"
date: 2025-10-20
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=3EA-PzOxk-0"
youtube: "https://www.youtube.com/watch?v=3EA-PzOxk-0"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji finds FlashVSR's one-step video upscaling fast but, in the incomplete WanVideoWrapper port, weaker than SeedVR2 and his own Wan 2.2 detailer for adding detail."
tags: ["video-upscaling", "comfyui", "flashvsr", "wan-video", "generative-video"]
source_transcript: "benji-ai-playground/episodes/2025/10/2025-10-20-flashvsr-upres-with-1-step-explore-this-ai-video-enhancer-with-other-m.md"
draft: false
---

## Thesis

Benji tests FlashVSR, a streaming video super-resolution framework built on Wan 2.1's 1.3B model that upscales in a single sampling step. He argues the speed is real, but the version now available in Kijai's ComfyUI WanVideoWrapper lacks the block sparse attention of the official code, so its output does not yet match the project's claims. For adding detail, he still prefers his Wan 2.2 detailer.

## Key points

- **What FlashVSR claims.** Benji says the framework upscales low-resolution streaming video two to three times, runs on consumer PCs, and claims a 12x speed-up over other diffusion upscalers, using block sparse attention instead of the dense attention of most video models.
- **Two ways into ComfyUI.** The ComfyUI_FlashVSR custom node uses the full weights and block sparse attention, but Benji notes it also needs DeepSpeed, which is hard to install on Windows. The WanVideoWrapper route is easier, but its author notes that sparse attention and streaming are not implemented.
- **Setup.** The wrapper uses three files: the FlashVSR base model, an LQ projection model, and a lightweight TC decoder placed in the VAE folder. Benji says the full Wan 2.1 VAE gives higher quality than the faster TC decoder.
- **Side-by-side test.** On an office party clip, Benji compares FlashVSR, ByteDance's SeedVR2 (which shows some edge-sharpening flicker and which he pairs with Topaz for 4K) and his Wan 2.2 detailer. He rates the detailer best, citing refined faces, clothing texture and projector text at a denoise of about 0.2 with Lightx2v LoRAs.
- **Limits.** In his tests FlashVSR reached roughly 2,400-pixel width but added no detail and increased contrast, for example in make-up. He suggests pairing it with detail-adding upscale models and waiting for a fuller wrapper update.

## Quotes

> "This isn't for adding detail. It's more for upscaling your video only." — Benji

> "The beauty of this AI model is the one-step generation." — Benji
