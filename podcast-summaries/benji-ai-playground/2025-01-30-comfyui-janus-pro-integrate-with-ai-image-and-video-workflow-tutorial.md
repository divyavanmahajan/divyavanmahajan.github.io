---
title: "ComfyUI Janus Pro - Integrate With AI Image And Video Workflow - Tutorial Guide"
date: 2025-01-30
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=66XSSH6jThs"
youtube: "https://www.youtube.com/watch?v=66XSSH6jThs"
duration_min: 22
hosts: ["Benji"]
guests: []
description: "Benji shows that DeepSeek's Janus Pro 7B is most useful in ComfyUI as a prompt writer, turning reference images into detailed image and video prompts that beat Florence 2 captions."
tags: ["comfyui", "janus-pro", "vision-language-models", "prompt-generation", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/01/2025-01-30-comfyui-janus-pro-integrate-with-ai-image-and-video-workflow-tutorial.md"
draft: false
---

## Thesis

Benji walks through installing the Janus Pro custom node in ComfyUI and argues that the model's real value is image understanding, not image generation. Because Janus Pro answers instructions about an image rather than just captioning it, he uses it to write prompts for Flux images, LTX Video image-to-video, and FlowEdit video-to-video workflows, where he finds it at least as good as Florence 2 and often better.

## Key points

- **Installation.** Benji installs the node through the ComfyUI manager, then runs the pip install from the custom node folder in a terminal rather than using the restart button. The Janus Pro 7B files from DeepSeek's Hugging Face page go into a models/Janus-Pro subfolder; picking the 1B model in the dropdown when only 7B is downloaded causes a "files not found" error.
- **Three nodes.** The package adds a model loader, an image generation (text-to-image) node and an image understanding (image-to-text) node. Benji notes that temperature and top-p control how varied the responses are.
- **Weak image generator.** Its text-to-image output is low resolution and not very detailed, which Benji attributes to the model not being built as a diffusion model.
- **Targeted captions for Flux.** Asking "what kind of person is in this image" keeps the description on the character. Fed into Flux, the result closely matched the reference image's colours and style once he swapped in a matching LoRA.
- **Video prompts with motion.** Benji argues Florence 2 captions describe still images, so LTX Video produces clips with little movement. He instructs Janus Pro to add actions and camera effects, then strips stray quotes with a text-replace node.
- **Video-to-video style transfer.** In a FlowEdit workflow, two Janus Pro nodes replace Florence 2 to describe a reference image (a woman in a red dress by a lake in an ancient Chinese setting) and restyle a street fashion clip. Benji notes that details such as architecture still need hand-written prompt additions.

## Quotes

> "unlike diffusion models like flux or stable diffusion which are fully trained for image generation this is more like a large language model combined with image vision and generation capabilities" — Benji

> "if you don't have time to write detailed text prompts for every image you can use AI to generate them and create AI images" — Benji
