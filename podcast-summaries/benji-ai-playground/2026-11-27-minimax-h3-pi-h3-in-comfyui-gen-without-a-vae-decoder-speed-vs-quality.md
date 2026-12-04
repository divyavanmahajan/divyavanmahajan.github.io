---
title: "Minimax H3 pi-H3 in ComfyUI Gen Without a VAE Decoder - Speed vs Quality, Honest Verdict"
date: 2026-11-27
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=a7tSbvBtBio"
youtube: "https://www.youtube.com/watch?v=a7tSbvBtBio"
duration_min: 11
hosts: ["Benji"]
guests: []
description: "Benji tests pi-H3, a decoder-free MiniMax H3 adapter, in ComfyUI and finds it renders a 10-second clip in about 14 seconds but only at drafting quality."
tags: ["video-generation", "comfyui", "diffusion-distillation", "minimax-h3", "local-ai"]
source_transcript: "benji-ai-playground/episodes/2026/11/2026-11-27-minimax-h3-pi-h3-in-comfyui-gen-without-a-vae-decoder-speed-vs-quality.md"
draft: false
---

## Thesis

Benji runs pi-H3, a research release that removes the VAE decoder from MiniMax H3 video generation, and compares it with a normal MiniMax H3 workflow. His verdict is that the speed gain is real but the quality loss is too: pi-H3 is a tool for drafting ideas, not for production video.

## Key points

- **What pi-H3 is.** Benji explains that pi-H3 is a fine-tuned adapter for MiniMax H3, not a new base model, from the group behind the pi-Flow framework. It uses a distillation method called DWD (decoding without decoder), so pixels come straight out of the diffusion transformer in two or four sampling steps.
- **Setup requirements.** The two adapters are about 2 GB; Kijai also offers LoRA builds of roughly 500 MB. The ComfyUI-piFlow custom nodes supply a DWD Decode node and a pi-Flow scheduler. Benji found that only the pruned INT8 ConvRot (or FP8) checkpoint works; the unpruned file errored out. Only text-to-video and image-to-video are supported for now.
- **Speed.** The research figures were measured on GB200 GPUs. On his RTX Pro 6000, Benji generated a 10-second video in about 14 seconds, and says RTX 5090 users report similar speeds.
- **Quality comparison.** Against a two-sampler MiniMax H3 workflow enhanced with the ReDiverse LoRA, Benji reports that motion tracks closely, but pi-H3 output is blurry, with an unclear face in a far shot. In image-to-video tests he sees a gap in motion and character structure.
- **Where it fits.** Benji sees pi-H3 as useful for quick clips and idea previews. The use he would pursue is live video streaming, provided a server holds under one second of compute per second of output.

## Quotes

> "You have an idea, you try it, you wait about 10 seconds, and you've got a video you can react to." — Benji

> "Without the VAE decoder, you're trading polish for speed. And drama short videos or films need the polish." — Benji
