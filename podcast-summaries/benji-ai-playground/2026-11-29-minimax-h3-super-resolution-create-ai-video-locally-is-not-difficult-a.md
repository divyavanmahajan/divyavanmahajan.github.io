---
title: "Minimax H3 + Super Resolution Create AI Video Locally Is Not Difficult Anymore!"
date: 2026-11-29
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=ARioN1kwRIc"
youtube: "https://www.youtube.com/watch?v=ARioN1kwRIc"
duration_min: 12
hosts: ["Benji"]
guests: []
description: "Benji tests the free Kandinsky SR 2.0 video and image upscalers in ComfyUI against Relay VSR on MiniMax H3 output, finding them balanced and reliable but limited by low-resolution sources."
tags: ["ai-video", "comfyui", "super-resolution", "upscaling", "minimax-h3"]
source_transcript: "benji-ai-playground/episodes/2026/11/2026-11-29-minimax-h3-super-resolution-create-ai-video-locally-is-not-difficult-a.md"
draft: false
---

## Thesis

Benji argues that Kandinsky SR 2.0, a free diffusion-based super-resolution release for video and images, does what its model page claims and is a practical last step for local AI video. Relay VSR is sharper, but he finds Kandinsky's output more balanced. No upscaler can rescue a source that lacks detail, so he recommends starting from at least 720p.

## Key points

- **Setup.** Benji walks through the ComfyUI-KandinskySR custom nodes, which bundle Video SR 2.0 (a distilled model) and Image SR 2.0. They need the diffusion model in bf16 or int8, 2x or 4x latent upscalers, and Kandinsky's own VAE. He notes there are no extra dependencies, and a missing file shows up as a red error box.
- **Quality-first generation.** The MiniMax H3 test clips use a two-sampler split-sigma setup at 0.7 megapixels: four base-model steps on the high sigma, then turbo LoRAs on the low sigma. Benji says these workflows favour quality over speed.
- **Kandinsky vs Relay VSR.** Side by side, Benji finds Relay VSR slightly sharper with more facial detail, but more aggressive on edges such as the nose. He prefers Kandinsky Video SR's overall balance. Relay VSR runs natively in ComfyUI without a custom node.
- **Image upscale stress test.** He deliberately takes a 480p MiniMax H3 image to 2x (1,664 by 960) and then about 4K. Benji says the result is clearer and keeps elements such as sweater patterns, unlike older image upscalers that barely change anything.
- **The source floor.** On a 512-resolution image, Benji shows that faces, especially eyes, still look wrong after upscaling because the source lacks the information. He suggests generating at about 720p and then upscaling to 4K.

## Quotes

> "At least this is, you know, a free model, and it does what the model page describes." — Benji

> "That's why, however good your image upscaler is, it won't create a good outcome here." — Benji
