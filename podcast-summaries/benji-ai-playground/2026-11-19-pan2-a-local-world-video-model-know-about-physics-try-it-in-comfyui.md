---
title: "PAN2 A Local World Video Model Know About Physics! Try It In ComfyUI"
date: 2026-11-19
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=HeE6CuE01bM"
youtube: "https://www.youtube.com/watch?v=HeE6CuE01bM"
duration_min: 11
hosts: ["Benji"]
guests: []
description: "Benji runs MBZUAI's open 29B PAN 2 world model in ComfyUI and argues its strength is plausible physics after an action, which suits robotics before creative video."
tags: ["world-models", "ai-video", "comfyui", "open-weights", "physics-simulation"]
source_transcript: "benji-ai-playground/episodes/2026/11/2026-11-19-pan2-a-local-world-video-model-know-about-physics-try-it-in-comfyui.md"
draft: false
---

## Thesis

Benji presents PAN 2 as a simulator first and a video generator second: given a starting frame and an action in words, it renders what happens next. He builds a native ComfyUI workflow for it, shows that its structured JSON prompts are the main hurdle, and concludes that for now the model fits robotics motion prediction better than creative work.

## Key points

- **What the model is.** Benji describes PAN 2 as a 29-billion-parameter model from the Institute of Foundation Models at MBZUAI, released on November 10 under Apache 2.0, with one checkpoint for text-to-video and image-to-video, up to 20 seconds at 704 by 1,248 and 24 frames a second.
- **How it works and its limits.** A frozen language model rewrites the request as a timed caption, the diffusion transformer fills in detail and a VAE decodes it. Benji notes it handles coarse actions but not finger-level dexterity, and cites the team's own tests in which roughly two in three multi-step plans contain a step the model never carries out.
- **Cost of running it.** He reports the int8 build at 26.7 GB and about 15.2 seconds per step on a 5090 for a 241-frame clip, roughly 13 minutes for 10 seconds of video. ComfyUI merged native support on November 15; the text encoder is Qwen 3.5 9B and the VAE is the Wan 2.2 VAE.
- **Prompt writer node.** Because PAN 2 needs JSON captions, Benji built a ComfyUI PromptWriter custom node around the official rewriter system prompt. It produces positive and negative prompts from plain English and can caption a first frame with vision.
- **Physics demos.** At low settings (25 steps, 0.4 megapixels) he points to tyre marks persisting in grass, a cat knocking a glass off a table, and a car that correctly drives forward in the scene, a test he says Wan 2.1 and 2.2 sometimes get backwards.

## Quotes

> "This one is a simulator first and a video generator second, and you can see it in how it takes instructions." — Benji

> "I think this could be more suitable for robotics usage where you use it to predict the upcoming motions" — Benji
