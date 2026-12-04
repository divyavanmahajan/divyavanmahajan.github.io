---
title: "DeepSeek AI Janus - Multi-Model AI With Vision And Image Generation"
date: 2025-01-29
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=anfI6dGg8cE"
youtube: "https://www.youtube.com/watch?v=anfI6dGg8cE"
duration_min: 11
hosts: ["Benji"]
guests: []
description: "Benji tests DeepSeek's Janus Pro 7B and finds it a strong vision-language model for describing images and writing video prompts, but a weak image generator."
tags: ["deepseek", "janus-pro", "multimodal-ai", "vision-language-models", "image-generation"]
source_transcript: "benji-ai-playground/episodes/2025/01/2025-01-29-deepseek-ai-janus-multi-model-ai-with-vision-and-image-generation.md"
draft: false
---

## Thesis

Benji tries DeepSeek's Janus Pro 7B in the Hugging Face demo space and argues that multimodal models that both read and generate images are where AI is heading, which he sees as a step toward AGI. In his tests the model's strength is detailed image understanding and prompt writing. Its image generation trails dedicated diffusion models, and some answers are evasive or filtered.

## Key points

- **Context.** Benji introduces DeepSeek as the Chinese company behind the R1 reasoning model, which he says competes with ChatGPT on logic, maths and coding benchmarks. He describes Janus as its multimodal model that takes images as input and also generates them.
- **Model sizes.** The Hugging Face page lists JanusFlow 1.3B, Janus 1.3B and Janus Pro 1B and 7B. Benji tests the 7B and expects the smaller ones to end up on smartphones and lower-end PCs.
- **Prompt writing.** Asked about a photo of a woman in a red Chinese dress, the model gave detailed descriptions and then wrote image-to-video animation prompts with no help from him. Benji suggests batching this in ComfyUI to queue prompts for an AI video generator.
- **Image generation is basic.** A short "close-up shot of a beautiful girl" prompt produced five images at average speed and with little detail. Benji links this to training at 384 x 384 with a ViT-L vision encoder, and says it should not be expected to match Flux or Midjourney.
- **Benchmarks and other tasks.** Benji cites DeepSeek's chart placing the 7B Pro at the top of visual multimodal models, ahead of LLaVA and Emu3. He also shows the model converting a maths formula in an image into code.
- **Limits.** On a night street scene, the model avoided naming an object in the sky that Benji reads as a UFO, and gave no count when asked how many buildings there were. Benji puts this down to keyword censoring and vague answers.

## Quotes

> "don't expect its image generation features to be better than Flux or Midjourney. Those AI models are trained specifically to create images." — Benji

> "This is one of the most practical ways to use visual language models." — Benji
