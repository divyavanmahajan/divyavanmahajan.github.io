---
title: "Tela on MiniMax H3: I Tested, Is It Worth Dropping ComfyUI?"
date: 2026-12-07
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=e8iGtUBlxjo"
youtube: "https://www.youtube.com/watch?v=e8iGtUBlxjo"
duration_min: 12
hosts: ["Benji"]
guests: []
description: "Tela runs MiniMax H3 fast and light from the command line, but its 4-bit weights damage motion and geometry and it lacks the sampling controls ComfyUI offers."
tags: ["video-generation", "inference-engines", "quantization", "comfyui", "ai-agents"]
source_transcript: "benji-ai-playground/episodes/2026/12/2026-12-07-tela-on-minimax-h3-i-tested-is-it-worth-dropping-comfyui.md"
draft: false
---

## Thesis

Benji tests Tela, Sfumato AI's C++ and CUDA command-line engine for MiniMax H3, against his usual ComfyUI workflow. He finds it fast and light on VRAM, and he thinks it is a fair trade for small GPUs or simple motion. But he argues that its NVFP4 4-bit weights and fixed sampling pipeline cannot match ComfyUI for high-quality shots with several characters.

## Key points

- **Built for agents.** Tela's README argues that agents run code rather than drag wires. The engine has a command line and a server mode that agents can call, and it reads an existing ComfyUI models folder.
- **Speed and footprint.** Sfumato claims cold-boot runs 2.4 to 3.2 times faster than ComfyUI on an RTX 4090. On Benji's RTX Pro 6000, a 10-second 1,152 by 640 clip at eight steps took about 70 seconds in about 17 GB of VRAM. The license is source-available, and larger companies need a commercial license.
- **Setup friction.** Tela needs NVFP4 weights in the pruned H3 layout. Benji's agent wrote a DiT weights converter from his BF16 weights. The FP16 VAE from ComfyUI would not run, so he used the int8 convrot VAE instead. He also had to correct the agent's default resolution down to 0.8 megapixels and point outputs away from the cache folder.
- **Quality cost of 4-bit.** Benji says the roughly 12.8 GB quantized model lost much of its sense of geometry. In one door shot, a character walked backward into the door on repeated takes. The shot only worked after he moved the camera behind the characters.
- **Rebutting "ComfyUI is dead."** Benji argues that a ComfyUI graph is a JSON contract over Python classes, so agents can read it and write nodes. His quality comes from custom sigmas, two sampling stages, per-stage noise, attention patches, three stacked LoRAs, a face refine pass and an upscaler. Tela offers three samplers and a sigma list in one fixed pass.

## Quotes

> "An agent handles a node graph fine. The only thing it can't do is drag with a mouse." — Benji

> "If you're going for high quality video with several characters in one shot, the 4 bit model isn't there yet." — Benji
