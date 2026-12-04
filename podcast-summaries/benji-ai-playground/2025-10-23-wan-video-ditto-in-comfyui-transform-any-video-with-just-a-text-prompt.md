---
title: "Wan Video Ditto in ComfyUI - Transform ANY Video with Just a Text Prompt!"
date: 2025-10-23
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=yvIubLbSJ-g"
youtube: "https://www.youtube.com/watch?v=yvIubLbSJ-g"
duration_min: 12
hosts: ["Benji"]
guests: []
description: "Benji shows how the Ditto add-on for Wan 2.1 VACE restyles any video in ComfyUI from a text prompt alone, keeping the original motion without reference images or ControlNet."
tags: ["comfyui", "ai-video", "video-style-transfer", "wan-video", "lora"]
source_transcript: "benji-ai-playground/episodes/2025/10/2025-10-23-wan-video-ditto-in-comfyui-transform-any-video-with-just-a-text-prompt.md"
draft: false
---

## Thesis

Benji presents Ditto (Editto) as a simple way to restyle existing footage locally: it is a fine-tuned module for Wan 2.1 VACE that edits video purely from a text prompt. The source video drives the motion, so no reference image, ControlNet or masks are needed. He shows it running both through the official wrapper workflow and with native ComfyUI nodes.

## Key points

- **What Ditto is.** Benji says the model is trained on the Ditto-1M dataset using about 12,000 GPU days, and can handle both large restyles and small tweaks such as colour changes or swapping a prop.
- **Official workflow.** The team's GitHub provides ComfyUI workflow JSON files built on the WanVideoWrapper. The key file is the Ditto global comfy safetensors, loaded as a VACE module on top of the Wan 2.1 text-to-video base model, with the Wan 2.1 VAE, UMT5-XXL text encoder and the CausVid 14B LoRA (rank 32 v2).
- **Settings to watch.** The default frame cap is 73 frames; Benji raises it to 81 at 24 fps and warns that people often forget the cap when loading long clips. He keeps default sampler values and notes that a low shift is enough because the input frames already guide the result.
- **Examples.** A beach clip becomes pixel art, a woman gets a dark fantasy look with glowing green eyes, a laptop user gets an enchanted glowing touchpad, and a pool-jump selfie is run through several styles, all keeping the original motion.
- **Native nodes and LoRAs.** With KJ nodes, Benji loads Ditto as an extra model in the diffusion model loader, adds torch compile and block swapping for memory, and stacks LoRAs such as CausVid, MovieGen and a FusionX detail enhancer. Kijai's repo also offers Ditto as LoRA files in several sizes.

## Quotes

> "We don't need a reference image for styling because this Ditto model works purely through text editing." — Benji

> "Your source video itself acts as the motion controller." — Benji
