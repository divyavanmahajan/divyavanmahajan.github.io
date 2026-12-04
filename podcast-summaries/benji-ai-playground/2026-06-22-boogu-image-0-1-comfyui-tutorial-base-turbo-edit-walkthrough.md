---
title: "Boogu-Image-0.1 ComfyUI Tutorial — Base, Turbo & Edit Walkthrough"
date: 2026-06-22
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=m4fK-IAoFd0"
youtube: "https://www.youtube.com/watch?v=m4fK-IAoFd0"
duration_min: 17
hosts: ["Benji"]
guests: []
description: "Benji tests the open-source 10B Boogu-Image-0.1 in ComfyUI and finds Base beats Turbo on quality, Turbo suits multi-pass refinement, and Edit keeps textures well."
tags: ["image-generation", "comfyui", "open-source-models", "image-editing", "diffusion-models"]
source_transcript: "benji-ai-playground/episodes/2026/06/2026-06-22-boogu-image-0-1-comfyui-tutorial-base-turbo-edit-walkthrough.md"
draft: false
---

## Thesis

Benji argues that Boogu-Image-0.1, a 10 billion parameter image model released under Apache 2.0, is a credible open-source option. In his tests the Base model gives the most reliable text-to-image output, Turbo is best used for fast multi-pass refinement, and the Edit model is the standout because it keeps source textures that other open editing models lose.

## Key points

- **Size versus benchmark.** Benji cites a Qwen-Image-Bench score of 53.58, which he says beats Qwen-Image 2512 at 20B and Hunyuan Image 3.0 at 80B; only the closed GPT-Image-2 and Nano Banana Pro rank higher. He notes the team says it stopped optimizing for public benchmarks and focused on user feedback.
- **Easy ComfyUI setup.** The ComfyUI package reuses the Flux.1 VAE and the Qwen3-VL text encoder, so many users only need the diffusion model. A Turbo LoRA lets the Base model run at low step counts without downloading the separate Turbo weights.
- **Base vs Turbo.** Turbo ran with LCM sampling and the SGM uniform scheduler and was about as fast as Z-Image Turbo. Benji found Base gave more natural skin, followed a prompt for a diverse group of friends where Turbo did not, and rendered poster text without the errors Turbo made.
- **Multi-pass refinement.** He suggests a text-to-image first pass followed by an image-to-image second pass, mixing Base and Turbo, and keeping denoise at or below 0.5 because the model denoises heavily.
- **Edit model.** Removing a jacket, adding a dancer, or adding accessories kept graffiti, brick and dusty concrete textures that Benji says Qwen-Image-Edit loses. Character placement from a single reference worked better in close-up shots than far shots, and results were sometimes hit and miss.

## Quotes

> "Most teams chase leaderboard numbers. They chose to chase usability." — Benji

> "So, I suggest if you use a second pass like this, keep it not over 0.5." — Benji
