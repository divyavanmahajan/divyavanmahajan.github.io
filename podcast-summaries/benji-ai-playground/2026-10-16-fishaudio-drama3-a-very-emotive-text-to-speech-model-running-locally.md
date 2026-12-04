---
title: "FishAudio Drama3 - A VERY Emotive Text To Speech Model! Running Locally"
date: 2026-10-16
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=4kN2ACxJ8AY"
youtube: "https://www.youtube.com/watch?v=4kN2ACxJ8AY"
duration_min: 15
hosts: ["Benji"]
guests: []
description: "Benji runs Fish Audio's 35B open-weight Drama 3 TTS locally in ComfyUI, cloning reusable character voices and directing multi-speaker dialogue with emotion tags."
tags: ["text-to-speech", "voice-cloning", "comfyui", "local-ai", "open-weights"]
source_transcript: "benji-ai-playground/episodes/2026/10/2026-10-16-fishaudio-drama3-a-very-emotive-text-to-speech-model-running-locally.md"
draft: false
---

## Thesis

Benji argues that Fish Audio's Drama 3 is built to perform speech rather than just read it. Inline emotion cues, up to 16 speakers in one script and voice cloning from a few seconds of audio make it suited to drama and character dialogue. He shows that a new community ComfyUI node pack lets the large model run on a consumer GPU and makes cloned voices reusable.

## Key points

- **What Drama 3 is.** Benji describes a 35-billion-parameter open-weight model. Cues such as sighs, laughs and whispers go directly into the text. You can also redirect a take with a note like "softer and warmer," and the next take follows it.
- **Files and setup.** The pipeline needs the Drama 3 model, a codec of about 1.5 GB and Qwen3-ASR for transcription. Weights come from the Drama-3-ComfyUI Hugging Face repo, and Qwen3-ASR goes in a manually created ASR folder. Benji picks the INT8 experts BF16 build and the 1.7B ASR model, and he says the 0.6B and 1.7B ASR models sound about the same.
- **Experts in RAM.** The download is about 38 GB. Benji says the node pack's option to stream mixture-of-experts weights from system RAM is what makes the model usable on low-VRAM PCs.
- **Reusable voices.** The Save Drama Voice node stores an encoded voice as a small safetensors file, which Benji compares to a LoRA. After that, Load Drama Voice skips the ASR and encoding steps and saves memory. His test voices keep their source accents, including one Australian male voice.
- **Multi-speaker scripts and a bug.** Benji uses Fish Audio's speaker-number format for a two-person argument. The first run skipped lines, and he traced the problem to ellipses at the start of a line. Removing them fixed it.
- **Animation.** He splits the roughly 55-second dialogue into clips of about 14 seconds and animates both characters with MiniMax H3.

## Quotes

> "Speech shouldn't just be read, it should be performed." — Benji

> "It can replicate the accent of that character, how she speaks, and the sound is really close to the original source audio." — Benji
