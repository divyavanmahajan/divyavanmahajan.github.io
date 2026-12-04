---
title: "Wan Video One To All Animation - 1 Minute AI Videos From 1 Image With No Degradation!"
date: 2025-12-13
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=hYARwdBbCs4"
youtube: "https://www.youtube.com/watch?v=hYARwdBbCs4"
duration_min: 19
hosts: ["Benji"]
guests: []
description: "Benji tests One-to-All Animation, a Wan 2.1 fine-tune that animates one image from a pose video, and finds it produces minute-long clips without colour drift if alignment is set correctly."
tags: ["ai-video", "character-animation", "pose-control", "comfyui", "long-video"]
source_transcript: "benji-ai-playground/episodes/2025/12/2025-12-13-wan-video-one-to-all-animation-1-minute-ai-videos-from-1-image-with-no.md"
draft: false
---

## Thesis

Benji argues that One-to-All Animation, an alignment-free character animation model fine-tuned from Wan 2.1, is a practical tool for long pose-driven videos: it extends clips to a minute or more without the colour shifts and degradation he sees in Wan 2.2 Animate or VACE. The catch, in his testing, is that choosing the right alignment mode between reference image and driving pose decides whether the result works.

## Key points

- **What it is.** Benji describes it as animating a single character image with ControlNet poses (DWPose or OpenPose) from a driving video, even when the camera distance or angle differs. Face pose control reproduces expressions at medium and close range but not much in full-body shots.
- **Models and setup.** It ships as 1.3B and 14B checkpoints; Benji runs Kijai's FP16 14B repack in ComfyUI via an updated WanVideoWrapper, with FP8 files (about 18 GB) for lower-VRAM machines. The WanAnimate preprocessor, YOLO detection and ViTPose ONNX files handle pose detection.
- **Alignment modes.** "Align to reference image" keeps the image's camera distance and adjusts the pose; "align to pose" rescales the character to match the video. Benji deliberately mismatches aspect ratios to show distorted skeletons with giant hands and stretched arms.
- **Extending length.** The workflow repeats in 81-frame sampler groups with a five-frame overlap, using One-to-All extend and pose embeds plus an image batch extend node for stitching. Benji reports sampling with the LightX2V LoRA at six steps, CFG 1 and shift 7.
- **Stability and limits.** Benji says a 20-second-plus dance keeps consistent colours, and that he generated a full minute without degradation, so his looped workflow needs no colour-match node. Fast hand and hair motion still blurs; he suggests interpolation, upscaling or a detail LoRA.
- **Stylisation.** He chains changing style prompts over the timeline, for example shifting a cheerleader clip into anime style, and finds the model lighter and faster than Wan 2.2.

## Quotes

> "I've tested it and was able to generate a full minute of video without deformationations or AI rendering degradation." — Benji

> "So remember, getting the image and pose alignment right at the start is super important." — Benji
