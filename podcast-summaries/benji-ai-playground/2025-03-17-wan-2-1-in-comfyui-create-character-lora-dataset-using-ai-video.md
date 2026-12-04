---
title: "Wan 2.1 In ComfyUI - Create Character LoRA Dataset Using AI Video"
date: 2025-03-17
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=8DRQenukHhk"
youtube: "https://www.youtube.com/watch?v=8DRQenukHhk"
duration_min: 10
hosts: ["Benji"]
guests: []
description: "Benji turns one character image into a LoRA training dataset by generating a 360-degree rotation video with Wan 2.1 and a rotation LoRA, then extracting and cleaning frames."
tags: ["wan-2-1", "lora-training", "character-consistency", "comfyui", "datasets"]
source_transcript: "benji-ai-playground/episodes/2025/03/2025-03-17-wan-2-1-in-comfyui-create-character-lora-dataset-using-ai-video.md"
draft: false
---

## Thesis

Benji proposes using an AI video model instead of character sheets to build a character LoRA dataset. Starting from a single front-facing image, Wan 2.1 image-to-video with a 360-degree rotation LoRA produces front, side and back views of the character, which can be extracted as frames, cleaned and used to train a Flux, SDXL or Wan LoRA.

## Key points

- **The rotation LoRA.** Benji downloads the "360 Degree Rotation (Microwave Rotation)" Wan 2.1 image-to-video LoRA from Civitai and uses its trigger words; the default prompt works as a template for rotating anything.
- **Settings.** He runs a basic Wan 2.1 image-to-video workflow from the ComfyUI blog with guidance scale 6, LoRA strength 1, flow shift 5 and 30 sampling steps. A 69-frame clip was enough for front, side and back views; 81 frames plus frame interpolation gives more rotation.
- **Only the character matters.** Benji accepts a broken or morphing background as long as clothing, shoes and hairstyle stay consistent through the turn.
- **Background removal.** He removes backgrounds with InSPyReNet (transparent output) or a MatAnyone/Segment Anything route that adds a solid colour, then saves frames as PNG.
- **Cherry-picking frames.** From 161 frames he picks only the clear, useful angles. Benji argues that older Flux and Stable Diffusion LoRAs struggled with back views, so including them improves consistency; training can then be done in FluxGym.

## Quotes

> "When you generate an image and bring it to image to video, a lot of times it loses consistency at the back view of the character." — Benji

> "It doesn't matter because at this moment, we're just focusing on the character." — Benji
