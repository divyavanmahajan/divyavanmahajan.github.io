---
title: "ComfyUI WAN 2.1 Fun InP: Creating Stunning AI Animations with Start & End Frames!"
date: 2025-04-03
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=M4Lh1UkwlEQ"
youtube: "https://www.youtube.com/watch?v=M4Lh1UkwlEQ"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji shows Alibaba PAI's Wan 2.1 Fun InP start-and-end-frame model in native ComfyUI, finding it beats LTX on average but still morphs unless both frames share composition."
tags: ["ai-video", "comfyui", "wan-2-1", "frame-interpolation", "upscaling"]
source_transcript: "benji-ai-playground/episodes/2025/04/2025-04-03-comfyui-wan-2-1-fun-inp-creating-stunning-ai-animations-with-start-end.md"
draft: false
---

## Thesis

Benji tests Wan 2.1 Fun InP, Alibaba PAI's fine-tune for generating video between a start frame and an end frame. He argues it performs better on average than the keyframe approach he showed earlier with LTX Video. Morphing remains the main weakness, and he says the way to limit it is to pick two frames that are close in composition.

## Key points

- **Model and setup.** The model comes in 1.3B and 14B sizes. Benji uses the 1.3B version and says it needs less than 5 GB of VRAM. It runs with native ComfyUI nodes (the Wan Fun InP-to-video node) after updating ComfyUI, and it uses a CLIP Vision encode of the two frames batched together.
- **A lucky shot.** His showcase is a sports car orbit from a front view to a rear view, generated over 8 seconds and interpolated to 10 seconds. He calls it a lucky result, since other attempts morphed or sent the car the wrong way.
- **Composition matters.** Big pose or angle changes, like an elf turning around, are hard for the model. Small differences between frames caused artifacts such as a necklace or laptop suddenly appearing. He suggests building the end frame by inpainting the start frame, for example with Flux ACE Plus.
- **Hit rate.** Benji estimates he gets the motion or camera angle he expected about two in five times. He says morphing is acceptable for fantasy or magical scenes.
- **Second pass.** He upscales by 1.5x with a Tile LoRA to refine the result. He avoids skip-layer guidance in the inpaint step because it made the in-between frames look "awful".
- **Seeds and CFG.** He recommends trying different seeds and CFG values. Background morphing can't be fixed, but in his final test the character's face and expressions improved noticeably.

## Quotes

> "you should use two images that are as close in composition as possible" — Benji

> "the average performance of the generated output videos in 1 2.1 looks better" — Benji
