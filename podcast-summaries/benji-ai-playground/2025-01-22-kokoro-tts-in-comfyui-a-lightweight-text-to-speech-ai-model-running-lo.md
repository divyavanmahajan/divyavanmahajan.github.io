---
title: "Kokoro TTS in ComfyUI - A Lightweight Text To Speech AI Model Running Locally"
date: 2025-01-22
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=VokxyQJw8NM"
youtube: "https://www.youtube.com/watch?v=VokxyQJw8NM"
duration_min: 11
hosts: ["Benji"]
guests: []
description: "Benji demonstrates his ComfyUI custom nodes for Kokoro TTS, a small local text-to-speech model he pairs with LatentSync for lip-synced AI video, while calling it no rival to ElevenLabs."
tags: ["text-to-speech", "comfyui", "kokoro-tts", "lip-sync", "local-ai"]
source_transcript: "benji-ai-playground/episodes/2025/01/2025-01-22-kokoro-tts-in-comfyui-a-lightweight-text-to-speech-ai-model-running-lo.md"
draft: false
---

## Thesis

Benji has built his own ComfyUI custom nodes for the Kokoro text-to-speech model, based on an earlier Kokoro nodes project. He shows that the model runs quickly on a local machine and fits into AI video workflows. He presents it as a private, lightweight alternative to cloud voice services rather than a match for them.

## Key points

- **Model file management.** Benji's main change from the base project is where the models live. The two model files from Hugging Face go in a dedicated folder under ComfyUI's models directory instead of inside the custom node folder. He says that is easier to manage with around 100 custom nodes installed.
- **Installation.** The node, named ComfyUI-KokoroTTS, installs from the ComfyUI Manager. Users of the Windows portable build must run the requirements.txt install with the embedded Python.
- **Lip-sync workflow.** One of two bundled example workflows feeds Kokoro audio into LatentSync to lip-sync a character clip that Benji generated earlier with Nvidia Cosmos. He turns the text box into an input so that several text strings can be combined, and notes that you need enough image frames to cover the audio length.
- **Long-form text.** Benji reports that the model turned an LLM-written comedy monologue into about a minute of audio in roughly 12 seconds. He suggests splitting long text, because the maximum length depends on available VRAM.
- **Limits.** For now there are only the stock voices. Benji hopes for a training pipeline that would add other languages and voices. He calls the roughly 300 MB model a private local option that could also let AI agents report workflow status out loud.

## Quotes

> "hopefully coko TTS will release a training pipeline that allows developers to create other languages and voices based on their framework" — Benji

> "it's not going to you know win or be better than 11 Labs because it's such a small AI model just around 300 megabytes" — Benji
