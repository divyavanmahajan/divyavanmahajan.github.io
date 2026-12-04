---
title: "ComfyUI Wan 2.1 Video2Video Restyle With Image Reference - Is This Something Commercial Tools Have?"
date: 2025-03-10
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=nDLMQcC1bQI"
youtube: "https://www.youtube.com/watch?v=nDLMQcC1bQI"
duration_min: 18
hosts: ["Benji"]
guests: []
description: "Benji restyles videos in ComfyUI by editing the first frame and feeding it to Wan 2.1 through the HunyuanLoom FlowEdit nodes, and prefers Flux ACE++ over Flux Redux for that first-frame edit."
tags: ["video-to-video", "wan-2-1", "comfyui", "flowedit", "flux", "style-transfer"]
source_transcript: "benji-ai-playground/episodes/2025/03/2025-03-10-comfyui-wan-2-1-video2video-restyle-with-image-reference-is-this-somet.md"
draft: false
---

## Thesis

Benji demonstrates a video-to-video restyling method that combines the Wan 2.1 image-to-video model with the updated HunyuanLoom custom node, which implements the FlowEdit technique. The idea is to edit only the first frame of a source video, then let FlowEdit carry the new look through the original motion. He finds it more stable and coherent than earlier approaches, with results ranging from average to good.

## Key points

- **FlowEdit with image references.** Benji says FlowEdit was designed for text-based editing, but the new HunyuanLoom update supports Wan 2.1, which lets him condition on an edited first frame as well as text prompts.
- **Workflow structure.** He builds source and target conditioning with positive and negative prompts plus CLIP Vision encodes, resizes both first frames to matching dimensions, and passes them to the HunyuanLoom guider. Source and target CFG should go up when the target style differs a lot from the source; skip and drift steps control how much the edit influences the video.
- **Models and low VRAM.** The loader accepts safetensors or GGUF quantized models, an optional Wan 2.1 LoRA, and TeaCache, which he says must be updated to support Wan 2.1. He notes a recent ComfyUI update makes Video Combine previews look blurry, though full-size previews are normal.
- **Basic demo.** A 49-frame (about 2 seconds) clip of a woman crossing a street becomes an older man with the same walking motion; Benji observes the model added moving cars that were not prompted, and attributes such creative additions to higher CFG.
- **Redux vs ACE++.** Using an Assassin's Creed character as reference, Flux Redux inpainting gave a stable result but lost the lower body because the reference was a half-body shot. Flux ACE++ transferred more character detail and produced smoother animation.

## Quotes

> "I'd prefer the flux Ace Plus for the first initial frames restyle when using it for video to video here" — Benji

> "both ggf and the original fp8 models work well in the flow edit" — Benji
