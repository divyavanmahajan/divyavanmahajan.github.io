---
title: "ByteDance Uno In ComfyUI - The In-Context Image Generation Better Than Alibaba?"
date: 2025-04-16
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=Qexw5nWokfI"
youtube: "https://www.youtube.com/watch?v=Qexw5nWokfI"
duration_min: 16
hosts: ["Benji"]
guests: []
description: "Benji finds ByteDance's UNO, a Flux-based in-context LoRA framework, useful for quickly combining reference elements but not yet precise enough for e-commerce virtual try-on."
tags: ["comfyui", "image-generation", "flux", "virtual-try-on", "lora"]
source_transcript: "benji-ai-playground/episodes/2025/04/2025-04-16-bytedance-uno-in-comfyui-the-in-context-image-generation-better-than-a.md"
draft: false
---

## Thesis

Benji tests ByteDance's UNO framework in ComfyUI. UNO uses LoRA models on top of Flux to merge up to four reference images into one new image. He concludes that it is an early, experimental tool. It is good for quickly composing a character, an object and a background, for example as a starting frame for AI video. For virtual try-on, he still prefers Alibaba's in-context LoRA approach.

## Key points

- **Hardware.** Benji says UNO peaks at about 16 GB of VRAM, because Flux also needs memory, and he would prefer 24 GB. The UNO LoRA file is about 1.8 GB.
- **Mixed results.** A reference young woman came out as a child until Benji added the age and changed the seed. A pink outfit switched from shorts to long pants, and a handbag came out the size of a gym bag. Being specific about age, size and background improved a three-image test.
- **Not production-ready.** Benji points out that UNO has no ControlNet for pose or composition. He says it struggles to reproduce faces and body shape. It was trained at 512 pixels, so it performs best with square outputs.
- **E-commerce gap.** As someone who edits product images with AI, Benji says the texture and fit errors would rule UNO out for product shots. He notes that ByteDance ships a training script, so teams could fine-tune it on their own product lines.
- **Installation.** Benji says the ComfyUI-UNO node by jax-explorer failed with PyTorch 2.6. He switched to RunningHub's ComfyUI_RH_UNO node, which needs no pip install. That node needs Flux dev, the Flux VAE and the full FLUX.1-schnell text encoder and tokenizer folders.

## Quotes

> "I don't think it's reliable for production at this moment because there's no control net whatsoever." — Benji

> "Uno falls short in precision measurement and regeneration based on the character's body shape and size in the new image." — Benji
