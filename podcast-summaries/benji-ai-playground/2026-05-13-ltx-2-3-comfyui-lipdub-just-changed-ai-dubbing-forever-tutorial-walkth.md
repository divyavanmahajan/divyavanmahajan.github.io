---
title: "LTX 2.3 ComfyUI LipDub Just Changed AI Dubbing Forever — Tutorial Walkthrough"
date: 2026-05-13
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=pF9wv-yqnhI"
youtube: "https://www.youtube.com/watch?v=pF9wv-yqnhI"
duration_min: 13
hosts: ["Benji"]
guests: []
description: "Benji walks through Lightricks' LipDub IC-LoRA for LTX 2.3 in ComfyUI, which regenerates lip and lower-face motion to match a translated speech line while keeping the rest of the video unchanged."
tags: ["ai-dubbing", "ltx-video", "comfyui", "lip-sync", "lora"]
source_transcript: "benji-ai-playground/episodes/2026/05/2026-05-13-ltx-2-3-comfyui-lipdub-just-changed-ai-dubbing-forever-tutorial-walkth.md"
draft: false
---

## Thesis

Benji argues that Lightricks' LipDub IC-LoRA for LTX 2.3 makes multilingual versions of AI video practical. Instead of masking the mouth and forcing new lip shapes, it regenerates the speech, lip movement and lower-face expression for the target language while backgrounds, characters and motion stay the same. He sees it as a simple way to take finished content to international audiences.

## Key points

- **Why it matters.** Benji notes that audiences are not only English-speaking; LipDub keeps the same footage and changes only the sound and lip movement, shown first with an English clip re-voiced in French.
- **Workflow and new node.** After updating the ComfyUI LTX Video custom nodes, the official two-stage distilled example workflow adds an LTX Set Audio Reference Tokens node, which uses the audio VAE-encoded original track as speaker identity so the same voice says a new line. The first stage runs at half resolution in eight steps, and portrait videos need the width and height swapped.
- **Prompt format.** Following the Lightricks repo, the prompt names the character, the language and the quoted speech line. Benji uses Whisper ASR to transcribe the original video, then pastes in the translation.
- **Emotion cues.** Adding a laughing cue between sentences made the French dub reproduce the original's laughter, which the plain translation lacked.
- **Harder cases.** A two-character, multi-camera clip dubbed into Spanish assigned lines per character by keyword. Steady-camera tests in Korean and German showed facial expression and word timing adapting to each language, with some shading and colour shifts in the last frames that Benji expects higher-quality sampling to fix.
- **Settings.** He recommends the 2x upscale and notes his demos used only the low-resolution group.

## Quotes

> "That is a really natural different way of lip syncing, rather than you just masking the mouth area and trying to make the lips move with another language." — Benji

> "The timing of the sentence, whenever the character is actually speaking, follows the original video. That is the important part." — Benji
