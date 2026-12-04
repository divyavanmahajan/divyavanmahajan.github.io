---
title: "LTX2 in ComfyUI Just TKO Every Other Open-Source AI Video – Full HD Video, Local!"
date: 2026-01-07
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=G2JBqUHUbfQ"
youtube: "https://www.youtube.com/watch?v=G2JBqUHUbfQ"
duration_min: 18
hosts: ["Benji"]
guests: []
description: "Benji walks through running the open-weight LTX2 video model natively in ComfyUI and argues its single checkpoint and two-stage upscaling deliver fast 1080p video with synced audio."
tags: ["ai-video", "comfyui", "ltx2", "open-weights", "local-ai"]
source_transcript: "benji-ai-playground/episodes/2026/01/2026-01-07-ltx2-in-comfyui-just-tko-every-other-open-source-ai-video-full-hd-vide.md"
draft: false
---

## Thesis

Benji introduces LTX2, Lightricks' newly released open-weight video model with native ComfyUI support from day one, and argues it is noticeably better than similarly sized open video models. He credits its single 19B checkpoint, built-in audio generation and two-stage latent upscaling, while noting weaknesses in physics.

## Key points

- **One model file.** Benji likes that text-to-video, image-to-video and control-to-video are bundled into one LTX2 19B checkpoint with the VAE and audio VAE included, rather than split across files. Versions include BF16 for training and LoRA work, FP8 and FP4 for consumer GPUs, and a distilled variant or distilled LoRA for runs with eight steps and CFG 1.
- **File setup.** He installs the ComfyUI-LTXVideo custom nodes, puts latent upscalers in a separate latent_upscale_models folder, and warns that the split Gemma 3 text encoder needs every shard even though the loader points to one. He recommends the merged single-file Gemma 3 12B instead.
- **Two-stage pipeline.** Stage one generates at roughly half resolution (about 540p) and stage two latent-upscales back to 1080p. Clips run at 24 fps, so five seconds needs 121 frames; he suggests the temporal tiled VAE decode node to avoid freezes.
- **Text-to-video test.** A first-person F1 clip took about two minutes at 1080p with audio, including radio chatter. Benji notes the car drifts unrealistically and says action physics still needs work, for example via stacked LoRAs.
- **Image-to-video and Nvidia.** For image-to-video the prompt enhancer must receive the image with the I2V bypass turned off. He also mentions Nvidia's announced NVFP8/NVFP4 formats and an RTX video node for 4K upscaling, doubting it will take only seconds on consumer PCs.

## Quotes

> "LTX2 didn't split all these features, control net, text to video, image to video into separate model files, or separate widgets." — Benji

> "The runtime is surprisingly fast, about 2 minutes for a full 1080p clip with audio." — Benji
