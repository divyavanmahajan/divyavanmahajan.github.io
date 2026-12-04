---
title: "ComfyUI Create Video Ads With Krea 2 and LTX 2.3 - Image Video Pipeline"
date: 2026-07-07
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=PjUuotgamFc"
youtube: "https://www.youtube.com/watch?v=PjUuotgamFc"
duration_min: 8
hosts: ["Benji"]
guests: []
description: "Benji chains a Krea 2 depth ControlNet LoRA with an LTX 2.3 product-ad LoRA in ComfyUI to turn product photos into 15-20 second commercial-style video ads."
tags: ["krea-2", "ltx-video", "comfyui", "video-ads", "controlnet", "e-commerce"]
source_transcript: "benji-ai-playground/episodes/2026/07/2026-07-07-comfyui-create-video-ads-with-krea-2-and-ltx-2-3-image-video-pipeline.md"
draft: false
---

## Thesis

Benji presents a practical image-to-video pipeline for advertising rather than entertainment: generate product keyframes with a Krea 2 depth ControlNet LoRA, then animate them with an LTX 2.3 product-ad LoRA. Drawing on his own daily e-commerce ad work, he argues this produces usable multi-shot ad variants from the same keyframe.

## Key points

- **Depth ControlNet as a LoRA.** The Krea 2 Depth ControlNet LoRA needs its author's custom nodes, a LoRA loader and a control image encoder, which feed the model into the KSampler rather than the old ControlNet-loader approach. Benji runs it at 0.8 strength, noting that 1.0 copies the source shape almost exactly while lower values allow fantasy-style images, such as noodles with oversized chillies.
- **Product ad LoRA.** The LTX 2.3 Product Commercial LoRA (SOLRICKS) adds ad-style camera work and slow-motion product shots; Benji uses its trigger word and recommended strength, and says it also works for people, places and travel ads.
- **Multi-shot with prompt relay.** The Hugging Face demos are single shots, but Benji combines the LoRA with prompt relay: a global prompt (for example a hyperrealistic commercial for a Chinese restaurant) plus segment prompts for three camera shots, in portrait format for Instagram or TikTok.
- **Variants from one keyframe.** For a drink with his own label, he uses VLM-derived prompts and generates five shots from the same first frame, one version with narrator speech and one with only music; he notes a small glitch on a head turn.
- **Length.** Benji considers 15 to 20 seconds the sweet spot for social media video ads.

## Quotes

> "This is about productivity, combining the AI video model with image generation models like CreA 2." — Benji

> "For 15 to 20 seconds, this is good enough for a lot of social media video ad." — Benji
