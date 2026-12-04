---
title: "ComfyUI DramaBox AI Build a Local TTS - The Best Open Source TTS in 2026?"
date: 2026-05-16
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=geCQXgFVGeI"
youtube: "https://www.youtube.com/watch?v=geCQXgFVGeI"
duration_min: 11
hosts: ["Benji"]
guests: []
description: "Benji sets up Resemble AI's DramaBox, a voice-cloning TTS model spun off from the LTX-2 audio pipeline, in ComfyUI and finds it fast, expressive and a good voice source for LTX video."
tags: ["text-to-speech", "voice-cloning", "comfyui", "ltx-video", "open-source-models"]
source_transcript: "benji-ai-playground/episodes/2026/05/2026-05-16-comfyui-dramabox-ai-build-a-local-tts-the-best-open-source-tts-in-2026.md"
draft: false
---

## Thesis

Benji argues that DramaBox, Resemble AI's new open text-to-speech model with voice cloning, is a clear step up in expression and naturalness over the open-source TTS options he has tried. Because a community member has wrapped it as a single ComfyUI node, it slots straight into local video workflows, where he uses it to voice characters in LTX-generated scenes.

## Key points

- **Built from LTX-2.** Benji explains that Resemble took the audio components of the LTX-2 pipeline (based on LTX 2.3) and trimmed them into a mostly audio-only model with extra fine-tuning, so users do not carry the full LTX model around.
- **Successor to Chatterbox.** He places DramaBox after Resemble's widely used Chatterbox, which offered convenient voice cloning, multi-language support and easy use with talking avatars.
- **Ways to run it.** The Hugging Face repo is about a 6.5 GB download with sample outputs; there is a Hugging Face space and a local Python pipeline with a Gradio interface, but Benji focuses on the community ComfyUI-DramaBox custom node.
- **Setup and hardware.** The recommended setup is 24 GB of VRAM: the model is about 6 GB, but the text encoder is Unsloth's quantized Gemma 3 12B. Installation is a git clone into custom nodes, a pip install of requirements, and three model components placed in a DramaBox models subfolder, including every split Gemma weight file and the tokenizer.
- **Testing the clone.** One node takes a voice sample and text, including emotion cues. Benji reports near-instant generation and says a female clone stayed consistent even when reading a line written for a male villain.
- **Video pipeline.** For a short two-character story (a little girl and a snow queen), he ran LTX with prompt relay and VLM-written multi-camera prompts, mapped about 15 seconds of DramaBox dialogue to frames, and used two-stage sampling to generate then upscale.

## Quotes

> "The expression, the naturalness, it's noticeably better than a lot of the open-source TTS options we've messed with before." — Benji

> "It's honestly kind of crazy how fast this is, and the quality is better than what I've been getting from some of the other options." — Benji
