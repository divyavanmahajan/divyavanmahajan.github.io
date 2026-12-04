---
title: "FireRed Image Edit 1.0 With Z-Image Turbo Upscale - Better Than Qwen Image Edit?"
date: 2026-02-18
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=YsbMdIN1t28"
youtube: "https://www.youtube.com/watch?v=YsbMdIN1t28"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji finds FireRed Image Edit 1.0 a drop-in Qwen Image Edit alternative with better multi-instruction prompt adherence and skin, though it cannot use multi-angle camera LoRAs yet."
tags: ["firered-image-edit", "qwen-image-edit", "z-image-turbo", "comfyui", "image-editing"]
source_transcript: "benji-ai-playground/episodes/2026/02/2026-02-18-firered-image-edit-1-0-with-z-image-turbo-upscale-better-than-qwen-ima.md"
draft: false
---

## Thesis

Benji tests FireRed Image Edit 1.0, an open-weights edit model from the team behind the RedNote app, and argues that it is close to a drop-in replacement for Qwen Image Edit with better adherence to prompts that carry several instructions at once. Its edits still need clean-up passes with Z-Image Turbo and upscaling, and it does not work with the multi-angle camera LoRAs that make Qwen Image Edit popular.

## Key points

- **Same architecture family as Qwen.** Benji notes FireRed uses the same text encoder (Qwen 2.5 VL) and VAE as Qwen Image Edit, with almost identical parameter and file size, and Comfy Org has already repackaged the weights in its Qwen Image Edit ComfyUI repo.
- **Hardware options.** The BF16 file is about 40 GB and needs roughly that much VRAM, so Benji points to FP8 and FP8-mixed builds on Hugging Face for smaller GPUs.
- **Workflow reuse.** His ComfyUI workflow is the existing Qwen Image Edit subgraph with the FireRed model swapped in and a Qwen Lightning 4-step LoRA, which he says still works. He feeds two input images to stay safe given limited documentation.
- **Outfit swaps and skin.** In a K-pop outfit try-on, Benji sees good pose, hands and fewer skin artifacts than earlier Qwen edits; a biker-pose swap still produced doll-like plastic legs.
- **Iterative repair.** He fixes plastic texture by running a Z-Image Turbo pass with a realism LoRA pushed to 1.2 or higher, then a second regeneration pass, and finally SeedVR2 upscaling to recover detail on the legs, boots and motorcycle.
- **No multi-angle support yet.** With the Qwen multi-angle LoRA and VNCCS camera-control nodes, all four outputs simply repeated the input; Benji expects the community to add this later.

## Quotes

> "handling multiple prompt instructions within one image generation seems to work better with this one than with Quen image edit." — Benji

> "The goal is to break down all the skin artifacts or that over-the-top plastic style of the character." — Benji
