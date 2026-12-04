---
title: "Wan 2.1 FusionX Fine Tune Model In ComfyUI - They Called It The Master Model!"
date: 2025-06-11
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=1wD8Iyvv1a4"
youtube: "https://www.youtube.com/watch?v=1wD8Iyvv1a4"
duration_min: 15
hosts: ["Benji"]
guests: []
description: "Benji compares the FusionX fine-tune of Wan 2.1 VACE with the stock model in ComfyUI and finds it gives more dynamic camera motion and better human detail at low step counts."
tags: ["wan-2-1", "comfyui", "ai-video", "fine-tuning", "gguf-quantization"]
source_transcript: "benji-ai-playground/episodes/2025/06/2025-06-11-wan-2-1-fusionx-fine-tune-model-in-comfyui-they-called-it-the-master-m.md"
draft: false
---

## Thesis

Benji argues that FusionX, a community fine-tune of Wan 2.1 previously called the "Master Model", is a better default than stock Wan 2.1 VACE for most video work. Because it merges speed and quality components into a single model file, it runs fast at low sampling steps and, in his side-by-side tests, produces more cinematic camera motion and cleaner human characters.

## Key points

- **Four components in one.** Benji explains that FusionX merges AccVideo, MovieGen 1.1, CausVid and the MPS Reward LoRA on top of the Wan 2.1 text-to-video 14B base. AccVideo and CausVid cut sampling steps, MPS improves faces and human features, and MovieGen adds cinematic camera moves.
- **14B becomes practical.** He says the step reduction means users no longer need to fall back to the 1.3B model. Variants exist for text-to-video, image-to-video, Phantom Wan 14B and Wan 2.1 VACE.
- **GGUF on a 4090.** Benji uses QuantStack's GGUF quantizations rather than the safetensors files. On his RTX 4090 the Q6 file (about 14 GB) uses roughly 16-18 GB of VRAM, and 81 frames take about 2 minutes. He plans to test FP16 when an RTX Pro 6000 arrives.
- **Test-lab setup.** His comparison workflow runs FusionX VACE (Q6) with no extra LoRAs against stock Wan 2.1 VACE (Q5) plus a CausVid LoRA, both at 10 sampling steps with otherwise identical settings.
- **Results.** In a robot-on-a-rocket reference-to-video test, Benji says FusionX pans around the object while the stock model holds one angle. He also judges FusionX better on a walking character, a detective's face, a cat's body proportions and the sharpness of trees in a buffalo scene.
- **Recommendation.** Benji recommends trying FusionX for human characters and scene detail, noting that it is hosted on Hugging Face.

## Quotes

> "We're chasing better quality rather than just simple motions for an object moving in one direction." — Benji

> "I would suggest yes, you should try Fusion X if you want to improve the quality, especially focusing on AI videos for human characters" — Benji
