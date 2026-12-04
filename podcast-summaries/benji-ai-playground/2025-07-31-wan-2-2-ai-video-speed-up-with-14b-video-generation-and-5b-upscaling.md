---
title: "Wan 2.2 AI Video Speed Up! With 14B Video Generation And 5B Upscaling"
date: 2025-07-31
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=AX5vF0nxqOs"
youtube: "https://www.youtube.com/watch?v=AX5vF0nxqOs"
duration_min: 19
hosts: ["Benji"]
guests: []
description: "Benji speeds up Wan 2.2 14B video generation with distillation LoRAs and repurposes the 5B model as a latent upscaler that looks more natural than frame-by-frame upscale models."
tags: ["wan-2-2", "comfyui", "video-upscaling", "lora", "video-generation"]
source_transcript: "benji-ai-playground/episodes/2025/07/2025-07-31-wan-2-2-ai-video-speed-up-with-14b-video-generation-and-5b-upscaling.md"
draft: false
---

## Thesis

Benji argues that Wan 2.2's 14B models become practical once paired with step-distillation LoRAs, and that the smaller 5B model is more useful as a latent video upscaler than as a generator. In his tests, a light 5B latent pass keeps color and texture more natural than conventional upscale models and runs faster.

## Key points

- **Speed-up with LoRAs.** Benji loads the Lightx2v distilled LoRA (or the FusioniX LoRA) on both the high-noise and low-noise 14B image-to-video pipelines, drops sampling to 10 or even 8 steps, and adds a Sage Attention patch node that can be disabled if it is not installed.
- **Dynamic step split.** His workflow computes how many steps go to high-noise sampling from a percentage setting (for example 60% of 10 steps is six). He advises round values like 20 or 50 because the KSampler Advanced needs integers.
- **5B latent upscale.** He upscales the generated frames 1.5x, re-encodes them with the VAE and runs the Wan 2.2 5B model at 0.2 denoise with a generic high-detail prompt, taking 720p output to near 1080p.
- **Timings.** On his machine, Benji reports roughly 1 minute 46-48 seconds for 129 frames at 720p with the distillation LoRA, about 1 minute for the 5B upscale, and 6 minutes for a RealESRGAN 4x upscale to about 2400 pixels wide.
- **Quality comparison.** Benji says upscale models such as RealESRGAN or 4x-UltraSharp over-sharpen hair and eyes and create artifacts, while the 5B pass keeps color and sharpness natural. He suggests finishing in dedicated software such as Topaz for 2K or 4K, and says mixing Lightx2v and FusioniX between stages did not cause inconsistent characters.

## Quotes

> "the latent upscale is a really simple method. It doesn't require you to use any additional custom nodes or any additional upscale models" — Benji

> "This is just the beginning of the one 2.2" — Benji
