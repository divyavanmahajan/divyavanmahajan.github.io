---
title: "ComfyUI Hunyuan Custom Subject Video Customization - AI Model Reference To Video Generation"
date: 2025-05-13
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=4MwxgtZztOU"
youtube: "https://www.youtube.com/watch?v=4MwxgtZztOU"
duration_min: 15
hosts: ["Benji"]
guests: []
description: "Benji tests Tencent's HunyuanCustom reference-to-video model in ComfyUI and finds it keeps subjects consistent but copies too much of the reference image unless you prepare it."
tags: ["ai-video-generation", "hunyuan", "comfyui", "reference-to-video", "subject-consistency"]
source_transcript: "benji-ai-playground/episodes/2025/05/2025-05-13-comfyui-hunyuan-custom-subject-video-customization-ai-model-reference.md"
draft: false
---

## Thesis

Benji walks through HunyuanCustom, a reference-to-video model that places a subject from an input image into new scenes described by a text prompt. He runs the single-subject FP8 release locally in ComfyUI. His conclusion is that subject consistency is strong, but the model leans so heavily on the reference image that you need to remove the background and avoid strong poses to get the scene you want.

## Key points

- **How it works.** According to Benji, HunyuanCustom uses a LLaVA-Llama 3 multimodal model to caption the reference image. This links the subject named in the prompt to the image before it is placed into the video latent. Masking and audio-driven generation are also part of the design.
- **Planned features.** The project demos show single-subject, multi-subject (including virtual try-on), video-driven and audio-driven customisation. Benji sees product swaps, such as replacing a backpack in existing footage, as a way for brands to cut advertising production costs.
- **Only partly released.** As of May 2025, only single-subject inference was available. Benji notes that the full model needs 80 GB of VRAM. The FP8 version needs at least 24 GB for 720p at 129 frames and is slow.
- **ComfyUI setup.** He uses Kijai's updated HunyuanVideoWrapper nodes with FP8 scaled or quantised weights. The reference image is resized and padded with white to the supported dimensions, and he tested with 49 frames. SDPA attention works if torch compile is disconnected.
- **Over-referencing.** A simple beach prompt only added sand to the original city street. Removing the background fixed this. Combining two images into one allowed a workaround for multiple subjects, but a tilted head in a fashion-model reference carried over into the video.

## Quotes

> "this could be a gamecher for online advertisements, especially for lifestyle products." — Benji

> "It seems like there's a battle between companies in the AI video model space." — Benji
