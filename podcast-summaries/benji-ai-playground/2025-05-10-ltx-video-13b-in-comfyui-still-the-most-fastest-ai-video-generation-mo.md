---
title: "LTX Video 13B In ComfyUI - Still The Most Fastest AI VIdeo Generation Model Locally"
date: 2025-05-10
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=2asTwiDn0y0"
youtube: "https://www.youtube.com/watch?v=2asTwiDn0y0"
duration_min: 19
hosts: ["Benji"]
guests: []
description: "Benji runs Lightricks' LTX Video 13B 0.9.7 locally in ComfyUI via a Q8 GGUF, finding it fast and more coherent, with the dedicated upscalers adding detail at roughly double the time."
tags: ["ltx-video", "comfyui", "gguf", "ai-video", "video-upscaling"]
source_transcript: "benji-ai-playground/episodes/2025/05/2025-05-10-ltx-video-13b-in-comfyui-still-the-most-fastest-ai-video-generation-mo.md"
draft: false
---

## Thesis

Benji tests version 0.9.7 of Lightricks' LTX Video, now at 13 billion parameters, on a 24 GB GPU. He argues the GGUF-quantised build is the easiest way to run it locally, and that Lightricks now ships a whole ecosystem of custom nodes, STG sampling, a prompt enhancer and latent upscalers that makes the model much more coherent than earlier LTX releases.

## Key points

- **Ways to run it.** The full dev weights are about 28 GB and the FP8 build around 15-16 GB, aimed at RTX 4090 and 5090 cards but requiring the extra Q8 kernels install. Benji prefers the GGUF quantisations (Q8 down to Q3) loaded through City96's ComfyUI-GGUF node, and uses Q8 on his 4090.
- **New Lightricks nodes.** The ComfyUI-LTXVideo nodes officially implement spatiotemporal skip guidance (STG), which Benji describes as a steadier alternative to CFG. He adds SageAttention and torch compile, and switches between text-to-video and image-to-video simply by connecting or disconnecting the image input.
- **Prompt enhancer.** Because LTX needs very detailed prompts, the enhancer uses Llama 3.2 3B Instruct with vision to expand a short instruction, such as a model turning around in a futuristic hallway, into a full prompt.
- **Upscaling and speed.** The first sampler produced a 720p, 129-frame clip in 1 minute 22 seconds; the latent upscaler and tiled sampler took 2 minutes 27 seconds and need more VRAM, but sharpened blurry eyes and leather texture. Benji says GGUF quantisation did not noticeably reduce motion.
- **Verdict.** Benji says earlier LTX versions produced broken bodies and morphing, while 13B is more coherent, with better prompt adherence he attributes to T5-XXL.

## Quotes

> "the 13B models are different, more coherent, and the quality looks better." — Benji

> "the upscaling takes 2 minutes and 27 seconds. So it's almost double the time when dealing with the upscalers and adding detail." — Benji
