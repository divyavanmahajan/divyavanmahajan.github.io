---
title: "ACE Step AI Music Model Running Locally And ComfyUI - Tutorial Guide"
date: 2025-05-12
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=0TqzphAv1-Y"
youtube: "https://www.youtube.com/watch?v=0TqzphAv1-Y"
duration_min: 25
hosts: ["Benji"]
guests: []
description: "Benji runs ACE-Step, ACE Studio and StepFun's open 1.3B music model, in ComfyUI and its own web UI, and argues audio-to-audio guidance beats text-to-audio for usable songs."
tags: ["ace-step", "ai-music", "comfyui", "audio-to-audio", "local-ai"]
source_transcript: "benji-ai-playground/episodes/2025/05/2025-05-12-ace-step-ai-music-model-running-locally-and-comfyui-tutorial-guide.md"
draft: false
---

## Thesis

Benji tests ACE-Step, an open-source music foundation model from ACE Studio and StepFun, both natively in ComfyUI and through the project's own web UI. His conclusion is that the 1.3B-parameter model is too small to be very creative from text alone, so he recommends guiding it with a reference track via audio-to-audio, and he singles out lyric editing as its most useful feature.

## Key points

- **What ACE-Step offers.** Benji describes a diffusion-style architecture with a language-model component, and features beyond text-to-audio: retake, repaint, edit, extend and uploading your own audio. Lyrics-to-vocal and rap modes are listed as upcoming, and he notes support for 12 languages.
- **ComfyUI setup.** ComfyUI's repackaged ACE-Step safetensors file goes in the checkpoints folder, and a May 10 update added audio VAE encoding, enabling audio-to-audio with only native nodes. He also notes a memory-optimisation update to the main project.
- **Inverted strength setting.** Unlike image denoising, a higher "refer audio strength" makes output closer to the reference. Benji finds values above 0.5 sound nearly identical and drop custom lyrics; around 0.25-0.35 keeps the rhythm while adding new vocals and instruments.
- **Text-to-audio limits.** Benji judges pure text-to-audio results coherent but weak on backing music and vocal style, so he prefers a reference track since the model runs locally for free.
- **Lyric editing.** Using the Careless Whisper backing track and Grok-written lyrics, he regenerates a 57-second clip as a techno parody while keeping the original rhythm. He rates edit and extend as practical, and sees repaint as little more than a partial retake.

## Quotes

> "If you go above 0.5, that means 50%, it will almost sound alike or look alike compared to the reference audio." — Benji

> "I personally suggest using audio as a guide to guide this AI model because a step is just 1.3 billion parameters." — Benji
