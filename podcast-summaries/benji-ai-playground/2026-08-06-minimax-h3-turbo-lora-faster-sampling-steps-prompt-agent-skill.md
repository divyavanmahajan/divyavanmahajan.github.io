---
title: "MiniMax H3 Turbo LoRA Faster Sampling Steps & Prompt Agent Skill"
date: 2026-08-06
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=4mFGfCWNOdw"
youtube: "https://www.youtube.com/watch?v=4mFGfCWNOdw"
duration_min: 10
hosts: ["Benji"]
guests: []
description: "Benji recommends the MiniMax H3 Turbo LoRA with SageAttention and Sigma Shift to cut sampling from 20 to 4-12 steps, paired with an agent skill for H3 prompts."
tags: ["minimax-h3", "comfyui", "lora", "inference-speed", "ai-agents"]
source_transcript: "benji-ai-playground/episodes/2026/08/2026-08-06-minimax-h3-turbo-lora-faster-sampling-steps-prompt-agent-skill.md"
draft: false
---

## Thesis

Benji tests ways to speed up MiniMax H3 video generation in ComfyUI and settles on the community Turbo LoRA plus SageAttention and the native Sigma Shift node as his default setup. He finds that the other speed-up patches cause pixelation. He pairs the faster model with an agent skill he built from MiniMax's official prompt guides, so an AI agent writes the long, multi-shot prompts that H3 expects.

## Key points

- **Turbo LoRA.** Benji says H3 became the top trending model on Hugging Face within days of launch. A Turbo LoRA released a day before recording loads with the native Load LoRA node and cuts sampling from about 20 steps to 4, 8 or 12. He uses 8 steps for general testing at 736p.
- **Other speed-ups.** He also tried Spectrum, a spectral feature-forecasting patch, and Nvidia's Sol-Attn. He reports that they tend to pixelate output, especially at 480p and in fast motion. He recommends not mixing them with the Turbo LoRA.
- **Setup tip.** Benji reminds viewers to update ComfyUI to get the native MiniMax H3 Sigma Shift node.
- **Agent prompt skill.** Benji built a skill.md from the two prompt guides in MiniMax's Hugging Face repo. It walks an agent step by step, starting with which generation mode is needed, and produces shot-by-shot prompts with timings, actions, sound and dialogue. It supports reference-to-video and text/image-to-video. He runs it in Hermes and his own agent harness.
- **Demos.** From two reference images and a short instruction, the agent wrote a 10-second futuristic fight scene using first and last frames. A reference-to-video racing scene with a car and a motorbike produced several camera cuts in 5 seconds.
- **Upscaling.** Benji still uses the LTX upsampler on H3 output, saying it reaches 2K or 4K smoothly, and adds detailer enhancement.

## Quotes

> "So, all of this is not handwriting, it is AI generated." — Benji

> "So, I would not use the turbo models mixed with other attention modes." — Benji
