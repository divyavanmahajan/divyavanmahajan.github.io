---
title: "Fish Speech S2 Pro - SOTA TTS: I Modded It to Run Long-Form Audio Locally"
date: 2026-03-17
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=ST6vKFDJ9NU"
youtube: "https://www.youtube.com/watch?v=ST6vKFDJ9NU"
duration_min: 21
hosts: ["Benji"]
guests: []
description: "Benji forks Fish Audio's open-source S2 Pro text-to-speech model to add chunked long-form generation and local Whisper transcription, and finds its accent-faithful voice cloning strong."
tags: ["text-to-speech", "voice-cloning", "open-source-models", "local-ai", "whisper"]
source_transcript: "benji-ai-playground/episodes/2026/03/2026-03-17-fish-speech-s2-pro-sota-tts-i-modded-it-to-run-long-form-audio-locally.md"
draft: false
---

## Thesis

Benji argues that Fish Audio's open-source FishSpeech S2 Pro is a strong text-to-speech model, especially for cloning a voice from a short sample, accent included. The official web UI only handles about a paragraph at a time, though. His fork adds chunk-by-chunk generation and fully local Whisper transcription so that it can produce long-form audio on a local machine.

## Key points

- **The model.** Benji cites the Hugging Face page: S2 Pro was trained on more than 10 million hours of audio in over 80 languages and uses a dual autoregressive architecture. He says that lets it add emotion and pitch variation instead of sounding flat. The files are around 11 GB, and the model was at the top of Hugging Face's trending list.
- **Why he modified it.** The official web UI handles one or two sentences, or at most a paragraph. The Hugging Face Space pulls Whisper models online. Benji's fork adds a "web UI v2" that runs everything locally and that he says can take texts of 3,000-5,000 words.
- **Installation.** He uses a conda environment and a CUDA 12.8 pip install, plus an extra requirements file for the OpenAI Whisper library and Gradio. Model weights come from the Hugging Face CLI. He puts GPU inference at about 24 GB of VRAM and suggests the CPU install for low-VRAM machines.
- **Voice cloning demo.** Benji transcribes a short reference clip with Whisper small and then generates a scripted product announcement with emotion tags. He finds that it reproduces the speaker's distinctive accent, which he says many open-source TTS models still struggle with.
- **Long-form chunks.** The v2 UI shows a word count and splits text into chunks (200 words by default, adjustable to 100). His roughly 1,000-word script ran as seven chunks and produced about five minutes of audio. He notes that it would sound less rushed with pause tags between paragraphs.
- **Tuning options.** The model runs in BF16 by default. Benji points to command-line arguments for picking the device, using half precision (FP16) on GPUs with less VRAM, and enabling torch compile for faster generation.

## Quotes

> "Many other open-source text-to-speech models still struggle with accurately replicating voice accents during voice cloning." — Benji

> "the web UI tends to only handle one or two sentences of text-to-speech at a time. That's just not practical for me" — Benji
