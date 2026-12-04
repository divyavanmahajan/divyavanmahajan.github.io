---
title: "Wan 2.2 First Last Frame To Video - 'TKO' The Older Wan And Other Local AI Videos!"
date: 2025-08-04
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=Hr8b8kdKDdo"
youtube: "https://www.youtube.com/watch?v=Hr8b8kdKDdo"
duration_min: 10
hosts: ["Benji"]
guests: []
description: "Benji shows that Wan 2.2's first-last-frame-to-video mode in ComfyUI gives precise control over start and end shots, and pairs it with Flux Kontext for anime-to-realism morphs."
tags: ["wan-2-2", "comfyui", "video-generation", "flux-kontext", "local-ai"]
source_transcript: "benji-ai-playground/episodes/2025/08/2025-08-04-wan-2-2-first-last-frame-to-video-tko-the-older-wan-and-other-local-ai.md"
draft: false
---

## Thesis

Benji argues that Wan 2.2's first-last-frame-to-video (FLF2V) feature, now natively supported in ComfyUI, lets creators define the start and end of a clip and leave the motion in between to the model. He says it improves on Wan 2.1's version and that combining it with Flux Kontext lets a local setup reproduce effects that others create with hosted tools.

## Key points

- **How the workflow works.** Benji describes two load-image nodes for the first and last frames, a resolution setting that defaults low for limited VRAM but can go to 720p or higher, and a text prompt describing the transition. He notes it uses the same Wan 2.2 high-noise and low-noise 14B image-to-video models as the I2V workflow.
- **Official demo.** He reproduces the ComfyUI blog's qilin example at 720p, with the creature moving from sitting to standing and mist carried smoothly through the transition.
- **Anime-to-realism morphs.** Inspired by "AI Naruto" YouTube Shorts, which he says are partly made with Kling AI, Benji feeds a cartoon frame into Flux Kontext to get a realistic version, then uses the pair as first and last frames. He demonstrates this with GTA artwork and One Piece's Luffy, and groups the nodes so the image step can be tuned before running the slower video step.
- **Camera storytelling.** In a car example, Benji moves from a close-up of a driver to a wide shot of a sports car. He says the first attempt had a sudden cut and the second went the wrong direction, and a revised fast-motion prompt produced the tracking shot he wanted.
- **Version comparison.** Benji judges Wan 2.2 better than 2.1 for first-last-frame transitions, with more detail, though he calls 2.1 already strong.

## Quotes

> "And the one 2.2 has been improved even better than the 2.1 for the first and last frames transitioning." — Benji

> "I like this shot pretty nice because when you see that it's totally two different composition images" — Benji
