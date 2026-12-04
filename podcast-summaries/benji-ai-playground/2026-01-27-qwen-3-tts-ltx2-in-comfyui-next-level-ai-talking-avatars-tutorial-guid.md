---
title: "Qwen 3 TTS + LTX2 In ComfyUI = Next-Level AI Talking Avatars (Tutorial Guide)"
date: 2026-01-27
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=1w_eWdAxfgE"
youtube: "https://www.youtube.com/watch?v=1w_eWdAxfgE"
duration_min: 9
hosts: ["Benji"]
guests: []
description: "Benji wires Qwen3-TTS speech generation into an LTX-2 image-to-video workflow in ComfyUI, so a script becomes a talking avatar without pre-recorded audio."
tags: ["qwen3-tts", "ltx-2", "comfyui", "text-to-speech", "ai-avatars"]
source_transcript: "benji-ai-playground/episodes/2026/01/2026-01-27-qwen-3-tts-ltx2-in-comfyui-next-level-ai-talking-avatars-tutorial-guid.md"
draft: false
---

## Thesis

Benji shows that Qwen3-TTS can generate a character's speech from a text script inside the same ComfyUI graph as LTX-2 image-to-video, replacing the pre-recorded audio he used in an earlier video-to-video tutorial. He argues that consistent, expressive voices come from a dedicated custom speaker rather than voice cloning, and that the prompt text needs care for the mouth to move.

## Key points

- **From script to talking video.** Benji pitches the setup for AI influencer or podcast-style clips: write what the character should say, generate audio with Qwen3-TTS, then animate a still image with LTX-2 so speech and motion come out together.
- **Leaner model loading.** Because LTX-2's VAE, text encoder and diffusion model now ship as separate safetensors files, he drops the checkpoint loader and offers both a standard and a GGUF low-VRAM path, plus reserved VRAM to avoid out-of-memory errors.
- **Prompt with a transcript tag.** The spoken text replaces a transcript placeholder in the main prompt. Benji stresses that LTX-2 depends on strong prompts, so he refines them with a prompt enhancer or language model, and runs 25 steps in a two-stage sampler.
- **Clone, design or custom speaker.** Voice cloning takes a 10-12 second reference clip plus its transcript; emotion can only be nudged through punctuation. Voice design accepts instructions on background and tone but can drift between seeds. Benji prefers training a dedicated speaker (for example "Peter") and adding style instructions, and plans a future video on training one.
- **Watch the double quotes.** His troubleshooting tip: if the prompt enhancer adds extra double quotes around the transcript, the character often stops moving its mouth and the audio just plays in the background.

## Quotes

> "Voice cloning is more of a quick way to generate a similar sounding voice to say whatever's in your transcript." — Benji

> "Now, LTX really relies on strong text prompts to get good results." — Benji
