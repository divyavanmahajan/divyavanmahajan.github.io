---
title: "Wan 2.1 Fun Control Camera - Create Multi Camera-Motion With Low VRAM"
date: 2025-05-05
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=JiAxvau9qTE"
youtube: "https://www.youtube.com/watch?v=JiAxvau9qTE"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji tests Alibaba PAI's Wan 2.1 Fun 1.1 Control Camera, which chains several camera moves in one image-to-video clip on about 5-6 GB of VRAM using the 1.3B model."
tags: ["wan-2-1", "camera-control", "image-to-video", "comfyui", "low-vram"]
source_transcript: "benji-ai-playground/episodes/2025/05/2025-05-05-wan-2-1-fun-control-camera-create-multi-camera-motion-with-low-vram.md"
draft: false
---

## Thesis

Benji argues that Wan 2.1 Fun 1.1 Control Camera from Alibaba PAI does slightly better than ReCamMaster for AI camera motion. It adds camera moves to image-to-video generation and can chain several moves, such as a pan followed by a zoom, in one clip. Its 1.3B model runs on modest consumer hardware.

## Key points

- **Different from ReCamMaster.** Benji explains that ReCamMaster re-renders camera motion for existing videos. Control Camera starts from an image and can combine more than one camera motion in one generation.
- **Model sizes.** The 14B model takes 33 GB of storage, and Kijai's FP8 version is about 17 GB. The 1.3B model is about 3.2 GB, and Benji uses it for all his demos. The files go in the ComfyUI diffusion models folder and run through the updated Wan Video Wrapper.
- **Chaining poses.** The image-to-video encode node now takes a control embed. Camera poses come from the AnimateDiff camera control nodes, with adjustable speed. Benji chains a 40-frame pan left with a 41-frame zoom out to make 81 frames.
- **Performance.** A McLaren test that tilts down and then zooms out took about 1 minute 11 seconds at 480 resolution. Benji says it used about 5 GB of VRAM, with a peak of 6 GB, which he compares to SDXL. Subjects move only slightly, so he sees it as a tool for mostly still scenes.
- **Quality fixes.** Zooming out blurs faces, so Benji adds a second pass with the Tile Control LoRA after a 1.5x upscale and blur. He says this sharpens faces, hands and fabric patterns, sometimes more than skip layer guidance.
- **Longer clips.** With context options such as FreeNoise, Benji reports 200 smooth frames for image-to-video and up to 400 for video-to-video.

## Quotes

> "This model are able to control not only one but with multiple camera motions within the same video generation." — Benji

> "This AI model is mostly for objects staying still pretty much staying still." — Benji
