---
title: "Flux Hunyuan SRPO - Stop Using Flux Alone — SRPO Makes It 10x Better (Tutorial Inside)"
date: 2025-09-23
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=qEU19uWk5uk"
youtube: "https://www.youtube.com/watch?v=qEU19uWk5uk"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji tests Tencent Hunyuan's SRPO fine-tune of Flux in ComfyUI and argues it works best as a second-pass refiner and upscaler that removes plastic AI skin from Flux and Qwen images."
tags: ["flux", "srpo", "image-generation", "comfyui", "upscaling"]
source_transcript: "benji-ai-playground/episodes/2025/09/2025-09-23-flux-hunyuan-srpo-stop-using-flux-alone-srpo-makes-it-10x-better-tutor.md"
draft: false
---

## Thesis

Benji introduces SRPO (Semantic Relative Preference Optimization) from Tencent's Hunyuan team, a fine-tune of Flux.1 Dev aimed at aesthetics and realism. After side-by-side tests he argues that its main value is as a refiner: feeding images from Flux, Flux Krea or Qwen-Image through an SRPO sampler and upscaler gives more natural skin, hair and hands.

## Key points

- **What SRPO is.** Benji describes it as a training recipe on top of Flux rather than a new model, citing claims of a roughly threefold rise in "excellent" human ratings, fine-tuning in under 10 minutes on fewer than 1,500 images, and a Direct-Align method that stabilises early denoising and avoids reward hacking.
- **Getting the files.** The full model on Tencent's Hugging Face repo is about 47 GB; community repos offer an FP8 version of about 11 GB and GGUF quantisations from Q2 to BF16. Benji uses the Q8 GGUF in the unet folder with the ComfyUI-GGUF custom node and the usual Flux CLIP and VAE files.
- **Four-model comparison.** With the same seed and prompt, Benji finds SRPO's composition close to base Flux, which he takes as a sign it tuned aesthetics rather than adding data, but without the plastic skin. He says Flux Krea pushes colour and Qwen-Image shows artifacts such as awkward shirt text and an over-shiny belt.
- **Refiner workflow.** His pipeline passes base-model latents to an SRPO sampler at about 0.3 to 0.4 denoise, then an SRPO upscaler at lower denoise (he suggests about 0.15), which he says fixes "fat fingers" and adds wrinkles and texture.
- **Qwen to SRPO.** Benji says Qwen-Image output looks like a GTA character until SRPO refines it, and pushes one portrait to 3,000 and then 4,000 pixels wide with a second "ultimate upscaler" pass.
- **Repairing old images.** He also loads an existing artifact-heavy image and runs it through SRPO as image-to-image to reduce the AI-generated look.

## Quotes

> "It's not a standalone model. It's a training recipe built on top of Flux, tweaking the whole diffusion process to align with what humans actually vibe with." — Benji

> "Honestly, right now, most image generation models are pretty similar in quality. The real difference comes down to fine-tuning for better aesthetics and realism." — Benji
