---
title: "Stable Video Infinity For Wan 2.1 ComfyUI - A New LoRA Built For Long Length Video!"
date: 2025-11-02
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=43lh-3kV3bs"
youtube: "https://www.youtube.com/watch?v=43lh-3kV3bs"
duration_min: 18
hosts: ["Benji"]
guests: []
description: "Benji tests Stable Video Infinity LoRAs on Wan 2.1 in ComfyUI, finding SVI Film useful for long prompt-streamed videos while colour drift is reduced but not eliminated."
tags: ["comfyui", "ai-video", "wan-video", "lora", "long-video"]
source_transcript: "benji-ai-playground/episodes/2025/11/2025-11-02-stable-video-infinity-for-wan-2-1-comfyui-a-new-lora-built-for-long-le.md"
draft: false
---

## Thesis

Benji presents Stable Video Infinity (SVI), a framework built on Wan 2.1 and packaged for ComfyUI as a family of LoRAs, as a way to generate long videos without the colour shifts and motion degradation that usually appear after 20 to 30 seconds. In his tests the SVI Film variants work well with a single-loop image-to-video workflow, while SVI Short and SVI Dance fall short of his expectations.

## Key points

- **Model family.** Benji lists SVI Short, SVI Film (plus an optimised "opt" version and a transition version), a Tom and Jerry cartoon model, SVI Talk for talking avatars and SVI Dance. He uses Kijai's repackaged LoRAs because the official 1.0 files are not compatible with ComfyUI's repackaged Wan 2.1 models.
- **Prompt streams.** SVI Film takes a text prompt stream: one line per 5-second segment, so a 60-second video at Wan 2.1's default 16 fps needs 12 prompts. His workflow now calculates total frames from seconds and FPS, and he had Qwen's vision model draft the prompts.
- **Single-loop workflow.** Benji moved his long-video loop back from Wan 2.2 to Wan 2.1 native nodes: one sampler group, the SVI LoRA plus the LightX2V distillation model for low step counts, and UniPC as the safe sampler. He notes ComfyUI's image-to-video node accepts only one image, so SVI's five carry-over motion frames are not yet practical without a custom node.
- **Film vs transition.** With identical prompts, the transition LoRA gave more camera cuts and angles, while plain SVI Film kept the camera steadier. He found SVI Short underwhelming and not very dynamic.
- **SVI Dance with ControlNet.** Swapping SVI Dance into his Wan 2.1 VACE pose workflow kept outfits consistent, but with colour matching bypassed he still saw a drift toward bluish tones, and he suspects the implementation or the LoRA cannot fully solve it yet.

## Quotes

> "When we generate videos longer than 20 or 30 seconds or even more, the AI output tends to degrade a lot. The longer the timing, the worse it gets." — Benji

> "Just by swapping the Laura model, you get a completely different effect." — Benji
