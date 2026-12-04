---
title: "ComfyUI Updates Create Multi-Shot AI Video With Background Music Z-Image, Qwen , LTX2, Ace-Step 1.5"
date: 2026-02-07
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=zqHJLUzftEs"
youtube: "https://www.youtube.com/watch?v=zqHJLUzftEs"
duration_min: 16
hosts: ["Benji"]
guests: []
description: "Benji chains Ace-Step 1.5 music, Z-Image characters, Qwen Image Edit multi-angle shots and LTX2 image-to-video into one modular ComfyUI pipeline for a multi-shot music video."
tags: ["comfyui", "ai-video", "ai-music", "image-generation", "multi-model-workflows"]
source_transcript: "benji-ai-playground/episodes/2026/02/2026-02-07-comfyui-updates-create-multi-shot-ai-video-with-background-music-z-ima.md"
draft: false
---

## Thesis

Benji argues that the recent wave of open models for image, video and audio is most useful when chained together. He builds a multi-shot clip with a generated soundtrack in ComfyUI, splitting each stage into its own workflow file so ordinary hardware can cope.

## Key points

- **ComfyUI 0.12.3 update.** Benji walks through the new release, highlighting a tiled VAE decode node for audio that he says handles long Ace-Step 1.5 tracks without the memory spikes and freezes of the old decoder, plus improved Ace-Step text encoding.
- **Music first.** He generates a roughly 250-second track with the default Ace-Step 1.5 template and tries the Qwen 4B text encoder, which he says gives better audio structure than the 1.7B model. He keeps about 20 seconds as the video's background music.
- **Characters from Z-Image.** Benji uses Z-Image Base for the first pass because he finds it gives more stylistic variety, then Z-Image Turbo as a second sampling pass to refine detail at 1080p. He creates a spy character and a ninja-like character and combines them with Flux 2 Klein image editing.
- **Multi-angle shots.** A Qwen multi-angle camera custom node with Qwen Image Edit 2511 and its multi-angle LoRA turns one image into four camera angles, which he says keeps environments and characters coherent.
- **LTX2 and stitching.** Each angle becomes a 4-second LTX2 image-to-video clip driven by the music file, with text prompts changing only the camera shot. He then merges the five clips as image batches and adds the single soundtrack, matching the frame rate.
- **Honest limits.** Benji admits the music does not fully match the visual theme and presents the build as a pipeline template rather than a finished product.

## Quotes

> "You won't face sudden crashes or your computer freezing due to memory issues spiking up with the VAE decode that used the normal custom node or native node." — Benji

> "So I tend to separate each workflow feature or function into separate workflow files as you can see here. That will be easier for different computer hardware to handle." — Benji
