---
title: "Fibo 2.0 and MOSS Image in ComfyUI - 2 New Better Open Weight Image Models!"
date: 2026-10-23
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=E7lD3oP4TCA"
youtube: "https://www.youtube.com/watch?v=E7lD3oP4TCA"
duration_min: 26
hosts: ["Benji"]
guests: []
description: "Benji tests Bria's Fibo 2.0 and OpenMOSS's MOSS Image in ComfyUI and finds MOSS Image stronger for text and layout, Fibo 2.0 stronger for editing, both ahead of Flux 3 Klein."
tags: ["image-generation", "open-weights", "comfyui", "image-editing", "text-rendering"]
source_transcript: "benji-ai-playground/episodes/2026/10/2026-10-23-fibo-2-0-and-moss-image-in-comfyui-2-new-better-open-weight-image-mode.md"
draft: false
---

## Thesis

Benji runs two new open-weights image models, Bria's Fibo 2.0 and OpenMOSS's MOSS Image, through the same prompts and seeds in ComfyUI, with Flux 3 Image Klein as a baseline. His conclusion is that the choice depends on the job: MOSS Image wins on text rendering, layout and natural colour in generation, while Fibo 2.0 keeps more detail when editing an existing image.

## Key points

- **Setup.** Benji explains that Fibo 2.0 ships a Dev model, which can use a turbo LoRA, and an Edit Turbo model. MOSS Image has a Base model for fine-tuning and an SFT model for everyday generation, at about 5 billion parameters. Fibo uses a Qwen3-VL 4B text encoder and MOSS a Qwen 3.5 9B encoder, and all three models share the Flux 2 VAE.
- **Multi-character selfie.** In a three-friend coffee shop selfie, Benji rates MOSS Image best for prompt adherence and hands. Fibo 2.0 was acceptable, and he calls Flux 3 Image Klein the most disappointing, with odd faces.
- **Text and realism.** MOSS Image rendered a Chinese street sign correctly where Fibo 2.0 produced gibberish. Benji says MOSS gives sharper colour without a plasticky look. MOSS also came out ahead in a Mars greenhouse test, even after Benji switched Fibo to 30 full steps without the turbo LoRA.
- **JSON bounding-box layouts.** MOSS Image's native layout prompt node takes a JSON summary plus positioned items. Benji found Fibo 2.0 also follows such layouts, though Bria does not advertise this, but it was less faithful to the specified text labels.
- **Editing.** With the new MOSS Image edit LoRA, a sweater recolour preserved the background and pose. Side by side, Benji says Fibo 2.0 kept skin and facial detail better and produced a more natural colour, and he concludes MOSS still lacks editing data.

## Quotes

> "Even the flux two client is better than this flux three image client to be honest." — Benji

> "the Fibro 2.0 looks like it is really the top-notch open weights model right now for image editing." — Benji
