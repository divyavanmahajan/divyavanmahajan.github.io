---
title: "Qwen Image 2.1 Upscale To 4K Without Upscaler Models"
date: 2026-09-23
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=Q0GsBOIJotY"
youtube: "https://www.youtube.com/watch?v=Q0GsBOIJotY"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji shows that Qwen Image 2.1's own image edit mode can resample images to 2K and, with an NVIDIA DLSS 5 pass, to 4K in ComfyUI without separate upscaler models."
tags: ["image-generation", "comfyui", "qwen-image", "upscaling", "local-ai"]
source_transcript: "benji-ai-playground/episodes/2026/09/2026-09-23-qwen-image-2-1-upscale-to-4k-without-upscaler-models.md"
draft: false
---

## Thesis

Benji argues that Qwen Image 2.1 makes dedicated upscaler models unnecessary. In his ComfyUI workflow, a second sampling pass that uses the model's image edit mode raises a 1-megapixel image to higher resolution while keeping its details, and an NVIDIA DLSS 5 refinement pass then fixes texture and lighting. He presents this as an example of local models reaching state-of-the-art quality using mostly native nodes.

## Key points

- **Prompt enhancer wiring.** Benji warns that connecting the new prompt enhancer model to the default Qwen 3 VL 8B text encoder will not work. The clip loader has to load the PE T2I model, and its output text then feeds the native Qwen Image 2.1 text encoder.
- **Second pass as an image edit.** He resizes the first output by 1.5x into an empty latent and runs a normal KSampler at 30 steps with an instruction to preserve everything and upsample. He prefers 1.5x over 2.0x because his first pass is already 1 megapixel.
- **No detail drift.** In his A/B comparisons, the second pass keeps the fisherman's jacket, beard and expression intact, unlike other diffusion models whose second or third passes change details. He says this holds even with denoise set to 1.0.
- **DLSS 5 for lighting and texture.** The NVIDIA DLSS 5 pass corrects lighting direction (a sunset behind the subject leaves the face in shadow), refines skin and reduces plastic textures. A rainy cyberpunk scene keeps its raindrops without pixelation.
- **Character sheets and editing.** Benji builds character sheets from text or an existing image to use as references for MiniMax H3 video, edits hand poses with text prompts, and combines multiple reference images to place a realistic character in a cartoon world.

## Quotes

> "there's almost no additional loss for the image after the diffusion models generate." — Benji

> "the image edit it's just like a Photoshop that whatever you want to change edit the image or combine different image into one image" — Benji
