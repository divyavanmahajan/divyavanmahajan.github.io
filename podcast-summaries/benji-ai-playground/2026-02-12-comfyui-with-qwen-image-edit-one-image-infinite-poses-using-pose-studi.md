---
title: "ComfyUI With Qwen Image Edit - One Image, Infinite Poses Using Pose Studio Node"
date: 2026-02-12
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=y0A-qgd1dBA"
youtube: "https://www.youtube.com/watch?v=y0A-qgd1dBA"
duration_min: 20
hosts: ["Benji"]
guests: []
description: "Benji shows how the VNCCS Utils Pose Studio node turns a posed 3D rig into pose and prompt inputs for Qwen Image Edit, slotting into existing ComfyUI workflows."
tags: ["comfyui", "qwen-image-edit", "pose-control", "image-editing", "z-image-turbo"]
source_transcript: "benji-ai-playground/episodes/2026/02/2026-02-12-comfyui-with-qwen-image-edit-one-image-infinite-poses-using-pose-studi.md"
draft: false
---

## Thesis

Benji argues that the Pose Studio node in the ComfyUI VNCCS Utils package gives precise pose control from a single reference image. Users pose a 3D rig instead of relying on text prompts or masks. He recommends copying the node into an existing Qwen Image Edit workflow rather than rebuilding the sampler setup, then fixing hands and skin with a detailer and a Z-Image Turbo pass.

## Key points

- **Posing a 3D rig.** In Pose Studio users bend individual fingers, shoulders, elbows and wrists, and set gender, body shape and age. The node outputs a pose image (wired to image 1 of Qwen Image Edit) and a generated text prompt. A dedicated Pose Studio LoRA, which Benji tries in version 2, improves pose guidance.
- **Reuse existing workflows.** Benji pastes the node into his own native-node Qwen Image Edit workflow, with the character image on image 2. A 1,024-pixel square render took the pose correctly but flipped the V-sign hand on the first try.
- **Lighting and library.** A radar-style control moves the studio light, and Benji shows shadows shifting from side to side. Poses can be saved to a library with preview images, and many come pre-installed.
- **Fixing defects.** For bad hands or a stray nose mark, Benji uses Qwen Detailer with Ultralytics YOLO segmentation models for hands or faces, then a low-denoise Z-Image Turbo pass (0.25 at first) to remove the plasticky skin Qwen Image Edit produces at low step counts.
- **Camera control.** The Visual Camera Control node uses a circular angle picker with wide, medium and close-up presets. Benji prefers the slider-based Qwen multi-angle node but combines both prompt strings into one conditioning input, which he says also works with Flux editing workflows.
- **Uses.** Benji suggests the setup for preparing first frames for AI video generation.

## Quotes

> "That's the power of Pose Studio. You only need one reference image and you can generate endless poses just by adjusting the 3D rig." — Benji

> "Those plasticky textures from Quen image edit are unavoidable at low steps, but we don't need to worry because Z image turbo's image to image pass cleans things up nicely." — Benji
