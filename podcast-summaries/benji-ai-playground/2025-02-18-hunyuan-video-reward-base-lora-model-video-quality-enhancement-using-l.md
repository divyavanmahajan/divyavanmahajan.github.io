---
title: "Hunyuan Video Reward Base Lora Model - Video Quality Enhancement using LoRA Embedding"
date: 2025-02-18
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=BnnCtHVBMAI"
youtube: "https://www.youtube.com/watch?v=BnnCtHVBMAI"
duration_min: 16
hosts: ["Benji"]
guests: []
description: "Benji tests the Hunyuan Video reward LoRA (MPS) in ComfyUI and finds it only improves quality reliably when loaded as a double-block LoRA, not through the default loader."
tags: ["hunyuan-video", "lora", "reward-models", "comfyui", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/02/2025-02-18-hunyuan-video-reward-base-lora-model-video-quality-enhancement-using-l.md"
draft: false
---

## Thesis

Benji tests the Hunyuan reward LoRA, an add-on embedding trained with HPS and MPS reward models to improve human characters and prompt following in Hunyuan Video. His main finding is that the reward LoRA only gives clear gains when it is loaded with a double-block multi-LoRA loader. Through the default ComfyUI LoRA loader, the output stays noisy.

## Key points

- **What a reward LoRA is.** Benji explains that reward models guide the base model during generation by "rewarding" output that follows the prompt. This is the same idea as the reward LoRA from Alibaba PAI for CogVideoX that he covered earlier. The release's comparisons show more facial expression and movement than the base model.
- **HPS vs MPS.** Both versions are available as safetensors. Benji uses MPS because it is newer and, according to the paper, trained specifically on human-preference data. He describes HPS as rooted in 2023-era image generation.
- **Default loader vs double block.** With the same seed, prompt and settings, the default loader plus the MPS LoRA gives morphing, sloppy motion. Loading the reward LoRA as a double block gives sharper clothing, more solid colours and coherent background characters.
- **Without the reward model.** A run with only a character LoRA, at 15 sampling steps, shows large noisy pixels during fast motion. Benji says background figures also ignore the cinematic prompt and appear to dance.
- **Best configuration.** Running both the character and reward LoRAs as double blocks gives similar quality to a normal character loader plus a double-block reward loader. Benji sees slightly fewer artifacts in the first half-second, for example around a hand clap.
- **Recommendation.** Because most Hunyuan users already apply a style or character LoRA, Benji recommends adding the reward LoRA through a double-block loader to reduce conflicts between LoRAs.

## Quotes

> "this is like a treat for the base model to tell it that when you're creating something right following the prompts that users input you get better rewards" — Benji

> "if we are using the reward model I would suggest using the double block type" — Benji
