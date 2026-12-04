---
title: "Wan 2.1 VACE ControlNet Video2Video And What Is the Difference With Wan Fun Control?"
date: 2025-04-11
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=NltDhu9LcAY"
youtube: "https://www.youtube.com/watch?v=NltDhu9LcAY"
duration_min: 16
hosts: ["Benji"]
guests: []
description: "Benji finds Wan 2.1 VACE ControlNet reference-to-video flexible for short multi-character clips, but Wan 2.1 Fun Control keeps style coherent across long, batched videos like TikTok dances."
tags: ["wan-vace", "wan-fun-control", "controlnet", "video-to-video", "comfyui"]
source_transcript: "benji-ai-playground/episodes/2025/04/2025-04-11-wan-2-1-vace-controlnet-video2video-and-what-is-the-difference-with-wa.md"
draft: false
---

## Thesis

Benji tests the third part of his Wan 2.1 VACE series: using ControlNet pose skeletons as a motion guide while VACE takes AI-generated images as style references. He concludes that VACE suits short, multi-character scenes, while Wan 2.1 Fun Control is the better choice for longer videos, because it uses a fixed first frame and so stays consistent across generation batches.

## Key points

- **Reference, not first frame.** Benji compares VACE's reference-to-video to an IP-Adapter. Even at maximum strength it will not reproduce fine details such as jacket patterns, and the character's face is not an exact copy.
- **Backgrounds that move.** He prefers VACE's restyled backgrounds to pasting a static image behind a character, because shadows and the characters' scale on the stage look natural.
- **Multi-character in one canvas.** Benji combines three references (two dancers and a stage background) into a single image canvas and uses text prompts to assign each character to the left or right pose skeleton, which he finds faster than segmentation masks. Ollama with Llama 3.2 Vision generates captions that he cherry-picks for prompts.
- **Settings and upscale.** He recommends around 30 sampling steps and a second-pass tile LoRA refinement with a 1.5x or 2x upscale, at the cost of extra render time.
- **Batch drift.** VACE runs 81 frames by default; Benji reports a maximum of 129. Later batches drift slightly in outfits and backgrounds, and accuracy drops as more references are added.
- **Fun Control for long videos.** With Wan 2.1 Fun Control he loads about 200 frames per batch from a 569-frame clip and can combine several ControlNet preprocessors, keeping the same character through a 30-second dance.

## Quotes

> "If you want to generate a short video, like a few seconds in length, then of course using VAS is so flexible because you can just reference a character" — Benji

> "This isn't about how many image frames this AI model is capable of loading. It's about how many RAMs your computer is capable of handling." — Benji
