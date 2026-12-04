---
title: "Sonic In ComfyUI - A Truly Awesome Portrait Animation AI Talking Avatar Framework"
date: 2025-02-13
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=8DTAAOhRx3Q"
youtube: "https://www.youtube.com/watch?v=8DTAAOhRx3Q"
duration_min: 18
hosts: ["Benji"]
guests: []
description: "Benji installs Tencent's open-source Sonic in ComfyUI and argues its audio-driven, single-image talking avatars built on SVD match or beat paid avatar services."
tags: ["sonic", "talking-avatar", "comfyui", "stable-video-diffusion", "lip-sync"]
source_transcript: "benji-ai-playground/episodes/2025/02/2025-02-13-sonic-in-comfyui-a-truly-awesome-portrait-animation-ai-talking-avatar.md"
draft: false
---

## Thesis

Benji presents Sonic, Tencent's open-source portrait animation framework, as a local alternative to subscription talking-avatar services. Built on Stable Video Diffusion (SVD) with a modified UNet, it animates a single image from an audio track alone. After building a basic ComfyUI workflow, he finds the lip sync and expressions smoother and more stable than earlier tools.

## Key points

- **How Sonic works.** Benji explains that Sonic takes one reference image and an audio file and animates each frame from the audio waveform, using motion controllers plus spatial and temporal audio attention. He contrasts it with LatentSync and Live Portrait, which he says show flickering, and notes Live Portrait needed a driving video.
- **Installation.** The ComfyUI Sonic custom node installs through the ComfyUI Manager, followed by its pip requirements. Benji warns that import failures usually come from CUDA or PyTorch version mismatches.
- **Model files.** Users download Sonic checkpoints from the author's Google Drive, OpenAI Whisper Tiny files and an SVD checkpoint (he uses SVD XT 1.1), and must manually create a Sonic subfolder with the exact file structure, including UNet, audio and YOLO face-detection files.
- **Workflow.** The graph uses the Sonic loader, data-prep and sampler nodes. Benji stresses using the Image Only Checkpoint Loader, since SVD takes an image rather than text, and its own CLIP Vision. Audio comes from a Load Audio node or his Kokoro text-to-speech node, with Video Combine outputting MP4.
- **Results.** A 9-second clip from a DeepSeek-written script keeps the face coherent, with head tilts and hair movement, though some skin details and marks get smoothed. Benji says many paid avatar tools he tested fell short of this.
- **Wider impact.** Benji speculates that freelancers on platforms like Fiverr could lose work as such tools become open rather than hidden behind $200 monthly subscriptions.

## Quotes

> "even a lot of paid subscription commercial AI avatars can't reach this level" — Benji

> "it's purely driven by the audio and we're just using one image as input" — Benji
