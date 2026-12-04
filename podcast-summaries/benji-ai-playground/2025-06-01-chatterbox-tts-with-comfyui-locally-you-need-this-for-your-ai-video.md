---
title: "Chatterbox TTS With ComfyUI Locally - You Need This For Your AI Video!"
date: 2025-06-01
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=AquKkveqSvA"
youtube: "https://www.youtube.com/watch?v=AquKkveqSvA"
duration_min: 13
hosts: ["Benji"]
guests: []
description: "Benji tests Resemble AI's open Chatterbox zero-shot TTS model locally in ComfyUI, finding its exaggeration control produces expressive voice cloning that he rates alongside ElevenLabs."
tags: ["text-to-speech", "voice-cloning", "comfyui", "open-source-models", "lip-sync"]
source_transcript: "benji-ai-playground/episodes/2025/06/2025-06-01-chatterbox-tts-with-comfyui-locally-you-need-this-for-your-ai-video.md"
draft: false
---

## Thesis

Benji argues that Chatterbox, an open zero-shot text-to-speech model from Resemble AI, is a clear step up from other open-source TTS models and can run locally in ComfyUI, even on a CPU. Its distinctive "exaggeration" setting gives more expressive, human-sounding output, and he shows it slotting into an AI video lip-sync workflow.

## Key points

- **Zero-shot cloning.** Benji explains that 10 to 20 seconds of clean reference audio is enough to clone a voice without training, and the model weights are small enough to download and run locally.
- **Exaggeration, CFG and temperature.** Exaggeration and CFG both default to 0.5; exaggeration goes up to 2, and Benji hears more emotion once it is pushed to around 0.8. Higher temperature adds extras such as breaths or pauses beyond the input text.
- **ElevenLabs comparison.** Benji plays the side-by-side samples from the project page, where the company claims Chatterbox outperforms ElevenLabs, and judges the Chatterbox clips more expressive and dynamic, while noting he finds ElevenLabs' own models solid.
- **ComfyUI install.** The ComfyUI_Fill-ChatterBox custom node pack is installed by git clone into the custom nodes folder, installing its requirements inside the ComfyUI virtual environment, then a separate pip install of the Chatterbox TTS package to avoid PyTorch conflicts. The model downloads from Hugging Face on first run.
- **Two nodes.** Chatterbox TTS handles text-to-speech with cloning; Chatterbox VC does voice conversion, putting a target voice onto existing audio, which Benji says generates in about a second.
- **Lip-sync workflow.** Benji feeds a 33-second Chatterbox clip into a Fantasy Talking workflow on the Wan 2.1 14B image-to-video model; with CausVid and block swap the lip-synced video took 2 minutes 52 seconds, versus his earlier estimate of about 10 minutes for 5 seconds.

## Quotes

> "Once you input about 10 to 20 seconds of audio for referencing, you can use that to do very fast voice cloning without training the model to use that voice." — Benji

> "This is a very unique setting parameter in this AI model which you don't often see in other open- source texttospech models." — Benji
