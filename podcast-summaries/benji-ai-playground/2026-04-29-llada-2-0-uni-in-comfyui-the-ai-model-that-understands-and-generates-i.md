---
title: "LLaDA 2.0-Uni In ComfyUI - The AI Model That Understands AND Generates Images"
date: 2026-04-29
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=00F9Cr8ZTRQ"
youtube: "https://www.youtube.com/watch?v=00F9Cr8ZTRQ"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji tests LLaDA 2.0-Uni, a unified diffusion LLM that both understands and generates images, in his own ComfyUI node: promising prompt adherence, weak editing, slow inference."
tags: ["comfyui", "multimodal-models", "diffusion-llm", "image-generation", "quantization"]
source_transcript: "benji-ai-playground/episodes/2026/04/2026-04-29-llada-2-0-uni-in-comfyui-the-ai-model-that-understands-and-generates-i.md"
draft: false
---

## Thesis

Benji presents LLaDA 2.0-Uni from Inclusion AI as an early example of a trend he sees growing: unified multimodal models that combine vision understanding, image generation, editing and reasoning in one diffusion LLM. His tests show it follows prompts and handles multiple understanding tasks at once, but he finds editing weak and inference slow. He thinks this kind of model suits a conversational interface better than a one-shot ComfyUI workflow.

## Key points

- **Custom pipeline, custom node.** The official release uses its own encoder, decoder and scripts rather than diffusers, with ComfyUI support only on the to-do list. Benji built his own ComfyUI-LLaDA2-Uni node instead, though he says running the official Python inference code is simpler for technical users.
- **FP8 to cut the 60 GB download.** The full package is about 60 GB. Benji quantized the diffusion transformer to FP8 (about 15-16 GB against 30.4 GB in BF16) and published it separately; the decoder, tokenizer and VAE still come from the official repo. Flash attention is optional, with an SDPA fallback.
- **Features and settings.** The node covers text-to-image with an optional thinking mode, image understanding, editing, and a decoder with normal and turbo modes. Benji uses the turbo decoder and keeps SPRING acceleration (KV cache reuse) on.
- **Test results.** His stress prompts on texture, colour isolation and material blending show good prompt adherence but abstract styling, so he suggests a second pass with a model such as Z-Image Turbo. Editing misspelled text and lost character consistency.
- **Understanding and outlook.** In one query the model gave a detailed description and an image prompt for a frame from one of his videos. Benji notes it appeared on Hugging Face trending below DeepSeek V4, and says memory efficiency must improve. He plans an MCP server version.

## Quotes

> "I feel like this kind of unified model would work better with a chat interface rather than a one-shot workflow." — Benji

> "So, honestly, I wasn't super impressed with the image editing performance." — Benji
