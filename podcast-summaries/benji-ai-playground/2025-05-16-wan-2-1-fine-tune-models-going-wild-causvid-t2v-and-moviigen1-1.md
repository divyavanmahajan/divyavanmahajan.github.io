---
title: "Wan 2.1 Fine Tune Models going wild! CausVid t2v And MoviiGen1.1"
date: 2025-05-16
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=zO52xUBJlP0"
youtube: "https://www.youtube.com/watch?v=zO52xUBJlP0"
duration_min: 18
hosts: ["Benji"]
guests: []
description: "Benji tests two Wan 2.1 fine-tunes in ComfyUI: CausVid trades quality for fast, longer autoregressive clips, while MoviiGen 1.1 targets cinematic 720p/1080p quality."
tags: ["ai-video-generation", "wan-2-1", "comfyui", "fine-tuning", "open-weights-models"]
source_transcript: "benji-ai-playground/episodes/2025/05/2025-05-16-wan-2-1-fine-tune-models-going-wild-causvid-t2v-and-moviigen1-1.md"
draft: false
---

## Thesis

Benji compares two community fine-tunes of the Wan 2.1 video model, running both locally in ComfyUI. CausVid is built for speed and longer clips through autoregressive, few-step generation. MoviiGen 1.1 aims for cinematic quality at higher resolutions. His view is that the two models serve different needs, and that Wan 2.1 is starting to collect specialised fine-tunes the way Stable Diffusion did.

## Key points

- **How CausVid works.** Benji explains that CausVid builds on the Wan 2.1 text-to-video 14B model. A "teacher" model guides a "student" to generate frames step by step, which allows three-step 5-second and long-video generation.
- **Long clips, little motion.** In his tests CausVid ran a 21-second clip and a 10-second paper-plane morph (about two minutes at 20 steps) on his own GPU. He found that clips longer than about 5 seconds barely move and start to feel like a loop.
- **LoRA or dedicated model.** CausVid is available as LoRAs for the 1.3B and 14B Wan text-to-video models, and Benji warns against mixing up the sizes. There is also a dedicated FP8 diffusion model. With the 1.3B LoRA, 20 steps looked pixelated, so he used 30 steps (about 3 minutes 15 seconds) and suggests the 14B model for better quality.
- **MoviiGen 1.1 for cinematic output.** Benji describes MoviiGen as a 14B Wan 2.1 fine-tune focused on aesthetics, clarity and coherence, with 720p and 1080p output. He ran the FP8 weights at 81 frames and 1280x720 without TeaCache, so generation was slow.
- **Results.** His sci-fi, underwater, garden and motorcycle-race tests looked cinematic, with little morphing. He compares the fast-action handling to commercial video generators.

## Quotes

> "It's basically like a student learning from a teacher." — Benji

> "we're having more and more fine-tuned models for different AI purposes, just like what we saw before in stable diffusion" — Benji
