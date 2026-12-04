---
title: "FramePack With LipSync Create AI Talking Avatar - Let's Push the Limits for Local AI!"
date: 2025-05-08
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=yey8RnwUen4"
youtube: "https://www.youtube.com/watch?v=yey8RnwUen4"
duration_min: 20
hosts: ["Benji"]
guests: []
description: "Benji chains Flux LoRA images, FramePack video, F5-TTS voice cloning, LatentSync 1.5 lip-sync and an SDXL upscale into one local ComfyUI workflow for talking avatars."
tags: ["framepack", "lip-sync", "ai-avatars", "comfyui", "voice-cloning"]
source_transcript: "benji-ai-playground/episodes/2025/05/2025-05-08-framepack-with-lipsync-create-ai-talking-avatar-lets-push-the-limits-f.md"
draft: false
---

## Thesis

Benji argues that recent open-source models can be combined into a local talking-avatar pipeline. FramePack suits the job because a speech needs a clip of at least 10 to 20 seconds, which FramePack can generate. He builds a basic workflow for ComfyUI beginners and an advanced one that adds character generation and upscaling.

## Key points

- **Basic workflow.** Benji feeds a portrait image into FramePack with a short prompt: the character sits in front of the camera, makes small movements, keeps a steady camera and keeps the mouth closed. A closed mouth stops the model from inventing speech motion that the audio will not match.
- **Voice and lip-sync.** F5-TTS clones a voice from a reference recording of under 10 seconds and speaks a script, in his demo a political joke drafted with DeepSeek. LatentSync 1.5 then lip-syncs the FramePack video. Benji says LatentSync differs from Fantasy Talking because it can work on an existing video rather than starting from an image.
- **Audio first.** He generates the audio first to check its length, because the FramePack duration must not be shorter than the audio. In the advanced version he reads the TTS duration in milliseconds, rounds it up to seconds and feeds that to the FramePack sampler, so he no longer sets it by hand.
- **Advanced character generation.** Step one creates the character with a Flux LoRA, the Ultra Real Photo v2 style and Flux Turbo for a quick draft, then refines it with a 1.5x second pass. A Flux ACE++ group can swap outfits or faces instead.
- **Upscaling.** LatentSync output can blur the teeth and lip edges. Benji runs Ultimate SD Upscale at 2x with SDXL and a low denoise setting, which he says gives sharper lips and faces without changing the source much.
- **Next step.** He plans a singing-avatar version and says trending short-form avatars often use paid tools.

## Quotes

> "You should not have shorter durations than your audio. Otherwise, your video won't show the full audio sound length." — Benji

> "We need the mouth closed because we don't want the AI video to generate the character constantly talking without actual real sounds related to that." — Benji
