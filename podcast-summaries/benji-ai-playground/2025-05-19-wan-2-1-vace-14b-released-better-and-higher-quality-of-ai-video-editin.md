---
title: "Wan 2.1 VACE 14B Released - Better And Higher Quality of AI VIdeo Editing Model!"
date: 2025-05-19
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=PWVXbeKlXbY"
youtube: "https://www.youtube.com/watch?v=PWVXbeKlXbY"
duration_min: 26
hosts: ["Benji"]
guests: []
description: "Benji tests the Wan 2.1 VACE 14B video editing model in ComfyUI across five features and finds it far ahead of the 1.3B preview."
tags: ["ai-video", "video-editing", "comfyui", "wan-2-1", "inpainting"]
source_transcript: "benji-ai-playground/episodes/2025/05/2025-05-19-wan-2-1-vace-14b-released-better-and-higher-quality-of-ai-video-editin.md"
draft: false
---

## Thesis

Benji argues that the release of Wan 2.1 VACE, an all-in-one video editing model in 1.3B and 14B sizes, removes the quality ceiling of the earlier preview. Because VACE builds on Wan 2.1's text-to-video weights, it pairs well with the new text-to-video fine-tunes CausVid and MovieGen 1.1. He packs five VACE features into a single modular ComfyUI workflow and tests each one.

## Key points

- **Text-to-video is the base.** Benji explains that VACE runs on the Wan 2.1 text-to-video base model, so the lack of an image-to-video fine-tune matters less. CausVid enables low step counts and MovieGen 1.1 targets cinematic scenes.
- **Speed with CausVid.** Using the Kijai WanVideoWrapper, six sampling steps and CFG 1, a reference-to-video clip of 81 frames took 1 minute 41 seconds and about 14-16 GB on his Nvidia card. He says he found the CFG setting by trial, since CausVid does not document defaults.
- **Reference and pose control.** A birthday-cake test needed seed changes to get the rose right. For a Wonder Woman pose test, a richer prompt from Qwen 2.5 Max improved costume texture, which Benji rates well above the 1.3B preview.
- **First and last frames.** Benji finds VACE's start/end-frame interpolation smoother than Wan Fun and the earlier Wan 2.1 first-last-frame model, even across different camera angles. An abstract woman-to-python morph only worked on some attempts.
- **Mask editing and outpainting.** A kickboxer masked with Segment Anything became an armoured robot, rendered without the LoRA at 20 steps (over five minutes) and upscaled 2x. A portrait TikTok dance clip was outpainted to landscape.

## Quotes

> "but after a year in 2025 we can use few steps of sampling to generate a video how amazing is that" — Benji

> "I think just using this one is good enough for this kind of first last frame video." — Benji
