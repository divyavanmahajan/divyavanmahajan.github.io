---
title: "UniLumos In ComfyUI - New Relighting AI That Makes Your Character Blend Into Any Background"
date: 2025-11-13
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=5ik6tPs6Yq8"
youtube: "https://www.youtube.com/watch?v=5ik6tPs6Yq8"
duration_min: 17
hosts: ["Benji"]
guests: []
description: "Benji uses Alibaba DAMO's UniLumos as a first-pass relighting tool for background swaps in ComfyUI, then repairs colour shifts with MoCha or, preferably, Wan 2.2 Animate."
tags: ["video-relighting", "comfyui", "wan-video", "character-swap", "open-source-models"]
source_transcript: "benji-ai-playground/episodes/2025/11/2025-11-13-unilumos-in-comfyui-new-relighting-ai-that-makes-your-character-blend.md"
draft: false
---

## Thesis

Benji presents UniLumos as a narrow, purpose-built relighting model: it re-lights a foreground character so it blends into a swapped background, but it is not a general video model. He argues it works best as a first pass, followed by a character-refinement pass, and prefers Wan 2.2 Animate over the MoCha preview for that second step.

## Key points

- **What it is.** Benji says UniLumos comes from Alibaba's DAMO Academy and is a fine-tune of the Wan 2.1 1.3B model. Kijai repackaged it as safetensors; existing Wan users only need the 2.8 GB model file.
- **Workflow.** The foreground video goes through background removal and an inverted mask filled with grey; the background video is resized and gets a "draw Gaussian noise on image" node, which requires the latest WanVideoWrapper (he recommends git pull over ComfyUI Manager). Text prompts have no effect.
- **First-pass results.** On his beach-sunset test clip moved to a riverside, Benji reports the lighting shifts convincingly to overcast and the background stays unchanged, but white clothing turns yellowish.
- **MoCha second pass.** He uses MoCha (Wan 2.1) with a close-up reference made by Qwen Image Edit and prompts from Qwen3-VL. It restores clothing, but Benji says faces take on a slightly 3D-rendered look because MoCha is still a preview.
- **Wan 2.2 Animate instead.** Benji finds Wan 2.2 Animate, with its relight LoRA, gives better skin tone and fidelity, at the cost of much higher VRAM. He suggests the lighter MoCha route for weaker systems.

## Quotes

> "So don't expect it to do other fancy stuff like regular AI video models that handle text to video or imagetovideo tasks." — Benji

> "The developers themselves label it as a preview. So, why risk using a preview model for finished work?" — Benji
