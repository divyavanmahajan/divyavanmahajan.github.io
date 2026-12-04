---
title: "Qwen 3 TTS in ComfyUI – Local AI That Handles Long Dialogs with Emotion, Accent & Multi-Language"
date: 2026-01-25
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=AR6JcdzbeW0"
youtube: "https://www.youtube.com/watch?v=AR6JcdzbeW0"
duration_min: 31
hosts: ["Benji"]
guests: []
description: "Benji shows that Qwen3-TTS, a small open-source text-to-speech model, runs locally in ComfyUI and can design, clone and voice multi-character, multilingual dialogue with convincing emotion."
tags: ["text-to-speech", "comfyui", "qwen", "voice-cloning", "local-ai"]
source_transcript: "benji-ai-playground/episodes/2026/01/2026-01-25-qwen-3-tts-in-comfyui-local-ai-that-handles-long-dialogs-with-emotion.md"
draft: false
---

## Thesis

Benji argues that Qwen3-TTS from the Qwen team brings studio-style voice generation to a consumer PC. Running it through the ComfyUI-Qwen-TTS custom nodes, he designs character voices from text prompts, mixes languages within one voice and builds a multi-character dialogue. His view is that the voice design, cloning and dialogue models are most useful when used together.

## Key points

- **Claimed specs.** Benji cites about 97 ms latency, 10 languages, nine pre-built voices, cloning from a 3-second sample via a 12 Hz tokenizer, and word error rates under 0.8% in Chinese and 1.24% in English. He says the 0.6B model needs about 2 GB of VRAM and the 1.7B model about 8 GB.
- **Install tips.** He recommends pre-downloading model weights into a models/qwen-tts folder with the Hugging Face downloader, because auto-download at runtime can time out. Voice design and the tokenizer are easy to miss, though the nodes did fetch them on first run.
- **SoX error.** On Windows with a virtual environment, he says installing requirements.txt with pip may not install SoX properly, so it has to be installed inside the environment itself.
- **Voice design by backstory.** Benji writes detailed character descriptions, such as a 72-year-old retired British theatre actor or a Spanish speaker with rolled Rs. He says these prompts were generated with Qwen Max.
- **Code-switching.** A 63-year-old Shanghai nurse speaking Chinese, Japanese, Russian and Korean kept one consistent voice. Benji, who understands some Japanese, says she sounded non-native, which was the intended effect.
- **Role bank and dialogue.** Three voice-design characters feed a role bank. The dialogue node then generates each line separately and merges the clips into one file, with a choice of the 0.6B or 1.7B model. Benji plans to combine this with LTX, Wan 2.2 and InfiniteTalk for lip-synced video.

## Quotes

> "for a 1.7 billion parameter open-source text to speech model, this quality is absolutely unreasonable in the best way possible." — Benji

> "These models aren't standalone tools. They're parts of a collaborative AI voice ecosystem." — Benji
