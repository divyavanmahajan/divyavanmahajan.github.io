---
title: "Wan Lynx AI Video Model In ComfyUI With Vace! This AI Creates High-Fidelity Video Generation!"
date: 2025-10-09
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=TJeNdpC_GpY"
youtube: "https://www.youtube.com/watch?v=TJeNdpC_GpY"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji runs ByteDance Lynx in ComfyUI via the Wan Video Wrapper, swaps InsightFace for Segment Anything cropping, and pairs Lynx with Wan 2.1 VACE to fix face drift."
tags: ["lynx", "wan-vace", "comfyui", "face-identity", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/10/2025-10-09-wan-lynx-ai-video-model-in-comfyui-with-vace-this-ai-creates-high-fide.md"
draft: false
---

## Thesis

Benji presents ByteDance Lynx, a Wan 2.1-based model for high-fidelity personalised video, as a fix for the face drift that Wan 2.1 VACE shows with a single reference image. He runs it locally through Kijai's Wan Video Wrapper, recommends avoiding InsightFace for licensing reasons, and shows Lynx combined with VACE and ControlNet for motion transfer.

## Key points

- **What Lynx is.** Benji places Lynx after ByteDance's Phantom and HuMo models. It adds a lightweight ID adapter and reference adapter to a diffusion transformer, which he likens to IP-Adapter but with higher face fidelity. Full and light versions exist.
- **Setup.** Lynx needs three files in the wrapper: the IP layer, the reference layer and a new resampler. Kijai's FP16 files are smaller than ByteDance's originals. Benji hit an error until he installed the facexlib library. Kijai notes the full IP layer seems weak, but Benji got similar results from full and light.
- **Avoiding InsightFace.** The wrapper uses InsightFace for cropping. Citing past copyright claims around ReActor and the Buffalo L model, Benji instead crops with Segment Anything to the recommended 112x112 identity image and 256x256 reference image.
- **Text-to-video limits.** The default workflow makes a 5-second 480p clip from 121 frames with the LightX2V LoRA. Faces match well, but Benji finds motion weak even with prompts like jumping or running.
- **Lynx plus VACE.** Swapping the empty latent for a VACE encode with Depth Anything V2 or DWPose lets a DJ clip or TikTok dance drive motion. Outfit and background follow a Lisa reference image while the face stays the AI character's. A trained character LoRA is the alternative fix.

## Quotes

> "It boosts face identity fidelity. So, it solves the face drift problem you sometimes get with Juan 2.1 vase." — Benji

> "This is one way to crop without using insight face so you avoid any potential copyright or licensing issues." — Benji
