---
title: "Ace Step 1.5 in ComfyUI: Free & Local AI Music Generate Full AI Songs in 4 Seconds!"
date: 2026-02-04
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=ho30R7W01I4"
youtube: "https://www.youtube.com/watch?v=ho30R7W01I4"
duration_min: 17
hosts: ["Benji"]
guests: []
description: "Benji tests the open-source Ace-Step 1.5 music model in ComfyUI and finds it generates full songs locally in seconds with strong prompt and lyric adherence."
tags: ["ace-step", "ai-music", "comfyui", "open-source-models", "local-inference"]
source_transcript: "benji-ai-playground/episodes/2026/02/2026-02-04-ace-step-1-5-in-comfyui-free-local-ai-music-generate-full-ai-songs-in.md"
draft: false
---

## Thesis

Benji presents Ace-Step 1.5 as evidence that 2026 is shaping up as the year of audio models, as 2025 was for video. After installing it in ComfyUI and running several prompts, he concludes that the open-source model is very fast and follows style and lyric instructions well, though matching the official demos takes some tuning.

## Key points

- **Claimed performance.** Benji relays claims of under two seconds per full song on an A100, under 10 seconds on an RTX 3090, less than 4 GB of VRAM, support for over 50 languages, and free commercial use.
- **Setup.** After a git pull of ComfyUI he stresses re-running pip install on requirements.txt, since new libraries otherwise cause start-up errors. ComfyUI offers two templates: an all-in-one 10 GB checkpoint, which he uses, and a split version with a separate diffusion model, dual Qwen text encoders and an Ace-specific VAE.
- **Controls.** Duration is set in seconds (he suggests 120). The text encoder takes a style prompt, bracket-labelled lyrics in the same style as Suno or HeartMuLa, BPM and a musical key such as E minor. The turbo model defaults to eight sampling steps.
- **Speed and adherence.** In his test a 2-minute track took about 4 seconds of sampling. Benji judges a laid-back swing song to follow both the prompt and the lyric structure closely.
- **Tuning against demos.** Recreating an official hip-hop and Indian fusion demo prompt gave weaker results. Raising steps to 12 improved the music but not the lyric clarity, and he suspects key scale and other settings the demo page does not publish. A K-pop test using the Res 2s sampler sounded clear to him.
- **LoRA training.** He points to the GitHub repo's trainer, dataset builder and LoRA modules for training custom styles or voices.

## Quotes

> "We used only 4 seconds. 4 seconds to generate a full 2minute audio track. I'm honestly shocked by how fast the inference is." — Benji

> "Again, I'm not judging based on personal music taste. I'm evaluating it purely as a technology." — Benji
