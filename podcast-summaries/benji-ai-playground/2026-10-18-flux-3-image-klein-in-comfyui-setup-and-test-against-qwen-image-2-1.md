---
title: "Flux 3 Image Klein In ComfyUI - Setup And Test Against Qwen Image 2.1"
date: 2026-10-18
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=VtA9vfOVWnU"
youtube: "https://www.youtube.com/watch?v=VtA9vfOVWnU"
duration_min: 22
hosts: ["Benji"]
guests: []
description: "In raw same-seed ComfyUI tests, Benji finds Black Forest Labs' small FLUX 3 Image Klein better at text and font styling but weaker than Qwen Image 2.1 on anatomy, texture and multi-reference edits."
tags: ["image-generation", "comfyui", "flux", "qwen-image", "model-comparison"]
source_transcript: "benji-ai-playground/episodes/2026/10/2026-10-18-flux-3-image-klein-in-comfyui-setup-and-test-against-qwen-image-2-1.md"
draft: false
---

## Thesis

Benji sets up Black Forest Labs' FLUX 3 Image Klein in ComfyUI and compares it with Qwen Image 2.1 using the same prompts and seeds, with no LoRAs or sampler tricks. His verdict is mixed. Klein often wins on text rendering and adds font styling without being asked. Qwen Image 2.1 usually produces better faces, textures and physical structure, and it keeps clothing detail better in multi-reference edits.

## Key points

- **Model design.** Benji reports Black Forest Labs' claims: 5.6 billion parameters, training shared across image, video and audio, editing with up to 10 reference images, native 4K output and bounding-box edits. A separate 9-billion-parameter prompt upsampler turns a short line into a caption of about 200 words, and BFL advises not running the model without it.
- **Setup.** Benji uses the dedicated ComfyUI repo on Hugging Face, which has combined safetensors files. He picks the distilled BF16 checkpoint over the base model, which needs at least 50 steps, and runs 20 steps at CFG 3.5. The Qwen3-VL 4B text encoder can be reused, but the upsampler is a separate download.
- **Water, motion and anatomy.** In Benji's tests, Klein renders water drops as "plasticky." Its dancers have weak faces, and its horse and domino scenes look odd. He prefers Qwen Image 2.1 for wood texture and overall structure, though both models struggle with hands and with figures that melt into the floor.
- **Text rendering.** Both models render shop signs correctly. Benji favours Klein on a chalkboard menu, where it puts the dollar signs in the right place, and on a stadium scoreboard. Qwen Image 2.1 garbles the scoreboard.
- **Editing.** Klein changes a dress colour cleanly. In a multi-reference outfit swap, though, it loses belts, buttons and short-pants colour that Qwen Image 2.1 keeps. On a lobby banner, Benji says Klein chooses a more realistic size and adds stylish fonts, while Qwen needs explicit prompting to style text.

## Quotes

> "These are very small models. And you see the face is unable to actually make a face." — Benji

> "The image generation models attention to detail really matters." — Benji
