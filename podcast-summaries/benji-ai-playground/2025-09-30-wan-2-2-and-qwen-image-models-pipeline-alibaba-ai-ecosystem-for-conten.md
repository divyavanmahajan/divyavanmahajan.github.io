---
title: "Wan 2.2 And Qwen Image Models Pipeline - Alibaba AI Ecosystem For Content Creation"
date: 2025-09-30
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=qMda40fB_m0"
youtube: "https://www.youtube.com/watch?v=qMda40fB_m0"
duration_min: 9
hosts: ["Benji"]
guests: []
description: "Benji chains Alibaba's open models in ComfyUI, using Qwen Image to generate, Qwen Image Edit 2509 to edit and Wan 2.2 Animate to animate, into a fully local video pipeline."
tags: ["comfyui", "wan-2-2", "qwen-image", "ai-video", "local-ai", "controlnet"]
source_transcript: "benji-ai-playground/episodes/2025/09/2025-09-30-wan-2-2-and-qwen-image-models-pipeline-alibaba-ai-ecosystem-for-conten.md"
draft: false
---

## Thesis

In this end-of-September recap video, Benji argues that Alibaba's open models, Qwen Image for generation and editing and Wan 2.2 Animate for motion, now work together as a practical ecosystem for local AI video. He demonstrates it by building an 18-second clip of a character fleeing through a post-apocalyptic street, entirely inside ComfyUI with no cloud services.

## Key points

- **Generation with ControlNet.** Benji uses the Qwen Image FP8 model with the InstantX ControlNet Union file, via the "Qwen image with InstantX Union ControlNet" template in ComfyUI. He picks a depth map rather than DWPose or OpenPose so that background shapes from the reference carry over.
- **Two-pass upscaling.** He adds a second sampler that upsamples the latent and refines it, taking the image from 720p to 1920 by 1080 with visibly cleaner textures and detail.
- **Targeted editing.** With Qwen Image Edit 2509, released about two weeks earlier, a one-line instruction adds a baseball bat to the character's hand while keeping the robotic arms, hoodie texture and torn clothing intact. Benji suggests that complaints about poor preservation may come from heavily quantized versions; the FP8 model held up in his test.
- **Animation from a reference video.** Wan 2.2 Animate takes motion from a stock clip of a woman running. The workflow extracts DWPose data and face crops, but Benji turns off the background and character-mask outputs so the generated scene is kept, which he says also saves a lot of memory. A short prompt is enough.
- **Alternatives and next steps.** Benji mentions Wan VACE Fun, also from Alibaba, as another route, animating from first and last frames or ControlNet guidance, and suggests adding an LLM for scripts. He plans monthly recaps to help beginners who feel overwhelmed by the number of model names.

## Quotes

> "It does a really good job preserving the parts of the image you don't want to change." — Benji

> "September brought some solid new AI model that actually run well locally, not just prototypes." — Benji
