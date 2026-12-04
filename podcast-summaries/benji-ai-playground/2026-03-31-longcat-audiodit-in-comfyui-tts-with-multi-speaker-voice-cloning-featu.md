---
title: "LongCat AudioDiT in ComfyUI - TTS With Multi-Speaker Voice Cloning Features"
date: 2026-03-31
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=eglZrI5EaYk"
youtube: "https://www.youtube.com/watch?v=eglZrI5EaYk"
duration_min: 16
hosts: ["Benji"]
guests: []
description: "Benji tests Meituan's LongCat-AudioDiT in ComfyUI and finds its zero-shot voice cloning and multi-speaker dialogue fast and convincing, apart from rough gaps between speakers."
tags: ["text-to-speech", "voice-cloning", "comfyui", "diffusion-models", "open-source-models"]
source_transcript: "benji-ai-playground/episodes/2026/03/2026-03-31-longcat-audiodit-in-comfyui-tts-with-multi-speaker-voice-cloning-featu.md"
draft: false
---

## Thesis

Benji presents LongCat-AudioDiT, Meituan's open-source diffusion-based text-to-speech model, as a local alternative to mainstream TTS tools whose cloned voices often sound robotic. After installing the ComfyUI custom nodes and running single-voice, cloned-voice and multi-speaker workflows, he concludes it is fast and accurate enough that it might become his go-to tool for story narration.

## Key points

- **No intermediate spectrogram.** Benji explains that the model works directly in the waveform latent space instead of going through mel spectrograms, which he says removes compounding errors and gives cleaner audio and more natural prosody.
- **Benchmarks and hardware.** He cites a speaker-similarity score of 0.818 on the Chinese Seed benchmark against 0.809 for Seed-TTS, and an English word error rate of 1.50%. The 1B model needs about 6-8 GB of VRAM; for the 3.5B model he uses the BF16 build (about 7-8 GB on disk, roughly 10 GB of VRAM), with an FP8 version at 8-12 GB.
- **Cloning workflow.** Reference audio is loudness-normalised and transcribed with Whisper; the reference text improves pronunciation. Benji recommends trimming references to about 8-10 seconds, since longer clips can give inconsistent results, and says the tiny Whisper model is enough.
- **Multi-speaker dialogue.** Lines are tagged with square-bracket speaker labels, and the node supports up to 10 speakers. A one-minute, two-person conversation finished while he was still talking, using plain SDPA attention.
- **Rough edges.** Benji hears small gaps and abrupt cuts between speakers and suggests lengthening the pause after each speaker beyond half a second.

## Quotes

> "Unlike traditional TTS systems that convert text to mel spectrograms first, and then decode those into audio, LongCatAudioDiT operates directly in the waveform latent space, no intermediate representation." — Benji

> "It's not perfect yet in these custom nodes, but we can improve it by adjusting the pause duration after each speaker." — Benji
