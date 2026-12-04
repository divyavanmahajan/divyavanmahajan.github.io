---
title: "Hanyuan Video 1.5 In ComfyUI - Day One You Have 1080p Locally!"
date: 2025-11-22
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=Vjup3QGE-hg"
youtube: "https://www.youtube.com/watch?v=Vjup3QGE-hg"
duration_min: 20
hosts: ["Benji"]
guests: []
description: "Benji tests Tencent's Hunyuan Video 1.5 on release day in ComfyUI and finds that the 8.3B-parameter model, with CFG-distilled and super-resolution variants, can produce 1080p video locally."
tags: ["hunyuan-video", "comfyui", "ai-video", "video-upscaling", "open-source-models"]
source_transcript: "benji-ai-playground/episodes/2025/11/2025-11-22-hanyuan-video-1-5-in-comfyui-day-one-you-have-1080p-locally.md"
draft: false
---

## Thesis

Benji tests Tencent's Hunyuan Video 1.5 in ComfyUI on the day native support arrived. He argues that the lightweight open-source model comes close to Wan 2.2 in quality and runs on consumer GPUs. With its latent upscaler and super-resolution (SR) models, it can take a 480p clip to 1080p locally. He says these are his own first tests, not an official workflow.

## Key points

- **Lightweight model.** Benji says Hunyuan Video 1.5 has 8.3 billion parameters and generates 480p or 720p video at 24 fps, with upscaling to 1080p. He says it needs about 14 GB of VRAM or more. Tencent has released the code and weights on Hugging Face.
- **Setup.** He updates ComfyUI from the master branch and runs `pip install -r requirements.txt` to update the front end as well. He uses the Comfy-Org repackaged files: diffusion models, a new FP16 VAE (about 2.5 GB) and the Qwen 2.5 VL 7B text encoder already used by Qwen Image. The dual CLIP loader gets a new Hunyuan Video 1.5 option.
- **First results.** A 720p text-to-video run at the default 20 steps gave decent body, hand and finger motion. An image-to-video test from a Qwen-generated image looked normal apart from some drift in the face.
- **CFG-distilled models.** Benji says these models ignore CFG guidance, so CFG is effectively 1. Low step counts gave poor hands and morphing, but 25 steps fixed this and still ran faster than the standard model.
- **Upscaling to 1080p.** A new latent upscale model loader (a roughly 200 MB upsampler) and the 1080p SR model upscaled his 480p output. Fine detail was still missing, so he plans a separate video on the Hunyuan refiner latent node.
- **Other techniques.** A video-to-video second pass at lower denoise also works, and he recommends the new image-to-video text encoder node that takes CLIP Vision output.

## Quotes

> "So far, I haven't see overreaction, morphing, weird warping, or jittery nonsense." — Benji

> "Once you're using a CFG distilled model, you can still use 25 or more sampling steps to get good quality results" — Benji
