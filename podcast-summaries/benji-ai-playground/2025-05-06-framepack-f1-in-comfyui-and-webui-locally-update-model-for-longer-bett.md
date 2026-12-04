---
title: "FramePack F1 In ComfyUI And WebUI Locally - Update Model For Longer Better AI Video!"
date: 2025-05-06
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=vEzRDZkZVgg"
youtube: "https://www.youtube.com/watch?v=vEzRDZkZVgg"
duration_min: 13
hosts: ["Benji"]
guests: []
description: "Benji tests the FramePack F1 update in the Gradio web UI and ComfyUI, reporting faster generation and better prompt adherence, plus start/end-frame and Hunyuan LoRA support."
tags: ["framepack", "comfyui", "image-to-video", "first-last-frame", "local-ai"]
source_transcript: "benji-ai-playground/episodes/2025/05/2025-05-06-framepack-f1-in-comfyui-and-webui-locally-update-model-for-longer-bett.md"
draft: false
---

## Thesis

Benji walks through FramePack F1, the model update released on 3 May. He says it generates faster and follows prompts better than the first FramePack version. In the web UI and in ComfyUI, he finds it produces coherent image-to-video clips and handles first-frame/last-frame transitions without extra models.

## Key points

- **Web UI setup.** F1 needs its own Gradio Python file, so Benji made a separate run .bat file for it alongside the original. New users download the 7z package and run it. Existing users run update.bat. The first launch downloads the F1 model files from Hugging Face.
- **Fixes and speed.** Benji notes fixes for MP4 compression, which had given some users a black screen. His 5-second test of a person walking towards the camera showed no morphing or broken faces. He reports about one minute of rendering for each second of video.
- **ComfyUI route.** He says ComfyUI can only load F1 as a safetensors file for now, and he used the smaller FP8 version. With the same prompt, it matched the web UI's quality and also animated people in the background.
- **Hunyuan compatibility.** FramePack is built on Hunyuan Video, so Hunyuan Video LoRAs work if "fuse LoRA" is set to false. The updated wrapper also exposes torch compile options and attention modes such as Sage Attention.
- **Start and end frames.** The FramePack sampler accepts both a start latent and an end latent. Benji's workflow either creates the end frame with Flux ACE++ or loads two image files. In a rainforest test where the camera looks up to the sky, he found the camera transition smooth, though one tree changed abruptly to match the last frame. He thinks the result beats original Hunyuan Video image-to-video.

## Quotes

> "The generation speed is faster and also the prompt adherence." — Benji

> "Just the frame pack AI models themselves are able to do start and end frames as well." — Benji
