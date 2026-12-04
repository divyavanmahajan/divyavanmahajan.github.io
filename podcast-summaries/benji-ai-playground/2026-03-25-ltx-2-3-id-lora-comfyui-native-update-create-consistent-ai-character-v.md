---
title: "LTX 2.3 ID-LoRA ComfyUI Native Update - Create Consistent AI Character Voices"
date: 2026-03-25
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=ct9V0THepLs"
youtube: "https://www.youtube.com/watch?v=ct9V0THepLs"
duration_min: 15
hosts: ["Benji"]
guests: []
description: "Benji shows how ID-LoRA, now native in ComfyUI, lets LTX 2.3 characters speak new lines in a voice cloned from a short reference clip, at some cost to lip sync."
tags: ["ai-video", "voice-cloning", "lora", "comfyui", "ltx-video"]
source_transcript: "benji-ai-playground/episodes/2026/03/2026-03-25-ltx-2-3-id-lora-comfyui-native-update-create-consistent-ai-character-v.md"
draft: false
---

## Thesis

Benji argues that ID-LoRA, an identity-driven audio-video LoRA for LTX 2.3, effectively adds voice cloning to the video model: a short reference clip sets the character's voice, and the text prompt sets what it says. With native ComfyUI support since 24 March 2026, he sees it as a quick way to give multiple characters consistent voices without training separate voice models.

## Key points

- **What it is.** Benji credits researcher Aviad Dahan with ID-LoRA and notes the project compares itself with Kling AI 2.6 Pro and Wan 2.2 plus ElevenLabs v3, and can be trained on 3,000 data pairs on a single GPU.
- **Two pre-made LoRAs.** TalkVid 3K targets casual, diverse talking videos such as vlogs and interviews; CelebVHQ 3K targets polished celebrity-style close-ups. Benji says both perform similarly, with CelebVHQ slightly higher in quality according to the Hugging Face documentation, and suggests TalkVid for social media.
- **Prompt and workflow.** Prompts combine a visual scene, speech in double quotes and sound cues. The audio latent stays empty; a native reference-audio node passes the voice through the audio VAE. Users must update ComfyUI and may need to rename the downloaded weights file.
- **Side-by-side tests.** Using Z-Image Turbo stills at 480p, Benji compares two-stage LTX runs with and without ID-LoRA. The ID-LoRA output matches his reference voice and tone shifts, while the standard run sounds more dramatic.
- **Trade-off.** He observes that lip movement is sometimes less natural with ID-LoRA, so the voice can seem to come from off-screen.

## Quotes

> "It can sound like the voice is coming from off-screen narration instead of the character actually talking." — Benji

> "With ID Laura, you can quickly clone a voice using just a few seconds of reference audio and instantly give your character a consistent voice." — Benji
