---
title: "Hunyuan Video Video-to-Video In ComfyUI - With Flow Edit And Native Node Easily!"
date: 2025-01-13
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=TAdO9ZPpzww"
youtube: "https://www.youtube.com/watch?v=TAdO9ZPpzww"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji argues Flow Edit is a faster, more beginner-friendly route to Hunyuan Video video-to-video in ComfyUI than unsampling or RF Inversion, provided skip steps, drift steps and denoise are set correctly."
tags: ["comfyui", "hunyuan-video", "video-to-video", "flow-edit", "motion-transfer"]
source_transcript: "benji-ai-playground/episodes/2025/01/2025-01-13-hunyuan-video-video-to-video-in-comfyui-with-flow-edit-and-native-node.md"
draft: false
---

## Thesis

Benji demonstrates video-to-video motion and style transfer with Hunyuan Video in ComfyUI using the ComfyUI-HunyuanLoom custom nodes, which bring Flow Edit to Hunyuan. He prefers Flow Edit over unsampling and RF Inversion because it needs only one sampling pass, and over Kijai's wrapper nodes because native ComfyUI loaders use less memory. The catch is that the example workflow's default settings do not work out of the box.

## Key points

- **Why Flow Edit.** Benji says Flow Edit runs faster than RF Inversion and unsample/resample methods because it skips the second sampling round. He now uses it for video-to-video in both Hunyuan Video and LTX.
- **Native over wrapper.** HunyuanLoom is installed from GitHub, as it was not yet in ComfyUI Manager. Benji disables the Hunyuan Video wrapper in the example workflow and uses native model loader, CLIP encoding and decoding nodes, saying the wrapper consumes more memory.
- **Source and target conditions.** As with LTX Flow Edit, there are two prompt sets: a source prompt describing the input video and a target prompt describing the edit. In his demo a man walking down a back alley becomes a survivor with a backpack and an axe in a collapsed city.
- **Settings matter.** The first run produced unformed blur. Benji sets drift steps equal to the scheduler steps (for example 30), skip steps to zero for maximum change, and denoise around 0.7 to 0.8 to keep the shape of the source.
- **Longer clips.** His enhanced workflow groups the settings in one place; on an Nvidia 4090 he ran 200 frames, and warns low-VRAM GPUs may manage fewer.
- **Image guidance.** Since Hunyuan's released weights are text-to-video only, Benji built a custom node that duplicates an image across frames with pan and zoom controls to guide generation, which he plans to cover separately.

## Quotes

> "flow edit is faster to process stuff. We don't have to wait double the time, and it's also easier to set up and maintain the workflow structures." — Benji

> "Text to video and image to video are two types of model weights. You have to know this when playing around with AI." — Benji
