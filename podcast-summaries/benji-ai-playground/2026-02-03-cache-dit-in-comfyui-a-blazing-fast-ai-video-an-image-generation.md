---
title: "Cache-DiT In ComfyUI - A Blazing-Fast AI Video An Image Generation!"
date: 2026-02-03
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=nbhxqRu21js"
youtube: "https://www.youtube.com/watch?v=nbhxqRu21js"
duration_min: 18
hosts: ["Benji"]
guests: []
description: "Benji tests Cache-DiT in ComfyUI and finds it speeds up DiT image and video models by up to 2x, but only when sampling steps exceed the warm-up threshold."
tags: ["comfyui", "inference-optimization", "diffusion-transformers", "video-generation", "image-generation"]
source_transcript: "benji-ai-playground/episodes/2026/02/2026-02-03-cache-dit-in-comfyui-a-blazing-fast-ai-video-an-image-generation.md"
draft: false
---

## Thesis

Benji tests Cache-DiT, a caching technique for diffusion transformer (DiT) models, through a ComfyUI custom node. He shows that it reuses cached computation to speed up Z-Image Turbo, Wan 2.2, LTX-2 and Qwen Image without visible quality loss. His main warning is that caching only switches on when the sampler runs more steps than the configured warm-up steps.

## Key points

- **Origin and setup.** Benji says the technique comes from VIP.com, a Chinese e-commerce company that does a lot of live streaming. The ComfyUI node is not in the ComfyUI Manager yet, so he installs it manually with git clone and the requirements file (Cache-DiT version 1.2.1). The node sits between the model loader and the KSampler.
- **Z-Image Turbo.** At nine steps, Benji reports an estimated 1.62x speed-up. It rises to about 1.9x as repeated generations fill the cache. After a dozen more images, the console shows 247 total steps, with 125 computed and 122 cached.
- **Wan 2.2 warm-up trap.** With the four-step LightX2V LoRA, nothing gets cached, because each noise model runs only two steps, below the four warm-up steps. At 12 steps he sees about 1.2x. At 40 steps without LightX2V, he reports 1.67x with 40% cached, though more steps still make each generation slower overall.
- **LTX-2.** On an RTX Pro 6000 Blackwell, stage one of the LTX-2 template gets a 2x speed-up (10 of 20 steps cached), and a 720p clip takes about 12 seconds. Stage two uses a distillation LoRA and manual sigmas and does not cache, so Benji suggests attaching the node only to stage one.
- **Qwen Image 2512.** At 50 steps without the Lightning LoRA, he measures 1.45x and then 1.48x on a second run.
- **Quality and testing hygiene.** Benji says that, unlike some older caching methods, Cache-DiT keeps detail sharp. He advises clearing the cache and reloading models before benchmarking without it.

## Quotes

> "Your sampling steps need to be higher than the warm-up steps to actually trigger caching. Otherwise, the cache stays empty and you don't get any speed up." — Benji

> "And importantly, Cashdit doesn't degrade visual quality. The pixels and details stay intact." — Benji
