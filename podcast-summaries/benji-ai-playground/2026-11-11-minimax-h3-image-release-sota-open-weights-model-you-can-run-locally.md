---
title: "Minimax H3 Image Release SOTA Open Weights Model! You Can Run Locally!"
date: 2026-11-11
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=1gNpW57EE2k"
youtube: "https://www.youtube.com/watch?v=1gNpW57EE2k"
duration_min: 18
hosts: ["Benji"]
guests: []
description: "Benji stress-tests the open-weights MiniMax H3 Image locally in ComfyUI and finds strong prompt adherence, text rendering and multi-reference editing, while calling the state-of-the-art claim subjective."
tags: ["image-generation", "open-weights", "comfyui", "image-editing", "text-rendering"]
source_transcript: "benji-ai-playground/episodes/2026/11/2026-11-11-minimax-h3-image-release-sota-open-weights-model-you-can-run-locally.md"
draft: false
---

## Thesis

Benji runs MiniMax H3 Image, the image branch of MiniMax's H3 video model, on native ComfyUI nodes to test MiniMax's claim that it is state of the art among open image models. His tests favour adherence, text, logic and editing over pretty pictures. He judges it a high-performance open model, though he calls the state-of-the-art label subjective.

## Key points

- **The claims.** Benji relays MiniMax's figures: a 33-billion-parameter diffusion transformer, a 32B vision-language text encoder, one checkpoint for generation and editing, native 4096 by 4096 output, six steps, guidance at one, no negative prompt and up to 16 reference images.
- **Setup.** Three files: diffusion model (he picks INT8 over BF16 and W4A8), text encoder shared with the H3 video model, and a dedicated image VAE. The official prompt-enhancement model is built on a 27B Qwen model; ComfyUI swaps in Qwen 3.5 9B, and Benji instead writes prompts with Qwen 4 Max via an agent.
- **Sampler settings.** As a distilled model it needs six to eight steps at CFG 1.0; at 20 steps Benji got overcooked images.
- **Generation tests.** He reports correct fruit placement across five coloured bowls, a three-line screen-printed poster with paper grain, a correct Chinese and English Hong Kong cha chaan teng menu, a logic puzzle poster and a mirror reflection with matching arm positions.
- **Editing.** Adding a woman to a living room changed the lighting and window reflections but kept the sofa, pillows and cables in place. A two-reference edit carried a book from a character sheet into the scene in one pass. For action shots he samples at about 2K, then upscales 1.5x with about three steps, noting the second pass does not always win.

## Quotes

> "I tried 20 steps. It doesn't look good. You just get an overcooked image. Six to eight steps is plenty right now." — Benji

> "Is it really a state-of-the-art model? That's subjective, whoever you ask, whichever image generation workflow they run." — Benji
