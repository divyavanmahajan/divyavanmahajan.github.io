---
title: "Wan 2.2 Lightning LoRA - Image2Video And Text2Video Generation Fast With The Same Wan Quality"
date: 2025-08-11
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=J_taUuJREc4"
youtube: "https://www.youtube.com/watch?v=J_taUuJREc4"
duration_min: 11
hosts: ["Benji"]
guests: []
description: "Benji tests LightX2V's Wan 2.2 Lightning LoRAs in ComfyUI and finds four-step text- and image-to-video keeps Wan 2.2 quality, though with less dynamic camera motion."
tags: ["wan-2-2", "lightx2v", "lora", "comfyui", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/08/2025-08-11-wan-2-2-lightning-lora-image2video-and-text2video-generation-fast-with.md"
draft: false
---

## Thesis

Benji walks through Wan 2.2 Lightning, LightX2V's step-distillation LoRAs built specifically for Wan 2.2 rather than carried over from Wan 2.1. He argues they cut generation time sharply while keeping Wan 2.2's motion and object coherence, with one trade-off: low-step runs produce less dynamic camera movement.

## Key points

- **What was released.** Benji points to the Wan2.2-Lightning repo on Hugging Face, which has an image-to-video LoRA (V1) and text-to-video LoRAs (he uses version 1.1), each split into high-noise and low-noise files, plus JSON configs for native ComfyUI nodes and the wrapper. The repo claims a 20x speed-up.
- **Text-to-video setup.** Both workflows use the Wan 2.2 14B models, not the 5B. Benji runs a Q8 GGUF quantisation for viewers who cannot fit FP16 in VRAM. The default config is four steps, two on the high-noise sampler and two on the low-noise, with shift set to 5; some users raise steps or LoRA strength to 2.5 or 3.
- **Speed and quality.** An archery-in-the-forest clip took about 1 minute 24 seconds per sampler. Benji calls the quality "okay", not top-notch, but stable and better than Wan 2.1. Frame interpolation from 16 to 32 fps and an upscale to full HD improve it further.
- **Image-to-video.** Benji says Wan 2.2 needs little more than quality keywords in the prompt for image-to-video, and hands stay clean. He raises it to ten total steps (five per sampler), which took about 3 minutes 11 seconds per sampler at 720p, only a little more time.
- **Camera-motion trade-off.** In his tests, the distilled four-step runs give steadier footage with less dynamic camera motion than higher-step runs without the LoRA. He notes others may see it differently.

## Quotes

> "Not going to have extra fingers or broken arms or broken hands like some older AI models." — Benji

> "there will be less dynamic camera motions able to be produced when we're using the light x2vora models" — Benji
