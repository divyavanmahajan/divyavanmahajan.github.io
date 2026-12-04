---
title: "Zonos 0.1 Text-To-Speech Released In Hugging Face! Installation Tutorial Guide"
date: 2025-02-11
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=RTt31n93fAg"
youtube: "https://www.youtube.com/watch?v=RTt31n93fAg"
duration_min: 10
hosts: ["Benji"]
guests: []
description: "Benji installs Zyphra's open-source Zonos v0.1 text-to-speech locally with Docker and finds its emotion controls and voice cloning strong, though long passages generate unreliably."
tags: ["text-to-speech", "zonos", "voice-cloning", "docker", "open-source-ai"]
source_transcript: "benji-ai-playground/episodes/2025/02/2025-02-11-zonos-0-1-text-to-speech-released-in-hugging-face-installation-tutoria.md"
draft: false
---

## Thesis

Benji walks through running Zonos v0.1, Zyphra's open-source text-to-speech model, on a local PC via Docker. He finds it produces natural-sounding speech with adjustable emotions and clones a voice from a short sample, but says long passages often fail partway and need shorter text or regeneration.

## Key points

- **Docker setup.** Benji clones the GitHub repository and runs docker compose up, which builds an image using CUDA 12 for Nvidia GPUs and exposes a local Gradio URL. The first launch downloads the model weights; he loads both the Transformer and hybrid variants.
- **Controls.** The Gradio interface offers a language code for its multi-language support and emotion sliders such as happiness and sadness. Benji notes emotions can be varied across a paragraph, not just set once.
- **Short text works well.** A default sample generates in a few seconds. Benji points to the smooth waveform as a sign of natural tone and says the process needs only about 5 GB of VRAM.
- **Long text struggles.** A longer, mixed-emotion paragraph written by DeepSeek produced only partial output with errors at the end, so Benji recommends shorter inputs and regenerating when pauses appear.
- **Voice cloning.** Using a 14-second clip of his AI character Nancy's voice, Benji gets a clone he describes as smooth and human-like. He compares it with Kokoro TTS, which he says is limited to stock voices.

## Quotes

> "this model allows voice cloning with your own voice which is a big plus" — Benji

> "the cloning was done using just a 14-second audio sample" — Benji
