---
title: "ComfyUI daVinci-MagiHuman - New AI Video Model Create Realistic Talking Heads?"
date: 2026-04-03
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=QzXFaMGn6n0"
youtube: "https://www.youtube.com/watch?v=QzXFaMGn6n0"
duration_min: 17
hosts: ["Benji"]
guests: []
description: "Benji finds daVinci-MagiHuman generates fast, lip-synced multilingual talking heads with audio, but its early ComfyUI node needed his own bug fixes and falls short of server-side demos."
tags: ["ai-video", "comfyui", "talking-avatars", "audio-generation", "local-ai"]
source_transcript: "benji-ai-playground/episodes/2026/04/2026-04-03-comfyui-davinci-magihuman-new-ai-video-model-create-realistic-talking.md"
draft: false
---

## Thesis

Benji presents daVinci-MagiHuman, from Sand AI and the GAIR research lab, as a promising human-centric model that generates talking characters with synchronized speech in a single pass. Running it locally in ComfyUI is possible, he says, but the community custom node is early-stage, so he forked and patched it, and local quality does not yet match the official demos.

## Key points

- **Architecture.** Benji describes a 15-billion-parameter, 40-layer single-stream transformer that handles video and audio with self-attention only, no cross-attention, which he credits for fast generation and output with sound without extra plugins or LoRAs.
- **Scope and languages.** It is tuned for close-up and medium talking shots; dancing demos did not reproduce in his tests. Supported languages include Mandarin, Cantonese, English, Japanese, Korean, German and French, and he found Mandarin lip sync accurate.
- **Too big as released.** The official repo totals 216 GB, with single FP32 super-resolution files of 61 GB, so Benji uses a community repo of merged BF16 weights with optional Q4/Q6 GGUF text encoders. The super-resolution files are not included there.
- **Fixes in his fork.** He added Sage attention and SDPA fallbacks so Windows users can skip flash attention, and fixed an audio-input tensor format bug that broke FFmpeg. Setup also needs Sand AI's MAGI Compiler, a Windows build of Triton, and attention to Python versions below 3.12.
- **Speed and resolution.** Sampling took 1 minute 47 seconds on his system for a 5-second clip at 256p; 480p also worked. He upscaled 2x with RTX Video Super Resolution and suggests SeedVR2 as an alternative, adding that generating at higher resolution beats upscaling a blurry clip.
- **Prompting and voice.** He used Qwen 3.6 to turn the official prompt guidelines into structured prompts (scene, dialogue, background sound). Uploading a reference audio clip worked like voice cloning, though he calls the audio compressed rather than studio quality.

## Quotes

> "If you're testing this now, don't expect production-grade quality yet." — Benji

> "Bottom line, these custom nodes are still raw." — Benji
