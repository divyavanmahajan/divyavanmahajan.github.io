---
title: "Qwen Image Layered Just Dropped In ComfyUI - Will This AI TKO Photoshop’s Magic Wand?"
date: 2025-12-20
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=4TJl7Iz2MCY"
youtube: "https://www.youtube.com/watch?v=4TJl7Iz2MCY"
duration_min: 15
hosts: ["Benji"]
guests: []
description: "Benji tests Qwen Image Layered in ComfyUI and finds it can split one image into separately editable transparent layers, provided the layer count and prompts match the picture."
tags: ["image-editing", "comfyui", "qwen", "layer-decomposition", "open-source-models"]
source_transcript: "benji-ai-playground/episodes/2025/12/2025-12-20-qwen-image-layered-just-dropped-in-comfyui-will-this-ai-tko-photoshops.md"
draft: false
---

## Thesis

Benji tests Qwen Image Layered, a newly released open-weights model that decomposes a single image into several layers, each with its own alpha channel. He finds it offers more selective control than simple background removal. Results depend heavily on choosing a sensible number of layers and writing a plain text prompt.

## Key points

- **What it does.** Benji explains that the model splits a flat image into elements such as characters, titles, objects and a base background layer. Each element has a transparent background, so it can be flipped, recoloured or removed.
- **Model files.** ComfyUI packages BF16 (about 40 GB) and FP8 (about 20 GB) versions, and QuantStack offers GGUF quantizations from Q2 to Q8. Benji notes the model needs its own new VAE to produce transparency, but it reuses the standard Qwen Image text encoder.
- **Custom layer node.** Based on a note from Comfy Anonymous that the empty latent's length value sets the layer count, Benji published his own layer-mapper node so users can enter the number of layers directly.
- **Prompts and layer count matter.** Without a text prompt, the model sometimes fails to separate the foreground. Asking for more layers than the image contains, such as five for a simple office shot, produced odd splits and a broken background. The area behind a removed person stays blurry because the model cannot know what is there.
- **Advanced workflow.** Benji resizes the input first for speed, uses Qwen VL to caption images automatically, and selects layers by index (index zero is always the reference image). In a five-layer test on a thumbnail, he cleanly isolated an astronaut and a projector.
- **Use cases.** He sees it as a Photoshop-style step: extract elements, edit them with other AI tools, then recompose them or drop them into new images.

## Quotes

> "So, it's kind of hit or miss with this image model if you haven't set up the text prompts and layers properly." — Benji

> "I think this AI model could act like a Photoshop-style tool, decompose an image, pull out specific elements, refine them with other AI editors, and put them back." — Benji
