---
title: "Qwen3 ASR vs VibeVoice ASR – Who’s the AI Transcription King?"
date: 2026-02-01
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=ZXzuMx-iv1M"
youtube: "https://www.youtube.com/watch?v=ZXzuMx-iv1M"
duration_min: 17
hosts: ["Benji"]
guests: []
description: "Benji compares Qwen3-ASR, Microsoft's VibeVoice-ASR and Whisper in ComfyUI and finds the 1.7B Qwen3 model more accurate and more precisely timestamped than the 7B VibeVoice model."
tags: ["speech-recognition", "comfyui", "open-source-models", "transcription", "subtitles"]
source_transcript: "benji-ai-playground/episodes/2026/02/2026-02-01-qwen3-asr-vs-vibevoice-asr-whos-the-ai-transcription-king.md"
draft: false
---

## Thesis

Benji installs custom ComfyUI nodes for Qwen3-ASR and Microsoft's VibeVoice-ASR, then runs both, along with OpenAI's Whisper, on old song footage. He concludes that Qwen3-ASR is the more usable choice for subtitle and voice-editing work. He says its word-level timestamps and more accurate lyrics beat a model about four times its size.

## Key points

- **Qwen3-ASR claims.** Benji relays Qwen's claims: 52 languages and dialects (30 global plus 22 Chinese accents), robustness to noise, children's and elderly speech, and song transcription. Qwen also says the model beats Whisper Large V3, GPT-4o and Gemini on its benchmarks. There are 1.7B and 0.6B variants, built on Qwen3-Omni, with up to 20 minutes of audio per pass, under the Apache 2.0 licence.
- **ComfyUI setup.** Both models install manually with git clone and a requirements install. The Qwen3 node pack includes a loader, a single-file transcription node and a batch transcription node for many audio files.
- **Forced aligner.** Turning on timestamps in Qwen3-ASR requires the separate 0.6B forced aligner model. With it, Benji gets per-word timings such as 18.16 to 18.24 seconds, while Whisper (via the ComfyUI MTB node pack) gives only coarse segments.
- **VibeVoice-ASR.** Microsoft released this 7B model on January 21. Benji says it handles 60 minutes of audio in one pass and outputs speaker labels and timestamps in JSON. In his test, it got the first lyrics wrong and had less detailed timestamps.
- **Practical verdict.** Benji prefers Qwen3-ASR for subtitles and for timing voice-changer or voice-cloning edits. He also notes that the VibeVoice node auto-downloads into the Hugging Face cache instead of the ComfyUI models folder, which he had to fix by hand.

## Quotes

> "And maybe I can say a 7 billion size parameter model got beat by a 1.7 billion model." — Benji

> "Since you have more precise text, you don't even have to do more work. You can make it more automatic." — Benji
