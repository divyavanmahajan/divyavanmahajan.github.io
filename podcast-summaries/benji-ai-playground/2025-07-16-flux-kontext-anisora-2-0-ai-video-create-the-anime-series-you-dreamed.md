---
title: "Flux Kontext + AniSora 2.0 AI Video - Create the Anime Series You Dreamed of as a Kid"
date: 2025-07-16
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=yMAcyQLLsQI"
youtube: "https://www.youtube.com/watch?v=yMAcyQLLsQI"
duration_min: 15
hosts: ["Benji"]
guests: []
description: "Benji tests Bilibili's open-source AniSora 2.0, a Wan 2.1 fine-tune for anime video, paired with Flux Kontext in ComfyUI, and finds it fast and usable but weak on prompt adherence."
tags: ["ai-video", "comfyui", "anime", "open-source-models", "image-to-video"]
source_transcript: "benji-ai-playground/episodes/2025/07/2025-07-16-flux-kontext-anisora-2-0-ai-video-create-the-anime-series-you-dreamed.md"
draft: false
---

## Thesis

Benji walks through AniSora 2.0, an anime-focused video model from Bilibili (B Station) that fine-tunes Wan 2.1 14B on the platform's own anime and manga data. Combined with Flux Kontext to turn any image into 2D anime style, it runs in ComfyUI as a quick image-to-video pipeline. His verdict is that it does the job for anime creators, though the speed claims need context and prompt adherence is inconsistent.

## Key points

- **Lineage and licence.** Benji explains that AniSora 1.0 was built on CogVideoX 5B, while version 2 uses Wan 2.1 14B. Version 2 was released on 11 July under Apache 2.0, and a version 3 preview with more motion is in progress.
- **Speed claims.** Bilibili's demo claims 8 seconds for a 5-second clip. Benji points out that this is at 360p and calls it something of a gimmick. His own first run took about 24 seconds, including model loading.
- **Setup.** He uses the roughly 15 GB 480p FP8 safetensors file, with GGUF Q4 and Q8 quantisations as alternatives. The existing Wan 2.1 VAE and text encoder are reused, and he warns users to pick the I2V model, not T2V.
- **Workflow.** Flux Kontext converts a photo into a 90s-style 2D anime image. That image is then animated with the native KSampler nodes or the Wan Video Wrapper, using the LightX2V CFG-distillation LoRA at four steps. Benji prefers this LoRA over CausVid so that the trained anime look is not affected.
- **Weaknesses.** In his tests, a ninja punching a sandbag ignored the prompt, and subtitle-like fake text appeared at the bottom of the frame. Benji attributes the text to subtitled training footage. Using FreeInit with three iterations improved consistency but tripled generation time.

## Quotes

> "they claim 8 seconds to generate a 5-second video, but when you look closely, this is actually at 360p resolution" — Benji

> "It happens when the training data uses video scenes that have subtitles." — Benji
