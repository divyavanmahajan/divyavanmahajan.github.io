---
title: "Hunyuan Motion 1.0 - This Free And Open Source AI Creates 3D Animation In Seconds!"
date: 2026-01-03
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=3lKK0PXe99w"
youtube: "https://www.youtube.com/watch?v=3lKK0PXe99w"
duration_min: 19
hosts: ["Benji"]
guests: []
description: "Benji shows how Tencent's open-source HY-Motion 1.0 turns text prompts into 3D motion in ComfyUI, then feeds it through Blender, Qwen Image Edit and Wan VACE to make video."
tags: ["3d-animation", "comfyui", "open-source-models", "ai-video", "motion-generation"]
source_transcript: "benji-ai-playground/episodes/2026/01/2026-01-03-hunyuan-motion-1-0-this-free-and-open-source-ai-creates-3d-animation-i.md"
draft: false
---

## Thesis

Benji argues that Tencent Hunyuan Motion 1.0 (HY-Motion) gives creators a way to design character motion from a short text prompt rather than relying on existing video footage. In his view the model only produces the motion; the finished scene comes from chaining it with image-editing and video models in a local ComfyUI pipeline.

## Key points

- **What the model does.** Benji describes HY-Motion 1.0 as a diffusion transformer, related to the Hunyuan 3D models, that generates 3D figures doing everyday or sports movements from text. He notes it was released on Hugging Face on 30 December 2025.
- **Modest hardware.** According to Benji the full model is about 4 GB and needs around 8 GB of VRAM, with the Lite version needing about 4 GB. The Qwen3 8B text encoder adds about 16 GB at full precision, around 8 GB at 8-bit, or about 5 GB with GGUF Q4.
- **ComfyUI custom node.** Benji finds the official Python code fiddly and recommends the ComfyUI-HY-Motion1 custom node instead. It installs via git clone and a requirements file, downloads the text encoder on first run, and exports FBX (and optionally NPZ) files plus a skeleton preview.
- **Blender for framing.** He imports the FBX into Blender, sets a camera for a wide shot, and renders a plain MP4 of the roughly 150-frame motion, leaving textures and backgrounds to the AI models.
- **Building the scene.** Benji extracts a DW Pose map from the first frame, captions references with Qwen-VL, and uses Qwen Image Edit to create a styled character image. An optional low-denoise (about 0.25) image-to-image pass adds realism.
- **Final video.** He generates the video with Wan 2.1 VACE (Wan 2.2 Fun VACE works similarly), using DW Pose as control instead of Depth Anything V2. He replaces the MiniCPM-V auto-caption with his own prompt for custom scenes.

## Quotes

> "Remember, Hanyu An Motion 1.0 only gives us the motion. It's just the first step." — Benji

> "No need to rely on existing videos or footage from online." — Benji
