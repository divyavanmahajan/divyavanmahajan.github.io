---
title: "RelayVSR in ComfyUI - A Fast Upscale AI Video"
date: 2026-11-07
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=Urdt5ibVijM"
youtube: "https://www.youtube.com/watch?v=Urdt5ibVijM"
duration_min: 15
hosts: ["Benji"]
guests: []
description: "Benji tests RelayVSR, a keyframe-plus-decoder video super-resolution model now native in ComfyUI, and finds it sharpens soft 720p AI video quickly without altering faces."
tags: ["comfyui", "video-upscaling", "ai-video", "super-resolution", "local-ai"]
source_transcript: "benji-ai-playground/episodes/2026/11/2026-11-07-relayvsr-in-comfyui-a-fast-upscale-ai-video.md"
draft: false
---

## Thesis

Benji argues that RelayVSR, a video super-resolution model from USTC, avoids the usual trade-off between slow and hallucinating upscalers by running a one-step Wan2.2 5B model only on keyframes and letting a small Flash decoder fill the frames between. In his tests on MiniMax H3 output it sharpens soft 720p AI video while keeping characters' faces intact, and he pairs it with NVIDIA's RTX tools for a local upscale pipeline.

## Key points

- **Relay design and claimed speed.** Benji explains that the large model paints a keyframe every 15 frames and the Flash decoder streams the rest from its latents. He cites figures of almost 30 fps at 1080p and about 14 GB of VRAM, against 24 GB for FlashVSR.
- **Setup.** The x2 and x4 diffusion and VAE files come from the Comfy-Org RelayVSR repo on Hugging Face. Native support needs an up-to-date ComfyUI and uses two new nodes, RelayVSRConditioning and VSRDecode; there is no text encoder, so conditioning choices barely matter. Benji says both scales run at low sampling steps, though more steps give better output.
- **Pipeline order.** He runs RTX video frame generation and DLSS 5 first to double the FPS and enhance skin texture, then RelayVSR, with optional RTX HDR at the end.
- **Results.** On a 720p MiniMax H3 clip, the x2 pass produced 2K at 48 fps with sharper edges and detail. Benji compares the behaviour to SeedVR2, his previous favourite, because neither rewrites faces.
- **Limits and tips.** Fast motion still does not come out crystal clear. Benji suggests upscaling x2 or x4 and then downsizing to 2K or 1080p, and notes the model appears tuned for 720p input.

## Quotes

> "Don't run a giant generative model on every frame. Run it on a few." — Benji

> "it's not changing the character's face or any other details, unlike some other diffusion upscaling models." — Benji
