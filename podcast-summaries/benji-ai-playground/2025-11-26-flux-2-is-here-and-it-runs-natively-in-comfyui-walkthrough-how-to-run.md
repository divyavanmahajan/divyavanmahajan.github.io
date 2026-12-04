---
title: "Flux 2 Is Here! And It Runs Natively in ComfyUI! (Walkthrough: How To Run This)"
date: 2025-11-26
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=gik9jjAIYxE"
youtube: "https://www.youtube.com/watch?v=gik9jjAIYxE"
duration_min: 17
hosts: ["Benji"]
guests: []
description: "Benji walks through running Black Forest Labs' open-weight Flux 2 Dev in ComfyUI and finds strong JSON prompting, multi-reference likeness and anatomy, at a heavy VRAM cost."
tags: ["flux-2", "comfyui", "image-generation", "structured-prompting", "open-weights"]
source_transcript: "benji-ai-playground/episodes/2025/11/2025-11-26-flux-2-is-here-and-it-runs-natively-in-comfyui-walkthrough-how-to-run.md"
draft: false
---

## Thesis

Benji argues that Flux 2 Dev, the open-weight release from Black Forest Labs, merges text-to-image and multi-reference image editing into one model with clearly better prompt adherence than Flux 1. Its officially defined JSON prompt format is, in his view, the standout feature, but the model is so large that even the FP8 build strains a high-end consumer GPU.

## Key points

- **What is new.** Benji highlights up to 10 simultaneous reference images (similar to Nano Banana or Qwen Image Edit), sharper text rendering, more real-world knowledge of lighting and spatial logic, and native 4-megapixel output.
- **Size and files.** The BF16 Dev model is about 64 GB. Benji says ComfyUI partnered with NVIDIA on an FP8 version of about 35 GB for 4090/5090-class cards. Flux 2 uses a new VAE and a Mistral 3 Small text encoder, which he credits for better prompt understanding than older encoders such as T5.
- **ComfyUI setup.** After updating ComfyUI (he uses git pull), the native Flux 2 scheduler and empty Flux 2 latent nodes load without errors. Reference images are scaled, VAE-encoded and fed through reference latent nodes, and unused reference groups can be bypassed. Even with FP8, he observed 60 to 70 GB of memory use with Mistral and Flux 2 loaded together.
- **JSON prompts.** Benji had Qwen3 convert his prompts into the JSON schema from the official Flux 2 prompting guide. Camera, lens, mood and HTML colour codes were honoured; changing one colour code turned a jacket from blue to pink.
- **Multi-character references.** Two reference faces produced two distinct women standing back to back with a "Benji AI" banner, as prompted. Raising steps to 30 improved definition.
- **Anatomy and proportions.** Benji points to visible knuckles, better hands and more realistic object scale (cameras, plants, banners) than Flux 1, and expects LoRA training to be the main route for customisation.

## Quotes

> "So it requires almost 64 GB of VRAM to use. Normally no consumer PC can handle that." — Benji

> "In Flux 2 though, the structured prompt format is already officially defined." — Benji
