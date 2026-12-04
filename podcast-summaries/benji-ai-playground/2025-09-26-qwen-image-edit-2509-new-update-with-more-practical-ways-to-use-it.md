---
title: "Qwen Image Edit 2509 - New Update With More Practical Ways To Use It"
date: 2025-09-26
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=afJlLxKVFd8"
youtube: "https://www.youtube.com/watch?v=afJlLxKVFd8"
duration_min: 10
hosts: ["Benji"]
guests: []
description: "Benji shows Qwen Image Edit 2509 handling multi-image try-ons, product and scene compositing and pose control in one ComfyUI workflow, then feeding its frames into Wan video."
tags: ["qwen-image", "image-editing", "comfyui", "virtual-try-on", "e-commerce"]
source_transcript: "benji-ai-playground/episodes/2025/09/2025-09-26-qwen-image-edit-2509-new-update-with-more-practical-ways-to-use-it.md"
draft: false
---

## Thesis

Benji argues that Qwen Image Edit 2509 turns multi-reference editing into a single, simple ComfyUI workflow. With up to three input images, a text prompt and optional DWPose control, he produces lifestyle product shots, virtual try-ons and scene composites that previously needed extensive masking, and uses them as start and end frames for video.

## Key points

- **What is new.** Benji says the 2509 version improves coherence, supports ControlNet-style pose input, and can combine up to three objects in person plus person, person plus product or person plus scene edits.
- **Setup.** The model is on the Comfy-Org Hugging Face repo in BF16 and FP8 (roughly 40 GB and 20 GB), with QuantStack GGUF builds from Q2 to Q8 for lower VRAM. The official template appears under Browse Templates after updating ComfyUI.
- **Product and pose.** A necklace prompt placed the model at a dining table instead of a white background; feeding a DWPose image into the third slot changed her pose without touching the prompt.
- **Virtual try-on.** Referring to inputs as image one and image two, Benji dressed a character in a dress and tank top at a Christmas party, and layered a dress and sweater. He contrasts this with Flux workflows a year earlier.
- **Scenes and iteration.** A McLaren composite worked, though the car's scale sometimes came out too small, which he fixes by regenerating or describing positions. Pasting an output back into the first image node allows follow-up edits such as changing a T-shirt to light pink.
- **Into video.** Benji built a John Wick-style nightclub frame, then an end frame of him raising a pistol, and fed both to a Wan 2.2 first-last-frame workflow for a short clip.

## Quotes

> "Last year with frameworks like Flux, you had to do tons of masking, create separate pose references, and stitch everything together in multiple steps." — Benji

> "Think of image one and image two like tags in your prompt." — Benji
