---
title: "LTX 2.3 Ingredients IC-LoRA — The NEW Reference-to-Video Model"
date: 2026-06-18
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=P-nRo5muRCM"
youtube: "https://www.youtube.com/watch?v=P-nRo5muRCM"
duration_min: 10
hosts: ["Benji"]
guests: []
description: "Benji tests Lightricks' Ingredients IC-LoRA for LTX 2.3, which turns one reference sheet into multi-character video, and compares it with Lykon Studio's more flexible MSR-LoRA."
tags: ["video-generation", "lora-training", "comfyui", "reference-to-video", "ltx-video"]
source_transcript: "benji-ai-playground/episodes/2026/06/2026-06-18-ltx-2-3-ingredients-ic-lora-the-new-reference-to-video-model.md"
draft: false
---

## Thesis

Benji argues that Lightricks' new LTX 2.3 trainer and its official Ingredients IC-LoRA make reference-to-video generation from a single reference sheet practical, with strong character consistency. He sees Lykon Studio's MSR-LoRA as more flexible for now, but expects the open trainer to let the community build better IC-LoRAs.

## Key points

- **New trainer.** Benji walks through the LTX-2 GitHub repo: LTX core holds the model code, LTX pipeline handles Python video generation, and LTX trainer creates LoRAs. It supports video, audio, or combined audio-and-video IC-LoRA training, and includes skill.md files written for AI agents to run the training process.
- **Ingredients is the favourite.** He notes it has the most favourites and downloads in the Creative Lab collection because characters, items and locations fit in one reference image.
- **Building reference sheets.** Benji uses Ideogram 4 to make 2x2 or 3x3 grids. Instead of placing bounding boxes by hand, he has a language model (Qwen) write the JSON prompt, using ComfyUI's Ideogram templates as a format example.
- **Automated prompts.** Ingredients needs a two-part prompt: a description of each grid cell, then a target description of the scene. Benji has Gemma 3 generate both from the image, since the same model also serves as LTX's text encoder. He estimates 80-90% visual similarity for the characters, with dynamic camera angles.
- **Limits versus MSR-LoRA.** Combining Ingredients with the Prompt Relay node showed the raw grid in the first frames, because the two prompt formats clash. MSR-LoRA works with Prompt Relay. Ingredients also stacks the full reference sheet across every frame, for example 241 copies for a 241-frame video.

## Quotes

> "And the two characters maintain about, I'd say, 80 to 90% visual similarity throughout the video." — Benji

> "My recommendation right now, don't use prompt relay with the ingredients IC Laura." — Benji
