---
title: "HeartMula Music AI Model In ComfyUI - The Next Level AI Music And It's Fun!"
date: 2026-01-19
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=F9LFAeUbBIs"
youtube: "https://www.youtube.com/watch?v=F9LFAeUbBIs"
duration_min: 17
hosts: ["Benji"]
guests: []
description: "Benji wraps the open-source HeartMuLa music model in his own minimalist ComfyUI custom nodes for full-length song generation and audio transcription, and finds it more expressive than other open models."
tags: ["ai-music", "comfyui", "open-source-models", "speech-to-text", "generative-audio"]
source_transcript: "benji-ai-playground/episodes/2026/01/2026-01-19-heartmula-music-ai-model-in-comfyui-the-next-level-ai-music-and-its-fu.md"
draft: false
---

## Thesis

Benji presents HeartMuLa, an open-source family of music foundation models released in January 2026, and the ComfyUI custom node pack he wrote for it. His view is that it produces full-length, expressive songs from lyrics and style tags locally, and that its bundled transcriber is a useful add-on for lip-sync and subtitle work in video pipelines. The main friction, he says, is downloading the several model components.

## Key points

- **What the model is.** Benji describes a 3-billion-parameter LLM backbone that turns lyrics plus comma-separated style tags into songs, with HeartCodec handling audio encoding and decoding at 12.5 Hz, HeartTranscriptor for lyrics recognition and HeartCLAP for audio-text understanding.
- **Two minimalist nodes.** His node pack splits into music generation and lyrics transcription, with logic pushed into the back end so the front end stays simple. Installation is a git clone into the custom nodes folder plus a pip install of requirements; two example workflows ship with it.
- **Song length.** Benji says the model can generate up to 6 minutes; his node defaults to 240,000 ms, and his test produced a 2 minute 35 second song about running a 70-billion-parameter model on an old GPU.
- **Expressiveness.** Bracketed lyrics produced a spoken, talking-style vocal effect. He rates it above other open-source audio tools such as Stable Audio for expressiveness.
- **Transcription quality.** On sung audio it mostly matched the lyrics but missed high-pitched passages and spelled "VRAM" phonetically. On a spoken 30-second clip it was accurate, and it swapped cleanly into an existing VoxCPM TTS workflow, which he uses for LTX lip-sync prompts.
- **Model downloads.** Users need four Hugging Face repositories (base files and tokenizer, the 3B model, HeartCodec, HeartTranscriptor) in a heartmula models subfolder, ideally via the hf download CLI. The 7B model was not public as of January 2026.

## Quotes

> "I've tried Stepfun Adios S or other open- source tools like stable audio, but none of them can produce this level of expressiveness even though they're also open- source." — Benji

> "Actually, I shouldn't call it a lyrics transcriptor. It should be called an audio transcriptor" — Benji
