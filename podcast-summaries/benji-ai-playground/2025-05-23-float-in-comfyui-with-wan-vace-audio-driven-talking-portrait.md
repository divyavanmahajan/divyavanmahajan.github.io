---
title: "Float In ComfyUI With Wan VACE - Audio-driven Talking Portrait"
date: 2025-05-23
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=YTZ5J3KcC60"
youtube: "https://www.youtube.com/watch?v=YTZ5J3KcC60"
duration_min: 17
hosts: ["Benji"]
guests: []
description: "Benji installs DeepBrain AI's Float talking-portrait model in ComfyUI, finds its lip sync smoother than older tools, then uses Wan 2.1 VACE outpainting to turn close-ups into wider talking videos."
tags: ["comfyui", "lip-sync", "talking-avatars", "wan-vace", "outpainting", "video-generation"]
source_transcript: "benji-ai-playground/episodes/2025/05/2025-05-23-float-in-comfyui-with-wan-vace-audio-driven-talking-portrait.md"
draft: false
---

## Thesis

Benji tests Float, an audio-driven talking-portrait framework from DeepBrain AI, installing it in ComfyUI for the first time on camera. He finds it animates the whole face more smoothly than earlier tools, and shows how chaining it with Wan 2.1 VACE outpainting turns a face close-up into a smartphone-format talking video with body movement.

## Key points

- **Same idea as Sonic.** Like Sonic, Float takes one image plus audio and drives facial expression and lip sync, Benji explains. It needs a close-up of the face; medium or far shots do not perform well.
- **Manual install.** The ComfyUI-FLOAT custom node is not in ComfyUI Manager, so Benji clones it from GitHub into the custom nodes folder and installs its requirements in a virtual environment. The node downloads the models from Hugging Face on first run.
- **Settings.** The node offers emotion presets (angry, fear, happy, disgusted, neutral, sad, surprised), seed and CFG scales; Benji links one float constant to both the generator and Video Combine so the 25 FPS frame rate stays in sync.
- **Results.** Benji reports a 13-second clip generated within about a minute. The "happy" emotion moved the face too much, so he suggests none. He judges the lip sync more natural than LatentSync and LivePortrait, which only masked the mouth region.
- **Outpainting with Wan 2.1 VACE.** Using native nodes, which he says now run faster than the Wan video wrapper, Benji pads and resizes the portrait to a phone ratio and processes the roughly 439-frame result in 81-frame batches. The outpainted video adds hand gestures and body language.
- **Longer clips.** On his 24 GB Nvidia card with 64 GB of system RAM, he allocates 16 GB of extra RAM through multi-GPU nodes and reports 200 frames in about 9 minutes.

## Quotes

> "Also, the lips are moving more naturally, which is better than latent sync and the old framework called live portrait." — Benji

> "I found that the native nodes right now are even running faster than the Juan video wrapper" — Benji
