---
title: "ComfyUI With Spark-TTS And Voice Clone - An Efficient LLM-Based Text-to-Speech Model"
date: 2025-03-31
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=b0w4krhcScc"
youtube: "https://www.youtube.com/watch?v=b0w4krhcScc"
duration_min: 13
hosts: ["Benji"]
guests: []
description: "Benji shows that Spark-TTS, a 0.5B-parameter LLM-based text-to-speech model, can clone a voice locally in ComfyUI, with reference transcripts and longer samples improving fidelity."
tags: ["text-to-speech", "voice-cloning", "comfyui", "local-ai", "spark-tts"]
source_transcript: "benji-ai-playground/episodes/2025/03/2025-03-31-comfyui-with-spark-tts-and-voice-clone-an-efficient-llm-based-text-to.md"
draft: false
---

## Thesis

Benji argues that Spark-TTS, a small LLM-based text-to-speech model led by Hong Kong University, is a practical way to add cloned voiceovers to ComfyUI video workflows on a local PC. He shows that cloning quality depends mostly on what you give the model: a reference clip, its transcript, and enough length.

## Key points

- **Small model, local use.** Benji notes that Spark-TTS has only 0.5 billion parameters, supports English and Chinese, and offers zero-shot voice cloning from a reference audio clip. He says it generates quickly on a local machine.
- **Installation in ComfyUI.** He installs the ComfyUI-SparkTTS custom node (from the author 1038lab / AILab) through the ComfyUI Manager, then runs `pip install -r requirements.txt` inside the node folder, in his case from a virtual environment.
- **Manual weight download.** Benji reports that the promised automatic model download did not work for him. He downloads the Hugging Face weights by hand into `models/TTS/SparkTTS/Spark-TTS-0.5B`, including the YAML config files, and skips the `src` folder of model-card images.
- **Clone vs. creator nodes.** The voice clone node mimics a reference voice; the voice creator node needs no reference and is set by gender, pitch and speed.
- **Transcripts improve fidelity.** Benji compares runs without and with the reference audio's script and finds that adding the script brings tone and speaking style noticeably closer. He suggests longer references (he uses a three-minute clip) for better accuracy.
- **Advanced controls.** The advanced voice clone node exposes pitch, speed and max tokens (he raises it from 3,000 to 5,000 for a roughly 20-second output of a Qwen 2.5-written speech), plus temperature, top-k and top-p. He says the result is still not an exact match to his voice and sees TTS as one part of larger video and lip-sync workflows.

## Quotes

> "Since this AI uses large language models for processing and pre-trained data, having the reference script text included will generate better, more stable audio output." — Benji

> "Just provide one or a few minutes of audio as a reference and you'll have your own voice clone running locally on your PC." — Benji
