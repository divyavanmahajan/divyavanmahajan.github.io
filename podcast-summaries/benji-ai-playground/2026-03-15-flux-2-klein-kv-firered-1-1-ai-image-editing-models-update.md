---
title: "Flux 2 Klein KV & FireRed 1.1 - AI Image-Editing Models Update!"
date: 2026-03-15
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=l_XjmEYisr0"
youtube: "https://www.youtube.com/watch?v=l_XjmEYisr0"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji tests FireRed Image Edit 1.1 and Flux 2 Klein KV in ComfyUI, finding FireRed best for multi-element outfit transfer and Flux 2 Klein best for out-of-the-box photorealism."
tags: ["image-editing", "flux", "comfyui", "virtual-try-on", "open-weight-models"]
source_transcript: "benji-ai-playground/episodes/2026/03/2026-03-15-flux-2-klein-kv-firered-1-1-ai-image-editing-models-update.md"
draft: false
---

## Thesis

Benji runs the updated FireRed Image Edit 1.1 and Black Forest Labs' Flux 2 Klein 9B KV through the same prompts, seeds and ComfyUI workflows. He argues they should not be ranked against each other, since they differ in size and purpose. FireRed is better at reference accuracy and Flux 2 Klein at realism, so he suggests using them as stages in one pipeline.

## Key points

- **What changed.** Benji describes FireRed as an editing model aimed at virtual try-on and commercial work. In his view, version 1.1 improves multi-element consistency, text style referencing and photo restoration, but still lacks multi-angle support. FireRed has a dedicated ComfyUI repo with GGUF quantisations down to Q4, about 12 GB.
- **KV caching.** Benji explains that Flux 2 Klein KV applies key-value caching to speed up inference, most noticeably on the 9B model. That allows fewer sampling steps: he starts at six, with four as the bare minimum.
- **Size and strengths differ.** Benji puts FireRed at roughly 20 billion parameters against Flux 2 Klein's 9 billion. In his outfit test, Flux 2 Klein dropped the leather jacket and beanie, while FireRed carried over the hat, jacket, boots and dress but produced flatter, somewhat plastic skin.
- **Base plus refinement.** Benji's suggested pipeline uses FireRed for the base image, then a Z Image Turbo pass with a tuned denoise value for skin texture, then RTX Video Super Resolution to reach 4K. In his comparison the refined image had more natural eye contact and facial detail.
- **KV versus standard Flux 2 Klein.** With the same reference image, the standard 9B model matched the face and hairstyle much more closely but produced extra fingers. The KV version had clean hands but weaker facial identity.

## Quotes

> "So, instead of comparing these models, think of them as collaborators. Use each one's strengths to create something better together." — Benji

> "So, the KV version captures general style, but struggles with deep facial ID matching. The base model, however, nails facial recognition." — Benji
