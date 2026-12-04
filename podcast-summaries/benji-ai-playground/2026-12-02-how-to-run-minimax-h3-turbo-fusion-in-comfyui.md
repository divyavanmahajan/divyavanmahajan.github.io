---
title: "How to Run MiniMax H3 Turbo Fusion in ComfyUI"
date: 2026-12-02
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=OyDLxv2XNQg"
youtube: "https://www.youtube.com/watch?v=OyDLxv2XNQg"
duration_min: 9
hosts: ["Benji"]
guests: []
description: "Benji tests LightX2V's MiniMax H3 Turbo Fusion LoRA in ComfyUI and finds it keeps low step counts while fixing the stiff motion and blurry texture of earlier turbo LoRAs."
tags: ["ai-video", "comfyui", "lora", "minimax-h3", "local-ai"]
source_transcript: "benji-ai-playground/episodes/2026/12/2026-12-02-how-to-run-minimax-h3-turbo-fusion-in-comfyui.md"
draft: false
---

## Thesis

Benji argues that MiniMax H3 Turbo Fusion, a single LoRA from the LightX2V team that folds several turbo adapters together, is a clear improvement over the earlier 0.1 and v1 turbo LoRAs for reference-to-video generation. In a same-prompt side-by-side, he finds better camera motion, texture and prompt adherence, while treating version 1 as a first look rather than a final verdict.

## Key points

- **What is fused.** Benji explains that the release combines LightX2V's latest reference-to-video-audio distillation checkpoint (not published separately) with Pika's Ref2VA Flex adapter and Larry's Turbo v4 step 600 EMA. The recipe uses Pika Flex at 0.4 and Larry Turbo at 0.4 alongside the LightX2V checkpoint at 1.0.
- **Picking the right file.** The Hugging Face repo has 4-step and 8-step versions, in ComfyUI and Diffusers variants distinguished by file name. Benji uses the 8-step ComfyUI file because it tolerates higher sampling steps.
- **Workflow settings.** He runs his usual reference-to-video workflow on the Singularity V2 diffusion model with a realism LoRA, and keeps two-stage split-sigma sampling: 10 total steps, two on the high sigma, with Relay VSR for upscaling.
- **Side-by-side result.** With the same prompt, Benji says the original turbo LoRA gives stiff camera moves and head turns, while the fusion produces more cinematic close-ups. Against the 0.1 version, he says the fusion reads the prompt (three towers, a control room, monitoring drones) where the old one blurs the drones.
- **Shrinking MAGI 2.** In a community update, Benji describes Colin's NVFP4 quantization of the MAGI 2 preview, taking weights from about 200 GB to about 70 GB and loading with about 32 GB of VRAM. He expects the same method to apply if the full 480B MoE model is released, with expert-only loading to speed inference.

## Quotes

> "Usually a turbo Laura shows a kind of blurry or pixelated texture. This one right now has solved most of those problems." — Benji

> "If you run with one sampler, just running the turbo Laura, you won't get output as good as the split sigma." — Benji
