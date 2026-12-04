---
title: "Hunyuan Video Lora In ComfyUI - Generate AI Video With Specific Character Style"
date: 2025-01-07
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=i0AhvXihF74"
youtube: "https://www.youtube.com/watch?v=i0AhvXihF74"
duration_min: 10
hosts: ["Benji"]
guests: []
description: "Benji shows that Hunyuan Video LoRAs load in ComfyUI with stock LoRA nodes, and that a FastVideo LoRA gives good 8-step results while 50+ steps remain his quality baseline."
tags: ["hunyuan-video", "comfyui", "lora", "ai-video", "open-source-models"]
source_transcript: "benji-ai-playground/episodes/2025/01/2025-01-07-hunyuan-video-lora-in-comfyui-generate-ai-video-with-specific-characte.md"
draft: false
---

## Thesis

Benji demonstrates that LoRA models for Tencent's Hunyuan Video can be used in ComfyUI's native workflow without extra custom nodes, adding specific character styles to generated video. He argues that stacking a FastVideo LoRA with a character LoRA gives fast, good-looking results at very low step counts, but that high-quality output still calls for 50 or more sampling steps without the speed LoRA.

## Key points

- **Native setup.** Benji loads Hunyuan Video through the Load Diffusion Model node, with ModelSamplingSD3 (shift 7 by default) and FluxGuidance set to 6. LoRAs attach through the LoRA Loader Model Only node, stored in a Hunyuan subfolder of ComfyUI's models/loras folder.
- **Where to find LoRAs.** He downloads anime, character and realistic-person LoRAs from Civitai, noting that some need no trigger words, and keeps not-safe-for-work examples off screen.
- **Stacking two LoRAs.** For a character LoRA whose page recommends 8 steps and flow shift 13, Benji chains the FastVideo LoRA and the character LoRA in sequence. He reports a 16-second generation that follows his prompt (a Paris selfie scene) and keeps the character's look.
- **Speed versus quality.** Turning off the FastVideo LoRA and running 25 steps gave blurrier, more pixelated output in his test, though better prompt following. At 50 steps on his RTX 4090 the result looked "way better".
- **Quality baseline.** Benji says early tests on an H100 server showed 50 to 100 steps produce good results, so he now generates at 50 to 60 steps when quality matters.
- **Outlook.** He expects LoRAs for specific actions to be easier to make for Hunyuan Video than for earlier open-source video models, and hopes Tencent releases an image-to-video model.

## Quotes

> "we're able to use two luras here without any problems the generation time is pretty fast actually this one took just 16 seconds" — Benji

> "50 has become like a Mark or Baseline for me to boost up to high quality like a benchmark for using Hunn video" — Benji
