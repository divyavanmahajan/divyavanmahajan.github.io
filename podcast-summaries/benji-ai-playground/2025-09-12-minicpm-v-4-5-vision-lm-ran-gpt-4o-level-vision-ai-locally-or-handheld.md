---
title: "MiniCPM-V 4.5 Vision LM - Ran GPT-4o-Level Vision AI Locally Or Handheld"
date: 2025-09-12
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=oSqj9DuXK5I"
youtube: "https://www.youtube.com/watch?v=oSqj9DuXK5I"
duration_min: 12
hosts: ["Benji"]
guests: []
description: "Benji runs the 8B MiniCPM-V 4.5 vision-language model locally in ComfyUI and uses its video captions as prompts for text-to-video generation."
tags: ["vision-language-models", "local-ai", "comfyui", "video-captioning", "text-to-video"]
source_transcript: "benji-ai-playground/episodes/2025/09/2025-09-12-minicpm-v-4-5-vision-lm-ran-gpt-4o-level-vision-ai-locally-or-handheld.md"
draft: false
---

## Thesis

Benji presents MiniCPM-V 4.5 from OpenBMB as a small, open vision-language model that runs offline. He shows how to install it in ComfyUI and argues that its frame-by-frame video understanding is useful for AI filmmakers. They can caption reference clips and reuse those captions as text-to-video prompts.

## Key points

- **Small model, big claims.** Benji says the model has only 8 billion parameters, compared with 72 billion for Qwen 2.5 VL. He says it beats GPT-4o and Gemini 2.0 Pro on benchmarks such as OCRBench and OmniDocBench. It is built on Qwen 3 and SigLIP, supports more than 30 languages and has fast and deep thinking modes.
- **3D resampler for video.** By Benji's account, the model compresses six frames into 64 tokens, which lets it process up to 10 frames per second on a local device. He notes int4, GGUF and AWQ quantized versions, an iOS app, and free commercial use after a registration form.
- **Installation gotcha.** The ComfyUI-MiniCPM custom node needs a git clone, a pip install of its requirements, and then llama.cpp-install.py. Benji points out that this script sits in a llama.cpp-install subfolder, not the main folder as the instructions imply.
- **Preset prompts.** The advanced node exposes temperature, top-p, top-k and memory settings. Benji found the video description and analyze presets gave the richest breakdowns. On a 741-frame street clip, the identify preset described the subject, gear and background and gave an accurate duration. The first run took about 4 minutes because of the model download.
- **Captions as prompts.** Benji asked for a dialogue-style summary every 5 seconds of a boxing clip, then fed the text into Wan 2.2 text-to-video with the LightX2V LoRA. He says this works for simple motion like walking. For fight scenes he recommends ControlNet with Wan 2.1 VACE.

## Quotes

> "Instead of turning every video frame into thousands of tokens, which would choke any local device, it squishes six frames down to just 64 tokens." — Benji

> "if you're doing fight scenes, you should definitely use ControlNet." — Benji
