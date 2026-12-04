---
title: "ComfyUI Wan 2.1 Depth Control Lora - Create AI Influencer Videos At A New Level!"
date: 2025-03-23
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=aDzFbb-YDbI"
youtube: "https://www.youtube.com/watch?v=aDzFbb-YDbI"
duration_min: 17
hosts: ["Benji"]
guests: []
description: "Benji uses a Wan 2.1 depth control LoRA in ComfyUI for video-to-video style transfer, arguing it gives smoother, flicker-free AI influencer videos than the older AnimateDiff and ControlNet approach."
tags: ["wan-2-1", "control-lora", "depth-map", "comfyui", "video-to-video", "style-transfer"]
source_transcript: "benji-ai-playground/episodes/2025/03/2025-03-23-comfyui-wan-2-1-depth-control-lora-create-ai-influencer-videos-at-a-ne.md"
draft: false
---

## Thesis

Benji shows how a depth map control LoRA for Wan 2.1 turns a reference video into a restyled clip. The depth map carries the motion, and a text prompt sets the new look. He argues that the diffusion transformer keeps characters, clothing and backgrounds coherent across frames, so the dance and lifestyle "AI influencer" videos he once built with AnimateDiff, ControlNet and IP-Adapter now come out smoother and without flicker.

## Key points

- **How the control LoRA works.** Benji compares it to Flux tools rather than classic ControlNet models. Depth Anything V2 produces depth frames, which go through InstructPix2Pix conditioning while the LoRA guides motion only, not style or character.
- **Small, fast model.** The workflow uses the Wan 2.1 text-to-video 1.3B model rather than image-to-video. Benji says it needs under 6 GB of VRAM and takes under 2 minutes for a 3-second clip on his Nvidia card. He suggests the 14B model when quality matters more than speed.
- **Two-stage sampling.** Two SamplerCustom nodes split the sigmas into high and low halves, for example 10 steps each out of 20. Benji likens this to unsampling and resampling in AnimateDiff.
- **Styling via Florence 2.** Florence 2 captions a reference image, such as a racing girl beside a red sports car, into the text prompt. Benji notes that this carries over style, not the exact face or pose.
- **Enhanced workflow.** His extended version adds ModelSamplingSD3 (shift 8), TeaCache, skip layer guidance, optional Sage Attention and Segment Anything masking. A refinement pass then upscales frames by 1.5, blurs them and runs them through the tile control LoRA for more facial detail.

## Quotes

> "There are no color changes between frames or flickering like in animate diff, and the motions are much smoother than inanimate diff" — Benji

> "it's not even 2 minutes to generate 3 seconds footage videos like this." — Benji
