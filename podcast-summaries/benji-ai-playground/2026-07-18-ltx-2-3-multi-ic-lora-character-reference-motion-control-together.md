---
title: "LTX 2.3 Multi IC-LoRA: Character Reference + Motion Control Together"
date: 2026-07-18
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=vct1CAOzwU8"
youtube: "https://www.youtube.com/watch?v=vct1CAOzwU8"
duration_min: 10
hosts: ["Benji"]
guests: []
description: "Benji shows how the HR Nodes custom node blends two LTX 2.3 IC-LoRAs, Ingredients and Union Control, so one ComfyUI pass gets both character reference and pose-driven motion."
tags: ["ltx-video", "comfyui", "ic-lora", "motion-control", "latent-space"]
source_transcript: "benji-ai-playground/episodes/2026/07/2026-07-18-ltx-2-3-multi-ic-lora-character-reference-motion-control-together.md"
draft: false
---

## Thesis

Benji presents the ComfyUI HR Nodes as a way to close a gap in LTX 2.3: the Ingredients IC-LoRA can reference characters, outfits and environments but cannot control motion, while the Union Control IC-LoRA controls motion but not references. By blending the latent noise of both before sampling, he argues, one workflow can deliver character reference and motion control together.

## Key points

- **Two IC-LoRAs, one pass.** The LTXMultiICLoRA node takes the downscaled latents of both IC-LoRAs and passes them to two IC-LoRA guide nodes from Lightricks' official custom nodes: one for the reference images, one for the DWPose ControlNet video. Benji compares the idea to condition chaining in WAN 2.1/2.2 VACE.
- **Latent space is editable.** Benji argues that because latent space is just a mathematical representation, latent data can be blended or modified before sampling, as he did in a recent Krea 2 video.
- **Three-image canvas.** He modifies the official LTX IC-LoRA workflow to load three images (character or character sheet, items, background) onto one canvas. In his concert-stage demo, the background scales with the pose motion rather than sitting behind the character like a static image.
- **Prompting.** Benji uses an auto-generated reference-sheet description only as a guide and writes the target description himself, so the prompt matches the motion and camera of the input video rather than the reference images.
- **Limitations.** Motion followed the pose video, but some clothing details (earbuds on the neck, a white tank top) were not reproduced. Benji says pose-driven video-to-video remains hit and miss when the pose or depth map glitches or the subject leaves the frame.
- **Beyond this pair.** He expects other IC-LoRAs from the LTX Creative Labs collection can be combined the same way.

## Quotes

> "if you have ingredients, you can reference any styles, characters, but the ingredients is not able to control whatever that character's motion is." — Benji

> "You can combine two IC lauras together. And I believe this is not just for the ingredients and control net IC Laura." — Benji
