---
title: "ByteDance Lance & Hi-Dream-O1 Image ComfyUI - Reasoning Multimodal Create New Trends For 2026?"
date: 2026-05-19
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=fvEeEW6trXA"
youtube: "https://www.youtube.com/watch?v=fvEeEW6trXA"
duration_min: 17
hosts: ["Benji"]
guests: []
description: "Benji tests two unified multimodal models in ComfyUI: HiDream-O1 Image works as a mask-free try-on tool, while ByteDance Lance is a proof of concept whose real value is image and video reasoning."
tags: ["unified-multimodal", "comfyui", "virtual-try-on", "video-reasoning", "image-editing"]
source_transcript: "benji-ai-playground/episodes/2026/05/2026-05-19-bytedance-lance-hi-dream-o1-image-comfyui-reasoning-multimodal-create.md"
draft: false
---

## Thesis

Benji argues that unified multimodal models, which understand and generate in one package, are becoming practical. HiDream-O1 Image already handles text-to-image, editing and virtual try-on in a basic ComfyUI workflow. ByteDance Lance, by contrast, is in his view a research proof of concept whose generation quality is dated; its small-model image and video reasoning is the part worth watching.

## Key points

- **What Lance is.** Benji describes Lance as a 3 billion parameter unified model for text-to-image, text-to-video, image and video editing, and reasoning, with separate image and video models piped through Qwen 2.5 VL. He notes it was trained on 128 A100 GPUs at low resolutions (480p video, 768 pixel images).
- **Custom nodes.** Benji wrote his own ComfyUI-Lance node pack. Background-change image editing works but is sometimes buggy, and video editing is not yet reliable.
- **HiDream-O1 setup.** HiDream-O1 Image now runs natively in ComfyUI from a single checkpoint (BF16, FP8 or MXFP8), with the VAE and text encoder nodes acting only as pass-through connectors. Benji recommends the dev model (LCM sampler) over the base model, which needs 50 steps or 28 with a distillation LoRA; a small 0.6B Qwen-VL prompt enhancer feeds text-to-image.
- **Try-on and references.** Benji finds text rendering and prompt adherence strong and hands correct, but skin and object textures plastic. Try-on at 2K output needs no masking, unlike earlier Flux 2 Klein workflows, and multi-reference generation holds up to four input images before styles start to mix.
- **Refining.** He adds a Z-Image refiner to reduce the plastic look on faces and dyed hair, plus an upscale step, noting HiDream is tuned for high-contrast product and banner images.
- **Reasoning tests.** Lance correctly reads a generated image as a K-pop group at a likely concert and describes stock dance footage as six people by a lake, making reasonable inferences beyond plain facts.

## Quotes

> "I'd say that using this model natively, it's already a virtual try-on AI model." — Benji

> "So, my takeaway, the reasoning is the main course. Everything else is proof of concept." — Benji
