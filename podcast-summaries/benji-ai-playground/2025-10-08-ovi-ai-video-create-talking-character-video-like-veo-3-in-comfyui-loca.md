---
title: "Ovi AI Video - Create Talking Character Video Like Veo 3 In ComfyUI Locally"
date: 2025-10-08
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=6SNgxL6mKnQ"
youtube: "https://www.youtube.com/watch?v=6SNgxL6mKnQ"
duration_min: 11
hosts: ["Benji"]
guests: []
description: "Benji installs Ovi, an open model that generates video with synced speech, in ComfyUI and finds it a fun local Veo 3-style tool, limited by fixed 5-second clips and random voices."
tags: ["ovi", "comfyui", "audio-video-generation", "talking-avatar", "open-weights"]
source_transcript: "benji-ai-playground/episodes/2025/10/2025-10-08-ovi-ai-video-create-talking-character-video-like-veo-3-in-comfyui-loca.md"
draft: false
---

## Thesis

Benji tests Ovi, a model built on Wan 2.2 5B that outputs video and speech together from a text prompt or a first-frame image, running it locally through the ComfyUI-Ovi custom node. He sees it as a promising start toward a Veo 3-like experience at home, but with no voice control and a fixed 5-second length he judges it more for fun than production use.

## Key points

- **Model format.** According to Benji, Ovi is trained for 5-second clips at 24 fps in 720p, in 9:16 or 16:9, and inherits both text-to-video and image-to-video from Wan 2.2 5B.
- **Manual install.** Benji installs the custom node by git clone and pip install of the requirements inside the ComfyUI virtual environment, then adds the Ovi 11B BF16 weights (renamed to what the node expects), the Wan 2.2 VAE, a text encoder, and MMAudio files in a ckpts folder he had to create. The UMT5 FP16 encoder did not work; the official BF16 one did. He had not found an FP8 build.
- **Workflow from scratch.** The graph uses an engine loader, an attention selector (Sage Attention, else SDP), a video generator node, a latent decoder for video and audio, and a video combine node set to 24 fps. Speech is triggered by wrapping the script in S and E tags in the prompt.
- **Speed.** Benji reports about 2 minutes for a 5-second clip at 50 steps with no speed-ups; image-to-video loaded a little slower than text-to-video.
- **Scene chaining.** He chained three scenes in one batch, using Qwen Image Edit and a four-step Lightning LoRA to make consistent variations of one character.
- **Limits.** Voices are random each run with no cloning or reference audio, so the same character can sound different across clips.

## Quotes

> "You can't control the voice. There's no voice cloning or reference audio input." — Benji

> "honestly, this model is more for fun than for production grade work." — Benji
