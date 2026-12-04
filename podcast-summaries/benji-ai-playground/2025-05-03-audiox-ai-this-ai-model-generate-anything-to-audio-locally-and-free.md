---
title: "AudioX AI - This AI Model Generate Anything-to-Audio Locally And Free!"
date: 2025-05-03
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=u9p-NceZzmI"
youtube: "https://www.youtube.com/watch?v=u9p-NceZzmI"
duration_min: 15
hosts: ["Benji"]
guests: []
description: "Benji tests HKUST's AudioX, a diffusion transformer that turns text, video or images into sound effects and music, and argues it beats MMAudio on prompt control for AI video soundtracks."
tags: ["audio-generation", "video-to-audio", "text-to-music", "local-ai", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/05/2025-05-03-audiox-ai-this-ai-model-generate-anything-to-audio-locally-and-free.md"
draft: false
---

## Thesis

Benji presents AudioX, an anything-to-audio diffusion transformer from HKUST. It generates background sound, sound effects or music from a text prompt, a video or an image, and it runs locally for free. His argument is that it removes much of the manual sound-design work after generating AI video clips. He says its text prompting gives more control than MMAudio, and he walks through both the Hugging Face demo and a local Windows install.

## Key points

- **Simple prompts.** Benji notes that the official text-to-audio examples use short prompts such as ocean waves crashing, not paragraphs. Text-to-music handles basic instruments, and he singles out a sad violin soundtrack as capturing the feel well.
- **Video-to-music.** AudioX reads the visual mood of a clip and generates about 10 seconds of matching background music. Benji found the sound quality "really nice".
- **Versus MMAudio.** He says MMAudio also matches audio to video. However, AudioX adds prompt adherence and explicit choices between background sound, background music, or text and image input.
- **Own tests.** Benji uses the Hugging Face demo on his own Wan 2.1 clips with default settings. Tests include motorbike and car engines that follow acceleration across cuts, horse riding in a windy desert, a "mystery, dark, and cinematic" score, and footsteps in urban rain. He says the outputs largely matched his prompts.
- **Local install.** The setup clones the GitHub repo, creates a Python 3.8 conda environment, installs PyTorch, torchaudio and xformers with CUDA 12.4, and pip-installs the project. It then adds ffmpeg and libsndfile and launches run_gradio.py. The model weights and config JSON must be downloaded by hand into a model subfolder.
- **Workflow tip.** Benji says that instead of uploading clips you can paste a local video file path, so files are not duplicated into the project folder.

## Quotes

> "MM Audio doesn't have the same level of prompt adherence that lets you input text prompts for whether it's background sound or background music for the video." — Benji

> "Audio X lets you generate unlimited sound effects, music, and all the background music for your video content." — Benji
