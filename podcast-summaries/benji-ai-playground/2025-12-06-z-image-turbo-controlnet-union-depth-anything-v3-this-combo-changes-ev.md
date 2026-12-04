---
title: "Z-Image Turbo ControlNet Union & Depth Anything V3 – This Combo Changes Everything!"
date: 2025-12-06
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=KmYNxtLZQTU"
youtube: "https://www.youtube.com/watch?v=KmYNxtLZQTU"
duration_min: 15
hosts: ["Benji"]
guests: []
description: "Benji combines Alibaba PAI's Z-Image Turbo ControlNet Union with ByteDance's Depth Anything V3 in ComfyUI and finds that multi-view depth gives better foreground-background separation."
tags: ["controlnet", "depth-estimation", "image-generation", "comfyui", "3d-reconstruction"]
source_transcript: "benji-ai-playground/episodes/2025/12/2025-12-06-z-image-turbo-controlnet-union-depth-anything-v3-this-combo-changes-ev.md"
draft: false
---

## Thesis

Benji pairs two new releases: Alibaba PAI's ControlNet Union model for Z-Image Turbo and ByteDance's Depth Anything V3. He argues that Depth Anything V3 understands 3D space much better than V2, especially its multi-view mode. Used as the depth preprocessor for the Z-Image ControlNet, it gives fast, well-layered images.

## Key points

- **One ControlNet file.** Benji describes ControlNet Union as a single 3 GB file that covers pose, Canny edge, depth and other control types. It goes in the ComfyUI model_patches folder, not the usual ControlNet folder, and loads with a model patch loader.
- **Depth Anything V3.** Benji says it infers how objects sit in 3D space rather than producing only flat per-frame distance maps. He contrasts it with Meta's SAM 3. The Giant models add 3DGS rendering and sky segmentation, while the base model is enough for ordinary depth maps.
- **Multi-view and point clouds.** From two views of a building, the multi-view node builds a point cloud that looks like a mesh. On a video of a robot doing a side flip, Benji finds multi-view keeps the robot more clearly in the foreground than the standard node.
- **Light models for video.** He recommends the lightweight DA3 base model with multi-view, because real videos may have 800 to 1,000 frames.
- **Recommended settings.** Benji suggests ControlNet strength 0.5 to 0.8 for depth and Canny, and up to 1.0 for DW Pose or OpenPose. He builds on ComfyUI's Z-Image Turbo text-to-image template and uses a Qwen model to write detailed style prompts from reference images. He gets good results at eight steps without LoRAs.

## Quotes

> "With depth anything V3, unlike version two, you get much deeper 3D understanding and room spatial detection from this AI model." — Benji

> "you'll probably want to stick with the multiv- view node, both for images and for videos to explore the depth map in this control net setup." — Benji
