---
title: "Flux 2 Klein Just Dropped—This Image Editing Model Isn’t Just About Speed!"
date: 2026-01-18
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=JXgBe3twxbc"
youtube: "https://www.youtube.com/watch?v=JXgBe3twxbc"
duration_min: 23
hosts: ["Benji"]
guests: []
description: "Benji tests Black Forest Labs' small Flux 2 Klein editing models against Qwen Image Edit 2511 and finds no single winner: each model leads on different editing tasks."
tags: ["image-editing", "flux", "qwen-image-edit", "comfyui", "local-ai"]
source_transcript: "benji-ai-playground/episodes/2026/01/2026-01-18-flux-2-klein-just-droppedthis-image-editing-model-isnt-just-about-spee.md"
draft: false
---

## Thesis

Benji walks through Black Forest Labs' new Flux 2 Klein models (4B and 9B), which are built mainly for image editing on a local PC, and compares them in ComfyUI with Qwen Image Edit 2511. His conclusion is that small local models are now capable but uneven: Qwen follows prompts best, the 9B Flux model relights scenes best, and the 4B model sometimes blends characters into new scenes most naturally.

## Key points

- **Variants and licensing.** Benji explains that the 9B and 4B models come as distilled versions (fewer sampling steps) and undistilled "base" versions. Only the 4B is Apache 2.0; the 9B variants carry a non-commercial licence. He cites about 8.4 GB of VRAM for the 4B distilled model before quantization.
- **Setup details.** The 9B model uses a Qwen3 8B text encoder and the 4B uses Qwen3 4B, so testing both needs two encoders; both share one Flux 2 VAE. He recommends Unsloth's GGUF quantizations of the 4B for GPUs under 16 GB, ranging from about 7 GB (BF16) down to under 2 GB (Q2).
- **How editing works.** The workflow injects reference-image latents into both positive and negative conditioning, and the reference must be scaled to the output's pixel size.
- **Pose test.** Neither Flux model got a left-hand/right-hand gesture prompt right, and the 9B produced six fingers; Benji calls hands a weak spot since Flux 1. Qwen Image Edit nailed the poses but looked more cartoonish. Flux kept clothing details but drifted on faces.
- **Scenery and compositing.** On a night-time relight the 9B kept the background most coherent, while Qwen kept window panes exact but did not relight. In a Santorini compositing test the 4B blended the character most naturally; Qwen looked pasted in.
- **Size versus quality.** Benji notes the 9B is about 40% the size of the 20-billion-parameter Qwen Image Edit yet roughly matches it on character realism.

## Quotes

> "There's no absolute best or worst model. Sometimes one excels in realism, another in multi-angle consistency, another in environmental blending. It really depends on the task." — Benji

> "I think this is the future for local AI models. Small but mighty, efficient, but capable." — Benji
