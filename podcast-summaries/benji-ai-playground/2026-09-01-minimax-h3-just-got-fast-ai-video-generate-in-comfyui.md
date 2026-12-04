---
title: "MiniMax H3 Just Got Fast - AI Video Generate in ComfyUI"
date: 2026-09-01
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=Y9J-dXJhz-M"
youtube: "https://www.youtube.com/watch?v=Y9J-dXJhz-M"
duration_min: 12
hosts: ["Benji"]
guests: []
description: "Benji runs FastVideo's distilled four-step MiniMax H3 in ComfyUI and argues its seconds-per-clip speed points to near real-time uses such as interactive livestreams and games."
tags: ["ai-video", "comfyui", "minimax-h3", "model-distillation", "real-time-generation", "ai-agents"]
source_transcript: "benji-ai-playground/episodes/2026/09/2026-09-01-minimax-h3-just-got-fast-ai-video-generate-in-comfyui.md"
draft: false
---

## Thesis

Benji shows that the FastVideo research lab's distilled, four-step version of MiniMax H3 runs in ComfyUI with a plain text-to-video workflow and produces clips in seconds rather than minutes. He argues the significance is less about longer or prettier video and more about near real-time generation for livestreaming and interactive content.

## Key points

- **The model.** FastVideo fine-tuned MiniMax H3 into a four-step generator; its published speeds come from server-side B200 GPUs. Kijai's MiniMax-H3-experimental repo released a 22 GB INT8 safetensor file that runs in ComfyUI, and Benji recommends a high-VRAM GPU.
- **Speed and settings.** Benji reports about 30 seconds per 5-second clip at 0.7 megapixels. He runs eight steps instead of four because four loses a lot of quality, and says hitting 10-15 seconds locally would mean lowering resolution or steps.
- **No special setup.** In answer to questions on X, he says the workflow is just regular text-to-video with the FastVideo file; this version supports text-to-audio-and-video but not first/last frame or reference-to-video yet.
- **Consistency via agent prompts.** Benji uses Hermes, an AI agent, with his H3 prompt-enhancer skill to write 20 structured prompts with fixed character descriptions, which he says makes text-to-video look more like reference-to-video. His demo story borrows the concept of the film Volcano High School in anime style.
- **Queue as livestream.** He pastes prompts into ComfyUI's queue manually for the demo, though he recommends letting an agent automate it. He likens the queue to Reactor's AI-generated Twitch livestream, where viewers' chat messages prompt the next clip, and sees similar uses in games whose outcomes depend on generated results.

## Quotes

> "This is not just about creating long videos or high-quality videos. This is mostly about use cases close to real-time generation." — Benji

> "But for me, this speed of 30 seconds per video is good enough as a performance balance between graphic quality and generation speed." — Benji
