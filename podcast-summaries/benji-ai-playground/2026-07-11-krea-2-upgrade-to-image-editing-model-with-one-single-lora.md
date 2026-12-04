---
title: "Krea 2 Upgrade To Image Editing Model With One Single LoRA"
date: 2026-07-11
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=QW2Wp6WjQF4"
youtube: "https://www.youtube.com/watch?v=QW2Wp6WjQF4"
duration_min: 8
hosts: ["Benji"]
guests: []
description: "Benji demonstrates the community Identity Edit LoRA that turns the Krea 2 text-to-image model into an instruction-based image editor in ComfyUI, with face detail needing extra passes."
tags: ["krea-2", "comfyui", "image-editing", "lora", "virtual-try-on"]
source_transcript: "benji-ai-playground/episodes/2026/07/2026-07-11-krea-2-upgrade-to-image-editing-model-with-one-single-lora.md"
draft: false
---

## Thesis

Benji shows that a single community LoRA, Identity Edit, plus a small custom node pack gives Krea 2 the editing abilities of a dedicated edit model: background swaps, virtual try-on and character compositing driven by plain English instructions. He sees it as a neat hack, while noting that 720p output loses facial detail and needs further passes.

## Key points

- **What the LoRA is.** Benji describes Krea 2 Identity Edit (conradlocke on Hugging Face) as an unofficial, identity-preserving community fine-tune of Krea 2 Raw that also works with Krea 2 Turbo. He uses version 1.1 of the two published versions.
- **Two extra nodes.** The Krea2Edit node pack adds a Model Patch node, which takes up to two source latents, and a Grounded Encode node that feeds the text encoder and reference images. Benji calls this a hack that injects data into the text-to-image pipeline; the pack ships single- and dual-image example workflows.
- **Editing demos.** He swaps a robot on a street for a man in a grey jacket using a short prompt, and places a character from a character sheet beside a Mini Cooper, arguing this shows character sheets work for style consistency.
- **Dimensions matter.** Benji advises scaling both images to the same size, with the output following image A, which acts as the base for the edit.
- **Limits and fixes.** Glasses faded in one result and returned with a different seed. At 720p faces lack detail, so he adds a second or third pass and an upscaler.
- **Comparison.** Benji places it alongside Qwen Image Edit and Flux 2 Klein, calling Flux 2 Klein the closest in size to Krea 2.

## Quotes

> "But the beauty of this is that you're using one single Laura model and it works just like that." — Benji

> "A little trick, a little hack, and the AI model can have more functionalities." — Benji
