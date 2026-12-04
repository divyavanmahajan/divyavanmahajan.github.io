---
title: "SCAIL Just Changed AI Video Animation - 3D Pose Control Works!"
date: 2025-12-16
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=pr6VduZbe3M"
youtube: "https://www.youtube.com/watch?v=pr6VduZbe3M"
duration_min: 21
hosts: ["Benji"]
guests: []
description: "Benji tests Zhipu AI's open-source SCAIL model in ComfyUI and argues its 3D-consistent pose control handles turns, fights and multi-character scenes far better than 2D pose methods."
tags: ["ai-video", "character-animation", "pose-control", "comfyui", "open-source-models"]
source_transcript: "benji-ai-playground/episodes/2025/12/2025-12-16-scail-just-changed-ai-video-animation-3d-pose-control-works.md"
draft: false
---

## Thesis

Benji argues that SCAIL, an open-source character animation model released in December 2025 by Z.ai (Zhipu AI), is a real step beyond 2D skeleton control such as OpenPose and DWPose. Because its pose representation carries depth, it can follow fast, overlapping and multi-person motion that breaks older pose-driven models, although the current 512p preview still limits image quality.

## Key points

- **What SCAIL does.** Benji explains it is an image-to-video model: one reference image plus poses extracted from a driving video and an optional prompt. It feeds the whole pose sequence as context into a diffusion transformer, and its 3D-consistent pose representation is meant to stop the driving actor's identity leaking into the output.
- **SCAIL-Pose preprocessing.** The companion SCAIL-Pose node combines an NLF 3D pose predictor with DWPose for face and hands, rendering "3D pipe" skeletons that encode distance from the camera. Benji notes the reference-alignment nodes do not yet work for multi-person scenes and have to be bypassed.
- **Setup in ComfyUI.** Benji installs it through Kijai's WanVideoWrapper (now merged into the main branch) and the SCAIL-Pose custom node, runs the BF16 preview weights with the LightX2V LoRA, and wires a CLIP vision encode, a SCAIL reference embed and a pose embed into the sampler. Prompts should describe the character and the action in detail.
- **Comparisons.** In a two-ninja knife fight driven by boxing footage, Benji shows Wan Animate, VACE and UniAnimate breaking down on jumps and crossing limbs, while SCAIL keeps depth and follows the motion with only minor glitches. He says the "ghost turn" problem of 2D pose turnarounds is fixed.
- **Limits.** The preview accepts only a fixed 512-pixel dimension (512 by 896), mismatched reference ratios cause white borders or cropped characters, and Benji says 720p official weights are expected. He advises matching the reference image's proportions to the first video frame.

## Quotes

> "It looks like a ghost turn. Now, in this model the ghost turn is fixed." — Benji

> "The AI understands that there's more to motion than just width and height in a picture or image." — Benji
