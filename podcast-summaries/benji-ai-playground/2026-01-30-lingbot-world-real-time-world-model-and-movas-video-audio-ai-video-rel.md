---
title: "Lingbot-World Real-Time World Model and MOVA's Video-Audio AI Video Release"
date: 2026-01-30
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=lMSaWNhJR6Q"
youtube: "https://www.youtube.com/watch?v=lMSaWNhJR6Q"
duration_min: 9
hosts: ["Benji"]
guests: []
description: "Benji previews two open models built on Wan: Lingbot-World, a keyboard-controlled real-time world model, and MOVA, which generates video with synchronised audio."
tags: ["world-models", "video-generation", "audio-video-generation", "open-source-models", "wan"]
source_transcript: "benji-ai-playground/episodes/2026/01/2026-01-30-lingbot-world-real-time-world-model-and-movas-video-audio-ai-video-rel.md"
draft: false
---

## Thesis

Benji covers two new fine-tuned video models that are not yet available as ComfyUI nodes. He skips the command-line inference and focuses on what their demos show. He argues that both show Wan 2.x becoming a foundation that developers and researchers build on, and that interactive world simulation is where many new models are heading.

## Key points

- **Lingbot-World controls.** Benji describes Lingbot-World as an open-world model that works like a video game: WASD keys move through the scene and JKLI keys move the camera. Based on the project's demo page, he cites about one second of latency for frames generated in real time.
- **Long context.** Lingbot-World supports a context window of up to one minute, and it can also generate without control input. Benji points to a 55-second side-by-side comparison in which Lingbot-World keeps shadows and detail consistent. He says Genie 3's colours start to shift around the 40-second mark.
- **Built on Wan 2.2.** The weights (about 160 GB) are Apache 2.0 licensed and use high-noise and low-noise models. Benji takes this as a sign of their Wan 2.2 base and notes that many open-source projects and research papers now build on Wan 2.2.
- **MOVA.** Benji says MOSS Video and Audio (MOVA) generates video and synchronised audio from an image or text, like LTX-2. He argues LTX-2 is a fairer benchmark comparison than Wan 2.1, which has no native audio. It launched the day before the video, with inference code on GitHub, trained at 360p and 720p.
- **Quality and hardware.** In Benji's view, some MOVA demo shots look like Wan 2.1-level quality, and lip-sync ranges from unnatural (a Stephen Hawking clip) to convincing (a man speaking Chinese). The full model is said to run on the modified 48 GB RTX 4090, and Benji expects quantised FP8 or FP4 versions to fit smaller GPUs.

## Quotes

> "I've noticed a lot of new models are heading toward this simulated world video direction." — Benji

> "the video quality isn't super high in some scenes, even in these cherrypicked demo videos." — Benji
