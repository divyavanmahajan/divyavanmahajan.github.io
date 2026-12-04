---
title: "Qwen Image Edit 25111 Is Here – Unbelievable Context Consistency, All Run Locally"
date: 2025-12-26
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=Of-91G2w6X4"
youtube: "https://www.youtube.com/watch?v=Of-91G2w6X4"
duration_min: 15
hosts: ["Benji"]
guests: []
description: "Benji tests Qwen Image Edit 2511 in ComfyUI and finds that built-in multi-angle views, geometric reasoning and multi-instruction prompts keep characters and scenes consistent without extra LoRAs."
tags: ["qwen-image", "comfyui", "image-editing", "character-consistency", "novel-view-synthesis"]
source_transcript: "benji-ai-playground/episodes/2025/12/2025-12-26-qwen-image-edit-25111-is-here-unbelievable-context-consistency-all-run.md"
draft: false
---

## Thesis

Benji argues that Qwen Image Edit 2511 folds formerly separate community LoRAs, such as relighting and novel view synthesis, into the base model, and adds geometric reasoning. In his tests this lets a simple template workflow keep faces, scenes and layouts consistent across camera angles, which he uses to build a chain of frames for an AI video.

## Key points

- **Model options.** Benji says the BF16 build is about 40 GB, the FP8 mixed build suits 24 GB cards or an RTX 5090, and Unsloth's GGUF versions go down to a Q2 of about 7 GB, with quality dropping as quantisation increases.
- **Workflow tweaks.** He starts from the ComfyUI template, adds the Lightning four-step LoRA from LightX2V for speed, replaces the VAE-encoded latent with an empty latent to set his own canvas size, and keeps the new edit model reference method node on its default.
- **Character replacement.** Swapping a character onto a rocket kept face identity even in a far shot, and the prompt added clothing absent from the reference.
- **Multi-instruction prompts.** Using two Flux-generated characters, Benji packed five instructions into one prompt; each woman did a different action, which he says older versions often failed at.
- **Multi-angle and geometry.** Prompts for a behind-and-top-down view, a 180-degree rotation, and a fire at the store entrance kept the department store layout intact; Benji notes slight position shifts across runs, which he links to the four-step LoRA.
- **Story chaining.** Feeding each result back as a reference, he moved the camera outside the store and then to the whole mall, and animated the frames with Wan 2.2 image-to-video.

## Quotes

> "in older versions, if you described multiple people doing different things, they'd often end up doing the same thing. Not anymore." — Benji

> "It's all about how you write your prompt. You don't need some huge complex workflow." — Benji
