---
title: "FramePack Run In Gradio & ComfyUI - Generate Long Length image2Video AI Video - Installation Guide"
date: 2025-04-19
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=FE3beMmZObY"
youtube: "https://www.youtube.com/watch?v=FE3beMmZObY"
duration_min: 26
hosts: ["Benji"]
guests: []
description: "Benji shows how FramePack's constant-length context compression lets consumer GPUs generate 30-second image-to-video clips in one shot, via its Gradio app or Kijai's ComfyUI wrapper."
tags: ["ai-video", "image-to-video", "framepack", "comfyui", "hunyuan-video", "local-ai"]
source_transcript: "benji-ai-playground/episodes/2025/04/2025-04-19-framepack-run-in-gradio-comfyui-generate-long-length-image2video-ai-vi.md"
draft: false
---

## Thesis

Benji argues that FramePack, from Lvmin Zhang (lllyasviel, author of ControlNet) and Maneesh Agrawala, is a breakthrough for generating long AI videos locally. It compresses frame context to a fixed size, so the workload does not grow with video length. That lets a consumer GPU produce 30-second or longer image-to-video clips in a single pass, without stitching batches together. He demonstrates both the standalone Gradio app and Kijai's ComfyUI wrapper. He also notes that the motion stays fairly undramatic.

## Key points

- **How it works.** Benji explains constant-length context compression, bidirectional sampling to reduce drifting, and a patchifying kernel that gives key frames more attention. He cites 6 GB of VRAM as the minimum and 1.5 to 2.5 seconds per frame on an RTX 4090.
- **Gradio app.** The Windows standalone is a 7z file. Running its run.bat downloads the models (FramePack uses Hunyuan Video as its base) and opens the UI. The video length slider goes up to 120 seconds. Benji generated a 30-second singer clip and estimates about 2 minutes of compute per second of video.
- **Settings.** He turns TeaCache off for production. In his view it is for quick prototyping, and in one test it produced a "head twin" artefact. The description corrects his on-screen explanation: a higher GPU preserved-memory value means slower generation and should be raised only to avoid out-of-memory errors.
- **ComfyUI route.** Install ComfyUI-FramePackWrapper via git clone and requirements.txt. Reuse the repackaged Hunyuan Video VAE, text encoders and CLIP vision files. The model weights can be the full FramePack I2V repo already downloaded by Gradio, moved into models/diffusers, or Kijai's FP8 or BF16 single files. A 10-second test matched the Gradio quality.
- **Best use cases.** Benji suggests looping scenes, FPV drone flights, first-person racing and close-up avatar or AI-influencer talking clips. His caveat is that one prompt cannot direct a full minute of varied motion.

## Quotes

> "But in real production, I don't think people would use TCash to generate videos." — Benji

> "one motion of text prompt instructions won't cover a one minute video in reality." — Benji
