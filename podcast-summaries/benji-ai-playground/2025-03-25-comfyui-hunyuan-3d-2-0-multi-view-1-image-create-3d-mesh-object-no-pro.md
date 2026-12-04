---
title: "ComfyUI Hunyuan 3D 2.0 Multi View - 1 Image Create 3D Mesh Object No Problem!"
date: 2025-03-25
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=GqBW9xfUSBU"
youtube: "https://www.youtube.com/watch?v=GqBW9xfUSBU"
duration_min: 19
hosts: ["Benji"]
guests: []
description: "Benji runs Hunyuan 3D 2.0 Multi View natively in ComfyUI and shows that background-free input views from several angles produce far cleaner 3D meshes than a single image."
tags: ["hunyuan-3d", "comfyui", "3d-mesh", "multi-view", "wan-2-1"]
source_transcript: "benji-ai-playground/episodes/2025/03/2025-03-25-comfyui-hunyuan-3d-2-0-multi-view-1-image-create-3d-mesh-object-no-pro.md"
draft: false
---

## Thesis

Benji tests Hunyuan 3D 2.0 Multi View (2.0 MV) now that ComfyUI supports it natively, without wrapper custom nodes. His main finding is that the default template picks up background clutter, and that feeding it several cleaned-up views of an object, ideally taken from a Wan 2.1 360-degree rotation video, gives much more accurate meshes than single-image generation.

## Key points

- **Native setup.** After a git pull, Benji has to update ComfyUI's front end separately, because it is now its own package, by installing requirements.txt. The Hunyuan 3D 2.0 and 2.0 MV workflows then appear under the 3D tab of the template browser. The multi-view FP16 checkpoint is about 4.9 GB, and Benji says the model family is under 1 billion parameters and light on VRAM.
- **Default workflow.** The template encodes front, left and back views through separate CLIP Vision encoders into Hunyuan 3D conditioning, then samples at 20 steps with CFG 7.5. A Hunyuan-specific VAE decode builds the mesh in chunks and saves it to the output mesh folder. Benji adds a fourth, right-side view.
- **Background noise.** His beetle views, captured from a Wan 2.1 rotation video, produced meshes with grass, wood and a stray panel attached. Removing backgrounds before CLIP Vision fixed this, even for a more complex Gundam-style robot with a cannon and sword on its back.
- **Multi-view vs single view.** With only the front image, the robot's front was accurate but the sides were poor and the cannon floated above the model.
- **Restyling the mesh.** Benji records the grey mesh in the 3D viewer and runs that footage through his Wan 2.1 depth control LoRA workflow with Depth Anything V2 and a reference image. The result is a red-and-white armoured robot, with no 3D software involved.

## Quotes

> "It's under 1 billion parameter size, so it won't consume a lot of VRAM." — Benji

> "So removing the background is very important I think for having your object dedicated to generate in the 3D mesh like this" — Benji
