---
title: "MiniMax H3 - Pika H3 Flex + Nvidia Regen 2K Upscale ComfyUI Walkthrough"
date: 2026-11-02
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=5sC-FjwGqmQ"
youtube: "https://www.youtube.com/watch?v=5sC-FjwGqmQ"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji tests Pika's H3 Flex turbo LoRA against LightX2V on MiniMax H3 and finds each wins on different footage; latent upscale to 1080p beats NVIDIA Regenerate 2K."
tags: ["ai-video", "comfyui", "minimax-h3", "lora", "video-upscaling"]
source_transcript: "benji-ai-playground/episodes/2026/11/2026-11-02-minimax-h3-pika-h3-flex-nvidia-regen-2k-upscale-comfyui-walkthrough.md"
draft: false
---

## Thesis

Benji runs Pika's H3 Flex fine-tune of MiniMax H3 side by side with the LightX2V turbo LoRA in ComfyUI. His conclusion is that the fine-tune is not a universal upgrade. Pika keeps faces and high-action scenes cleaner, while LightX2V still produces more natural talking motion. For final resolution he still prefers a plain latent upscale to 1080p over NVIDIA's Regenerate 2K pass.

## Key points

- **What Pika shipped.** Benji says H3 Flex is a post-train of the H3 base, distilled from 50 sampling steps to six, with audio generated in the same pass and support for up to 12 reference images, clips or voice samples. Because it is already distilled, he warns against stacking another speed LoRA on top.
- **Setup.** He skips Pika's roughly 210 GB full repo and uses Comfy's converted Pika H3 Flex Turbo LoRA (2, 4 and 8 step files, about 3.9 GB each), dropped into the existing LoRA folder.
- **Lighting and faces.** In an eight-step comparison Benji finds Pika's lighting more natural in walking and rooftop shots. LightX2V often pixelates faces in far and mid shots, which Pika largely avoids.
- **Dialogue.** In a two-person podcast-style scene he prefers LightX2V, because Pika produced random finger movement during talking.
- **High action.** For a 15-second sci-fi fight he splits sigmas into two six-step samplers (high noise, then Pika for low-noise detail) at 0.8 megapixels and 24 FPS. Punches and kicks read more clearly, but he still recommends video-to-video for action and calls cinematic shots the safe use case.
- **Upscaling.** Comparing a 2.0-megapixel latent upscale (1080p) with NVIDIA Regenerate 2K at three steps, Benji finds the 2K output blurrier and keeps latent upscale to 1080p, adding another upscaler only when needed.

## Quotes

> "I think there's a reason behind every fine-tuned model, but it's not always winning on every kind of footage." — Benji

> "Latent upscale to 1080p, then another upscaler to 2K or 4K only if I need it." — Benji
